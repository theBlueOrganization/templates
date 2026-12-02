/** 광고비 신청 폼 공용 입력 포맷·문구 헬퍼 */

export const digits = (v) => String(v || "").replace(/\D/g, "");

export const won = (n) => Math.round(n).toLocaleString("ko-KR") + "원";

export const fmtNum = (v) => (digits(v) ? Number(digits(v)).toLocaleString("ko-KR") : "");

// 사업자번호 000-00-00000
export const fmtBiz = (v) => {
  const d = digits(v).slice(0, 10);
  return d.slice(0, 3) + (d.length > 3 ? "-" + d.slice(3, 5) : "") + (d.length > 5 ? "-" + d.slice(5, 10) : "");
};

// 휴대폰 010-0000-0000
export const fmtTel = (v) => {
  const d = digits(v).slice(0, 11);
  if (d.length < 4) return d;
  if (d.length < 8) return d.slice(0, 3) + "-" + d.slice(3);
  return d.slice(0, 3) + "-" + d.slice(3, 7) + "-" + d.slice(7);
};

// 대표 전화번호 — 1666-1050 · 02-123-4567 · 031-123-4567 · 010-1234-5678
export const fmtPhone = (v) => {
  const d = digits(v);
  const rest = (r) => (r.length <= 3 ? r : r.length <= 7 ? r.slice(0, 3) + "-" + r.slice(3) : r.slice(0, 4) + "-" + r.slice(4, 8));
  if (/^1[5-9]/.test(d)) return d.length > 4 ? d.slice(0, 4) + "-" + d.slice(4, 8) : d;
  if (d.startsWith("02")) return d.length > 2 ? "02-" + rest(d.slice(2, 10)) : d;
  return d.length > 3 ? d.slice(0, 3) + "-" + rest(d.slice(3, 11)) : d;
};

// 받침 유무로 조사 선택 — josa("견적서", "을", "를") → "견적서를"
export const josa = (w, a, b) => {
  const c = w.charCodeAt(w.length - 1) - 0xac00;
  return w + (c >= 0 && c < 11172 && c % 28 ? a : b);
};

// 패키지 구성 매체 "구글, 유튜브" → ["구글", "유튜브"]
export const splitList = (v) =>
  String(v || "")
    .split(/[,·/]+/)
    .map((x) => x.trim())
    .filter(Boolean);

// 신청 금액 → 공급가·부가세. vatIncluded=false("VAT 별도")면 금액 자체가 공급가
// (gas/adfund-apply.gs 의 splitVat_ 과 같은 규칙 — 함께 고칠 것)
export const splitVat = (amt, vatIncluded) => {
  if (vatIncluded === false) {
    const vat = Math.round(amt * 0.1);
    return { supply: amt, vat, total: amt + vat };
  }
  const supply = Math.round(amt / 1.1);
  return { supply, vat: amt - supply, total: amt };
};
