'use client'

import { useEffect, useRef, useState } from 'react'
import Image from 'next/image'
import { useUtmSource } from '../../lib/useUtmSource'
import { cn } from '../../lib/utils'
import { isDirectLink } from '../../lib/directLink'
import ArkoneApplyForm from './ArkoneApplyForm'
import styles from './SignatureArkoneOfficial.module.css'

// 청라 아크원 푸르지오 공식 홈페이지(arkone-prugio.com, 2026-11-22 확인) 메인을 따라 만든 일반 스크롤 화면.
// 공식 메인의 섹션 순서(HERO → 아크원이란 → OVERVIEW → LOCATION → LIFESTYLE → PREMIUM → BRAND → CONTACT → 푸터)와
// 이미지·문구·브랜드 컬러(token.css)·폰트(SUIT / Eulyoo1945 / Aboreto)를 그대로 쓰고,
// 공식의 인트로 애니메이션·fullpage 스크롤·홍보영상(유튜브 목록) 섹션은 뺌.
// 관심고객등록은 외부 링크 대신 우리 방문예약 폼(ArkoneApplyForm)으로 접수(문자·시트 연동).
// 사용 현장: cheongna-arkone-prugio-4, cheongna-arkone-prugio-4-2 (signature.arkoneOfficial: true)

const A = (name) => `/apt/cheongna-arkone-prugio-4/${name}`

const NAV = [
  { id: 'overview', label: '사업개요' },
  { id: 'location', label: '입지환경' },
  { id: 'lifestyle', label: '라이프스타일' },
  { id: 'premium', label: '프리미엄' },
  { id: 'brand', label: '브랜드' },
  { id: 'contact', label: '관심고객등록' },
]

const STATS = [
  { label: '건축면적', pre: '약', value: '12,278', unit: '㎡' },
  { label: '연면적', pre: '약', value: '424,558', unit: '㎡' },
  { label: '주차대수', value: '3,124', unit: '대' },
  { label: '세대수', value: '1,855', unit: '세대' },
]

// 공식 메인 LIFESTYLE 6개 항목 원문
const LIFESTYLE = [
  { title: '서울과 하나되는 교통 네트워크', desc: ['강남, 강북을 잇는 국제업무단지역(예정), 청라국제도시역', '경인고속국도 지하화(예정)로 서울을 더 빠르게!'] },
  { title: '청라국제업무단지 대표 브랜드타운', desc: ['청라의 새로운 주거중심, 청라국제업무단지를 대표하는', '푸르지오 브랜드타운의 완성'] },
  { title: '오션·시티뷰 조망 특화', desc: ['오션·시티뷰를 동시에 누리는', 'LDK 3면 개방(일부 가구) or 거실 2면 개방(일부 가구)'] },
  { title: '단지 앞 안전한 통학길의 교육 프리미엄', desc: ['도보 약 5분 초교 신설(예정), 중교 신설(계획)', '도보거리 경연초·중교, 청라달튼외국인학교'] },
  { title: '완벽해지는 청라의 트렌디한 생활특권', desc: ["하나드림타운, 돔구장 & 스타필드 청라('28년 개장 예정)", "서울아산청라병원('29년 예정), 코스트코 청라", "영상문화복합단지('31년 계획), 인천로봇랜드(예정) 등"] },
  { title: '높은 희소가치와 합리적 분양가', desc: ['청라가 기다려온 신규공급', '2017년 이후 약 10년 만의 분양가 상한제 공급 아파트'], note: '※ 500세대 이상 대단지 기준' },
]

// "더 가까워지는 서울!" 노선 — 예전엔 공식 사이트 노선 이미지(lifestyle-route-img-1~3.webp) 3장만 세로로
// 놓여 있어 글자가 흐리고 허전했음 → 이미지 속 문구 그대로 HTML 카드로 재구성
const ROUTES = [
  { catch: '서울 최대 R&D 마곡업무지구를 한 번에!', from: '청라국제\n도시역', to: '마곡\n나루역', icon: 'train', line: '공항철도·9호선 직결', status: '계획' },
  { catch: '강남권역도 환승 없이 한 번에!', from: '국제업무\n단지역', to: '강남\n구청역', icon: 'train', line: '7호선 청라연장선', status: '예정' },
  { catch: '여의도를 더 빠르게!', from: '남청라IC', to: '여의도', icon: 'car', line: '경인고속국도 지하화 & 신월여의지하도로', status: '예정' },
]

function RouteIcon({ type }) {
  return type === 'car' ? (
    <svg viewBox="0 0 48 24" width="44" height="22" aria-hidden="true"><path fill="currentColor" d="M8 10.5 12.2 4.6A4 4 0 0 1 15.5 3h14.3a4 4 0 0 1 3.1 1.5l4.6 5.7 5.1 1.1A3 3 0 0 1 45 14.2V18a1 1 0 0 1-1 1h-3a4.5 4.5 0 0 0-9 0H17a4.5 4.5 0 0 0-9 0H5a2 2 0 0 1-2-2v-3.4a3 3 0 0 1 2.3-2.9Zm6.6-.5h8.4V5.5h-5.3a2 2 0 0 0-1.7.9Zm11.4 0h8.6l-2.6-3.6a2 2 0 0 0-1.6-.9H26ZM12.5 22a3 3 0 1 1 0-6 3 3 0 0 1 0 6Zm24 0a3 3 0 1 1 0-6 3 3 0 0 1 0 6Z" /></svg>
  ) : (
    <svg viewBox="0 0 48 24" width="44" height="22" aria-hidden="true"><path fill="currentColor" d="M6 4a3 3 0 0 1 3-3h24c6.6 0 12 5.4 12 12v4a3 3 0 0 1-3 3H9a3 3 0 0 1-3-3Zm4 1v6h7V5Zm10 0v6h7V5Zm10 0v6h6.4A9 9 0 0 0 33 5ZM3 22.5h43v1.5H3Z" /></svg>
  )
}

const PREMIUM = [
  { src: 'premium-visual-img-01.webp', title: '오션·시티뷰를 품은 거실', desc: '탁 트인 개방감 위로 펼쳐지는 청라의 풍경' },
  { src: 'premium-visual-img-02.webp', title: '머무는 순간이 특별한 침실', desc: '하루의 끝을 편안하게 감싸는 프라이빗 공간' },
  { src: 'premium-visual-img-03.webp', title: '빛과 바람이 머무는 라이프', desc: '정상을 넘어, 새로운 라이프스타일의 기준' },
]

const BRAND = [
  { src: 'brand-img-01.webp', title: '가장 나에 가까운 본연의 모습', desc: '지친 하루를 마치고 가장 나에게 가까운 본연의 모습으로 돌아와 누리는 세련된 편안함.' },
  { src: 'brand-img-02.webp', title: '가장 편안한 상태로 살아가길', desc: '공기, 소리, 빛, 삶의 모든 순간이 가장 자연스러운 상태로 머무는 곳.' },
  { src: 'brand-img-03.webp', title: '나를 닮은 우리 집', desc: '보이지 않는 곳 디테일까지 당신을 위해 설계된 공간, 그 이상의 감동.' },
]

// CENTRAL LOCATION 왼쪽 빈 공간을 채우는 입지 핵심 4가지 — 문구는 site config signature.location.features(공식 입지 페이지 원문)와 동일
const LOCATION_POINTS = [
  { tag: '교통', title: '서울-인천-경기를 잇는 쾌속교통망', desc: '7호선 국제업무단지역 초역세권(예정), GTX-D·E(계획), 청라하늘대교, 제2외곽순환도로' },
  { tag: '개발', title: '완성되고 있는 핵심 개발비전', desc: "하나드림타운('26년 예정), 영상문화복합단지('31년 계획), 인천로봇랜드(예정)" },
  { tag: '생활', title: '눈앞에 다가온 생활특권', desc: "스타필드 청라('28년 개장 예정), 서울아산청라병원('29년 예정), 코스트코 청라점" },
  { tag: '교육', title: '단지 앞 안심 교육환경', desc: '도보 5분 초교 신설(예정), 중교 신설(계획), 경연초·중교, 청라달튼외국인학교' },
]

// 스크롤 진입 시 .in 클래스를 붙여 페이드업(공식 사이트의 GSAP 등장 모션을 가볍게 대체)
function useReveal(rootRef) {
  useEffect(() => {
    const root = rootRef.current
    if (!root) return
    const els = root.querySelectorAll(`.${styles.reveal}`)
    if (!('IntersectionObserver' in window)) { els.forEach((el) => el.classList.add(styles.in)); return }
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add(styles.in); io.unobserve(e.target) } })
    }, { threshold: 0.15, rootMargin: '0px 0px -8% 0px' })
    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [rootRef])
}

export default function SignatureArkoneOfficial({ site }) {
  const content = site.signature.arkoneOfficialContent ?? {}
  const utmSource = useUtmSource() ?? '직접유입'
  const telNumber = site.telNumberByUtm?.[utmSource] ?? site.telNumber
  const telHref = `tel:${telNumber.replace(/[^0-9]/g, '')}`
  const footer = site.signature.footer

  const rootRef = useRef(null)
  const dialogRef = useRef(null)
  const eventRef = useRef(null)
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const heroBadge = content.heroBadge ?? '분양가 상한제 적용단지'

  // content.prizeEvent가 있으면 메뉴의 관심고객등록 바로 앞에 "경품이벤트"를 넣고, 관심고객 섹션 바로 위에 이벤트 이미지 섹션을 그림
  // content.eventNav(메뉴 이름)만 있으면 이미지 섹션 없이 같은 자리 메뉴가 방문예약(#contact) 영역으로 바로 이동
  const prize = content.prizeEvent
  const eventNav = prize
    ? { id: 'prize-event', label: prize.navLabel ?? '경품이벤트' }
    : content.eventNav && { id: 'contact', label: content.eventNav }
  const nav = eventNav
    ? NAV.flatMap((n) => (n.id === 'contact' ? [eventNav, n] : [n]))
    : NAV
  // content.contactBanner — CONTACT 영역 배너(버튼 없음). PC는 폼 오른쪽(아래 분양문의 박스와 합쳐 폼 높이), 모바일은 폼 아래
  const contactBanner = content.contactBanner

  useReveal(rootRef)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // 진입 팝업 — 첫 화면이 뜬 뒤 "예약 방문 시 신세계상품권 증정" 이벤트 안내(요청 반영 2026-11-23).
  // 하단 "방문예약" 버튼을 누르면 이벤트 팝업을 닫고 관심고객 등록(방문예약 신청) 폼 팝업으로 이동
  useEffect(() => {
    // 다이렉트 링크(#앵커, 예: 관심고객 링크 #contact)로 들어오면 진입 팝업을 띄우지 않음 — luxe 템플릿과 동일
    if (content.entryPopup === false || isDirectLink()) return
    const t = setTimeout(() => {
      const d = eventRef.current
      if (d && !d.open && !dialogRef.current?.open) d.showModal()
    }, 900)
    return () => clearTimeout(t)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const openForm = () => {
    eventRef.current?.close()
    const d = dialogRef.current
    if (d && !d.open) d.showModal()
    setMenuOpen(false)
  }
  const closeForm = () => dialogRef.current?.close()
  const closeEvent = () => eventRef.current?.close()
  // content.popupToContact — 이미지 팝업의 "방문예약"을 누르면 폼 팝업 대신 방문예약(CONTACT) 영역으로 이동
  const goContact = () => {
    closeEvent()
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })
  }

  const go = (id) => (e) => {
    e.preventDefault()
    setMenuOpen(false)
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <div ref={rootRef} className={styles.page}>
      {/* 공식 폰트 — 영문 Aboreto(Google Fonts), 국문 세리프 Eulyoo1945(module.css @font-face), 본문 SUIT */}
      <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Aboreto&display=swap" precedence="default" />
      {/* 분양문의 번호 박스(contactBanner 있을 때) — 나눔고딕 ExtraBold */}
      {contactBanner && <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Nanum+Gothic:wght@800&display=swap" precedence="default" />}
      <link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/sunn-us/SUIT/fonts/static/woff2/SUIT.css" precedence="default" />

      {/* HEADER */}
      <header className={cn(styles.header, (scrolled || menuOpen) && styles.headerSolid)}>
        <div className={styles.headerInner}>
          <a href="#hero" onClick={go('hero')} className={styles.logo} aria-label="청라 아크원 푸르지오 처음으로">
            <Image src={A('logotype.svg')} alt="PRUGIO" width={128} height={21} priority />
          </a>
          <nav className={styles.gnb} aria-label="주요 메뉴">
            {nav.map((n) => (
              <a key={n.id + n.label} href={`#${n.id}`} onClick={go(n.id)}>{n.label}</a>
            ))}
          </nav>
          <div className={styles.headerRight}>
            <button type="button" className={styles.registerPill} onClick={openForm}>관심고객등록 <span aria-hidden="true">›</span></button>
            <a className={styles.headerTel} href={telHref}>{telNumber.replace(/-/g, '.')}</a>
            <a className={styles.mTel} href={telHref} aria-label={`전화 ${telNumber}`}>
              <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><path fill="currentColor" d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1A17 17 0 0 1 3 4c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.3 0 .7-.2 1l-2.3 2.2Z" /></svg>
            </a>
            <button type="button" className={cn(styles.burger, menuOpen && styles.burgerOpen)} onClick={() => setMenuOpen((v) => !v)} aria-label="전체 메뉴" aria-expanded={menuOpen}>
              <i /><i /><i />
            </button>
          </div>
        </div>
        {menuOpen && (
          <nav className={styles.mMenu} aria-label="전체 메뉴">
            {nav.map((n) => (<a key={n.id + n.label} href={`#${n.id}`} onClick={go(n.id)}>{n.label}</a>))}
            <button type="button" onClick={openForm}>관심고객등록</button>
          </nav>
        )}
      </header>

      <main>
        {/* 1. HERO */}
        <section id="hero" className={styles.hero}>
          <Image className={styles.heroBg} src={A('hero-bg.webp')} alt="청라 아크원 푸르지오 조감도 — 구름 위로 솟은 스카이라인" fill priority sizes="100vw" />
          <div className={styles.heroCopy}>
            <Image className={styles.heroStar} src={A('intro-ico-star.svg')} alt="" width={30} height={34} aria-hidden="true" />
            <h1 className={styles.heroTitle}>
              <span>청라의 정점을 빛내는</span>
              <strong>푸르지오의 완성</strong>
            </h1>
            <p className={styles.heroName}>청라 아크원 푸르지오</p>
            <span className={styles.heroBadgeText}>{heroBadge}</span>
          </div>
          <div className={styles.heroCircles}>
            <span className={cn(styles.circle, styles.circleBrown)}>
              <Image className={styles.circleRing} src={A('hero-circle-text.svg')} alt="" width={132} height={132} aria-hidden="true" />
              <Image src={A('hero-circle-01.svg')} alt="분양가 상한제 APT" width={128} height={128} />
            </span>
            <button type="button" className={cn(styles.circle, styles.circleGreen)} onClick={openForm}>
              <Image className={styles.circleRing} src={A('hero-circle-text.svg')} alt="" width={132} height={132} aria-hidden="true" />
              <Image src={A('hero-circle-register.svg')} alt="관심고객등록 REGISTER" width={128} height={128} />
            </button>
          </div>
          <a className={styles.scroll} href="#concept" onClick={go('concept')}><span>SCROLL</span><i aria-hidden="true" /></a>
        </section>

        {/* 아크원(ARK-ONE)이란? */}
        <section id="concept" className={styles.concept}>
          <div className={cn(styles.conceptInner, styles.reveal)}>
            <Image className={styles.conceptEmblem} src={A('hero-brand-img.webp')} alt="CHEONG NA ARK-ONE PRUGIO 엠블럼" width={1428} height={1500} sizes="(max-width: 1023px) 70vw, 420px" />
            <div className={styles.conceptText}>
              <Image src={A('ico-star.svg')} alt="" width={40} height={40} aria-hidden="true" />
              <h2>아크원(ARK-ONE)이란?</h2>
              <p className={styles.acronym}>
                <span><b>A</b>BSOLUTE</span>
                <span><b>R</b>EMAR<b>K</b>ABLE</span>
                <span><b>ONE</b></span>
              </p>
              <p className={styles.conceptDesc}>청라의 절대적 기준이 될<br />단 하나의 주거명작을 상징</p>
            </div>
          </div>
        </section>

        {/* 2. OVERVIEW */}
        <section id="overview" className={styles.overview}>
          <Image className={styles.bgCover} src={A('overview-bg.webp')} alt="" fill sizes="100vw" aria-hidden="true" />
          <div className={styles.overviewInner}>
            <div className={cn(styles.overviewLeft, styles.reveal)}>
              <p className={styles.overviewSmall}>청라 10년의 기다림,<br />그 모든 프리미엄을 담은</p>
              <p className={styles.overviewLead}>단 하나의 절대적 명작</p>
              <h2 className={styles.arkWord}>ARK-ONE</h2>
            </div>
            <div className={cn(styles.overviewRight, styles.reveal)}>
              <p className={styles.overviewCatch}>청라를 드높이는<br />프리미엄 랜드마크</p>
              <Image className={styles.overviewLogo} src={A('overview-logo.svg')} alt="PRUGIO" width={160} height={26} />
              <dl className={styles.stats}>
                {STATS.map((s) => (
                  <div key={s.label}>
                    <dt>{s.label}</dt>
                    <dd>{s.pre && <small>{s.pre}</small>}<strong>{s.value}</strong><em>{s.unit}</em></dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </section>

        {/* 3. LOCATION */}
        <section id="location" className={styles.location}>
          <div className={styles.arkSplit}>
            <div className={styles.arkSplitDark}>
              <Image className={styles.sphere} src={A('location-img.webp')} alt="" width={1920} height={1920} sizes="(max-width: 1023px) 100vw, 50vw" aria-hidden="true" />
            </div>
            <div className={styles.arkSplitGray} />
            <p className={styles.arkSplitWord} aria-hidden="true"><span className={styles.wordLight}>ARK</span><span className={styles.wordDash}>-</span><span className={styles.wordDark}>ONE</span></p>
            <p className={styles.absolute} aria-hidden="true">ABSOLUTE&nbsp;&nbsp;&nbsp;&nbsp;REMARKABLE</p>
            {/* PC 오른쪽 회색 면이 비어 보여서 아크원의 뜻을 하단에 짧게 */}
            <div className={styles.arkSplitCopy}>
              <p className={styles.arkSplitEn}><b>A</b>BSOLUTE <b>R</b>EMAR<b>K</b>ABLE <b>ONE</b></p>
              <p className={styles.arkSplitKr}>청라의 절대적 기준이 될<br />단 하나의 주거명작</p>
            </div>
          </div>
          <div className={styles.central}>
            <div className={cn(styles.centralText, styles.reveal)}>
              <h2>CENTRAL LOCATION</h2>
              <p>청라가 기다려온 프리미엄의 완성,<br />그 모든 가치가 모이는 자리</p>
              <ul className={styles.points}>
                {LOCATION_POINTS.map((pt, i) => (
                  <li key={pt.tag}>
                    <span className={styles.pointNum}>{String(i + 1).padStart(2, '0')}<em>{pt.tag}</em></span>
                    <strong>{pt.title}</strong>
                    <small>{pt.desc}</small>
                  </li>
                ))}
              </ul>
            </div>
            <div className={cn(styles.centralMap, styles.reveal)}>
              <Image src={A('location-map-crop.webp')} alt="청라국제도시 내 청라 아크원 푸르지오 위치" width={1220} height={1200} sizes="(max-width: 1023px) 100vw, 55vw" />
              <span className={styles.mapBubble}>청라 아크원 푸르지오</span>
            </div>
          </div>
          <div className={styles.routes}>
            <div className={styles.routesInner}>
              <div className={cn(styles.routesHead, styles.reveal)}>
                <p className={styles.eyebrowEn}>CENTRAL LOCATION</p>
                <h3>더 가까워지는 서울!</h3>
                <p className={styles.routesDesc}>마곡·강남·여의도,<br />서울 핵심 업무지구로 이어지는<br />철도·도로 교통망</p>
                <p className={styles.smallNote}>※ 교통 계획은 관계기관 발표 자료 기준으로 향후 변경될 수 있습니다.</p>
              </div>
              <ul className={styles.routeList}>
                {ROUTES.map((r) => (
                  <li key={r.catch} className={cn(styles.routeCard, styles.reveal)}>
                    <p className={styles.routeCatch}>{r.catch}</p>
                    <div className={styles.routeLine}>
                      <span className={styles.routeStop}>{r.from}</span>
                      <span className={styles.routeTrack}>
                        <RouteIcon type={r.icon} />
                        <i aria-hidden="true" />
                        <em>{r.line}<small>({r.status})</small></em>
                      </span>
                      <span className={cn(styles.routeStop, styles.routeStopEnd)}>{r.to}</span>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* 4. LIFESTYLE */}
        <section id="lifestyle" className={styles.lifestyle}>
          <div className={styles.lifeLeft}>
            <Image className={styles.bgCover} src={A('premium-img-left-01.webp')} alt="" fill sizes="(max-width: 1023px) 100vw, 50vw" aria-hidden="true" />
            <div className={cn(styles.lifeLeftText, styles.reveal)}>
              <Image src={A('lifestyle-ico-star.svg')} alt="" width={30} height={34} aria-hidden="true" />
              <p>공간의 특별함도 자부심의 높이도</p>
              <h2>정점을 넘어<br />완성된 라이프로</h2>
            </div>
            <figure className={cn(styles.lifeVisual, styles.reveal)}>
              <Image src={A('lifestyle-visual-img-1.webp')} alt="넓은 창과 소파가 있는 여유로운 거실" width={968} height={1200} sizes="(max-width: 1023px) 60vw, 300px" />
              <figcaption>이미지컷</figcaption>
            </figure>
          </div>
          <div className={styles.lifeRight}>
            <p className={cn(styles.perfect, styles.reveal)}>PERFECT LIFESTYLE</p>
            <ul className={styles.lifeList}>
              {LIFESTYLE.map((l) => (
                <li key={l.title} className={styles.reveal}>
                  <h3>{l.title}</h3>
                  <p>{l.desc.map((d, i) => (<span key={i}>{d}</span>))}</p>
                  {l.note && <small>{l.note}</small>}
                </li>
              ))}
            </ul>
            <div className={cn(styles.lifeThumbs, styles.reveal)}>
              <figure><Image src={A('lifestyle-visual-img-2.webp')} alt="도시와 어우러진 아파트 단지 이미지" width={296} height={600} sizes="160px" /><figcaption>이미지컷</figcaption></figure>
              <figure><Image src={A('lifestyle-visual-img-3.webp')} alt="지하철 교통 네트워크 이미지" width={294} height={600} sizes="160px" /><figcaption>이미지컷</figcaption></figure>
            </div>
          </div>
        </section>

        {/* 5. PREMIUM */}
        <section id="premium" className={styles.premium}>
          <div className={styles.premiumHead}>
            <Image className={styles.bgCover} src={A('premium-right-img-01.webp')} alt="" fill sizes="100vw" aria-hidden="true" />
            <div className={cn(styles.premiumHeadText, styles.reveal)}>
              <Image src={A('overview-ico-star.svg')} alt="" width={28} height={28} aria-hidden="true" />
              <h2>ARK-ONE<br />PREMIUM</h2>
            </div>
          </div>
          <div className={styles.premiumBody}>
            <Image className={styles.bgCover} src={A('premium-bg.webp')} alt="" fill sizes="100vw" aria-hidden="true" />
            <div className={cn(styles.premiumIntro, styles.reveal)}>
              <h3>완벽한<br />라이프 스타일</h3>
              <p>공간의 특별함<br />자부심의 가치</p>
              <p>정상을 넘어,<br />새로운 라이프스타일의 기준</p>
            </div>
            <div className={styles.premiumGrid}>
              <figure className={cn(styles.premiumMain, styles.reveal)}>
                <Image src={A('premium-img-left-03.webp')} alt="따뜻한 빛이 드는 주거 공간 이미지" width={1920} height={1960} sizes="(max-width: 1023px) 92vw, 420px" />
                <figcaption>이 이미지는 AI로 제작된 것으로서 실제와 다릅니다.</figcaption>
              </figure>
              <div className={styles.premiumSmall}>
                <figure className={styles.reveal}><Image src={A('lifestyle-visual-img-2.webp')} alt="국제업무단지 이미지" width={296} height={600} sizes="200px" /></figure>
                <figure className={styles.reveal}><Image src={A('premium-poster-03.webp')} alt="와인 잔을 든 여유로운 순간" width={472} height={680} sizes="200px" /><figcaption>이미지컷</figcaption></figure>
              </div>
            </div>
            <ul className={styles.premiumCards}>
              {PREMIUM.map((p) => (
                <li key={p.src} className={styles.reveal}>
                  <div className={styles.premiumCardImg}><Image src={A(p.src)} alt={p.title} fill sizes="(max-width: 1023px) 92vw, 33vw" /></div>
                  <strong>{p.title}</strong>
                  <span>{p.desc}</span>
                </li>
              ))}
            </ul>
            <p className={styles.aiNote}>· 이 이미지는 AI로 제작된 것으로서 실제와 다릅니다.</p>
          </div>
        </section>

        {/* 6. BRAND */}
        <section id="brand" className={styles.brand}>
          <div className={styles.brandTop}>
            <Image className={styles.bgCover} src={A('brand-bg-03.webp')} alt="" fill sizes="100vw" aria-hidden="true" />
            <div className={cn(styles.brandTopText, styles.reveal)}>
              <Image src={A('brand-logo.svg')} alt="" width={30} height={35} aria-hidden="true" />
              <p className={styles.brandPrugio}>PRUGIO</p>
              <h2>THE NATURAL NOBILITY</h2>
              <p className={styles.brandKr}>본연이 지니는 고귀함</p>
              <p className={styles.brandSmall}>견고한 기본에 더해진 세련된 편안함, 내 삶의 본연을 집에서 찾다</p>
            </div>
          </div>
          <div className={styles.brandStory}>
            <div className={cn(styles.brandStoryHead, styles.reveal)}>
              <p className={styles.eyebrowEn}>BRAND STORY</p>
              <h3>공간을 넘어 삶의 깊이를 담습니다</h3>
              <p>보이지 않는 곳 디테일까지 당신을 위해 설계된 곳,<br />공간, 그 이상의 감동이 시작되는 푸르지오를 만나보세요</p>
            </div>
            <ul className={styles.brandCards}>
              {BRAND.map((b) => (
                <li key={b.src} className={styles.reveal}>
                  <Image src={A(b.src)} alt={b.title} width={560} height={560} sizes="(max-width: 1023px) 70vw, 300px" />
                  <strong>{b.title}</strong>
                  <span>{b.desc}</span>
                </li>
              ))}
            </ul>
            <div className={cn(styles.brandClosing, styles.reveal)}>
              <p>사람과 자연이 함께하는 프리미엄 주거문화 공간</p>
              <Image src={A('brand-img-logo.webp')} alt="PRUGIO" width={2041} height={323} sizes="(max-width: 1023px) 70vw, 520px" />
            </div>
          </div>
        </section>

        {/* 경품 이벤트 — content.prizeEvent.images를 PC 2열(2개씩 2줄), 모바일 1열로. 관심고객 섹션 바로 위 */}
        {prize && (
          <section id="prize-event" className={styles.prize}>
            <div className={styles.prizeInner}>
              <p className={cn(styles.eyebrowEn, styles.reveal)}>EVENT</p>
              <h2 className={cn(styles.prizeTitle, styles.reveal)}>{prize.title ?? '경품이벤트'}</h2>
              <ul className={styles.prizeGrid}>
                {prize.images.map((img) => (
                  <li key={img.src} className={styles.reveal}>
                    <Image src={img.src} alt={img.alt} width={img.width} height={img.height} sizes="(max-width: 767px) 100vw, 560px" />
                  </li>
                ))}
              </ul>
              {prize.note && <p className={styles.prizeNote}>{prize.note}</p>}
            </div>
          </section>
        )}

        {/* 7. CONTACT — 관심고객등록(방문예약) 폼 + 분양문의 전화 */}
        <section id="contact" className={styles.contact}>
          <Image className={styles.bgCover} src={A('contact-bg.webp')} alt="" fill sizes="100vw" aria-hidden="true" />
          <div className={styles.contactInner}>
            <h2 className={cn(styles.contactTitle, styles.reveal)}>CONTACT US</h2>
            <div className={styles.contactGrid}>
              <div className={cn(styles.contactForm, styles.reveal)}>
                <ArkoneApplyForm config={site} idPrefix="officialContact" />
              </div>
              <div className={cn(styles.contactSide, contactBanner && styles.contactSideBanner, styles.reveal)}>
                {contactBanner && (
                  <>
                    <div className={styles.contactBannerPc}>
                      <Image src={contactBanner.pc.src} alt={contactBanner.alt ?? ''} width={contactBanner.pc.width} height={contactBanner.pc.height} sizes="480px" />
                    </div>
                    <Image className={styles.contactBannerMo} src={contactBanner.mobile.src} alt={contactBanner.alt ?? ''} width={contactBanner.mobile.width} height={contactBanner.mobile.height} sizes="100vw" />
                  </>
                )}
                <a className={styles.contactTel} href={telHref}><small>분양문의</small>{telNumber}</a>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer className={styles.footer}>
        <div className={styles.footerInner}>
          <Image className={styles.footerLogo} src={A('logotype.svg')} alt="PRUGIO" width={128} height={21} />
          <div className={styles.footerInfo}>
            <p className={styles.footerLines}>
              {footer.companyLines.flatMap((l) => [
                l.newLine && <i key={`br-${l.label}`} className={styles.footerBreak} aria-hidden="true" />,
                <span key={l.label + l.value}>{l.label} : {l.value}</span>,
              ])}
            </p>
            <ul className={styles.footerDisc}>
              {footer.disclaimers.map((d) => (<li key={d}>{d}</li>))}
              <li>※ 본 홈페이지에 사용된 일부 이미지는 AI로 제작되었습니다.</li>
            </ul>
          </div>
          <div className={styles.footerRight}>
            <p>시행 | ㈜청라스마트시티</p>
            <p>시공 | <Image src={A('logo-daewoo.svg')} alt="대우건설" width={66} height={16} /></p>
            <a href={telHref} className={styles.footerTel}><small>문의</small>{telNumber.replace(/-/g, '.')}</a>
          </div>
        </div>
      </footer>

      <a className={cn(styles.top, scrolled && styles.topShow)} href="#hero" onClick={go('hero')}>TOP<i aria-hidden="true" /></a>

      {/* 모바일 하단 고정바 — 공식 모바일의 "관심고객등록" 하단 버튼 + 전화 */}
      <div className={styles.mBar}>
        <a href={telHref} className={styles.mBarTel}>전화상담</a>
        <button type="button" className={styles.mBarReg} onClick={openForm}>관심고객등록 <span aria-hidden="true">→</span></button>
      </div>

      {/* 진입 이벤트 팝업 — 예약 방문 시 신세계상품권 증정 → 하단 "방문예약"으로 등록 폼 팝업 이동 */}
      <dialog ref={eventRef} className={cn(styles.dialog, styles.eventDialog, content.popupImage && styles.eventImageDialog)} aria-labelledby={content.popupImage ? undefined : 'arkoneEventTitle'} aria-label={content.popupImage ? (content.popupImageAlt ?? '이벤트 안내') : undefined} onClick={(e) => { if (e.target === eventRef.current) closeEvent() }}>
        {/* 이미지 팝업은 이미지 안에 X가 그려져 있어 별도 "팝업닫기" 버튼을 두지 않음 */}
        {!content.popupImage && <button type="button" className={styles.dialogClose} onClick={closeEvent} aria-label="닫기">팝업닫기 ✕</button>}
        {content.popupImage ? (
          // content.popupImage — 현장에서 준 팝업 이미지 한 장. 이미지를 누르면 방문예약 폼, 이미지 속 X 자리는 닫기
          <div className={styles.eventImageCard}>
            <button type="button" className={styles.eventImageBtn} onClick={content.popupToContact ? goContact : openForm} autoFocus aria-label="방문예약 신청">
              <img src={content.popupImage} alt={content.popupImageAlt ?? ''} />
            </button>
            <button type="button" className={styles.eventImageX} onClick={closeEvent} aria-label="닫기" />
          </div>
        ) : (
        <div className={styles.eventCard}>
          <div className={styles.eventTop}>
            <p className={styles.eventEyebrow}>VISIT EVENT</p>
            <p className={styles.eventName}>청라 아크원 푸르지오</p>
            <h2 id="arkoneEventTitle" className={styles.eventTitle}>예약 방문 시<br /><strong>신세계상품권 증정</strong></h2>
            <div className={styles.giftCard} aria-hidden="true">
              <span className={styles.giftChip} />
              <span className={styles.giftLabel}>GIFT CARD</span>
              <span className={styles.giftName}>신세계상품권</span>
            </div>
          </div>
          <div className={styles.eventBottom}>
            <ol className={styles.eventSteps}>
              <li><b>01</b>방문예약 신청</li>
              <li><b>02</b>견본주택 방문</li>
              <li><b>03</b>상품권 증정</li>
            </ol>
            <p className={styles.eventNote}>※ 사전 방문예약 후 견본주택을 방문하신 고객께 드립니다.<br />※ 증정 조건 및 수량은 현장 사정에 따라 변경·조기 종료될 수 있습니다.</p>
          </div>
          <button type="button" className={styles.eventCta} onClick={openForm} autoFocus>방문예약 <span aria-hidden="true">→</span></button>
        </div>
        )}
      </dialog>

      <dialog ref={dialogRef} className={styles.dialog} onClick={(e) => { if (e.target === dialogRef.current) closeForm() }}>
        <div className={styles.dialogBody}>
          <button type="button" className={styles.dialogClose} onClick={closeForm} aria-label="닫기">팝업닫기 ✕</button>
          <ArkoneApplyForm config={site} idPrefix="officialPopup" variant="popup" compact onSuccess={() => { closeForm(); alert('방문예약이 접수되었습니다. 확인 후 연락드리겠습니다.') }} />
        </div>
      </dialog>
    </div>
  )
}
