"use client";

import { useState, useEffect, useRef } from "react";
import styles from "./ContactForm.module.css";

const PHONE_FIELDS = ["phone1", "phone2", "phone3"];

// variant: "popup"이면 팝업 카드 안에 들어가는 압축형(여백·글자 축소, 방문일·시간 2열, 문의 배지 숨김) — 미지정 시 기존과 동일
// heading: 폼 제목 덮어쓰기(미지정 시 "상담신청 및 방문예약") / onSuccess: 접수 성공 후 호출(팝업 닫기 등)
export default function ContactForm({ config, instanceId, variant, heading, onSuccess }) {
  const isPopup = variant === "popup";
  const { projectName, visitTimeOptions, privacyText, adminPhones, sheetId, sheetTab, theme, kakao, slug, officeLabel, disabled, inquiryCountOffset } = config;
  // 현장별 선택 동의 체크박스(미설정 현장은 기존과 동일하게 필수 동의만 노출)
  const optionalConsents = config.optionalConsents ?? [];
  // { [key]: true/false, [`${key}_channels`]: ["문자...", ...] }
  const [consents, setConsents] = useState({});
  // 선택 동의가 있으면 privacyText를 빈 줄 기준으로 나눠 항목별 "보기"로 노출
  // (0번 = 필수 동의, 1번부터 = optionalConsents 순서). 각 덩어리의 첫 줄(제목)은 체크박스 라벨과 겹치므로 제외
  const sections = optionalConsents.length
    ? (privacyText ?? "").split(/\n\s*\n/).map((sec) => {
        const [title, ...rest] = sec.trim().split("\n");
        return { title, detail: rest.join("\n").trim() };
      })
    : [];
  // 필수 동의 + 선택 동의를 같은 형태로 나열 (제목은 privacyText 각 덩어리의 첫 줄)
  const consentItems = optionalConsents.length
    ? [
        { key: "privacy_agree", title: sections[0]?.title, detail: sections[0]?.detail },
        ...optionalConsents.map((c, i) => ({ ...c, title: sections[i + 1]?.title ?? c.label, detail: c.detail ?? sections[i + 1]?.detail })),
      ]
    : [];
  const [openDetail, setOpenDetail] = useState(null);
  const detailToggle = (key, detail) => detail ? (
    <button
      type="button"
      className={styles.detailBtn}
      aria-expanded={openDetail === key}
      onClick={() => setOpenDetail((prev) => (prev === key ? null : key))}
    >
      {openDetail === key ? "닫기" : "보기"}
    </button>
  ) : null;
  const detailBox = (key, detail) => (openDetail === key && detail
    ? <div className={styles.detailBox}>{detail}</div>
    : null);
  // 실제 상담 건수에 더해 표시할 심리적 안전 수치 — 미설정 시 기존 +20 그대로 유지
  const countOffset = inquiryCountOffset ?? 20;
  const th = theme ?? {};
  // instanceId가 있으면(한 페이지에 폼이 2개 이상일 때) id 충돌을 피하기 위해 접미사를 붙임
  const sectionId = instanceId ? `contact-section-${instanceId}` : "contact-section";
  const fieldId = (base) => (instanceId ? `${base}-${instanceId}` : base);
  const [inquiryCount, setInquiryCount] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const [visible, setVisible] = useState(isPopup);
  const sectionRef = useRef(null);
  // 연락처 3칸은 의도적으로 비제어(uncontrolled) 입력 — controlled로 두면 이름 등 다른 필드
  // 입력으로 리렌더링될 때마다 React가 DOM 값을 state 값(빈 문자열)으로 되돌려버려서,
  // 브라우저 자동완성으로 채워진 값이 제출 전에 지워지는 문제가 있었음
  const phoneRefs = useRef(PHONE_FIELDS.map(() => ({ current: null }))).current;

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.05 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const params = new URLSearchParams({ sheetTab });
    if (sheetId) params.set("sheetId", sheetId);
    fetch(`/api/count?${params}`)
      .then((r) => r.json())
      .then((d) => setInquiryCount(d.count + countOffset))
      .catch(() => setInquiryCount(countOffset));
  }, [sheetTab, sheetId, countOffset]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm((prev) => ({ ...prev, [name]: type === "checkbox" ? checked : value }));
  };

  const [form, setForm] = useState({
    name: "",
    visit_date: "", visit_time: "", gift_check: false, privacy_agree: false,
  });

  const [utmSource, setUtmSource] = useState("미확인");

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    setUtmSource(params.get("utm_source") ?? "미확인");
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (disabled) return;
    if (optionalConsents.length) {
      // 모든 항목에 동의함/동의안함 중 하나를 고르게 하고, 필수 항목은 동의함이어야 접수
      if (consentItems.some((c) => consents[c.key] === undefined)) { alert("각 개인정보 동의 항목의 동의 여부를 선택해 주세요."); return; }
      if (consents.privacy_agree !== true) { alert("[필수] 개인정보 수집·이용에 동의하셔야 상담 신청이 가능합니다."); return; }
    } else if (!form.privacy_agree) { alert("개인정보 수집·이용에 동의해 주세요."); return; }
    const missingChannel = optionalConsents.find(
      (c) => c.channels?.length && consents[c.key] && !(consents[`${c.key}_channels`]?.length)
    );
    if (missingChannel) { alert("광고성 정보 희망 수신 매체를 1개 이상 선택해 주세요."); return; }
    // 비제어 입력이라 state가 아니라 실제 입력창(DOM) 값을 직접 읽음
    const phone = phoneRefs.map((r) => r.current?.value ?? "").join("-");
    setSubmitting(true);
    try {
      const res = await fetch("/api/sms", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: form.name, phone,
          visit_date: form.visit_date, visit_time: form.visit_time,
          gift_check: form.gift_check,
          privacy_agree: optionalConsents.length ? consents.privacy_agree === true : form.privacy_agree,
          consents,
          projectName,
          adminPhones,
          sheetId,
          sheetTab,
          utmSource,
          showUtmInSms: config.showUtmInSms,
          slug: slug ?? null,
          officeLabel: officeLabel ?? "",
        }),
      });
      const data = await res.json();
      if (data.success) {
        // 분석 이벤트 실패가 실제 제출 성공 처리에 영향을 주지 않도록 별도로 격리
        // 이벤트명은 GA4 예약어(자동 수집되는 form_submit)와 겹치지 않도록 form_submit_consulting 사용
        try {
          if (typeof window !== "undefined" && typeof window.gtag === "function") {
            window.gtag("event", "form_submit_consulting", {
              event_category: "consultation",
              event_label: projectName,
              utm_source: utmSource,
              // 쿼리스트링/해시는 제외(순수 경로만) — utm_source는 위에서 별도 파라미터로 이미 전송하므로
              // 중복도 없고, 앞으로 URL 쿼리에 민감한 값이 추가되더라도 GA로 새어나가지 않음
              page_location: window.location.origin + window.location.pathname,
            });
          }
        } catch {
          // GA 이벤트 실패는 무시 — 상담 신청 자체는 이미 정상 처리됨
        }
        alert("상담 신청이 완료되었습니다. 확인 후 연락드리겠습니다.");
        setInquiryCount((prev) => (prev ?? countOffset) + 1);
        setForm({ name: "", visit_date: "", visit_time: "", gift_check: false, privacy_agree: false });
        setConsents({});
        // 비제어 입력이라 state 초기화로는 안 지워지므로 DOM 값을 직접 비움
        phoneRefs.forEach((r) => { if (r.current) r.current.value = ""; });
        onSuccess?.();
      } else {
        alert(data.message ?? "오류가 발생했습니다. 다시 시도해주세요.");
      }
    } catch {
      alert("전송에 실패했습니다. 네트워크 상태를 확인해 주세요.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section
      id={sectionId}
      className={isPopup ? `${styles.section} ${styles.popup}` : styles.section}
      style={isPopup ? undefined : { background: th.contactSection?.background }}
      ref={sectionRef}
    >
      <form
        className={`${styles.box} ${visible ? styles.visible : ""}`}
        onSubmit={handleSubmit}
        noValidate
      >
        <h2 className={styles.heading}>{heading ?? "상담신청 및 방문예약"}</h2>

        <div className={styles.group}>
          <label className={styles.label} htmlFor={fieldId("name")}>1. 성명 <span className={styles.required}>*</span></label>
          <input className={styles.input} id={fieldId("name")} name="name" type="text" value={form.name} onChange={handleChange} minLength={2} maxLength={10} required placeholder="홍길동" />
        </div>

        <div className={styles.group}>
          <label className={styles.label}>2. 연락처 <span className={styles.required}>*</span></label>
          <div className={styles.telBox}>
            <input className={styles.telInput} ref={phoneRefs[0]} name="phone1" type="tel" inputMode="numeric" autoComplete="off" maxLength={3} minLength={3} required />
            <span className={styles.hyphen}>-</span>
            <input className={styles.telInput} ref={phoneRefs[1]} name="phone2" type="tel" inputMode="numeric" autoComplete="off" maxLength={4} minLength={3} required />
            <span className={styles.hyphen}>-</span>
            <input className={styles.telInput} ref={phoneRefs[2]} name="phone3" type="tel" inputMode="numeric" autoComplete="off" maxLength={4} minLength={4} required />
          </div>
        </div>

        <div className={isPopup ? `${styles.group} ${styles.half}` : styles.group}>
          <label className={styles.label} htmlFor={fieldId("visit_date")}>3. 방문예약일자</label>
          <input className={styles.input} id={fieldId("visit_date")} name="visit_date" type="date" value={form.visit_date} onChange={handleChange} />
        </div>

        <div className={isPopup ? `${styles.group} ${styles.half}` : styles.group}>
          <label className={styles.label} htmlFor={fieldId("visit_time")}>4. 방문예약시간</label>
          <select className={styles.input} id={fieldId("visit_time")} name="visit_time" value={form.visit_time} onChange={handleChange}>
            <option value="">-방문시간선택-</option>
            {visitTimeOptions.map((t) => (<option key={t} value={t}>{t}</option>))}
          </select>
        </div>

        {!config.hideGiftCheck && (
          <label className={styles.checkLabel}>
            <input className={styles.checkbox} type="checkbox" name="gift_check" checked={form.gift_check} onChange={handleChange} />
            사은품 증정 고객 등록하기
          </label>
        )}

        {/* 선택 동의 현장은 제목·텍스트 박스 없이 항목별 "보기"로만 노출 */}
        {optionalConsents.length ? (
          <div className={styles.privacySection} />
        ) : (
          <div className={styles.privacySection}>
            <p className={styles.privacyTitle}>개인정보 수집·이용 및 처리 위탁에 관한 동의 (필수)</p>
            <textarea className={styles.privacyText} readOnly aria-label="개인정보 수집·이용 동의 내용" value={privacyText} />
          </div>
        )}

        {!optionalConsents.length && (
          <label className={styles.checkLabel}>
            <input className={styles.checkbox} type="checkbox" name="privacy_agree" checked={form.privacy_agree} onChange={handleChange} required />
            개인정보 수집·이용에 동의합니다
          </label>
        )}

        {/* 선택 동의 현장: 항목마다 제목 + [보기] + □동의함 □동의안함 */}
        {consentItems.map((c) => {
          const channelsKey = `${c.key}_channels`;
          const selected = consents[channelsKey] ?? [];
          const choose = (value) => (e) => {
            // 같은 칸을 다시 누르면 선택 해제(미선택), 동의안함이면 수신 매체도 해제
            const v = e.target.checked ? value : undefined;
            setConsents((prev) => ({ ...prev, [c.key]: v, ...(c.channels && v !== true ? { [channelsKey]: [] } : {}) }));
          };
          return (
            <div key={c.key} className={styles.consentItem}>
              {/* 왼쪽: 제목 + [보기](글자 바로 옆) / 오른쪽: □동의함 □동의안함 */}
              <div className={styles.consentRow}>
                <span className={styles.consentTitle}>
                  {c.title}
                  {detailToggle(c.key, c.detail)}
                </span>
                <span className={styles.consentChoices}>
                  <label className={styles.channelLabel}>
                    <input className={styles.checkbox} type="checkbox" checked={consents[c.key] === true} onChange={choose(true)} />
                    동의함
                  </label>
                  <label className={styles.channelLabel}>
                    <input className={styles.checkbox} type="checkbox" checked={consents[c.key] === false} onChange={choose(false)} />
                    동의안함
                  </label>
                </span>
              </div>
              {detailBox(c.key, c.detail)}
              {c.channels?.length > 0 && consents[c.key] === true && (
                <div className={styles.channelRow}>
                  {c.channels.map((ch) => (
                    <label key={ch} className={styles.channelLabel}>
                      <input
                        className={styles.checkbox}
                        type="checkbox"
                        checked={selected.includes(ch)}
                        onChange={(e) => {
                          const on = e.target.checked;
                          setConsents((prev) => {
                            const cur = prev[channelsKey] ?? [];
                            return { ...prev, [channelsKey]: on ? [...cur, ch] : cur.filter((v) => v !== ch) };
                          });
                        }}
                      />
                      {ch}
                    </label>
                  ))}
                </div>
              )}
            </div>
          );
        })}

        <div className={styles.submitWrap}>
          <button
            type="submit"
            className={styles.submitBtn}
            disabled={submitting || disabled}
            style={{
              background: th.ContactForm_submitBtn?.background,
              color:      th.ContactForm_submitBtn?.color,
              fontSize:   th.ContactForm_submitBtn?.fontSize,
              // 미설정 시 기존 CSS 기본값(파란색 그림자) 그대로 유지, 다른 현장 영향 없음
              ...(th.ContactForm_submitBtn?.shadowColor
                ? { boxShadow: `0 4px 14px ${th.ContactForm_submitBtn.shadowColor}` }
                : {}),
            }}
          >
            {submitting ? "전송 중..." : "지금 신청하고 혜택 받기"}
          </button>
          {!isPopup && <div className={styles.badge}>
            <span className={styles.badgeText}>
              🔥 오늘까지 <strong>{inquiryCount !== null ? inquiryCount : "..."}</strong>명이 문의했습니다
            </span>
          </div>}
        </div>
      </form>
    </section>
  );
}