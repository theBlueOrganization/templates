import { NextResponse } from 'next/server'
import crypto from 'crypto'
import { google } from 'googleapis'
import { getSiteBySlug } from '../../../data/siteRegistry'

const SOLAPI_URL = 'https://api.solapi.com/messages/v4/send'

function makeSignature(apiKey, apiSecret) {
  const date = new Date().toISOString()
  const salt = crypto.randomBytes(16).toString('hex')
  const hmac = crypto.createHmac('sha256', apiSecret)
  hmac.update(date + salt)
  const signature = hmac.digest('hex')
  return {
    Authorization: `HMAC-SHA256 apiKey=${apiKey}, date=${date}, salt=${salt}, signature=${signature}`,
  }
}

async function saveToSheet(payload) {
  const { name, phone, visit_date, visit_time, gift_check, privacy_agree, projectName, sheetId, sheetTab, utmSource, serviceType, ageRange, applicant, birth, marketing_agree } = payload

  const auth = new google.auth.GoogleAuth({
    credentials: {
      client_email: process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL,
      private_key: process.env.GOOGLE_PRIVATE_KEY?.replace(/\\n/g, '\n'),
    },
    scopes: ['https://www.googleapis.com/auth/spreadsheets'],
  })

  const sheets = google.sheets({ version: 'v4', auth })
  const now = new Date().toLocaleString('ko-KR', { timeZone: 'Asia/Seoul' })
  const tab = sheetTab ?? process.env.GOOGLE_SHEET_DEFAULT_TAB ?? '상담신청'
  const targetSpreadsheetId = sheetId || process.env.GOOGLE_SHEET_ID
  const row = [
    now,
    projectName,
    name,
    phone,
    visit_date ?? '',
    visit_time ?? '',
    gift_check ? '체크함' : '아님',
    privacy_agree ? '동의함' : '미동의',
    utmSource ?? '직접유입',
    serviceType ?? '',
    ageRange ?? '',
  ]
  // 청약자·생년월일·마케팅 수신동의(ArkoneApplyForm) — 이 폼을 쓰는 현장만 뒤에 열을 붙임
  // (생년월일·마케팅 동의 칸은 폼에서 빠져 값이 없으면 빈칸 — 기존 시트 열 위치는 그대로 유지)
  if (applicant) row.push(applicant, birth ?? '', marketing_agree === undefined ? '' : marketing_agree ? '동의함' : '미동의')

  try {
    await sheets.spreadsheets.values.append({
      spreadsheetId: targetSpreadsheetId,
      range: `'${tab}'!A1`,
      valueInputOption: 'USER_ENTERED',
      requestBody: { values: [row] },
    })
  } catch (e) {
    // 새 현장의 sheetTab이 아직 스프레드시트에 없는 경우 자동으로 탭을 만들고 재시도한다
    if (!e.message?.includes('Unable to parse range')) throw e
    console.warn(`[SHEET] 탭 "${tab}"이 없어 새로 생성 후 재시도`)
    await sheets.spreadsheets.batchUpdate({
      spreadsheetId: targetSpreadsheetId,
      requestBody: { requests: [{ addSheet: { properties: { title: tab } } }] },
    })
    await sheets.spreadsheets.values.append({
      spreadsheetId: targetSpreadsheetId,
      range: `'${tab}'!A1`,
      valueInputOption: 'USER_ENTERED',
      requestBody: { values: [row] },
    })
  }
}

async function sendSms({ to, text }) {
  const { SOLAPI_API_KEY, SOLAPI_API_SECRET, SOLAPI_SENDER } = process.env
  const res = await fetch(SOLAPI_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      ...makeSignature(SOLAPI_API_KEY, SOLAPI_API_SECRET),
    },
    body: JSON.stringify({ message: { to, from: SOLAPI_SENDER, text } }),
  })
  const data = await res.json()
  if (!res.ok || data.errorCode) {
    throw new Error(`SMS 발송 실패 (to: ${to}, status: ${res.status}, errorCode: ${data.errorCode ?? 'N/A'}): ${data.message || JSON.stringify(data)}`)
  }
  return data
}

async function sendKakaoAlimtalk({ to, templateId, variables }) {
  const { SOLAPI_API_KEY, SOLAPI_API_SECRET, SOLAPI_SENDER, KAKAO_SENDER_KEY } = process.env
  const res = await fetch(SOLAPI_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      ...makeSignature(SOLAPI_API_KEY, SOLAPI_API_SECRET),
    },
    body: JSON.stringify({
      message: {
        to,
        from: SOLAPI_SENDER,
        kakaoOptions: {
          pfId: KAKAO_SENDER_KEY,
          templateId,
          variables,
        },
      },
    }),
  })
  const data = await res.json()
  if (!res.ok || data.errorCode) {
    throw new Error(`카카오 발송 실패 (to: ${to}, status: ${res.status}, errorCode: ${data.errorCode ?? 'N/A'}): ${data.message || JSON.stringify(data)}`)
  }
  return data
}

export async function POST(request) {
  try {
    const body = await request.json()
    const {
      name,
      phone,
      visit_date,
      visit_time,
      gift_check,
      privacy_agree,
      projectName,
      adminPhones,
      adminPhoneNames,
      smsMediaLabel,
      sheetId,
      sheetTab,
      utmSource,
      showUtmInSms,
      serviceType,
      ageRange,
      applicant,
      birth,
      marketing_agree,
      slug,
    } = body

    if (!name || !phone) {
      return NextResponse.json(
        { success: false, message: '이름과 연락처는 필수 항목입니다.' },
        { status: 400 }
      )
    }

    const phoneRegex = /^01[016789]\d{7,8}$/
    if (!phoneRegex.test(phone.replace(/-/g, ''))) {
      return NextResponse.json(
        { success: false, message: '유효하지 않은 휴대전화 번호입니다.' },
        { status: 400 }
      )
    }

    const { SOLAPI_API_KEY, SOLAPI_API_SECRET, SOLAPI_SENDER, ADMIN_PHONE } = process.env
    const missingEnv = [
      !SOLAPI_API_KEY && 'SOLAPI_API_KEY',
      !SOLAPI_API_SECRET && 'SOLAPI_API_SECRET',
      !SOLAPI_SENDER && 'SOLAPI_SENDER',
      !ADMIN_PHONE && 'ADMIN_PHONE',
    ].filter(Boolean)
    if (missingEnv.length > 0) {
      console.error(`[SMS] 필수 환경변수 누락: ${missingEnv.join(', ')}`)
      return NextResponse.json(
        { success: false, message: '서버 설정 오류. 관리자에게 문의하세요.' },
        { status: 500 }
      )
    }

    const recipients =
      Array.isArray(adminPhones) && adminPhones.length > 0
        ? adminPhones
        : [ADMIN_PHONE, process.env.ADMIN_PHONE2].filter(Boolean)

    const utmLine =
      showUtmInSms && utmSource && utmSource !== '직접유입'
        ? `\n유입매체: ${utmSource}`
        : ''

    const serviceLine = serviceType ? `\n희망서비스: ${serviceType}` : ''
    const ageLine = ageRange ? `\n연령대: ${ageRange}` : ''
    // 카드형 "방문예약 신청" 폼(ArkoneApplyForm)에서만 오는 값
    const applyLines = applicant
      ? `\n청약자: ${applicant}${birth ? `\n생년월일: ${birth}` : ''}${marketing_agree === undefined ? '' : `\n마케팅수신: ${marketing_agree ? '동의함' : '미동의'}`}`
      : ''
    const giftLine = serviceType ? '' : `\n사은품등록: ${gift_check ? '체크함' : '아님'}`

    const siteConfig = slug ? getSiteBySlug(slug) : null
    const resolvedTemplateId = siteConfig?.kakaoTemplateId || process.env.KAKAO_TEMPLATE_ID
    const useKakao = siteConfig?.kakao === true && Boolean(resolvedTemplateId)

    // 유입경로별로 상담 접수 문자의 현장명 뒤에 "+매체명"을 붙여서 구분 (예: "더샵 검단레이크파크2 +신한")
    const utmProjectSuffix = siteConfig?.smsProjectNameByUtm?.[utmSource]
    const isNoUtm = !utmSource || utmSource === '직접유입'
    const smsProjectName = utmProjectSuffix
      ? `${projectName} +${utmProjectSuffix}`
      : isNoUtm && siteConfig?.smsProjectNameSuffix
        ? `${projectName} +${siteConfig.smsProjectNameSuffix}`
        : projectName

    // 구글시트는 직접유입(utm 없음)일 때만 "+롯데온" 표기 — 엘포인트 등 utm 유입은 접미사 없이 그대로 기록
    const sheetProjectName = isNoUtm && siteConfig?.sheetProjectNameSuffix ? `${projectName} +${siteConfig.sheetProjectNameSuffix}` : projectName

    const adminMessage =
      `[${smsProjectName}] 신규 상담 신청\n` +
      `이름: ${name}\n` +
      `연락처: ${phone}\n` +
      `방문예약일: ${visit_date || '미입력'}\n` +
      `방문예약시간: ${visit_time || '미입력'}` +
      giftLine +
      serviceLine +
      ageLine +
      applyLines +
      `\n개인정보동의: ${privacy_agree ? '동의함' : '미동의'}` +
      utmLine

    // 수신자별로 "매체+담당자" 표기(예: "현대+진의원")를 붙여서, 같은 번호로 여러 현장 문자를
    // 받는 담당자가 어느 현장 문의인지 한눈에 구분할 수 있게 함 (adminPhoneNames 설정된 현장만
    // 적용, 없으면 기존과 동일한 문자 그대로 발송). smsMediaLabel(예: "현대")은 직접유입(utm 없음)
    // 일 때만 쓰는 고정 라벨이고, 추후 실제 utm_source 유입경로(예: 엘포인트)가 생기면 그 값을
    // 그대로 매체명으로 써서 "엘포인트+진의원"처럼 자동으로 구분되게 한다 — smsProjectNameSuffix가
    // isNoUtm일 때만 적용되는 것과 동일한 패턴
    const buildMessage = (to) => {
      const recipientName = adminPhoneNames?.[to]
      if (!recipientName) return adminMessage
      // utm 유입은 smsProjectNameByUtm의 한글 매체명(예: okcashbag → OK캐쉬백)이 있으면 그걸로 표기
      const mediaLabel = isNoUtm ? smsMediaLabel || '직접유입' : utmProjectSuffix || utmSource
      return `${adminMessage}\n수신: ${mediaLabel}+${recipientName}`
    }

    const sheetPromise = saveToSheet({
      name,
      phone,
      visit_date,
      visit_time,
      gift_check,
      privacy_agree,
      projectName: sheetProjectName,
      sheetId,
      sheetTab,
      utmSource,
      serviceType,
      ageRange,
      applicant,
      birth,
      marketing_agree,
    })
      .then(() => true)
      .catch((e) => {
        console.error('[SHEET] 저장 실패:', e)
        return false
      })

    // kakaoAndSms: true인 현장은 카톡 알림톡이 성공해도 같은 수신번호로 문자(SMS)도 함께 보냄
    // (사용: hyangnam-grove-switzen, 2026-12-15 요청). 카톡이 성공했으면 문자 실패는 발송 실패로 치지 않음
    const alsoSms = siteConfig?.kakaoAndSms === true

    const sendResults = await Promise.allSettled(
      recipients.map(async (to) => {
        if (useKakao) {
          try {
            await sendKakaoAlimtalk({
              to,
              templateId: resolvedTemplateId,
              variables: {
                '#{현장명}': smsProjectName ?? '',
                '#{유입매체}': utmSource ?? '직접유입',
                '#{이름}': name ?? '',
                '#{연락처}': phone ?? '',
                '#{방문예약일}': visit_date || '미입력',
                '#{방문예약시간}': visit_time || '미입력',
                '#{희망서비스}': serviceType || '미입력',
                '#{연령대}': ageRange || '미입력',
              },
            })
            if (alsoSms) {
              await sendSms({ to, text: buildMessage(to) }).catch((e) => console.warn(`[SMS] 카톡 발송 후 문자 실패: ${to}`, e.message))
            }
            return
          } catch (kakaoError) {
            console.warn(`[카카오] 실패 → SMS 폴백: ${to}`, kakaoError.message)
          }
        }
        await sendSms({ to, text: buildMessage(to) })
      })
    )

    const sheetSaved = await sheetPromise

    const failed = sendResults.filter((r) => r.status === 'rejected')
    if (failed.length > 0) {
      failed.forEach((r) => console.error('[SMS] Solapi 발송 실패:', r.reason?.message ?? r.reason))
    }
    // 시트에는 이미 저장됐는데 담당자 문자만 전부 실패한 경우, 고객에게 오류를 띄우면 다시 제출해서 시트에 중복 접수가 쌓인다
    // (2026-10-30 청라 아크원 푸르지오 사례). 접수 자체는 된 것이므로 고객에게는 성공으로 응답하고 실패는 로그로만 남긴다
    if (failed.length === recipients.length && sheetSaved) {
      return NextResponse.json({ success: true, sheetSaved, smsFailed: true })
    }
    if (failed.length === recipients.length) {
      return NextResponse.json(
        { success: false, message: '문자 발송에 실패했습니다. 잠시 후 다시 시도해 주세요.', sheetSaved },
        { status: 502 }
      )
    }

    return NextResponse.json({ success: true, sheetSaved })
  } catch (error) {
    console.error('[SMS] 서버 오류:', error)
    return NextResponse.json({ success: false, message: '서버 오류가 발생했습니다.' }, { status: 500 })
  }
}
