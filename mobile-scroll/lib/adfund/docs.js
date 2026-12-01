/**
 * 광고비 신청 서류 — 업로드 인코딩 + 자동 판독 호출
 *
 * 판독 엔진(현장 데이터의 autoFill):
 *  - "google": 접수용 Apps Script 웹앱(gasUrl)의 구글 드라이브 OCR. 무료. 기본값
 *  - "claude": /api/adfund-ocr (Claude API, ANTHROPIC_API_KEY 필요, 유료·정확도 높음)
 *  - false   : 자동 판독 끔(직접 입력)
 * 두 엔진 모두 같은 형식의 fields 를 돌려줌 — toFormValues() 가 폼 칸 값으로 변환
 */

import { digits, fmtBiz, fmtNum } from "./format";

export const DOCS = [
  { k: "fQ", key: "quote", t: "견적서" },
  { k: "fBiz", key: "biz", t: "사업자등록증" },
  { k: "fBank", key: "bank", t: "통장사본" },
];

export const MAX_FILE_BYTES = 10 * 1024 * 1024;

const CLAUDE_PDF_MAX = 3_000_000; // Vercel 함수 본문 4.5MB 한도(base64 증가분 감안)
const IMG_EDGE = 2000;

export const readBase64 = (file) =>
  new Promise((resolve, reject) => {
    const r = new FileReader();
    r.onload = () => resolve(String(r.result).split(",")[1] || "");
    r.onerror = () => reject(new Error(`${file.name} 파일을 읽지 못했어요`));
    r.readAsDataURL(file);
  });

// 사진은 긴 변 2000px JPEG로 줄여서 보냄(휴대폰 사진 10MB도 수백 KB로, OCR 속도도 빨라짐)
const shrinkImage = (file) =>
  new Promise((resolve, reject) => {
    const url = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => {
      const k = Math.min(1, IMG_EDGE / Math.max(img.width, img.height));
      const c = document.createElement("canvas");
      c.width = Math.round(img.width * k);
      c.height = Math.round(img.height * k);
      const ctx = c.getContext("2d");
      ctx.fillStyle = "#fff";
      ctx.fillRect(0, 0, c.width, c.height);
      ctx.drawImage(img, 0, 0, c.width, c.height);
      URL.revokeObjectURL(url);
      resolve({ type: "image/jpeg", data: c.toDataURL("image/jpeg", 0.85).split(",")[1] });
    };
    img.onerror = () => {
      URL.revokeObjectURL(url);
      reject(new Error("이 형식의 사진은 자동으로 읽지 못해요. 직접 입력해 주세요"));
    };
    img.src = url;
  });

const isPdf = (file) => file.type === "application/pdf" || /\.pdf$/i.test(file.name);

/** 서류 1장 판독 → { vendor_name, supply_amount, ... } 형식의 fields */
export async function readDoc({ engine, site, kind, file }) {
  let payload;
  if (isPdf(file)) {
    if (engine === "claude" && file.size > CLAUDE_PDF_MAX) throw new Error("파일이 커서 자동으로 읽지 못했어요. 직접 입력해 주세요");
    payload = { type: "application/pdf", data: await readBase64(file) };
  } else {
    payload = await shrinkImage(file);
  }

  let res;
  if (engine === "claude") {
    res = await fetch("/api/adfund-ocr", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ kind, ...payload }),
    });
  } else {
    if (!site.gasUrl) throw new Error("자동 입력 연결 준비 중이에요. 직접 입력해 주세요");
    // text/plain → CORS 사전요청 없이 Apps Script로 바로 전송
    res = await fetch(site.gasUrl, {
      method: "POST",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify({ action: "ocr", folder: site.driveFolder, kind, ...payload }),
    });
  }
  const out = await res.json().catch(() => ({}));
  if (!out.ok) throw new Error(out.error || "서류를 읽지 못했어요. 직접 입력해 주세요");
  return out.fields || {};
}

/** 판독 fields → 폼 칸 값 (빈 값은 빈 문자열) */
export function toFormValues(k, f, { vatIncluded }) {
  if (k === "fQ") {
    const sup = f.supply_amount || (f.total_amount ? Math.round(f.total_amount / 1.1) : 0);
    const amount = vatIncluded === false ? sup : f.total_amount || Math.round(sup * 1.1);
    return { amt: amount ? fmtNum(String(amount)) : "", name: (f.vendor_name || "").trim() };
  }
  if (k === "fBiz") {
    return {
      name: (f.company_name || "").trim(),
      ceo: (f.ceo || "").trim(),
      biz: digits(f.biz_no).length === 10 ? fmtBiz(f.biz_no) : "",
    };
  }
  return {
    bB: (f.bank_name || "").trim(),
    bH: (f.account_holder || "").trim(),
    bA: (f.account_number || "").trim(),
  };
}
