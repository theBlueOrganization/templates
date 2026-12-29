'use client'

import Image from 'next/image'
import { motion } from 'framer-motion'
import { useEffect, useRef, useState } from 'react'
import { cn, splitHighlight, isMobileUserAgent } from '../../lib/utils'
import { useUtmSource } from '../../lib/useUtmSource'
import SignaturePhoneModal from '../ui/SignaturePhoneModal'
import MobileBreakText from '../ui/MobileBreakText'
import styles from './SignatureHero.module.css'

const EASE = [0.22, 1, 0.36, 1]

// 모바일(세로형)/PC(가로형) 배경 이미지 쌍 — 둘 다 priority(eager)로 두면 CSS로 숨겨진 쪽까지
// 무조건 다운로드돼서 모바일에서도 PC용 원본(1MB+)을 같이 받음. loading="lazy"면 display:none인
// 이미지는 브라우저가 아예 요청하지 않으므로 보이는 쪽만 받게 하고, 첫 화면 이미지(first)는
// 화면 폭(media)에 맞는 것만 preload 링크로 미리 받아 첫 화면이 늦게 뜨지 않게 함
// (768px 경계는 SignatureHero.module.css의 bgImageMobileOnly/DesktopOnly와 반드시 같아야 함)
function ResponsiveBgImages({ mobile, desktop, first = false }) {
  return (
    <>
      {first && (
        <>
          <link rel="preload" as="image" href={mobile.src} media="(max-width: 767px)" fetchPriority="high" />
          <link rel="preload" as="image" href={desktop.src} media="(min-width: 768px)" fetchPriority="high" />
        </>
      )}
      <Image
        src={mobile.src}
        alt={mobile.alt}
        fill
        loading="lazy"
        fetchPriority={first ? 'high' : undefined}
        sizes="100vw"
        className={`${styles.bgImage} ${styles.bgImageMobileOnly}`}
      />
      <Image
        src={desktop.src}
        alt={desktop.alt}
        fill
        loading="lazy"
        fetchPriority={first ? 'high' : undefined}
        sizes="100vw"
        className={`${styles.bgImage} ${styles.bgImageDesktopOnly}`}
      />
    </>
  )
}

const lineVariants = {
  hidden: { opacity: 0, y: 28 },
  show: (delay) => ({ opacity: 1, y: 0, transition: { duration: 0.9, delay, ease: EASE } }),
}

// hero.contentVariant === 'poster' 전용 — 큰 헤드라인 아래 구분용 반짝임(스파클) 아이콘
const SPARKLE_ICON = (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M12 2c.6 3.4 1.4 5.6 2.6 7.4 1.2 1.8 3 3 6.4 3.6-3.4.6-5.2 1.8-6.4 3.6-1.2 1.8-2 4-2.6 7.4-.6-3.4-1.4-5.6-2.6-7.4-1.2-1.8-3-3-6.4-3.6 3.4-.6 5.2-1.8 6.4-3.6C10.6 7.6 11.4 5.4 12 2z" />
  </svg>
)

// eupseong-prugio 첫 화면 히어로 — 로드 즉시 순차적으로 텍스트가 아래→위로 떠오르며 나타남
export default function SignatureHero({ hero, telNumber, telNumberByUtm, visitTargetId, holdForIntro }) {
  const descSegments = hero.descLine1 ? splitHighlight(hero.descLine1, hero.descLine1Accent) : []
  const titleSegments = hero.titleAccent ? splitHighlight(hero.titleLine1, hero.titleAccent) : null
  const mobileBar = hero.mobileBar
  const [announceIndex, setAnnounceIndex] = useState(0)
  const [phoneModalOpen, setPhoneModalOpen] = useState(false)
  // telNumberByUtm에 등록된 utm_source로 들어온 경우에만 노출 전화번호를 덮어씀 (SignatureHeader/SignatureFooter와 동일 규칙)
  const utmSource = useUtmSource()
  const resolvedTelNumber = telNumberByUtm?.[utmSource] ?? telNumber

  // hero.introVideo — 공식 홈페이지 메인처럼 "영상 한 번 재생 → 끝나면 정지 화면(bgImage) + 문구(estCopy)" 구성.
  //   { src, srcMobile } — 화면 폭(767px 이하면 srcMobile)을 보고 영상 하나만 받음. 전체화면 인트로가 있으면(holdForIntro)
  //   인트로가 끝난 뒤 재생 시작. 자동재생이 막히거나(저전력 모드 등) 오류면 바로 정지 화면으로.
  //   정지 화면이 되면 window 'hero:light' 신호 — 헤더(header.transparentDark)가 그때부터 남색 글씨로 바뀜.
  //   예: 용인 고림 동문 디 이스트
  const introVideo = hero.introVideo
  const videoRef = useRef(null)
  const [videoSrc, setVideoSrc] = useState(null)
  const [videoDone, setVideoDone] = useState(!introVideo)
  useEffect(() => {
    if (!introVideo) return
    const mobile = introVideo.srcMobile && window.matchMedia('(max-width: 767px)').matches
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setVideoDone(true)
      return
    }
    setVideoSrc(mobile ? introVideo.srcMobile : introVideo.src)
  }, [introVideo])
  useEffect(() => {
    const v = videoRef.current
    if (!videoSrc || !v) return
    let stallTimer
    const start = () => {
      v.play().catch(() => setVideoDone(true))
      // 재생이 실제로 시작되지 않으면(자동재생 차단) 4초 뒤 정지 화면으로
      stallTimer = setTimeout(() => {
        if (v.paused && v.currentTime === 0) setVideoDone(true)
      }, 4000)
    }
    if (holdForIntro && !window.__circleIntroEnded) window.addEventListener('circleintro:end', start, { once: true })
    else start()
    return () => {
      window.removeEventListener('circleintro:end', start)
      clearTimeout(stallTimer)
    }
  }, [videoSrc, holdForIntro])
  useEffect(() => {
    if (!hero.estCopy) return
    if (!videoDone) {
      window.__heroLight = false
      return
    }
    window.__heroLight = true
    window.dispatchEvent(new Event('hero:light'))
  }, [videoDone, hero.estCopy])

  // slides —배경 이미지가 여러 장이면 일정 간격으로 자동 전환되는 스와이퍼(공식 사이트 메인 슬라이드 참고).
  // 각 슬라이드 이미지 자체에 문구가 이미 포함돼 있어 hero.hideText와 함께 쓰는 걸 전제로 함.
  const slides = hero.slides
  const [activeSlide, setActiveSlide] = useState(0)
  const slideTimerRef = useRef(null)
  // slides[i].eyebrowLine1/2가 있으면 슬라이드마다 문구를 바꾸고, 없으면 기존처럼 hero.eyebrowLine1/2 고정
  const activeEyebrowLine1 = slides?.[activeSlide]?.eyebrowLine1 ?? hero.eyebrowLine1
  const activeEyebrowLine2 = slides?.[activeSlide]?.eyebrowLine2 ?? hero.eyebrowLine2

  const restartSlideTimer = () => {
    clearInterval(slideTimerRef.current)
    if (!slides || slides.length < 2) return
    slideTimerRef.current = setInterval(() => {
      setActiveSlide((i) => (i + 1) % slides.length)
    }, 3500)
  }

  useEffect(() => {
    // holdForIntro — 전체화면 인트로(SignatureCircleIntro)가 재생되는 동안은 자동 전환을 멈췄다가, 인트로가
    // 닫히는 순간 첫 슬라이드부터 시작 (인트로 배경 = 첫 슬라이드라 열린 뒤 그대로 이어지게)
    if (holdForIntro && !window.__circleIntroEnded) {
      const start = () => {
        setActiveSlide(0)
        restartSlideTimer()
      }
      window.addEventListener('circleintro:end', start, { once: true })
      return () => {
        window.removeEventListener('circleintro:end', start)
        clearInterval(slideTimerRef.current)
      }
    }
    restartSlideTimer()
    return () => clearInterval(slideTimerRef.current)
  }, [slides, holdForIntro])

  // 화살표/썸네일로 수동 이동하면 자동 전환 타이머를 리셋해서, 고른 직후 바로 다음 슬라이드로
  // 넘어가버리는 어색함을 방지
  const goToSlide = (i) => {
    setActiveSlide(i)
    restartSlideTimer()
  }
  const prevSlide = () => goToSlide((activeSlide - 1 + slides.length) % slides.length)
  const nextSlide = () => goToSlide((activeSlide + 1) % slides.length)

  useEffect(() => {
    if (!mobileBar || mobileBar.announcements.length < 2) return
    const timer = setInterval(() => {
      setAnnounceIndex((i) => (i + 1) % mobileBar.announcements.length)
    }, 4000)
    return () => clearInterval(timer)
  }, [mobileBar])

  const scrollToVisit = () => {
    document.getElementById(visitTargetId)?.scrollIntoView({ behavior: 'smooth' })
  }

  // PC 브라우저로 좁은 화면을 보는 경우 tel: 링크가 통화로 안 이어지므로 번호 안내 팝업으로 대체
  const handleCallClick = (e) => {
    if (isMobileUserAgent()) return
    e.preventDefault()
    setPhoneModalOpen(true)
  }

  // slides[i].eyebrowColorMobile — 특정 슬라이드(예: 야경)에서만 모바일 문구 색을 다르게(가독성 확보)
  const activeEyebrowColorMobile = slides?.[activeSlide]?.eyebrowColorMobile
  // slides[i].titleImageMobile — 특정 슬라이드에서만 모바일 타이틀 이미지를 다른 색상 버전으로 교체
  const activeTitleImageMobile = slides?.[activeSlide]?.titleImageMobile

  const heroStyle = {
    ...(hero.bgColor && { '--hero-bg': hero.bgColor }),
    // hero.bgPositionY — PC 배경 이미지 세로 기준(예: '100%'면 아래 기준, 위쪽 하늘이 잘림). 예: 용인 고림 동문 디 이스트
    ...(hero.bgPositionY && { '--hero-bg-y': hero.bgPositionY }),
    ...(hero.mobileHeight && { '--hero-mobile-min-height': hero.mobileHeight }),
    // mobileBar.dotColor — 모바일 하단 말풍선(방문예약하기 등) 앞 깜빡이는 점 색상 (기본 #004c45)
    ...(mobileBar?.dotColor && { '--pulse-dot': mobileBar.dotColor }),
    ...(mobileBar?.offsetY != null && { '--mobile-bar-offset': `${mobileBar.offsetY}px`, '--hero-overflow': 'visible' }),
    ...(activeEyebrowColorMobile && { '--hero-eyebrow-mobile-active': activeEyebrowColorMobile }),
    ...(hero.textColor && {
      '--hero-title': hero.textColor,
      '--hero-desc': hero.textColor,
      ...(!hero.keepTextShadow && { '--hero-text-shadow': 'none' }),
    }),
    ...(hero.accentColor && { '--hero-accent': hero.accentColor }),
    ...(hero.badge?.borderColor && { '--hero-badge-border': hero.badge.borderColor }),
    // hero.overlayGradient — 기본 비네트 대신 쓸 오버레이 그라데이션(mobile/desktop 따로). 예: cheongna-arkone-prugio-3
    ...(hero.overlayGradient?.mobile && { '--hero-overlay-bg': hero.overlayGradient.mobile }),
    ...(hero.overlayGradient?.desktop && { '--hero-overlay-bg-desktop': hero.overlayGradient.desktop }),
    ...(hero.paddingLeftMobile && { '--hero-left-pad-mobile': hero.paddingLeftMobile }),
    ...(hero.titleAccentColor && { '--hero-title-accent': hero.titleAccentColor }),
    ...(hero.titleColor && { '--hero-title-only': hero.titleColor }),
    ...(hero.fontFamily && { '--hero-font': hero.fontFamily }),
    ...(hero.titleWeight != null && { '--hero-title-weight': hero.titleWeight }),
    ...(hero.titleLetterSpacing && { '--hero-title-letter-spacing': hero.titleLetterSpacing }),
    ...(hero.imageAspectRatio && { '--hero-image-ratio': hero.imageAspectRatio }),
    ...(hero.slidesAspectRatioMobile && { '--hero-slides-ratio': hero.slidesAspectRatioMobile }),
    ...(hero.descColorMobile && { '--hero-desc-mobile': hero.descColorMobile }),
    ...(hero.textColorMobile && { '--hero-title-mobile': hero.textColorMobile }),
    ...(hero.accentColorMobile && { '--hero-accent-mobile': hero.accentColorMobile }),
    ...(hero.eyebrowGap != null && { '--hero-eyebrow-gap': `${hero.eyebrowGap}px` }),
    ...(hero.eyebrowGapMobile != null && { '--hero-eyebrow-gap-mobile': `${hero.eyebrowGapMobile}px` }),
    ...(hero.titleGapMobile != null && { '--hero-title-gap-mobile': `${hero.titleGapMobile}px` }),
    ...(hero.descLineHeightMobile != null && { '--hero-desc-line-height-mobile': hero.descLineHeightMobile }),
    // hero.mobileBgShiftUp — 모바일 전용 배경 이미지(bgImageMobile)를 위로 끌어올릴 거리(px)
    ...(hero.mobileBgShiftUp != null && { '--hero-mobile-bg-shift': `${hero.mobileBgShiftUp}px` }),
    // hero.mobileBgPositionX — 모바일 배경(bgImageMobile)이 cover로 좌우가 잘릴 때 어느 쪽을 남길지(가로 위치, 예: '25%')
    ...(hero.mobileBgPositionX && { '--hero-mobile-bg-x': hero.mobileBgPositionX }),
    // hero.mobileBgBottomInset — 모바일 전용 배경 이미지 하단을 하단 바(안내·전화/방문 버튼)에 가리지 않게 그만큼(px) 위에서 끝냄
    ...(hero.mobileBgBottomInset != null && { '--hero-mobile-bg-bottom': `${hero.mobileBgBottomInset}px` }),
    // hero.brandLogoSize —{ base, lg }(px)로 brandLogo 표시 높이를 현장별로 덮어씀 (2줄 락업 로고 등)
    ...(hero.brandLogoSize && {
      '--hero-brand-logo-h': `${hero.brandLogoSize.base}px`,
      '--hero-brand-logo-h-lg': `${hero.brandLogoSize.lg}px`,
    }),
    ...(hero.titleSize && {
      '--hero-title-size-base': `${hero.titleSize.base}px`,
      '--hero-title-size-md': `${hero.titleSize.md}px`,
      '--hero-title-size-lg': `${hero.titleSize.lg}px`,
    }),
    // hero.eyebrowSize — { base, lg }(px)로 eyebrowDivider 문구(슬라이드 상단 한 줄 카피) 크기를 현장별로 덮어씀
    ...(hero.eyebrowSize && {
      '--hero-eyebrow-divider-size': `${hero.eyebrowSize.base}px`,
      '--hero-eyebrow-divider-size-lg': `${hero.eyebrowSize.lg}px`,
    }),
  }

  // heroSlides(이미지 비율만큼만 높이 차지)는 슬라이드 이미지 자체에 문구가 박혀있는(hideText) 현장
  // 전용 — 문구를 별도로 얹는 현장(예: GTX 프리미엄 히어로)은 슬라이드가 있어도 100svh 풀스크린 유지.
  // hero.fullHeightSlides가 true인 현장(모바일 슬라이드 이미지 비율이 heroSlides의 고정 640/835
  // 비율과 달라 히어로가 너무 낮아 보이는 경우)은 hideText+slides여도 heroSlides를 적용하지 않고
  // 기존 100svh 풀스크린을 유지 — object-fit:cover로 크롭되는 건 단일 이미지 히어로와 동일
  const heroClassName = [
    styles.hero,
    slides && slides.length > 1 && hero.hideText && !hero.fullHeightSlides && styles.heroSlides,
    !(slides && slides.length > 1) && hero.imageAspectRatio && styles.heroTallImage,
    hero.contentTop && styles.heroContentTop,
    // hero.desktopCopy.mobile — desktopCopy 블록(배지·문구·로고)을 모바일/태블릿에도 표시(기본 문구 대신)
    hero.desktopCopy?.mobile && styles.dcMobile,
    // hero.desktopCopy.center — PC에서도 문구 블록을 우측 대신 화면 가운데에 배치
    hero.desktopCopy?.center && styles.dcCenter,
    // hero.desktopCopy.tight — 문구 블록 줄 간격을 좁게
    hero.desktopCopy?.tight && styles.dcTight,
    // hero.desktopCopy.bold — 문구 블록 글씨를 굵게
    hero.desktopCopy?.bold && styles.dcBold,
    // hero.desktopCopy.semibold — 문구 블록 글씨를 살짝 굵게(bold보다 한 단계 약하게)
    hero.desktopCopy?.semibold && styles.dcSemibold,
    // hero.desktopCopy.badge.large — 좌상단 원형 배지를 약 1.35배 크게
    hero.desktopCopy?.badge?.large && styles.dcBadgeLarge,
    // hero.desktopCopy.halo — 밝은 하늘·건물 위에서도 문구가 잘 읽히도록 뒤에 흰 빛 번짐 + 글자 흰 테두리 광
    hero.desktopCopy?.halo && styles.dcHalo,
    hero.align === 'left' && styles.heroLeft,
    hero.align === 'right' && styles.heroRight,
  ]
    .filter(Boolean)
    .join(' ')

  return (
    <section id="hero" className={heroClassName} style={Object.keys(heroStyle).length ? heroStyle : undefined}>
      <div className={styles.bg}>
        {slides && slides.length > 1 ? (
          // 슬라이드마다 매번 새로 마운트/언마운트하면 전환되는 순간에야 이미지를 요청하게 돼
          // 잠깐 빈 화면 → 갑자기 툭 튀어나오는 "덜컹거림" 현상이 생김(특히 모바일 데이터에서
          // 눈에 띔) — 모든 슬라이드를 처음부터 같이 마운트해두고 opacity만 크로스페이드시켜서
          // 전환 시점엔 이미 캐시된 이미지가 바로 보이게 함
          slides.map((slide, i) => (
            <div
              key={i}
              className={styles.bgImage}
              style={{ opacity: i === activeSlide ? 1 : 0, transition: 'opacity 1s ease', zIndex: i === activeSlide ? 1 : 0 }}
              aria-hidden={i === activeSlide ? undefined : true}
            >
              {slide.bgImageMobile ? (
                <ResponsiveBgImages mobile={slide.bgImageMobile} desktop={slide.bgImage} first={i === 0} />
              ) : (
                <Image
                  src={slide.bgImage.src}
                  alt={slide.bgImage.alt}
                  fill
                  priority={i === 0}
                  sizes="100vw"
                  className={styles.bgImage}
                />
              )}
            </div>
          ))
        ) : introVideo ? (
          <>
            {/* 정지 화면(bgImage/bgImageMobile)을 깔고 그 위에서 영상 재생 → 끝나면 영상이 서서히 사라지며 정지 화면이 드러남 */}
            {hero.bgImageMobile && (
              <Image
                src={hero.bgImageMobile.src}
                alt={hero.bgImageMobile.alt}
                fill
                priority
                sizes="100vw"
                className={`${styles.bgImage} ${styles.bgImageMobileOnly}`}
              />
            )}
            <Image
              src={hero.bgImage.src}
              alt={hero.bgImage.alt}
              fill
              priority
              sizes="100vw"
              className={hero.bgImageMobile ? `${styles.bgImage} ${styles.bgImageDesktopOnly}` : styles.bgImage}
            />
            {videoSrc && (
              <video
                ref={videoRef}
                key={videoSrc}
                className={cn(styles.bgImage, styles.introVideo, videoDone && styles.introVideoDone)}
                src={videoSrc}
                poster={videoSrc === introVideo.srcMobile ? introVideo.posterMobile : introVideo.poster}
                muted
                playsInline
                preload="auto"
                onEnded={() => setVideoDone(true)}
                onError={() => setVideoDone(true)}
              />
            )}
          </>
        ) : hero.bgVideo ? (
          hero.bgImageMobile ? (
            <>
              <Image
                src={hero.bgImageMobile.src}
                alt={hero.bgImageMobile.alt}
                fill
                priority
                sizes="100vw"
                className={`${styles.bgImage} ${styles.bgImageMobileOnly}`}
              />
              <video
                className={`${styles.bgImage} ${styles.bgImageDesktopOnly}`}
                src={hero.bgVideo.src}
                poster={hero.bgImage?.src}
                autoPlay
                muted
                loop
                playsInline
              />
            </>
          ) : (
            <video
              className={styles.bgImage}
              src={hero.bgVideo.src}
              poster={hero.bgImage?.src}
              autoPlay
              muted
              loop
              playsInline
            />
          )
        ) : hero.bgImageMobile ? (
          <ResponsiveBgImages mobile={hero.bgImageMobile} desktop={hero.bgImage} first />
        ) : (
          <Image src={hero.bgImage.src} alt={hero.bgImage.alt} fill priority sizes="100vw" className={styles.bgImage} />
        )}
        {hero.overlay !== false && (
          <div
            className={
              hero.overlayMobileOnly
                ? `${styles.overlay} ${styles.overlayMobileOnly}`
                : hero.overlayDesktopOnly
                  ? `${styles.overlay} ${styles.overlayDesktopOnly}`
                  : styles.overlay
            }
          />
        )}
        {hero.badge && (
          // hero.badge.emphasis — 배지를 밝은 CTA 색으로 채우고 문구를 크게. 예: cheongna-arkone-prugio-3-2
          <div className={cn(styles.badge, hero.badge.emphasis && styles.badgeEmphasis)}>
            {hero.badge.small && <span className={styles.badgeSmall}>{hero.badge.small}</span>}
            {hero.badge.lines && (
              <span className={styles.badgeMain}>
                {hero.badge.lines.map((line, i) => (
                  <span key={i}>
                    {i > 0 && <br />}
                    {line}
                  </span>
                ))}
              </span>
            )}
          </div>
        )}
      </div>

      {/* hero.estCopy — 공식 홈페이지 메인 문구 이미지 구성을 HTML로(현장 브랜드 줄 → 2줄 헤드라인(가는 글씨 + 굵은 강조,
          강조 앞 글자 위에 점) → | GRAND OPEN |). PC·모바일 공통으로 화면 위쪽 하늘 영역 가운데. 예: 용인 고림 동문 디 이스트 */}
      {hero.estCopy && (
        <motion.div
          className={cn(styles.estCopy, !videoDone && styles.estOnVideo, hero.estCopy.serifAll && styles.estSerifAll)}
          initial="hidden"
          animate="show"
          style={
            hero.estCopy.color || hero.estCopy.shadow
              ? {
                  ...(hero.estCopy.color && { '--est-color': hero.estCopy.color }),
                  // estCopy.shadow — 어두운 사진 위 흰 글씨일 때 기본 흰 빛 번짐 대신 어두운 그림자. 예: elif-geomdan-foredu
                  ...(hero.estCopy.shadow && { '--est-shadow': hero.estCopy.shadow }),
                }
              : undefined
          }
        >
          <motion.p className={styles.estBrand} custom={0.2} variants={lineVariants}>
            {hero.estCopy.brand}
          </motion.p>
          <motion.h1
            className={cn(styles.estTitle, hero.estCopy.serifTitle && styles.estTitleSerif)}
            custom={0.4}
            variants={lineVariants}
          >
            {hero.estCopy.lines.map((line, i) => (
              <span key={i} className={styles.estLine}>
                <span className={styles.estLight}>{line.light}</span>
                <strong>
                  {/* line.dots — 강조 문구 앞에서부터 몇 글자 위에 점을 찍을지 */}
                  {[...line.strong].map((ch, j) => (
                    <span key={j} className={j < (line.dots ?? 0) ? styles.estDot : undefined}>
                      {ch}
                    </span>
                  ))}
                </strong>
              </span>
            ))}
          </motion.h1>
          {/* estCopy.name — 제목 아래 짧은 가로선 + 현장명 한 줄(공식 홈페이지 메인 문구 구성). 예: elif-geomdan-foredu */}
          {hero.estCopy.name && (
            <motion.p className={styles.estName} custom={0.5} variants={lineVariants}>
              {hero.estCopy.name}
            </motion.p>
          )}
          {hero.estCopy.badge && (
            <motion.p
              className={cn(styles.estBadge, hero.estCopy.badgeBox && styles.estBadgeBox)}
              custom={0.6}
              variants={lineVariants}
            >
              {hero.estCopy.badge}
            </motion.p>
          )}
          {/* estCopy.desc — 제목 아래 설명 문단(줄 배열). descColor로 제목과 다른 색. 예: uijeongbu-feliztower-yangwoo */}
          {hero.estCopy.desc && (
            <motion.p
              className={styles.estDesc}
              custom={0.6}
              variants={lineVariants}
              style={hero.estCopy.descColor ? { color: hero.estCopy.descColor } : undefined}
            >
              {hero.estCopy.desc.map((l) => (
                <span key={l}>{l}</span>
              ))}
            </motion.p>
          )}
          {/* estCopy.logo — 세로선 아래 현장 워드마크 이미지(lineColor로 세로선 색). 예: uijeongbu-feliztower-yangwoo */}
          {hero.estCopy.logo && (
            <motion.div
              className={styles.estLogo}
              custom={0.8}
              variants={lineVariants}
              style={hero.estCopy.lineColor ? { '--est-line-color': hero.estCopy.lineColor } : undefined}
            >
              <Image
                src={hero.estCopy.logo.src}
                alt={hero.estCopy.logo.alt}
                width={hero.estCopy.logo.width}
                height={hero.estCopy.logo.height}
                priority
              />
            </motion.div>
          )}
        </motion.div>
      )}
      {/* hero.estCopy.ctaBadge — PC 우상단 회전 원형 문구(ringText) + 가운데 관심고객등록 원 버튼 → 관심고객등록 섹션으로 이동 */}
      {hero.estCopy?.ctaBadge && (
        <button
          type="button"
          className={cn(styles.estCta, !videoDone && styles.estOnVideo)}
          onClick={() => document.getElementById(visitTargetId)?.scrollIntoView({ behavior: 'smooth' })}
          aria-label={hero.estCopy.ctaBadge.label.join(' ')}
        >
          <svg className={styles.estCtaRing} viewBox="0 0 140 140" aria-hidden="true">
            <defs>
              <path id="est-cta-ring-path" d="M70,70 m-58,0 a58,58 0 1,1 116,0 a58,58 0 1,1 -116,0" />
            </defs>
            <text>
              <textPath href="#est-cta-ring-path">{hero.estCopy.ctaBadge.ringText}</textPath>
            </text>
          </svg>
          <span className={styles.estCtaCore}>
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <rect x="4" y="3" width="16" height="15" rx="3" fill="none" stroke="currentColor" strokeWidth="1.8" />
              <circle cx="12" cy="9" r="2.6" fill="none" stroke="currentColor" strokeWidth="1.8" />
              <path d="M7.5 15.5c1-2 2.6-3 4.5-3s3.5 1 4.5 3" fill="none" stroke="currentColor" strokeWidth="1.8" />
              <path d="M9 21l2 1.5 4-3.5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
            </svg>
            {hero.estCopy.ctaBadge.label.map((l) => (
              <span key={l}>{l}</span>
            ))}
          </span>
        </button>
      )}

      {/* hero.desktopCopy — PC(1024px 이상) 전용 우측 문구 블록(eyebrow → 제목 → 포인트 줄 → 로고) + 좌상단 원형 배지.
          지정하면 PC에서는 기본 문구(content) 대신 이 블록만 보이고, 모바일은 기존 문구 그대로 (예: 호반써밋 첨단3지구) */}
      {hero.desktopCopy && (
        <>
          {hero.desktopCopy.badge && (
            <div className={styles.dcBadge}>
              <img src={hero.desktopCopy.badge.ringSrc} alt="" className={styles.dcBadgeRing} />
              <p className={styles.dcBadgeText}>
                {hero.desktopCopy.badge.lines.map((line, i) => (
                  <span key={i} className={i === hero.desktopCopy.badge.lines.length - 1 ? styles.dcBadgeLast : undefined}>
                    {line}
                  </span>
                ))}
              </p>
            </div>
          )}
          <motion.div className={styles.dcCopy} initial="hidden" animate="show">
            <motion.p className={styles.dcEyebrow} custom={0.2} variants={lineVariants}>
              {hero.desktopCopy.eyebrow}
            </motion.p>
            <motion.h1 className={styles.dcTitle} custom={0.4} variants={lineVariants}>
              {hero.desktopCopy.title}
              {/* desktopCopy.accentColor — 강조 줄(현장명 등) 색을 현장별로 지정(없으면 visitBtnBg/gold) */}
              <span
                className={styles.dcAccent}
                style={hero.desktopCopy.accentColor ? { color: hero.desktopCopy.accentColor } : undefined}
              >
                {hero.desktopCopy.accent}
              </span>
            </motion.h1>
            {hero.desktopCopy.logo && (
              <motion.img
                src={hero.desktopCopy.logo.src}
                alt={hero.desktopCopy.logo.alt}
                className={styles.dcLogo}
                custom={0.6}
                variants={lineVariants}
              />
            )}
          </motion.div>
        </>
      )}

      {!hero.hideText && (
        <div
          className={[
            styles.content,
            hero.hideTextMobile && styles.contentDesktopOnly,
            hero.hideTextDesktop && styles.contentMobileOnly,
            hero.desktopCopy && styles.contentBelowLg,
          ]
            .filter(Boolean)
            .join(' ')}
        >
          {hero.contentVariant === 'poster' ? (
            <>
              <motion.h1 className={styles.posterTitle} custom={0.2} initial="hidden" animate="show" variants={lineVariants}>
                {hero.titleLine1}
                {hero.titleLine2 && (
                  <>
                    <br />
                    {hero.titleLine2}
                  </>
                )}
                {hero.titleLine3 && (
                  <>
                    <br />
                    {hero.titleLine3}
                  </>
                )}
              </motion.h1>

              {hero.subtitleKr && (
                <motion.p className={styles.posterSubtitleKr} custom={0.32} initial="hidden" animate="show" variants={lineVariants}>
                  {hero.subtitleKr}
                </motion.p>
              )}

              {/* hero.hideDivider — 스파클(별) 구분선을 빼는 현장용(예: cheongna-arkone-prugio-3) */}
              {!hero.hideDivider && (
                <motion.div className={styles.posterDivider} custom={0.42} initial="hidden" animate="show" variants={lineVariants} aria-hidden="true">
                  {SPARKLE_ICON}
                </motion.div>
              )}

              {hero.taglineLabel && (
                <motion.p className={styles.posterTaglineLabel} custom={0.5} initial="hidden" animate="show" variants={lineVariants}>
                  {hero.taglineLabel}
                </motion.p>
              )}

              {hero.tagline && (
                <motion.p className={styles.posterTagline} custom={0.58} initial="hidden" animate="show" variants={lineVariants}>
                  {hero.tagline.map((seg, i) => (
                    <span key={i} className={seg.big ? styles.posterTaglineBig : undefined}>
                      {seg.text}
                    </span>
                  ))}
                </motion.p>
              )}

              {hero.eyebrowLine1 && (
                <motion.p className={styles.posterFooterLine} custom={0.68} initial="hidden" animate="show" variants={lineVariants}>
                  {hero.eyebrowLine1}
                  {hero.eyebrowLine2 && (
                    <>
                      <br />
                      {hero.eyebrowLine2}
                    </>
                  )}
                </motion.p>
              )}
            </>
          ) : (
            <>
              {hero.eyebrowDivider ? (
                <motion.p className={styles.eyebrowDividerRow} custom={0.2} initial="hidden" animate="show" variants={lineVariants}>
                  <span className={styles.eyebrowDividerText}>{activeEyebrowLine1}</span>
                  <span className={styles.eyebrowDividerLine} />
                  <span className={styles.eyebrowAccent}>{activeEyebrowLine2}</span>
                </motion.p>
              ) : (
                <motion.p className={styles.eyebrow} custom={0.2} initial="hidden" animate="show" variants={lineVariants}>
                  {activeEyebrowLine1}
                  <br className={hero.eyebrowOneLineMobile ? styles.eyebrowBreakHideMobile : undefined} />
                  {hero.eyebrowOneLineMobile ? ' ' : null}
                  <span className={styles.eyebrowAccent}>{activeEyebrowLine2}</span>
                </motion.p>
              )}

              {hero.titleImage ? (
                <motion.div className={styles.titleImageWrap} custom={0.4} initial="hidden" animate="show" variants={lineVariants}>
                  {activeTitleImageMobile ? (
                    <>
                      <Image
                        src={activeTitleImageMobile.src}
                        alt={hero.titleImage.alt}
                        width={hero.titleImage.width}
                        height={hero.titleImage.height}
                        className={`${styles.titleImage} ${styles.titleImageMobileOnly}`}
                      />
                      <Image
                        src={hero.titleImage.src}
                        alt={hero.titleImage.alt}
                        width={hero.titleImage.width}
                        height={hero.titleImage.height}
                        className={`${styles.titleImage} ${styles.titleImageDesktopOnly}`}
                      />
                    </>
                  ) : (
                    <Image
                      src={hero.titleImage.src}
                      alt={hero.titleImage.alt}
                      width={hero.titleImage.width}
                      height={hero.titleImage.height}
                      className={styles.titleImage}
                    />
                  )}
                </motion.div>
              ) : (
                <motion.h1 className={styles.title} custom={0.4} initial="hidden" animate="show" variants={lineVariants}>
                  {titleSegments
                    ? titleSegments.map((seg, i) =>
                        seg.accent ? (
                          <span key={i} className={styles.titleAccent}>
                            {seg.text}
                          </span>
                        ) : (
                          <span key={i}>{seg.text}</span>
                        )
                      )
                    : hero.titleLine1}
                  {hero.titleLine2 && (
                    <>
                      <br />
                      {hero.titleLine2}
                    </>
                  )}
                  {hero.titleLine3 && (
                    <>
                      <br />
                      {hero.titleLine3}
                    </>
                  )}
                </motion.h1>
              )}

              {hero.descLine1 && (
                <motion.p className={styles.desc} custom={0.65} initial="hidden" animate="show" variants={lineVariants}>
                  {descSegments.map((seg, i) =>
                    seg.accent ? (
                      <strong key={i} className={styles.descAccent}>
                        {seg.text}
                      </strong>
                    ) : (
                      <span key={i}>{seg.text}</span>
                    )
                  )}
                  {hero.descLine2 && (
                    <>
                      <br />
                      <MobileBreakText text={hero.descLine2} breakClassName={styles.mobileBreak} />
                    </>
                  )}
                  {hero.descLine3 && (
                    <>
                      <br />
                      <MobileBreakText text={hero.descLine3} breakClassName={styles.mobileBreak} />
                    </>
                  )}
                </motion.p>
              )}

              {hero.brandLogo && (
                <motion.div
                  className={styles.brandLogo}
                  custom={0.85}
                  initial="hidden"
                  animate="show"
                  variants={lineVariants}
                >
                  <Image
                    src={hero.brandLogo.src}
                    alt={hero.brandLogo.alt}
                    width={hero.brandLogo.width}
                    height={hero.brandLogo.height}
                  />
                </motion.div>
              )}
            </>
          )}
        </div>
      )}

      {slides && slides.length > 1 && (
        <motion.div
          className={styles.slideNav}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 1.1 }}
        >
          <button type="button" className={styles.slideArrow} onClick={prevSlide} aria-label="이전 배경 이미지">
            <svg width="8" height="14" viewBox="0 0 8 14" fill="none" aria-hidden="true">
              <path d="M7 1L1 7L7 13" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>

          <ul className={styles.slideThumbs}>
            {slides.map((slide, i) => (
              <li key={i}>
                <button
                  type="button"
                  className={cn(styles.slideThumbBtn, i === activeSlide && styles.slideThumbBtnActive)}
                  onClick={() => goToSlide(i)}
                  aria-label={`${i + 1}번째 배경 이미지로 보기`}
                >
                  <Image src={slide.bgImage.src} alt="" fill sizes="120px" className={styles.slideThumbImg} />
                </button>
              </li>
            ))}
          </ul>

          <button type="button" className={styles.slideArrow} onClick={nextSlide} aria-label="다음 배경 이미지">
            <svg width="8" height="14" viewBox="0 0 8 14" fill="none" aria-hidden="true">
              <path d="M1 1L7 7L1 13" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
        </motion.div>
      )}

      {!(slides && slides.length > 1) && (
        <motion.div
          className={styles.scrollIndicator}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 1.1 }}
        >
          <span className={styles.scrollText}>Discover</span>
          <span className={styles.scrollLine} />
        </motion.div>
      )}

      {/* hero.mobileScrollMouse — 모바일(768px 미만) 전용 마우스 모양 스크롤 힌트, 하단 바 바로 위 가운데 */}
      {hero.mobileScrollMouse && (
        <motion.div
          className={styles.scrollMouse}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 1.1 }}
          aria-hidden
        >
          <span className={styles.scrollMouseBody}>
            <span className={styles.scrollMouseWheel} />
          </span>
          <span className={styles.scrollMouseText}>SCROLL</span>
        </motion.div>
      )}

      {mobileBar && (
        <motion.div
          className={styles.mobileBar}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.1 }}
        >
          <div className={styles.announceBar} style={mobileBar.announceBg ? { background: mobileBar.announceBg } : undefined}>
            <div className={styles.announceTrack} style={{ transform: `translateY(-${(announceIndex * 100) / mobileBar.announcements.length}%)` }}>
              {mobileBar.announcements.map((a, i) => (
                <div key={i} className={styles.announceItem}>
                  <span className={styles.announceBadge}>{a.badge}</span>
                  <p className={styles.announceText}>
                    <span className={styles.announceStrong}>{a.textStrong}</span>
                    <span className={styles.announceLight}>{a.textLight}</span>
                  </p>
                </div>
              ))}
            </div>
          </div>

          {mobileBar.bubbles ? (
            <div className={styles.bubbleRow}>
              {mobileBar.bubbles.map((b, i) =>
                b.action === 'call' ? (
                  <a
                    key={i}
                    href={`tel:${resolvedTelNumber}`}
                    onClick={handleCallClick}
                    className={styles.bubbleBtn}
                  >
                    <span className={styles.pulseDot} />
                    {b.label}
                  </a>
                ) : (
                  <button key={i} type="button" onClick={scrollToVisit} className={styles.bubbleBtn}>
                    <span className={styles.pulseDot} />
                    {b.label}
                  </button>
                )
              )}
            </div>
          ) : (
            mobileBar.bubbleText && (
              <button type="button" onClick={scrollToVisit} className={styles.promoBubble}>
                <span className={styles.pulseDot} />
                {mobileBar.bubbleText}
                <span className={styles.bubbleTail} />
              </button>
            )
          )}

          <div className={cn(styles.actionButtons, mobileBar.hideActionButtons && styles.actionButtonsHidden)}>
              <a href={`tel:${resolvedTelNumber}`} className={styles.callBtn}>
                <svg width="22" height="22" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                  <path
                    d="M14.6667 11.28V13.28C14.6674 13.4657 14.6294 13.6494 14.555 13.8196C14.4806 13.9897 14.3715 14.1424 14.2347 14.2679C14.0979 14.3934 13.9364 14.489 13.7605 14.5485C13.5846 14.608 13.3982 14.63 13.2133 14.6133C11.1619 14.3904 9.19133 13.6894 7.46 12.5667C5.84922 11.5431 4.48356 10.1774 3.46 8.56667C2.33332 6.82747 1.63216 4.84733 1.41333 2.78667C1.39667 2.60231 1.41858 2.41651 1.47767 2.24108C1.53675 2.06566 1.63171 1.90446 1.75651 1.76775C1.88131 1.63104 2.0332 1.52181 2.20253 1.44701C2.37185 1.37222 2.55489 1.33351 2.74 1.33333H4.74C5.06354 1.33015 5.37719 1.44472 5.62251 1.65569C5.86782 1.86666 6.02805 2.15963 6.07333 2.48C6.15775 3.12004 6.3143 3.74848 6.54 4.35333C6.6297 4.59195 6.64911 4.85128 6.59594 5.10059C6.54277 5.3499 6.41924 5.57874 6.24 5.76L5.39333 6.60667C6.34237 8.2757 7.7243 9.65763 9.39333 10.6067L10.24 9.76C10.4213 9.58076 10.6501 9.45723 10.8994 9.40406C11.1487 9.35089 11.4081 9.3703 11.6467 9.46C12.2515 9.6857 12.88 9.84225 13.52 9.92667C13.8438 9.97235 14.1396 10.1355 14.351 10.385C14.5624 10.6345 14.6748 10.9531 14.6667 11.28Z"
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
                {mobileBar.callLabel}
              </a>
              {/* mobileBar.visitBg/visitColor — 이 버튼만 현장 CTA 색으로(미지정 현장은 기존 --gold 그대로). 예: cheongna-arkone-prugio-3 */}
              <button
                type="button"
                className={styles.visitBtn}
                onClick={scrollToVisit}
                style={mobileBar.visitBg ? { background: mobileBar.visitBg, borderTopColor: 'transparent', color: mobileBar.visitColor } : undefined}
              >
                <svg width="22" height="22" viewBox="0 0 15 14.0625" fill="none" aria-hidden="true">
                  <path
                    d="M12.1875 1.75781H11.6016V0.585938H10.4297V1.75781H4.57031V0.585938H3.39844V1.75781H2.8125C2.16797 1.75781 1.64062 2.28516 1.64062 2.92969V12.3047C1.64062 12.9492 2.16797 13.4766 2.8125 13.4766H12.1875C12.832 13.4766 13.3594 12.9492 13.3594 12.3047V2.92969C13.3594 2.28516 12.832 1.75781 12.1875 1.75781ZM12.1875 12.3047H2.8125V4.6875H12.1875V12.3047Z"
                    fill="currentColor"
                  />
                </svg>
                {mobileBar.visitLabel}
              </button>
            </div>
        </motion.div>
      )}

      <SignaturePhoneModal open={phoneModalOpen} onClose={() => setPhoneModalOpen(false)} telNumber={resolvedTelNumber} />
    </section>
  )
}
