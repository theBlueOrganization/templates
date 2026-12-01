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
