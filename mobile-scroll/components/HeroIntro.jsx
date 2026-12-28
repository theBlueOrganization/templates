"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import styles from "./HeroIntro.module.css";

// hero.intro가 있는 현장만 — 시티오씨엘 9단지(adaptive-landing SignatureHeroOciel) 인트로의 모바일 구조를 재구성.
// 검은 화면에 원 2개가 그려짐 → 로고(+문구) 페이드인 → 원 안에 배경 사진이 차오름 → 원이 화면 전체로 열림 →
// 오버레이가 사라지며 히어로 본편 애니메이션 시작(onDone). SKIP 버튼·스크롤·터치·키 입력으로 즉시 건너뜀.
// intro: { logo?: { src, alt, width, height }, title?: string, clipBg: string }
const INTRO_MS = 6000;
// intro.variant === "reveal" — 서울원 아이파크식: 흰 화면 → 원 안 낮 사진이 커짐 → 화면 전체로 열림 →
// 저녁 사진으로 전환 → 가는 곡선 + 카피(kicker/title/sub) 등장. 약 7초
// intro: { variant: "reveal", images: [낮, 저녁], kicker?, title?, sub?, background? }
const REVEAL_MS = 7200;
// intro.variant === "video" — 흐릿한 배경 영상 위에 로고 → 영문 소/대 → 국문이 차례로 떠오름(약 4.8초)
// intro: { variant: "video", video, poster?, background?, logo?: { src, alt, width, height }, lines?: [영문 소, 영문 대, 국문] }
const VIDEO_MS = 4800;
const FADE_MS = 700;

export default function HeroIntro({ intro, onDone }) {
  const [open, setOpen] = useState(false);
  const [leaving, setLeaving] = useState(false);
  const [gone, setGone] = useState(false);
  const doneRef = useRef(false);

  const finish = useCallback(() => {
    if (doneRef.current) return;
    doneRef.current = true;
    setLeaving(true);
    onDone?.();
    // 팝업이 인트로 종료를 기다리는 현장(popupAfterIntro)용 신호 — PopupBanner가 구독
    window.__heroIntroDone = true;
    window.dispatchEvent(new Event("hero-intro-done"));
    setTimeout(() => setGone(true), FADE_MS);
  }, [onDone]);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      finish();
      return;
    }
    const raf = requestAnimationFrame(() => setOpen(true));
    const timer = setTimeout(finish, intro.variant === "reveal" ? REVEAL_MS : intro.variant === "video" ? VIDEO_MS : INTRO_MS);
    // 인트로 도중 스크롤/터치를 시도하면 기다리게 하지 않고 바로 본편으로
    window.addEventListener("wheel", finish, { passive: true });
    window.addEventListener("touchmove", finish, { passive: true });
    window.addEventListener("keydown", finish);
    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(timer);
      window.removeEventListener("wheel", finish);
      window.removeEventListener("touchmove", finish);
      window.removeEventListener("keydown", finish);
    };
  }, [finish, intro.variant]);

  if (gone) return null;

  if (intro.variant === "video") {
    const [small, large, kor] = intro.lines ?? [];
    return (
      <div
        className={[styles.intro, styles.vIntro, open && styles.open, leaving && styles.leaving].filter(Boolean).join(" ")}
        style={intro.background ? { background: intro.background } : undefined}
        onClick={finish}
        aria-hidden="true"
      >
        <div className={styles.vScreen}>
          {intro.poster && <span className={styles.vPoster} style={{ backgroundImage: `url(${intro.poster})` }} />}
          {intro.video && <video className={styles.vVideo} src={intro.video} poster={intro.poster} muted playsInline autoPlay loop preload="auto" />}
          <span className={styles.vWash} />
        </div>
        <div className={styles.vCopy}>
          {intro.logo && (
            <img src={intro.logo.src} alt={intro.logo.alt ?? ""} width={intro.logo.width} height={intro.logo.height} className={styles.vLogo} />
          )}
          {small && <p className={styles.vSmall}>{small}</p>}
          {large && <p className={styles.vLarge}>{large}</p>}
          {kor && <p className={styles.vKor}>{kor}</p>}
        </div>
        <button
          type="button"
          className={styles.skipBtn}
          onClick={(e) => {
            e.stopPropagation();
            finish();
          }}
        >
          SKIP
        </button>
      </div>
    );
  }

  if (intro.variant === "reveal") {
    const [dayImg, nightImg] = intro.images ?? [];
    return (
      <div
        className={[styles.intro, styles.reveal, open && styles.open, leaving && styles.leaving].filter(Boolean).join(" ")}
        style={intro.background ? { background: intro.background } : undefined}
        onClick={finish}
        aria-hidden="true"
      >
        <div className={styles.revealClip}>
          {dayImg && <span className={styles.revealDay} style={{ backgroundImage: `url(${dayImg})` }} />}
          {nightImg && <span className={styles.revealNight} style={{ backgroundImage: `url(${nightImg})` }} />}
          <span className={styles.revealShade} />
        </div>

        <div className={styles.revealCopy}>
          {intro.kicker && <p className={styles.revealKicker}>{intro.kicker}</p>}
          <svg className={styles.revealArc} viewBox="0 0 400 60" preserveAspectRatio="none">
            <path d="M0 58 Q200 -18 400 58" fill="none" stroke="#fff" strokeWidth="1.2" vectorEffect="non-scaling-stroke" />
          </svg>
          {intro.title && <p className={styles.revealTitle}>{intro.title}</p>}
          {intro.sub && <p className={styles.revealSub}>{intro.sub}</p>}
        </div>

        <button
          type="button"
          className={`${styles.skipBtn} ${styles.revealSkip}`}
          onClick={(e) => {
            e.stopPropagation();
            finish();
          }}
        >
          SKIP
        </button>
      </div>
    );
  }

  return (
    <div
      className={[styles.intro, open && styles.open, leaving && styles.leaving].filter(Boolean).join(" ")}
      onClick={finish}
      aria-hidden="true"
    >
      <div className={styles.cirWrap}>
        {[styles.cirA, styles.cirB].map((c) => (
          <div key={c} className={`${styles.cir} ${c}`}>
            <svg viewBox="-1 -1 502 502" xmlns="http://www.w3.org/2000/svg">
              <circle cx="250" cy="250" r="250" fill="none" stroke="#fff" strokeWidth="1.4" />
            </svg>
          </div>
        ))}
      </div>

      <div className={styles.clip}>
        <span style={{ backgroundImage: `url(${intro.clipBg})` }} />
      </div>

      <div className={styles.logo}>
        {intro.logo && (
          <img src={intro.logo.src} alt={intro.logo.alt ?? ""} width={intro.logo.width} height={intro.logo.height} className={styles.logoImg} />
        )}
        {intro.title && <p className={styles.logoTitle}>{intro.title}</p>}
      </div>

      <button
        type="button"
        className={styles.skipBtn}
        onClick={(e) => {
          e.stopPropagation();
          finish();
        }}
      >
        SKIP
      </button>
    </div>
  );
}
