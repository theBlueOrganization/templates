'use client'

import Image from 'next/image'
import { useEffect, useState } from 'react'
import { cn } from '../../lib/utils'
import { useUtmSource } from '../../lib/useUtmSource'
import SignaturePhoneModal from './SignaturePhoneModal'
import styles from './SignatureHeader.module.css'

// 헤더 높이(SignatureHeader.module.css .inner 값과 동일하게 유지) — 모바일 64px, PC(1024px 이상) 96px
const MOBILE_HEADER_HEIGHT = 64
const DESKTOP_HEADER_HEIGHT = 96

// eupseong-prugio 전용 헤더 — PC(1024px 이상)에서는 히어로(#hero) 구간에서만 투명하고,
// 그 아래로 스크롤하면 짙은 네이비 배경으로 자연스럽게(transition) 전환됨. 모바일은 항상 네이비 배경.
// mobileTransparent가 true면(wonjongyeok-world-meridian-fore 전용) 모바일에서도 동일하게 히어로 구간 투명 → 스크롤 시 배경 전환됨.
// gnb 라벨은 실제 페이지 섹션 id(sectionIds)와 순서대로 매칭해 스크롤 이동시킴.
export default function SignatureHeader({
  header,
  sectionIds = [],
  ctaTargetId,
  telNumberByUtm,
  transparentOverHero = true,
  mobileTransparent = false,
}) {
  // header.logoSize가 있으면 { base, lg, xl }(px) 값으로 로고 표시 크기를 현장별로 덮어씀 (없으면 기본 CSS 값 그대로)
  const logoSize = header.logoSize
  const logoStyle = logoSize
    ? { '--logo-w': `${logoSize.base}px`, '--logo-w-lg': `${logoSize.lg}px`, '--logo-w-xl': `${logoSize.xl}px` }
    : undefined
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [transparent, setTransparent] = useState(false)
  const [phoneModalOpen, setPhoneModalOpen] = useState(false)
  // header.transparentDark — 히어로가 밝은 정지 화면이 된 뒤(SignatureHero가 보내는 'hero:light')부터 남색 글씨로.
  //   영상 재생 중(어두운 장면)에는 기존 흰 글씨 투명 헤더 그대로
  const [heroLight, setHeroLight] = useState(false)
  useEffect(() => {
    if (!header.transparentDark) return
    const on = () => setHeroLight(true)
    if (window.__heroLight) on()
    window.addEventListener('hero:light', on)
    return () => window.removeEventListener('hero:light', on)
  }, [header.transparentDark])
  const darkText = transparent && header.transparentDark && heroLight
  // telNumberByUtm에 등록된 utm_source로 들어온 경우에만 노출 전화번호를 덮어씀
  const utmSource = useUtmSource()
  const phone = telNumberByUtm?.[utmSource] ?? header.phone

  useEffect(() => {
    const heroEl = document.getElementById('hero')
    const isDesktop = () => window.matchMedia('(min-width: 1024px)').matches

    const update = () => {
      setScrolled(window.scrollY > 10)
      const desktop = isDesktop()
      const headerHeight = desktop ? DESKTOP_HEADER_HEIGHT : MOBILE_HEADER_HEIGHT
      // 히어로 하단이 헤더 아래로 아직 남아있으면(=히어로 구간이면) 투명, 다 지나가면 원래 배경색 복귀
      const stillInHero = transparentOverHero && !!heroEl && heroEl.getBoundingClientRect().bottom > headerHeight
      setTransparent((desktop || mobileTransparent) && stillInHero)
    }

    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => {
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [])

  const scrollTo = (id) => {
    setMenuOpen(false)
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <header
      className={cn(
        styles.header,
        transparent && styles.headerTransparent,
        // header.transparentDark — 히어로가 밝은 하늘 배경인 현장: 투명 구간에서 메뉴·전화번호를 남색 글씨로(로고는 header.logoDark)
        //   예: 용인 고림 동문 디 이스트(공식 홈페이지 메인과 같은 구성)
        darkText && styles.headerTransparentDark,
        scrolled && !transparent && styles.headerScrolled
      )}
    >
      <div className={styles.inner}>
        <a href="#" className={styles.logo} style={logoStyle} onClick={(e) => e.preventDefault()}>
          {(() => {
            const activeLogo = darkText && header.logoDark
              ? header.logoDark
              : transparent && header.logoWhite
                ? header.logoWhite
                : header.logo
            return <Image src={activeLogo.src} alt={activeLogo.alt} width={activeLogo.width} height={activeLogo.height} priority />
          })()}
        </a>

        <nav className={styles.gnb} aria-label="주요 메뉴">
          {header.gnb.map((label, i) => (
            <button key={label} type="button" className={styles.gnbItem} onClick={() => scrollTo(sectionIds[i] ?? ctaTargetId)}>
              {label}
            </button>
          ))}
        </nav>

        <div className={styles.quick}>
          {/* header.quickCtaLabel을 비우면('') 헤더 우측 CTA 버튼을 숨김. 예: elif-geomdan-foredu(2026-11-05 사용자 요청) */}
          {header.quickCtaLabel && (
            <button type="button" className={styles.quickCta} onClick={() => scrollTo(ctaTargetId)}>
              {header.quickCtaLabel}
            </button>
          )}
          <button
            type="button"
            className={styles.quickPhone}
            style={header.phoneBorderColor ? { '--quick-phone-border': header.phoneBorderColor } : undefined}
            onClick={() => setPhoneModalOpen(true)}
          >
            {phone}
          </button>
        </div>

        {/* header.mobileQuick — 모바일 우측: 전화 아이콘 + 굵은 번호(tel 링크) + 원형 사람 아이콘(방문예약 폼으로) + 얇은 햄버거.
            공식 홈페이지 모바일 헤더 구성. phoneDisplay로 번호 표기('1588.4643')만 바꿀 수 있음. 예: uijeongbu-feliztower-yangwoo */}
        {header.mobileQuick && (
          <div className={styles.mobileQuick}>
            <a href={`tel:${phone}`} className={styles.mqPhone} aria-label={`전화상담 ${phone}`}>
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M6.6 3.5 9 3.2l1.6 4-1.9 1.5a11 11 0 0 0 6.6 6.6l1.5-1.9 4 1.6-.3 2.4a2 2 0 0 1-2.2 1.7C10.6 18.4 5.6 13.4 4.9 5.7a2 2 0 0 1 1.7-2.2Z" />
                <path d="M14.5 3.5a6 6 0 0 1 6 6M14.5 6.8a2.8 2.8 0 0 1 2.7 2.7" />
              </svg>
              {/* utm 번호로 바뀐 경우엔 phoneDisplay(대표번호 표기) 대신 그 번호를 같은 점(.) 표기로 */}
              <b>
                {header.mobileQuick.phoneDisplay && phone !== header.phone
                  ? phone.replace(/-/g, '.')
                  : header.mobileQuick.phoneDisplay ?? phone}
              </b>
            </a>
            <button type="button" className={styles.mqUser} aria-label={header.quickCtaLabel || '방문예약상담'} onClick={() => scrollTo(ctaTargetId)}>
              <svg viewBox="0 0 32 32" aria-hidden="true">
                <circle cx="16" cy="16" r="15" />
                <circle cx="16" cy="12.6" r="4.6" />
                <path d="M8.4 25.6a8.2 8.2 0 0 1 15.2 0" />
              </svg>
            </button>
          </div>
        )}

        <button
          type="button"
          className={cn(styles.menuToggle, menuOpen && styles.menuToggleOpen, header.mobileQuick && styles.menuToggleThin)}
          aria-label="메뉴 열기"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((v) => !v)}
        >
          <span />
          <span />
          <span />
        </button>
      </div>

      {menuOpen && (
        <div className={styles.mobileMenu}>
          {header.gnb.map((label, i) => (
            <button key={label} type="button" className={styles.mobileMenuItem} onClick={() => scrollTo(sectionIds[i] ?? ctaTargetId)}>
              {label}
            </button>
          ))}
          {header.quickCtaLabel && (
            <button type="button" className={styles.mobileMenuCta} onClick={() => scrollTo(ctaTargetId)}>
              {header.quickCtaLabel}
            </button>
          )}
        </div>
      )}

      <SignaturePhoneModal open={phoneModalOpen} onClose={() => setPhoneModalOpen(false)} telNumber={phone} />
    </header>
  )
}
