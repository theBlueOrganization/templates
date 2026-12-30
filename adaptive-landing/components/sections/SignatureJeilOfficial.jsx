'use client'

import { Fragment, useEffect, useRef, useState } from 'react'
import Image from 'next/image'
import { isDirectLink } from '../../lib/directLink'
import { useUtmSource } from '../../lib/useUtmSource'
import { cn } from '../../lib/utils'
import { rejectPastVisitDate, useVisitDateMin } from '../../lib/visitDate'
import SignatureLightbox from '../ui/SignatureLightbox'
import SignatureLuxeInsert from './SignatureLuxeInsert'
import styles from './SignatureJeilOfficial.module.css'

// 제일풍경채 광주 포에듀 공식 홈페이지(jeil-foredu.co.kr) 메인 구성을 따른 일반 스크롤 화면.
//   메인 비주얼 → COMPLEX PLAN(단지설계) → PREMIUM 6 → 광주가 빠르게 변할지도(탄벌지구 도시개발사업) →
//   EXCLUSIVE OFFER → BRAND INFO → (공식 서브메뉴 내용) 단지·세대 안내 탭 → 오시는 길·방문예약 → 푸터.
//   공식 메인의 분양일정·GRAND OPEN 등 날짜성 내용은 2026-11-24 요청으로 제외.
// 콘텐츠는 site.signature.jeil 데이터에서 받고, 상담 폼은 다른 현장과 같은 /api/sms 전송.
// 사용 현장: jeil-gwangju-foredu (page.jsx의 sig.jeil 분기, 앞에 SignatureBandIntro),
//   cheongna-arkone-prugio-5(같은 디자인에 아크원 콘텐츠 — 아래 선택 항목 사용).
// 다른 현장용 선택 항목(없으면 제일 포에듀 기본값 그대로):
//   J.theme(색 변수 덮어쓰기: --slate·--ink·--leaf 등), J.scrollTarget(히어로 SCROLL DOWN 이동 섹션), J.copyBlock(저작권 줄 블록명),
//   brandLogo.alt/footerWidth/footerHeight, premium.num(숫자 이미지 대신 글자), city.mapLabel·wideMap 생략, offer item.icon 생략,
//   brand.stats/prizes/source 생략, 섹션(complexPlan·premium·city·offer·brand·plans) 자체 생략,
//   plans.tabCols·tabColsMobile — 탭이 많을 때 한 줄 탭 수(사용: sihwa-mtv-prugio-the-ocean),
//   plans.groups — 평면도를 상품별 묶음({ label, en?, desc, tabs, tabCols?, tabColsMobile? })으로
//     (plans.groupStyle: 'card' — 묶음 버튼을 좌우 카드형 세그먼트로, 사용: hangang-prugio-riverfront)(plans.tabs 대신, 사용: cheongna-arkone-prugio-5),
//   J.sales — 오피스텔·상가 등 상품별 분양안내 카드(세대안내 다음, 사용: cheongna-arkone-prugio-5),
//   J.luxeBlocks — 신분평 에피트 더웨이시티(luxe 화면)의 브랜드 컨셉·패러다임·사업개요를 히어로 바로 다음에,
//     입지(location)는 city 자리에 끼워 넣음(SignatureLuxeInsert, 형식은 luxe.* 와 동일 + palette),
//     premium 대신 luxeBlocks.premium을 주면 신분평 PREMIUM 카드형(사용: hyangnam-grove-switzen)
//   hero.align: 'left' — 히어로 문구를 PC(1024px 이상)에서 화면 왼쪽 세로 가운데로(모바일·태블릿은 가운데 정렬), hero.script — 문구 위 필기체 로고 이미지
//     { src, alt, width, height }, hero.block 생략 가능, hero.open.words — 아래 원에 날짜 대신 굵은 단어 줄(예: ['GRAND', 'OPEN'])
//     (사용: hangang-prugio-riverfront)
//   J.popup.noToday — '오늘 하루동안 보지 않기' 숨김, J.popup.width — 숫자(px) 또는 CSS 값(예: 'min(600px, 70vh)'),
//     J.popup.edge — 모바일 화면 좌우 여백 합(px, 기본 40)(사용: hangang-prugio-riverfront)
//   brandLogo.white/color 생략 — 헤더 오른쪽 시공사 마크(와 구분선)를 숨김, J.logoHeight { mobile, pc } — 헤더 로고 높이(px, 기본 18·24)
//     (두 줄 워드마크 로고용, 사용: namseong-hernity-2)
//   J.navCenter — PC 헤더 메뉴를 화면 가운데 정렬(로고 왼쪽·전화번호 오른쪽 고정)(사용: namseong-hernity-2)
//   J.popup.noBorder — 팝업 이미지의 흰 테두리를 없애고 그만큼 이미지를 키움(닫기 버튼은 유지)(사용: cheonwang-moaelga-treview-2)
//   hero.impact — 광고형 히어로: { lines: [{ text, accent? }] } 큰 굵은 제목(줄별 강조색),
//     hero.strip — 히어로 바로 아래 핵심 조건 띠 [{ icon?, small, strong }](사용: cheonwang-moaelga-treview-2)

function Lines({ text }) {
  const parts = String(text).split('\n')
  return parts.map((p, i) => (
    <Fragment key={i}>
      {p}
      {i < parts.length - 1 && <br />}
    </Fragment>
  ))
}

function useReveal(rootRef) {
  useEffect(() => {
    const root = rootRef.current
    if (!root) return
    const els = root.querySelectorAll(`.${styles.reveal}`)
    if (!('IntersectionObserver' in window)) { els.forEach((el) => el.classList.add(styles.in)); return }
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add(styles.in); io.unobserve(e.target) } })
    }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' })
    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [rootRef])
}

const PHONE_ICON = (
  <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path fill="currentColor" d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1A17 17 0 0 1 3 4c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.3 0 .7-.2 1l-2.3 2.2Z" /></svg>
)
const ZOOM_ICON = (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
    <circle cx="11" cy="11" r="7" /><path d="m21 21-4.3-4.3M11 8v6M8 11h6" />
  </svg>
)

function VisitForm({ site, form, idPrefix, onSuccess }) {
  const utmSource = useUtmSource() ?? '직접유입'
  const resolvedAdminPhones = site.adminPhonesByUtm?.[utmSource] ?? site.adminPhones
  const [submitting, setSubmitting] = useState(false)
  const [showPrivacy, setShowPrivacy] = useState(false)
  // site.blockPastVisitDate — 방문희망일에서 오늘(한국 시간) 이전 날짜 선택 불가. 예: cheongna-arkone-prugio-5
  const minDate = useVisitDateMin(!!site.blockPastVisitDate)

  const handleSubmit = async (e) => {
    e.preventDefault()
    const el = e.currentTarget
    const fd = new FormData(el)
    if (site.blockPastVisitDate && rejectPastVisitDate(fd.get('visit_date')?.toString())) return
    if (fd.get('privacy_agree') !== 'on') { alert('개인정보 수집 및 이용에 동의해 주세요.'); return }
    setSubmitting(true)
    try {
      const res = await fetch('/api/sms', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: fd.get('name')?.toString().trim() ?? '',
          phone: fd.get('phone')?.toString().replace(/[^0-9]/g, '').replace(/^(\d{3})(\d{3,4})(\d{4})$/, '$1-$2-$3') ?? '',
          visit_date: fd.get('visit_date')?.toString() ?? '',
          visit_time: fd.get('visit_time')?.toString() ?? '',
          privacy_agree: true,
          // form.productOptions(관심상품)가 있으면 '희망서비스'에 붙여 보냄 — 예) "견본주택 방문예약 / 오피스텔"
          serviceType: [fd.get('service'), fd.get('product')].filter(Boolean).join(' / '),
          ageRange: fd.get('age')?.toString() ?? '',
          projectName: site.projectName,
          adminPhones: resolvedAdminPhones,
          adminPhoneNames: site.adminPhoneNames,
          smsMediaLabel: site.smsMediaLabel,
          sheetId: site.sheetId,
          sheetTab: site.sheetTab,
          utmSource,
          showUtmInSms: site.showUtmInSms,
          slug: site.slug,
        }),
      })
      const data = await res.json()
      if (data.success) {
        el.reset()
        if (onSuccess) onSuccess()
        else alert('방문예약이 접수되었습니다. 확인 후 연락드리겠습니다.')
      } else {
        alert(data.message ?? '오류가 발생했습니다. 다시 시도해주세요.')
      }
    } catch {
      alert('전송에 실패했습니다. 네트워크 상태를 확인해 주세요.')
    } finally {
      setSubmitting(false)
    }
  }

  const id = (n) => `${idPrefix}-${n}`
  return (
    <form className={styles.form} onSubmit={handleSubmit}>
      <p className={styles.formEyebrow}>VISIT RESERVATION</p>
      <h3 className={styles.formTitle}>{form.title}</h3>
      <p className={styles.formDesc}>{form.desc}</p>
      <div className={styles.fields}>
        <label className={styles.field} htmlFor={id('name')}>
          <span>성명</span>
          <input id={id('name')} name="name" required placeholder="이름을 입력해 주세요" autoComplete="name" />
        </label>
        <label className={styles.field} htmlFor={id('phone')}>
          <span>연락처</span>
          <input id={id('phone')} name="phone" required inputMode="numeric" placeholder="010-0000-0000" autoComplete="tel" pattern="[0-9\- ]{10,13}" />
        </label>
        <div className={cn(styles.field, styles.fieldFull)}>
          <span>관심서비스</span>
          <div className={styles.choices}>
            {form.serviceOptions.map((o, i) => (
              <label key={o} className={styles.choice}>
                <input type="radio" name="service" value={o} defaultChecked={i === 0} />
                <i>{o}</i>
              </label>
            ))}
          </div>
        </div>
        {form.productOptions && (
          <div className={cn(styles.field, styles.fieldFull)}>
            <span>관심상품</span>
            <div className={cn(styles.choices, styles.choices3)}>
              {form.productOptions.map((o, i) => (
                <label key={o} className={styles.choice}>
                  <input type="radio" name="product" value={o} defaultChecked={i === 0} />
                  <i>{o}</i>
                </label>
              ))}
            </div>
          </div>
        )}
        <label className={styles.field} htmlFor={id('date')}>
          <span>방문희망일</span>
          <input id={id('date')} name="visit_date" type="date" min={minDate} />
        </label>
        <label className={styles.field} htmlFor={id('time')}>
          <span>방문희망시간</span>
          <select id={id('time')} name="visit_time" defaultValue="">
            <option value="" disabled>시간 선택</option>
            {site.visitTimeOptions.map((t) => (<option key={t} value={t}>{t}</option>))}
          </select>
        </label>
        <label className={cn(styles.field, styles.fieldFull)} htmlFor={id('age')}>
          <span>연령대</span>
          <select id={id('age')} name="age" defaultValue="">
            <option value="" disabled>연령대 선택</option>
            {form.ageOptions.map((a) => (<option key={a} value={a}>{a}</option>))}
          </select>
        </label>
      </div>
      <div className={styles.agreeRow}>
        <label className={styles.agree}>
          <input type="checkbox" name="privacy_agree" />
          <span>개인정보 수집 및 이용에 동의합니다.</span>
        </label>
        <button type="button" className={styles.privacyBtn} onClick={() => setShowPrivacy((v) => !v)} aria-expanded={showPrivacy}>{showPrivacy ? '닫기' : '전문보기'}</button>
      </div>
      {showPrivacy && <div className={styles.privacy}>{site.privacyText}</div>}
      <button type="submit" className={styles.submit} disabled={submitting}>{submitting ? '접수 중…' : form.submitLabel}</button>
    </form>
  )
}

// 단지·세대 안내 탭(누르면 확대)
// cols/colsMobile — 탭이 많을 때 PC·모바일 한 줄 탭 수(없으면 PC 탭 수만큼 한 줄, 모바일 3개). 예: sihwa-mtv-prugio-the-ocean 8·4
function TabGallery({ tabs, onZoom, cols, colsMobile }) {
  const [active, setActive] = useState(0)
  const img = tabs[active].image
  return (
    <div className={styles.gallery}>
      <div className={styles.tabs} role="tablist" style={{ '--tab-cols': cols ?? tabs.length, ...(colsMobile && { '--tab-cols-m': colsMobile }) }}>
        {tabs.map((t, i) => (
          <button key={t.label} type="button" role="tab" aria-selected={i === active} className={cn(styles.tab, i === active && styles.tabOn)} onClick={() => setActive(i)}>
            {t.label}
          </button>
        ))}
      </div>
      {tabs[active].info && <p className={styles.tabInfo}><Lines text={tabs[active].info} /></p>}
      <button type="button" className={cn(styles.galleryImg, tabs[active].narrow && styles.galleryNarrow)} onClick={() => onZoom(img)} aria-label={`${img.alt} 크게 보기`}>
        <Image key={img.src} src={img.src} alt={img.alt} width={img.width} height={img.height} sizes="(max-width: 1023px) 100vw, 1100px" />
        <span className={styles.zoomIcon}>{ZOOM_ICON}</span>
      </button>
    </div>
  )
}

// plans.groups — 상품(아파트·오피스텔·상가)별로 평면도 탭 묶음을 나눔. 위 버튼으로 상품을 고르고 아래는 TabGallery 그대로
function PlanGroups({ groups, onZoom, variant }) {
  const [g, setG] = useState(0)
  return (
    <>
      <div className={cn(styles.planGroups, variant === 'card' && styles.planGroupsCard)} role="tablist" aria-label="상품 선택">
        {groups.map((gr, i) => (
          <button key={gr.label} type="button" role="tab" aria-selected={i === g} className={cn(styles.planGroup, i === g && styles.planGroupOn)} onClick={() => setG(i)}>
            {gr.en && <small>{gr.en}</small>}
            <span>{gr.label}</span>
          </button>
        ))}
      </div>
      {groups[g].desc && <p className={styles.planGroupDesc}><Lines text={groups[g].desc} /></p>}
      <TabGallery key={g} tabs={groups[g].tabs} onZoom={onZoom} cols={groups[g].tabCols} colsMobile={groups[g].tabColsMobile} />
    </>
  )
}

// 원형 장식 — 바깥 금색 호(천천히 회전) + 회전 문구 링
function CircleDeco({ text, id }) {
  return (
    <>
      <svg className={styles.arc} viewBox="0 0 100 100" aria-hidden="true">
        <defs>
          <linearGradient id={`${id}-g`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#e9e2a4" stopOpacity="0" />
            <stop offset="1" stopColor="#e9e2a4" />
          </linearGradient>
        </defs>
        <circle cx="50" cy="50" r="48.5" fill="none" stroke={`url(#${id}-g)`} strokeWidth="0.9" strokeDasharray="110 195" strokeLinecap="round" />
      </svg>
      <svg className={styles.ring} viewBox="0 0 100 100" aria-hidden="true">
        <defs><path id={id} d="M50,50 m-42,0 a42,42 0 1,1 84,0 a42,42 0 1,1 -84,0" /></defs>
        <text fontSize="6.6" fill="currentColor"><textPath href={`#${id}`} textLength="263.9" lengthAdjust="spacing">{text}</textPath></text>
      </svg>
    </>
  )
}

// holdForIntro — 인트로(SignatureBandIntro)가 앞에 뜰 때, 끝 신호(circleintro:end) 뒤에 진입 팝업을 연다
// hero.strip 의 icon 값 → 선 아이콘(32×32)
const STRIP_ICONS = {
  price: 'M4 28h24M7 28V9l9-5v24M16 12l9 4v12M10.5 12.5h2M10.5 17h2M10.5 21.5h2M19.5 18.5h2M19.5 23h2',
  key: 'M20 4a8 8 0 1 1-6.9 12L5 24v4h5v-3h3v-3h3l2.3-2.3M23 9.5a.8.8 0 1 1-1.6 0a.8.8 0 1 1 1.6 0',
  pin: 'M16 29s9.5-9.2 9.5-16a9.5 9.5 0 0 0-19 0c0 6.8 9.5 16 9.5 16zM12 13l3 3l5.5-5.5',
  wine: 'M10 3h12c1.5 7.5-.5 14-6 14S8.5 10.5 10 3zM16 17v11M10.5 28.5h11M9 10h14',
};

export default function SignatureJeilOfficial({ site, holdForIntro = false }) {
  const J = site.jeil
  const footer = site.footer
  const utmSource = useUtmSource() ?? '직접유입'
  const telNumber = site.telNumberByUtm?.[utmSource] ?? site.telNumber
  const telHref = `tel:${telNumber.replace(/[^0-9]/g, '')}`
  const telDots = telNumber.replace(/-/g, '.')

  const rootRef = useRef(null)
  const formDialogRef = useRef(null)
  const popupDialogRef = useRef(null)
  const chainPopupRef = useRef(false)
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [zoom, setZoom] = useState(null)
  const [popupIdx, setPopupIdx] = useState(0)
  const popupTrackRef = useRef(null)
  const POPUP_HIDE_KEY = `popupHide:${site.slug}`

  useReveal(rootRef)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    // 다이렉트 링크(#앵커, 예: 관심고객 링크 #contact)로 들어오면 진입 팝업을 띄우지 않음 — 다른 템플릿과 동일
    if (!J.popup || isDirectLink()) return
    try { if (Number(localStorage.getItem(POPUP_HIDE_KEY)) > Date.now()) return } catch {}
    let t
    const schedule = () => {
      t = setTimeout(() => {
        // J.popup.formFirst — 방문예약상담 폼을 먼저 띄우고, 폼을 닫으면(신청 완료 포함) 이미지 팝업으로 이어짐(onFormClose)
        if (J.popup.formFirst) {
          const f = formDialogRef.current
          if (f && !f.open) { chainPopupRef.current = true; f.showModal() }
          return
        }
        const d = popupDialogRef.current; if (d && !d.open) d.showModal()
      }, holdForIntro ? 500 : (J.popup.delayMs ?? 1000))
    }
    if (holdForIntro && !window.__circleIntroEnded) window.addEventListener('circleintro:end', schedule, { once: true })
    else schedule()
    return () => { clearTimeout(t); window.removeEventListener('circleintro:end', schedule) }
  }, [J.popup, holdForIntro])

  const openForm = () => {
    popupDialogRef.current?.close()
    const d = formDialogRef.current
    if (d && !d.open) d.showModal()
    setMenuOpen(false)
  }
  const closeForm = () => formDialogRef.current?.close()
  // 진입 순서 폼 → 이미지 팝업(formFirst): 첫 진입 때 한 번만 이어 띄움. 이미지 클릭으로 다시 연 폼을 닫을 때는 이어지지 않음
  const onFormClose = () => {
    if (!chainPopupRef.current) return
    chainPopupRef.current = false
    const d = popupDialogRef.current
    if (d && !d.open) d.showModal()
  }
  const closePopup = () => popupDialogRef.current?.close()
  // 팝업 이미지 클릭 — 이미지에 X가 그려져 있으면(im.closeArea: 이미지 기준 비율 { x, y, w, h }) 그 자리를 누를 때 팝업 닫기, 나머지는 방문예약 폼
  const onPopupImgClick = (e, im) => {
    const img = e.currentTarget.querySelector('img')
    if (im.closeArea && img) {
      const r = img.getBoundingClientRect()
      const x = (e.clientX - r.left) / r.width
      const y = (e.clientY - r.top) / r.height
      const a = im.closeArea
      if (x >= a.x && x <= a.x + a.w && y >= a.y && y <= a.y + a.h) { closePopup(); return }
    }
    openForm()
  }

  // '오늘 하루동안 보지 않기' — 이 브라우저에서만 24시간 숨김(저장 실패 시 그냥 닫기만)
  const closePopupToday = () => {
    try { localStorage.setItem(POPUP_HIDE_KEY, String(Date.now() + 24 * 60 * 60 * 1000)) } catch {}
    closePopup()
  }
  // 화살표로 넘길 때는 번호를 바로 바꾸고, 스크롤이 지나가는 동안의 중간 번호(4→1 때 3·2 깜빡임)는 무시.
  // 손가락으로 넘길 때는 스크롤이 멈춘 뒤에 번호를 맞춤
  const popupScrollTimer = useRef(null)
  const onPopupScroll = (e) => {
    const el = e.currentTarget
    clearTimeout(popupScrollTimer.current)
    popupScrollTimer.current = setTimeout(() => {
      setPopupIdx(Math.round(el.scrollLeft / el.clientWidth))
    }, 120)
  }
  const movePopup = (dir) => {
    const el = popupTrackRef.current
    if (!el) return
    const n = J.popup.images.length
    const next = (popupIdx + dir + n) % n
    setPopupIdx(next)
    el.scrollTo({ left: next * el.clientWidth, behavior: 'smooth' })
  }
  const go = (id) => (e) => {
    e.preventDefault()
    setMenuOpen(false)
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  const { logo, brandLogo, hero, complexPlan: cp, premium, city, offer, brand, plans, contact } = J
  const solid = scrolled || menuOpen

  return (
    <div ref={rootRef} className={styles.page} style={{ ...J.theme, ...(J.logoHeight && { '--logo-h': `${J.logoHeight.mobile}px`, '--logo-h-pc': `${J.logoHeight.pc}px` }) }}>
      <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Jost:wght@200;300;400&family=Nanum+Myeongjo:wght@400;700&display=swap" precedence="default" />
      <link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/static/pretendard.min.css" precedence="default" />

      {/* HEADER — 히어로 위에서는 투명(흰 글씨), 스크롤하면 흰 배경(공식 홈페이지와 같은 구성: 로고 · 메뉴 · 전화번호 | 풍경채) */}
      <header className={cn(styles.header, solid && styles.headerSolid, J.headerCta && styles.withCta, J.navCenter && styles.navCenter)}>
        <div className={styles.headerInner}>
          <a href="#hero" onClick={go('hero')} className={styles.logo} aria-label={`${site.projectName} 처음으로`}>
            <img className={styles.logoLight} src={logo.light.src} alt={logo.light.alt} width={logo.light.width} height={logo.light.height} />
            <img className={styles.logoDark} src={logo.dark.src} alt="" width={logo.dark.width} height={logo.dark.height} aria-hidden="true" />
          </a>
          <nav className={styles.gnb} aria-label="주요 메뉴">
            {J.nav.map((n) => (<a key={n.id} href={`#${n.id}`} onClick={go(n.id)}>{n.label}</a>))}
          </nav>
          <div className={styles.headerRight}>
            <a className={styles.headerTel} href={telHref}>{PHONE_ICON}<b>{telDots}</b></a>
            {/* J.headerCta — 헤더 방문예약 버튼(누르면 방문예약 폼) */}
            {J.headerCta && <button type="button" className={styles.headerCta} onClick={openForm}>{J.headerCta}</button>}
            {brandLogo.white && (
              <>
                <i className={styles.headerBar} aria-hidden="true" />
                <span className={styles.brandMark}>
                  <img className={styles.logoLight} src={brandLogo.white} alt={brandLogo.alt ?? '풍경채'} width={68} height={40} />
                  <img className={styles.logoDark} src={brandLogo.color} alt="" width={68} height={40} aria-hidden="true" />
                </span>
              </>
            )}
            <a className={styles.mTel} href={telHref} aria-label={`전화 ${telNumber}`}>{PHONE_ICON}</a>
            <button type="button" className={cn(styles.burger, menuOpen && styles.burgerOpen)} onClick={() => setMenuOpen((v) => !v)} aria-label="전체 메뉴" aria-expanded={menuOpen}>
              <i /><i /><i />
            </button>
          </div>
        </div>
        {menuOpen && (
          <nav className={styles.mMenu} aria-label="전체 메뉴">
            {J.nav.map((n) => (<a key={n.id} href={`#${n.id}`} onClick={go(n.id)}>{n.label}</a>))}
            <button type="button" onClick={openForm}>방문예약 신청</button>
          </nav>
        )}
      </header>

      <main>
        {/* 1. 메인 비주얼 */}
        <section id="hero" className={styles.hero}>
          <picture className={styles.heroPic} style={hero.bgPosition ? { '--hero-pos': hero.bgPosition } : undefined}>
            <source media="(max-width: 1023px) and (orientation: portrait)" srcSet={hero.bgMobile} />
            <img src={hero.bg} alt={hero.alt} fetchPriority="high" />
          </picture>
          <div className={styles.heroShade} aria-hidden="true" />
          <div className={cn(styles.heroCopy, hero.align === 'left' && styles.heroCopyLeft, hero.impact && styles.heroImpact)}>
            {hero.script && <img className={styles.heroScript} src={hero.script.src} alt={hero.script.alt} width={hero.script.width} height={hero.script.height} />}
            <p className={styles.heroLead}>{hero.lead}</p>
            <h1 className={styles.heroTitle}>{hero.impact ? hero.impact.lines.map((l) => <span key={l.text} className={l.accent ? styles.heroAccent : undefined}>{l.text}</span>) : hero.title}</h1>
            <p className={styles.heroName}><b>{hero.nameBold}</b> {hero.nameLight}</p>
            {hero.block && <p className={styles.heroBlock}>{hero.block}</p>}
          </div>
          {/* 공식 홈페이지 메인 우측 원형 2개 — 위: 흰 원 '관심고객등록'(누르면 상담 폼), 아래: 오픈 날짜. 둘 다 PUNGKYEONGCHAE 회전 문구 + 금색 호 */}
          <div className={styles.heroCircles}>
            <button type="button" className={cn(styles.heroCircle, styles.heroCircleSolid)} onClick={openForm}>
              <CircleDeco id="jeilRingA" text={hero.ringText} />
              <span className={styles.heroCircleCore}>{hero.registerLabel}</span>
            </button>
            {hero.open && (
              <div className={styles.heroCircle}>
                <CircleDeco id="jeilRingB" text={hero.ringText} />
                <span className={styles.heroCircleCore}>{hero.open.words
                  ? hero.open.words.map((w) => <b key={w} className={styles.heroCircleWord}>{w}</b>)
                  : <><b>{hero.open.date}</b><small>{hero.open.label}</small></>}</span>
              </div>
            )}
          </div>
          <p className={styles.heroNote}>{hero.note}</p>
          <a className={styles.scrollCue} href={`#${J.scrollTarget ?? 'complex-plan'}`} onClick={go(J.scrollTarget ?? 'complex-plan')}><span>SCROLL DOWN</span><i aria-hidden="true" /></a>
        </section>

        {hero.strip && (
          <ul className={styles.heroStrip} aria-label="핵심 조건">
            {hero.strip.map((s) => (<li key={s.strong}>{STRIP_ICONS[s.icon] && <svg viewBox="0 0 32 32" aria-hidden="true"><path d={STRIP_ICONS[s.icon]} /></svg>}<span>{s.small}</span><strong>{s.strong}</strong></li>))}
          </ul>
        )}

        {/* J.luxeBlocks — 신분평 에피트 더웨이시티 구조의 브랜드 컨셉·패러다임·사업개요 */}
        {J.luxeBlocks && <SignatureLuxeInsert blocks={['concept', 'paradigm', 'overview']} data={J.luxeBlocks} onZoom={setZoom} />}

        {/* 2. COMPLEX PLAN — 단지설계 */}
        {cp && (
        <section id="complex-plan" className={styles.cp}>
          <div className={styles.cpAerial}>
            <Image src={cp.aerial.src} alt={cp.aerial.alt} fill sizes="(max-width: 1023px) 100vw, 34vw" />
            <div className={styles.cpVertical} aria-hidden="true">
              <span className={styles.cpVerticalKo}>{cp.verticalKo}</span>
              <span className={styles.cpVerticalEn}>{cp.verticalEn}</span>
            </div>
          </div>
          <div className={styles.cpBody}>
            <div className={cn(styles.cpHead, styles.reveal)}>
              <h2><b>{cp.titleBold}</b> {cp.titleLight}</h2>
              <p><Lines text={cp.desc} /></p>
            </div>
            <div className={styles.cpGrid}>
              {cp.items.map((it, i) => (
                <article key={it.name} className={cn(styles.cpItem, styles[`cpItem${i + 1}`], styles.reveal)}>
                  <div className={styles.cpImg}><Image src={it.img} alt={it.alt} width={it.width} height={it.height} sizes="(max-width: 1023px) 92vw, 30vw" /></div>
                  <small>{it.en}</small>
                  <h3>{it.name}</h3>
                  <p><Lines text={it.desc} /></p>
                </article>
              ))}
            </div>
            <p className={styles.note}>{cp.note}</p>
          </div>
        </section>
        )}

        {/* 3. PREMIUM 6 */}
        {premium && (
        <section id="premium" className={styles.premium}>
          <Image className={styles.bgCover} src={premium.bg} alt="" fill sizes="100vw" aria-hidden="true" />
          <div className={styles.inner}>
            <div className={cn(styles.premiumHead, styles.reveal)}>
              <p>{premium.kicker}</p>
              <h2>{premium.title}{premium.numImg ? <img src={premium.numImg} alt="6" width={50} height={95} /> : premium.num && <span className={styles.premiumNum}>{premium.num}</span>}</h2>
            </div>
            <ol className={styles.premiumList}>
              {premium.cards.map((c) => (
                <li key={c.num} className={styles.reveal}>
                  <div className={styles.premiumImg}><Image src={c.img} alt={c.alt} width={202} height={202} sizes="(max-width: 767px) 44vw, 202px" /></div>
                  <small>{c.small}</small>
                  <h3>{c.title}</h3>
                  <p><Lines text={c.desc} /></p>
                  <em>{c.num}</em>
                </li>
              ))}
            </ol>
            <p className={cn(styles.note, styles.noteLight)}>{premium.note}</p>
          </div>
        </section>
        )}

        {/* premium이 없고 J.luxeBlocks.premium이 있으면 신분평 구조의 PREMIUM 카드(사용: hyangnam-grove-switzen) */}
        {!premium && J.luxeBlocks?.premium && <SignatureLuxeInsert blocks={['premium']} data={J.luxeBlocks} onZoom={setZoom} />}

        {/* 4. 광주가 빠르게 변할지도 — 탄벌지구 도시개발사업 */}
        {city && (
        <section id="location" className={styles.city}>
          <div className={cn(styles.inner, styles.cityInner)}>
            <div className={styles.cityLeft}>
              <div className={styles.cityTop}>
                <div>
                  <h2 className={styles.reveal}><b>{city.titleBold1}</b>{city.titleLight}<br /><b>{city.titleBold2}</b></h2>
                  <i className={styles.cityRule} aria-hidden="true" />
                  <p className={cn(styles.citySub, styles.reveal)}>{city.sub}<br /><b>{city.subBold}</b></p>
                </div>
                <div className={cn(styles.cityWhat, styles.reveal)}>
                  <h3>{city.what.title}</h3>
                  {city.what.desc.split('\n\n').map((para) => (<p key={para}><Lines text={para} /></p>))}
                </div>
              </div>
              <ul className={styles.cityCards}>
                {city.cards.map((c) => (
                  <li key={c.title} className={styles.reveal}>
                    <Image src={c.img} alt={c.alt} width={260} height={109} sizes="(max-width: 767px) 92vw, 260px" />
                    <h3>{c.title}</h3>
                    <p><Lines text={c.desc} /></p>
                  </li>
                ))}
              </ul>
            </div>
            <div className={styles.cityRight}>
              <button type="button" className={cn(styles.cityMap, styles.reveal)} onClick={() => setZoom(city.map)} aria-label={`${city.mapLabel ?? '탄벌지구 토지이용계획도'} 크게 보기`}>
                <Image src={city.map.src} alt={city.map.alt} width={city.map.width} height={city.map.height} sizes="(max-width: 1023px) 92vw, 520px" />
                <span className={styles.zoomIcon}>{ZOOM_ICON}</span>
              </button>
              {city.wideMap && <button type="button" className={styles.wideMapBtn} onClick={() => setZoom(city.wideMap)}>{city.wideMapLabel ?? '광역 위치도 크게 보기'} <span aria-hidden="true">+</span></button>}
            </div>
          </div>
          <div className={styles.inner}>
            <ul className={styles.cityNotes}>
              {city.notes.map((n) => (<li key={n}>{n}</li>))}
            </ul>
          </div>
        </section>
        )}

        {/* city가 없고 J.luxeBlocks.location이 있으면 신분평 구조의 입지 섹션 */}
        {!city && J.luxeBlocks?.location && <SignatureLuxeInsert blocks={['location']} data={J.luxeBlocks} onZoom={setZoom} />}

        {/* 5. EXCLUSIVE OFFER */}
        {offer && (
        <section id="offer" className={styles.offer}>
          <Image className={styles.bgCover} src={offer.bg} alt="" fill sizes="100vw" aria-hidden="true" />
          <div className={styles.inner}>
            <div className={cn(styles.offerHead, styles.reveal)}>
              <h2>{offer.title}</h2>
              <p>{offer.sub}</p>
            </div>
            <ul className={styles.offerList}>
              {offer.items.map((o) => (
                <li key={o.strong} className={styles.reveal}>
                  {o.icon && <img src={o.icon} alt="" width={56} height={56} aria-hidden="true" />}
                  <span>{o.small}</span>
                  <strong>{o.strong}</strong>
                  {o.tiny && <small>{o.tiny}</small>}
                </li>
              ))}
            </ul>
            <p className={cn(styles.note, styles.noteLight, styles.center)}>{offer.note}</p>
          </div>
        </section>
        )}

        {/* 6. BRAND INFO */}
        {brand && (
        <section id="brand" className={styles.brand}>
          <Image className={styles.bgCover} src={brand.bg} alt="" fill sizes="100vw" aria-hidden="true" />
          <div className={styles.brandShade} aria-hidden="true" />
          <div className={cn(styles.inner, styles.brandInner)}>
            <div className={cn(styles.brandHead, styles.reveal)}>
              <h2>{brand.title}</h2>
              <p className={styles.brandLead}><Lines text={brand.lead} /></p>
              <p className={styles.brandSince}>{brand.since}</p>
              <p className={styles.brandSlogan}>{brand.slogan}</p>
              <p className={styles.brandDesc}>{brand.desc}</p>
            </div>
            <div className={cn(styles.brandPanel, styles.reveal)}>
              {brand.stats && (
                <ul className={styles.brandStats}>
                  {brand.stats.map((s) => (
                    <li key={s.big + s.label}><b>{s.big}{s.unit && <small>{s.unit}</small>}</b><span>{s.top}</span><em>{s.label}</em></li>
                  ))}
                </ul>
              )}
              {brand.prizes && (
                <ul className={styles.brandPrizes}>
                  {brand.prizes.map((p) => (<li key={p.src}><img src={p.src} alt={p.alt} width={p.width} height={p.height} /></li>))}
                </ul>
              )}
              {brand.source && <p className={styles.brandSource}>{brand.source}</p>}
            </div>
          </div>
        </section>
        )}

        {/* 7. 단지·세대 안내(공식 서브메뉴 내용) */}
        {plans && (
        <section id="plans" className={styles.plans}>
          <div className={styles.inner}>
            <div className={cn(styles.plansHead, styles.reveal)}>
              <p>{plans.eyebrow}</p>
              <h2>{plans.title}</h2>
              <span><Lines text={plans.desc} /></span>
            </div>
            {plans.groups ? <PlanGroups groups={plans.groups} onZoom={setZoom} variant={plans.groupStyle} /> : <TabGallery tabs={plans.tabs} onZoom={setZoom} cols={plans.tabCols} colsMobile={plans.tabColsMobile} />}
            <p className={styles.note}>{plans.note}</p>
          </div>
        </section>
        )}

        {/* 7-1. 오피스텔·상가 분양 안내(J.sales) — 상품별 카드(사진·주요 사양·특징) + 분양문의 버튼 */}
        {J.sales && (
        <section id={J.sales.id ?? 'sales'} className={styles.sales}>
          <div className={styles.inner}>
            <div className={cn(styles.plansHead, styles.reveal)}>
              <p>{J.sales.eyebrow}</p>
              <h2>{J.sales.title}</h2>
              <span><Lines text={J.sales.desc} /></span>
            </div>
            <div className={styles.salesGrid}>
              {J.sales.items.map((it) => (
                <article key={it.name} className={cn(styles.salesCard, styles.reveal)}>
                  <div className={styles.salesImg}>
                    <Image src={it.img} alt={it.alt} fill sizes="(max-width: 1023px) 92vw, 600px" />
                    <span className={styles.salesBadge}>{it.badge}</span>
                  </div>
                  <div className={styles.salesBody}>
                    <small>{it.en}</small>
                    <h3>{it.name}</h3>
                    <p className={styles.salesLead}><Lines text={it.lead} /></p>
                    <dl className={styles.salesSpecs}>
                      {it.specs.map((s) => (<div key={s.label}><dt>{s.label}</dt><dd><Lines text={s.value} /></dd></div>))}
                    </dl>
                    {it.points && (
                      <ul className={styles.salesPoints}>
                        {it.points.map((p) => (<li key={p}>{p}</li>))}
                      </ul>
                    )}
                    <div className={styles.salesCta}>
                      <button type="button" onClick={openForm}>{it.ctaLabel ?? '분양문의'}</button>
                      <a href={telHref}>{PHONE_ICON}<b>{telDots}</b></a>
                    </div>
                  </div>
                </article>
              ))}
            </div>
            {J.sales.note && <p className={styles.note}>{J.sales.note}</p>}
          </div>
        </section>
        )}

        {/* 8. 오시는 길 · 방문예약 */}
        <section id="contact" className={styles.contact}>
          <Image className={styles.bgCover} src={contact.bg} alt="" fill sizes="100vw" aria-hidden="true" />
          <div className={styles.inner}>
            <div className={cn(styles.contactHead, styles.reveal)}>
              <p>CONTACT</p>
              <h2>{contact.title}</h2>
              <span><Lines text={contact.sub} /></span>
            </div>
            <div className={styles.contactGrid}>
              <div className={styles.reveal}>
                <VisitForm site={site} form={contact.form} idPrefix="jeilContact" />
              </div>
              <div className={cn(styles.contactSide, styles.reveal)}>
                <p className={styles.contactScale}>{contact.scale}</p>
                <ul className={styles.places}>
                  {contact.places.map((p) => (<li key={p.label}><strong>{p.label}</strong><span>{p.addr}</span></li>))}
                  <li><strong>상담시간</strong><span>{contact.hours}</span></li>
                </ul>
                <a className={styles.contactTel} href={telHref}>{PHONE_ICON}<b>{telDots}</b></a>
              </div>
            </div>
            {contact.note && <p className={cn(styles.note, styles.noteLight, styles.center)}>{contact.note}</p>}
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer className={styles.footer}>
        <div className={styles.footerInner}>
          <img className={styles.footerLogo} src={brandLogo.footer} alt={brandLogo.alt ?? '풍경채'} width={brandLogo.footerWidth ?? 113} height={brandLogo.footerHeight ?? 65} />
          <div className={styles.footerInfo}>
            <p className={styles.footerLines}>
              {footer.companyLines.flatMap((l) => [
                l.dividerBefore && <i key={`br-${l.label}`} className={styles.footerBreak} aria-hidden="true" />,
                <span key={l.label + l.value}>{l.label} : {l.value}</span>,
              ])}
            </p>
            <ul className={styles.footerDisc}>
              {footer.disclaimers.map((d) => (<li key={d}>{d}</li>))}
            </ul>
            <p className={styles.copy}>COPYRIGHT 2026 {site.projectName} {J.copyBlock ?? '| A5BL |'}. All Rights Reserved.</p>
          </div>
          <div className={styles.footerRight}>
            <p>{footer.agencySlogan}</p>
            <a href={telHref} className={styles.footerTel}><small>문의</small>{telDots}</a>
          </div>
        </div>
      </footer>

      <a className={cn(styles.top, scrolled && styles.topShow)} href="#hero" onClick={go('hero')} aria-label="맨 위로"><i aria-hidden="true" /></a>

      <div className={styles.mBar}>
        <a href={telHref} className={styles.mBarTel}>{PHONE_ICON}전화상담</a>
        <button type="button" className={styles.mBarReg} onClick={openForm}>방문예약 신청 <span aria-hidden="true">→</span></button>
      </div>

      {J.popup && (
        <dialog ref={popupDialogRef} className={cn(styles.dialog, styles.popupDialog)} onClick={(e) => { if (e.target === popupDialogRef.current) closePopup() }}>
          {/* 공식 홈페이지 팝업 디자인 — 위 '팝업닫기 X', 흰 테두리 이미지(PC 가로 나란히 / 모바일 넘겨 보기),
              아래 '오늘 하루동안 보지 않기' + 모바일 페이지 표시(‹ 1 | 4 ›). 이미지를 누르면 방문예약 폼 */}
          {/* J.popup.frameless — 이미지에 X가 그려진 팝업: 흰 테두리·'팝업닫기 X' 없이 이미지만(이미지 속 X가 닫기, closeArea) */}
          <div className={cn(styles.popupBody, J.popup.frameless && styles.popupFrameless, J.popup.noBorder && styles.popupNoBorder)} style={{ '--pop-n': J.popup.images.length, ...(J.popup.width && { '--pop-w': typeof J.popup.width === 'number' ? `${J.popup.width}px` : J.popup.width }), ...(J.popup.edge && { '--pop-edge': `${J.popup.edge}px` }) }}>
            {!J.popup.frameless && <button type="button" className={styles.popupCloseTop} onClick={closePopup}>팝업닫기 X</button>}
            <div ref={popupTrackRef} className={styles.popupTrack} onScroll={onPopupScroll}>
              {J.popup.images.map((im) => (
                <button key={im.src} type="button" className={styles.popupImgBtn} onClick={(e) => onPopupImgClick(e, im)} aria-label={`${im.alt.split(' — ')[0]} · 방문예약 신청하기`}>
                  <Image src={im.src} alt={im.alt} width={im.width} height={im.height} sizes="(max-width: 1023px) 86vw, 330px" />
                </button>
              ))}
            </div>
            {(!J.popup.noToday || J.popup.images.length > 1) && (
            <div className={styles.popupBottom}>
              {!J.popup.noToday && (
              <label className={styles.popupToday}>
                <input type="checkbox" onChange={(e) => { if (e.target.checked) closePopupToday() }} />
                <span>오늘 하루동안 보지 않기</span>
              </label>
              )}
              {J.popup.images.length > 1 && (
                <div className={styles.popupPager}>
                  <button type="button" onClick={() => movePopup(-1)} aria-label="이전 팝업">‹</button>
                  <span><b>{popupIdx + 1}</b><i aria-hidden="true" />{J.popup.images.length}</span>
                  <button type="button" onClick={() => movePopup(1)} aria-label="다음 팝업">›</button>
                </div>
              )}
            </div>
            )}
          </div>
        </dialog>
      )}

      <dialog ref={formDialogRef} className={styles.dialog} onClose={onFormClose} onClick={(e) => { if (e.target === formDialogRef.current) closeForm() }}>
        <div className={cn(styles.dialogBody, J.popup?.formFirst && styles.dialogCompact)}>
          <button type="button" className={styles.dialogClose} onClick={closeForm} aria-label="닫기">✕</button>
          <VisitForm site={site} form={contact.form} idPrefix="jeilPopup" onSuccess={() => { closeForm(); alert('방문예약이 접수되었습니다. 확인 후 연락드리겠습니다.') }} />
        </div>
      </dialog>

      <SignatureLightbox image={zoom} onClose={() => setZoom(null)} tapZoom />
    </div>
  )
}
