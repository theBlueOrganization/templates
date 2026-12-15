'use client'

import Image from 'next/image'
import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import Reveal from '../motion/Reveal'
import { cn } from '../../lib/utils'
import SignatureLightbox from '../ui/SignatureLightbox'
import styles from './ArkoneAptInfo.module.css'

// 청라 아크원 푸르지오 "아파트" 섹션 — 선착순 안내 배너 + 단지배치도 + 평면도(타입 탭).
// 예: cheongna-arkone-prugio-3-2 (요청 반영 2026-12-15, 이미지 출처: 공식 홈페이지 arkone-prugio.com 동호배치도·세대안내)
// info: {
//   id, eyebrow, title, desc,
//   banner: { kicker, headline: [앞, 강조], date, dateText, chips: [], cta, ctaTargetId },
//   siteMap: { title, desc, image: { src, alt, width, height } },
//   plans: { title, desc, tabs: [{ label, info, image }], note },
// }
// 이미지(배치도·평면도)는 누르면 확대 모달(SignatureLightbox, 탭하면 한 번 더 확대)로 봄. 줄바꿈은 문자열 안 '\n'.
const MAGNIFIER_ICON = (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <circle cx="11" cy="11" r="7" />
    <path d="m21 21-4.3-4.3M11 8v6M8 11h6" />
  </svg>
)

function Lines({ text }) {
  return text.split('\n').map((line, i) => (
    <span key={i} className={styles.line}>{line}</span>
  ))
}

function ZoomImage({ image, label, onZoom, sizes }) {
  return (
    <button type="button" className={styles.zoomTrigger} onClick={() => onZoom(image)} aria-label={`${label} 크게 보기`}>
      <Image src={image.src} alt={image.alt} width={image.width} height={image.height} sizes={sizes} className={styles.zoomImg} />
      <span className={styles.zoomIcon}>{MAGNIFIER_ICON}</span>
    </button>
  )
}

export default function ArkoneAptInfo({ info }) {
  const [index, setIndex] = useState(0)
  const [zoomImage, setZoomImage] = useState(null)
  const { banner, siteMap, plans } = info
  const tab = plans.tabs[index]

  return (
    <section id={info.id} className={styles.section}>
      {/* 선착순 안내 배너 — GTX-D,E 반영 / 12월 26일 아파트 선착순 시작 */}
      {banner && (
        <Reveal className={styles.banner}>
          <div className={styles.bannerGlow} aria-hidden="true" />
          <p className={styles.bannerKicker}>{banner.kicker}</p>
          <h2 className={styles.bannerHeadline}>
            <span>{banner.headline[0]}</span>
            <strong>{banner.headline[1]}</strong>
          </h2>
          <div className={styles.bannerDate}>
            <b>{banner.date}</b>
            <span>{banner.dateText}</span>
          </div>
          {banner.chips?.length > 0 && (
            <ul className={styles.bannerChips}>
              {banner.chips.map((c) => <li key={c}>{c}</li>)}
            </ul>
          )}
          {banner.cta && (
            <a href={`#${banner.ctaTargetId}`} className={styles.bannerCta}>{banner.cta}</a>
          )}
        </Reveal>
      )}

      <Reveal className={styles.head}>
        {info.eyebrow && <p className={styles.eyebrow}>{info.eyebrow}</p>}
        <h2 className={styles.title}>{info.title}</h2>
        {info.desc && <p className={styles.desc}><Lines text={info.desc} /></p>}
      </Reveal>

      <div className={styles.inner}>
        {/* 단지배치도 */}
        <Reveal className={styles.block}>
          <div className={styles.blockHead}>
            <h3 className={styles.blockTitle}>{siteMap.title}</h3>
            {siteMap.desc && <p className={styles.blockDesc}>{siteMap.desc}</p>}
          </div>
          <div className={styles.siteMap}>
            <ZoomImage image={siteMap.image} label={siteMap.title} onZoom={setZoomImage} sizes="(min-width: 1200px) 1160px, 100vw" />
          </div>
        </Reveal>

        {/* 평면도 — 타입 탭 */}
        <Reveal className={styles.block}>
          <div className={styles.blockHead}>
            <h3 className={styles.blockTitle}>{plans.title}</h3>
            {plans.desc && <p className={styles.blockDesc}>{plans.desc}</p>}
          </div>
          <ul className={styles.tabs} role="tablist">
            {plans.tabs.map((t, i) => (
              <li key={t.label}>
                <button
                  type="button"
                  role="tab"
                  aria-selected={i === index}
                  className={cn(styles.tab, i === index && styles.tabActive)}
                  onClick={() => setIndex(i)}
                >
                  {t.label}
                </button>
              </li>
            ))}
          </ul>
          <AnimatePresence mode="wait">
            <motion.div
              key={tab.label}
              className={styles.plan}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            >
              <p className={styles.planInfo}><Lines text={tab.info} /></p>
              <ZoomImage image={tab.image} label={`${tab.label} 평면도`} onZoom={setZoomImage} sizes="(min-width: 1200px) 1100px, 100vw" />
            </motion.div>
          </AnimatePresence>
          {plans.note && <p className={styles.note}>{plans.note}</p>}
        </Reveal>
      </div>

      <SignatureLightbox image={zoomImage} onClose={() => setZoomImage(null)} tapZoom />
    </section>
  )
}
