'use client'

import { useState } from 'react'
import Image from 'next/image'
import Reveal from '../motion/Reveal'
import { useUtmSource } from '../../lib/useUtmSource'
import { cn } from '../../lib/utils'
import styles from './SignatureContactUs.module.css'

// 마지막 방문예약 섹션의 'CONTACT US' 디자인(vipForm.layout === 'contact') — 공식 홈페이지형(SignatureLuxeOfficial)
// 문의 섹션과 같은 구성: 어두운 배경 이미지 + 왼쪽 흰 폼 카드 + 오른쪽 홍보관·사업지·상담시간 카드와 대표번호 버튼.
// 제출은 SignatureVipForm과 같은 /api/sms 계약(serviceType/ageRange 포함).
// 색은 vipForm.contact.colors(accent·accentDark·label)로 현장 톤에 맞춤.
export default function SignatureContactUs({ config, sectionId }) {
  const { vipForm } = config.signature
  const contact = vipForm.contact
  const { slug, projectName, visitTimeOptions, adminPhones, adminPhonesByUtm, adminPhoneNames, smsMediaLabel, sheetId, sheetTab, showUtmInSms, telNumber } = config
  const utmSource = useUtmSource() ?? '직접유입'
  const resolvedAdminPhones = adminPhonesByUtm?.[utmSource] ?? adminPhones
  const [submitting, setSubmitting] = useState(false)
  const [showPrivacy, setShowPrivacy] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    const el = e.currentTarget
    const fd = new FormData(el)
    if (fd.get('privacy_agree') !== 'on') {
      alert('개인정보 수집 및 이용에 동의해 주세요.')
      return
    }
    const phoneDigits = fd.get('phone')?.toString().replace(/[^0-9]/g, '') ?? ''
    if (phoneDigits.length < 10) {
      alert('연락처를 정확히 입력해 주세요.')
      return
    }
    setSubmitting(true)
    try {
      const res = await fetch('/api/sms', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: fd.get('name')?.toString().trim() ?? '',
          phone: phoneDigits.replace(/^(\d{3})(\d{3,4})(\d{4})$/, '$1-$2-$3'),
          visit_date: fd.get('visit_date')?.toString() ?? '',
          visit_time: fd.get('visit_time')?.toString() ?? '',
          privacy_agree: true,
          serviceType: fd.get('service')?.toString() ?? '',
          ageRange: fd.get('age')?.toString() ?? '',
          projectName,
          adminPhones: resolvedAdminPhones,
          adminPhoneNames,
          smsMediaLabel,
          sheetId,
          sheetTab,
          utmSource,
          showUtmInSms,
          slug,
        }),
      })
      const data = await res.json()
      if (data.success) {
        el.reset()
        alert('예약이 완료되었습니다. 확인 후 연락드리겠습니다.')
      } else {
        alert(data.message ?? '오류가 발생했습니다. 다시 시도해주세요.')
      }
    } catch {
      alert('전송에 실패했습니다. 네트워크 상태를 확인해 주세요.')
    } finally {
      setSubmitting(false)
    }
  }

  const id = (n) => `contactUs-${n}`
  const colors = contact.colors ?? {}
  const tel = contact.telNumber ?? telNumber

  return (
    <section
      id={sectionId ?? vipForm.id}
      className={styles.section}
      style={{
        ...(colors.accent && { '--cu-accent': colors.accent }),
        ...(colors.accentDark && { '--cu-accent-dark': colors.accentDark }),
        ...(colors.label && { '--cu-label': colors.label }),
        ...(colors.overlay && { '--cu-overlay': colors.overlay }),
        ...(colors.bg && { '--cu-bg': colors.bg }),
      }}
    >
      <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Aboreto&display=swap" precedence="default" />
      {contact.bg && <Image className={styles.bg} src={contact.bg.src} alt="" fill sizes="100vw" aria-hidden="true" />}
      <div className={styles.inner}>
        <Reveal>
          <h2 className={styles.title}>{contact.title ?? 'CONTACT US'}</h2>
          {contact.sub && <p className={styles.sub}>{contact.sub}</p>}
        </Reveal>

        <div className={styles.grid}>
          <Reveal className={styles.formCol}>
            <form className={styles.form} onSubmit={handleSubmit} noValidate>
              <p className={styles.formEyebrow}>{vipForm.eyebrow ?? 'VISIT RESERVATION'}</p>
              <h3 className={styles.formTitle}>{contact.formTitle ?? vipForm.titleLine2}</h3>
              {contact.formDesc && <p className={styles.formDesc}>{contact.formDesc}</p>}

              <div className={styles.fields}>
                <label className={styles.field} htmlFor={id('name')}>
                  <span>성명</span>
                  <input id={id('name')} name="name" required placeholder="이름을 입력해 주세요" autoComplete="name" />
                </label>
                <label className={styles.field} htmlFor={id('phone')}>
                  <span>연락처</span>
                  <input id={id('phone')} name="phone" type="tel" required inputMode="numeric" placeholder="010-0000-0000" autoComplete="tel" />
                </label>
                <div className={cn(styles.field, styles.fieldFull)}>
                  <span>관심서비스</span>
                  <div className={styles.choices}>
                    {vipForm.serviceOptions.map((o, i) => (
                      <label key={o} className={styles.choice}>
                        <input type="radio" name="service" value={o} defaultChecked={i === 0} />
                        <i>{o}</i>
                      </label>
                    ))}
                  </div>
                </div>
                <label className={styles.field} htmlFor={id('date')}>
                  <span>방문희망일</span>
                  <input id={id('date')} name="visit_date" type="date" />
                </label>
                <label className={styles.field} htmlFor={id('time')}>
                  <span>방문희망시간</span>
                  <select id={id('time')} name="visit_time" defaultValue="">
                    <option value="" disabled>시간 선택</option>
                    {visitTimeOptions.map((t) => (<option key={t} value={t}>{t}</option>))}
                  </select>
                </label>
                {vipForm.ageOptions?.length > 0 && (
                  <label className={cn(styles.field, styles.fieldFull)} htmlFor={id('age')}>
                    <span>연령대</span>
                    <select id={id('age')} name="age" defaultValue="">
                      <option value="" disabled>연령대 선택</option>
                      {vipForm.ageOptions.map((a) => (<option key={a} value={a}>{a}</option>))}
                    </select>
                  </label>
                )}
              </div>

              <div className={styles.agreeRow}>
                <label className={styles.agree}>
                  <input type="checkbox" name="privacy_agree" />
                  <span>개인정보 수집 및 이용에 동의합니다.</span>
                </label>
                <button type="button" className={styles.privacyBtn} onClick={() => setShowPrivacy((v) => !v)} aria-expanded={showPrivacy}>
                  {showPrivacy ? '닫기' : '전문보기'}
                </button>
              </div>
              {showPrivacy && <div className={styles.privacy}>{vipForm.privacyText}</div>}

              <button type="submit" className={styles.submit} disabled={submitting}>
                {submitting ? '접수 중…' : vipForm.submitLabel ?? '방문예약 신청하기'}
              </button>
            </form>
          </Reveal>

          <Reveal className={styles.side}>
            <ul className={styles.places}>
              {contact.places?.map((p) => (
                <li key={p.label}><strong>{p.label}</strong><span>{p.addr}</span></li>
              ))}
              {contact.hours && <li><strong>상담시간</strong><span>{contact.hours}</span></li>}
            </ul>
            {tel && (
              <a className={styles.tel} href={`tel:${tel.replace(/[^0-9]/g, '')}`}>
                <small>대표문의</small>{tel}
              </a>
            )}
          </Reveal>
        </div>
      </div>
    </section>
  )
}
