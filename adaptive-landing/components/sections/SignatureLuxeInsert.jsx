'use client'

import { Fragment, useEffect, useRef } from 'react'
import Image from 'next/image'
import { cn } from '../../lib/utils'
import styles from './SignatureLuxeOfficial.module.css'

// 신분평 에피트 더웨이시티 등 luxe 공식 홈페이지형 화면(SignatureLuxeOfficial)의 섹션 일부를
// 다른 화면 안에 끼워 넣을 때 쓰는 블록 — 같은 CSS(SignatureLuxeOfficial.module.css)를 그대로 사용.
//   blocks: ['concept', 'paradigm', 'overview', 'location', 'premium'] 중 그릴 것(순서대로)
//   data: { palette, concept, paradigm, overview, location, premium } — 각 항목 형식은 SignatureLuxeOfficial의 luxe.* 와 동일
//   onZoom: 위치도 확대(부모의 라이트박스)
// 사용 현장: cheongna-arkone-prugio-5(SignatureJeilOfficial 안에서 jeil.luxeBlocks로).
// (같은 CSS를 쓰는 SignatureLuxeBlocks.jsx는 기존 섹션형 페이지용 LuxeOverview·LuxePremium — 별개)

function Lines({ text }) {
  const parts = String(text).split('\n')
  return parts.map((p, i) => (
    <Fragment key={i}>
      {p}
      {i < parts.length - 1 && <br />}
    </Fragment>
  ))
}

const ZOOM_ICON = (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
    <circle cx="11" cy="11" r="7" /><path d="m21 21-4.3-4.3M11 8v6M8 11h6" />
  </svg>
)

function Concept({ concept }) {
  return (
    <section id="concept" className={styles.concept}>
      <div className={cn(styles.conceptInner, styles.reveal)}>
        <div className={styles.conceptEmblem}>
          <Image src={concept.image.src} alt={concept.image.alt} width={concept.image.width} height={concept.image.height} sizes="(max-width: 1023px) 86vw, 520px" />
        </div>
        <div className={styles.conceptText}>
          <span className={styles.sparkle} aria-hidden="true">✦</span>
          <h2>{concept.title}</h2>
          <p className={styles.acronym}>
            {concept.acronym.map(([b, rest]) => (<span key={b + rest}><b>{b}</b>{rest}</span>))}
          </p>
          <p className={styles.conceptDesc}><Lines text={concept.desc} /></p>
        </div>
      </div>
    </section>
  )
}

function Paradigm({ paradigm }) {
  return (
    <section id="paradigm" className={styles.paradigm}>
      <Image className={styles.paradigmBg} src={paradigm.bg.src} alt="" fill sizes="100vw" aria-hidden="true" />
      <div className={cn(styles.paradigmInner, styles.reveal)}>
        <h2 className={styles.paradigmTitle}>
          {paradigm.title}
          {paradigm.script && <span className={styles.paradigmScript}>{paradigm.script}</span>}
        </h2>
        <p className={styles.paradigmLead}><Lines text={paradigm.lead} /></p>
        <span className={styles.paradigmLine} aria-hidden="true" />
        <p className={styles.paradigmDesc}><Lines text={paradigm.desc} /></p>
      </div>
    </section>
  )
}

function Overview({ overview }) {
  return (
    <section id="overview" className={styles.overview}>
      <Image className={styles.bgCover} src={overview.bg.src} alt="" fill sizes="100vw" aria-hidden="true" />
      <div className={styles.overviewInner}>
        <div className={cn(styles.overviewLeft, styles.reveal)}>
          {overview.small && <p className={styles.overviewSmall}><Lines text={overview.small} /></p>}
          <p className={styles.overviewLead}><Lines text={overview.lead} /></p>
          <h2 className={styles.bigWord}>{overview.word}</h2>
        </div>
        <div className={cn(styles.overviewRight, styles.reveal)}>
          <p className={styles.overviewCatch}><Lines text={overview.catch} /></p>
          <dl className={styles.stats}>
            {overview.stats.map((s) => (
              <div key={s.label}>
                <dt>{s.label}</dt>
                <dd>{s.pre && <small>{s.pre}</small>}<strong>{s.value}</strong><em>{s.unit}</em></dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
      <div className={cn(styles.specWrap, styles.reveal)}>
        <dl className={styles.spec}>
          {overview.specs.map((s) => (
            <div key={s.label}><dt>{s.label}</dt><dd><Lines text={s.value} /></dd></div>
          ))}
        </dl>
        <p className={styles.note}>{overview.notice}</p>
      </div>
    </section>
  )
}

function Location({ location, onZoom }) {
  return (
    <section id="location" className={styles.location}>
      <div className={styles.wordBand}>
        <Image className={styles.bgCover} src={location.band.src} alt="" fill sizes="100vw" aria-hidden="true" />
        <p className={styles.bandTop} aria-hidden="true">{location.bandTop}</p>
        <p className={styles.bandWord} style={location.bandWordStyle} aria-hidden="true"><Lines text={location.bandWord} /></p>
      </div>
      <div className={styles.central}>
        <div className={cn(styles.centralText, styles.reveal)}>
          <p className={styles.eyebrowEn}>{location.eyebrow}</p>
          <h2><Lines text={location.title} /></h2>
          <p><Lines text={location.desc} /></p>
          <ol className={styles.points}>
            {location.points.map((p) => (
              <li key={p.num}>
                <span className={styles.pointNum}>{p.num}</span>
                <div><em>{p.category}</em><strong>{p.title}</strong><small>{p.desc}</small></div>
              </li>
            ))}
          </ol>
        </div>
        <div className={cn(styles.centralMap, styles.reveal)}>
          <button type="button" className={styles.mapBtn} onClick={() => onZoom?.(location.map)} aria-label="위치도 크게 보기">
            <Image src={location.map.src} alt={location.map.alt} width={location.map.width} height={location.map.height} sizes="(max-width: 1023px) 100vw, 55vw" />
            <span className={styles.zoomIcon}>{ZOOM_ICON}</span>
          </button>
          <p className={styles.smallNote}>{location.note}</p>
        </div>
      </div>
    </section>
  )
}

// 신분평 에피트 더웨이시티 PREMIUM — 배경 사진 머리(headBg 있을 때만) + 소개 + 3열 카드(사진 위 PREMIUM 0N 태그)
function Premium({ premium }) {
  return (
    <section id="premium" className={styles.premium}>
      {premium.headBg && (
        <div className={styles.premiumHead}>
          <Image className={styles.bgCover} src={premium.headBg.src} alt="" fill sizes="100vw" aria-hidden="true" />
          <div className={cn(styles.premiumHeadText, styles.reveal)}>
            <span className={styles.sparkle} aria-hidden="true">✦</span>
            <h2><Lines text={premium.headTitle} /></h2>
            {premium.headSub && <p>{premium.headSub}</p>}
          </div>
        </div>
      )}
      <div className={styles.premiumBody}>
        {premium.introTitle && (
          <div className={cn(styles.premiumIntro, styles.reveal)}>
            <h3><Lines text={premium.introTitle} /></h3>
            {premium.introLines?.map((l) => (<p key={l}><Lines text={l} /></p>))}
          </div>
        )}
        <ul className={styles.premiumCards}>
          {premium.cards.map((p) => (
            <li key={p.num} className={styles.reveal}>
              <div className={styles.premiumCardImg}>
                <Image src={p.image} alt={p.alt} fill sizes="(max-width: 1023px) 92vw, 33vw" />
                <span>PREMIUM {p.num}</span>
              </div>
              <em>{p.en}</em>
              <strong>{p.title}</strong>
              <span>{p.desc}</span>
            </li>
          ))}
        </ul>
        {premium.note && <p className={styles.aiNote}>{premium.note}</p>}
      </div>
    </section>
  )
}

export default function SignatureLuxeInsert({ blocks, data, onZoom }) {
  const rootRef = useRef(null)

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
  }, [])

  const render = {
    concept: () => data.concept && <Concept key="concept" concept={data.concept} />,
    paradigm: () => data.paradigm && <Paradigm key="paradigm" paradigm={data.paradigm} />,
    overview: () => data.overview && <Overview key="overview" overview={data.overview} />,
    location: () => data.location && <Location key="location" location={data.location} onZoom={onZoom} />,
    premium: () => data.premium && <Premium key="premium" premium={data.premium} />,
  }

  return (
    <div ref={rootRef} className={styles.page} style={data.palette}>
      <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Aboreto&family=Noto+Serif+KR:wght@400;500;600&display=swap" precedence="default" />
      {blocks.map((b) => render[b]?.())}
    </div>
  )
}
