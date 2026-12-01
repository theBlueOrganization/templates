"use client";

import { useMemo, useRef, useState } from "react";
import s from "./AdfundApplyForm.module.css";

const MAX_BYTES = 10 * 1024 * 1024;

const FILES = [
  { k: "fQ", key: "quote", t: "견적서" },
  { k: "fBiz", key: "biz", t: "사업자등록증" },
  { k: "fBank", key: "bank", t: "통장사본" },
];

const F = {
  fQ: "견적서", fBiz: "사업자등록증", fBank: "통장사본", staff: "업체 담당자", tel: "담당자 연락처",
  name: "업체명", ceo: "대표자", biz: "사업자번호", bB: "은행", bH: "예금주", bA: "계좌번호",
  amt: "신청 금액", bon: "본부", team: "팀", who: "신청자 이름", pkN: "패키지명", pkM: "구성 매체", media: "매체",
};
const AUTO = ["name", "ceo", "biz", "bB", "bH", "bA"];

const digits = (v) => String(v || "").replace(/\D/g, "");
const won = (n) => Math.round(n).toLocaleString("ko-KR") + "원";
const fmtNum = (v) => (digits(v) ? Number(digits(v)).toLocaleString("ko-KR") : "");
const fmtBiz = (v) => {
  const d = digits(v).slice(0, 10);
  return d.slice(0, 3) + (d.length > 3 ? "-" + d.slice(3, 5) : "") + (d.length > 5 ? "-" + d.slice(5, 10) : "");
};
const fmtTel = (v) => {
  const d = digits(v).slice(0, 11);
  if (d.length < 4) return d;
  if (d.length < 8) return d.slice(0, 3) + "-" + d.slice(3);
  return d.slice(0, 3) + "-" + d.slice(3, 7) + "-" + d.slice(7);
};
// 받침 유무로 조사 선택
const josa = (w, a, b) => {
  const c = w.charCodeAt(w.length - 1) - 0xac00;
  return w + (c >= 0 && c < 11172 && c % 28 ? a : b);
};
const pkMediaList = (v) => v.split(/[,·/]+/).map((x) => x.trim()).filter(Boolean);

const readBase64 = (file) =>
  new Promise((resolve, reject) => {
    const r = new FileReader();
    r.onload = () => resolve(String(r.result).split(",")[1] || "");
    r.onerror = () => reject(new Error(`${file.name} 파일을 읽지 못했어요`));
    r.readAsDataURL(file);
  });

// ─── 서류 자동 판독(/api/adfund-ocr) ─────────────────────────
const OCR_PDF_MAX = 3_000_000; // 원본 바이트 — base64로 4MB 남짓, Vercel 본문 한도 안
const OCR_IMG_EDGE = 2000;

// 사진은 긴 변 2000px JPEG로 줄여서 보냄(휴대폰 사진 10MB도 수백 KB로)
const shrinkImage = (file) =>
  new Promise((resolve, reject) => {
    const url = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => {
      const k = Math.min(1, OCR_IMG_EDGE / Math.max(img.width, img.height));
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

async function readDoc(kind, file) {
  let payload;
  if (file.type === "application/pdf" || /\.pdf$/i.test(file.name)) {
    if (file.size > OCR_PDF_MAX) throw new Error("파일이 커서 자동으로 읽지 못했어요. 직접 입력해 주세요");
    payload = { type: "application/pdf", data: await readBase64(file) };
  } else {
    payload = await shrinkImage(file);
  }
  const res = await fetch("/api/adfund-ocr", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ kind, ...payload }),
  });
  const out = await res.json().catch(() => ({}));
  if (!out.ok) throw new Error(out.error || "서류를 읽지 못했어요. 직접 입력해 주세요");
  return out.fields;
}

function DropBox({ id, file, error, onFile, status }) {
  const input = useRef(null);
  const [over, setOver] = useState(false);
  const pick = (f) => f && onFile(f);
  return (
    <div
      className={[s.drop, over && s.over, file && s.has, error && s.err].filter(Boolean).join(" ")}
      onClick={() => !file && input.current?.click()}
      onDragOver={(e) => {
        e.preventDefault();
        setOver(true);
      }}
      onDragLeave={() => setOver(false)}
      onDrop={(e) => {
        e.preventDefault();
        setOver(false);
        pick(e.dataTransfer.files?.[0]);
      }}
    >
      <input
        ref={input}
        id={id}
        type="file"
        accept=".pdf,image/*"
        onChange={(e) => {
          pick(e.target.files?.[0]);
          e.target.value = "";
        }}
      />
      {file ? (
        <>
          <p className={s.dropName}>📄 {file.name}</p>
          {status && <p className={`${s.ocrSt} ${status.err ? s.ocrErr : ""}`}>{status.text}</p>}
          <div className={s.dropAct}>
            <button type="button" className={`${s.btn} ${s.sm}`} onClick={() => input.current?.click()}>
              다른 파일로 바꾸기
            </button>
            <button type="button" className={`${s.btn} ${s.sm}`} onClick={() => onFile(null)}>
              삭제
            </button>
          </div>
        </>
      ) : (
        <div className={s.dropIdle}>파일을 끌어놓거나 눌러서 선택</div>
      )}
    </div>
  );
}

export default function AdfundApplyForm({ site }) {
  // 서류를 올리면 /api/adfund-ocr로 읽어서 빈 칸을 채움(직접 고친 칸은 덮어쓰지 않음). false면 직접 입력만
  const ocr = site.autoFill !== false;
  const autoPh = ocr ? "서류 올리면 자동 입력" : "";
  const vatLabel = site.vatIncluded === false ? "VAT 별도" : "VAT 포함";

  const [v, setV] = useState({
    bon: "", team: "", who: "", staff: "", tel: "", amt: "", pkN: "", pkM: "",
    name: "", ceo: "", biz: "", bB: "", bH: "", bA: "",
  });
  const [files, setFiles] = useState({ fQ: null, fBiz: null, fBank: null });
  const [medias, setMedias] = useState([]);
  const [pk, setPk] = useState(false);
  const [shown, setShown] = useState([]); // 신청하기 눌렀을 때 빨갛게 표시할 항목
  const [pop, setPop] = useState(null);
  const [sending, setSending] = useState(false);
  const [done, setDone] = useState(null);
  const [copied, setCopied] = useState(false);
  const [ocrSt, setOcrSt] = useState({}); // 파일칸별 판독 상태
  const [autoKeys, setAutoKeys] = useState([]); // 자동으로 채워진 칸
  const touched = useRef(new Set()); // 사람이 직접 고친 칸 — 자동 입력이 덮어쓰지 않음
  const ocrSeq = useRef({}); // 파일을 연달아 바꿨을 때 늦게 온 이전 결과 무시
  const nameFromBiz = useRef(false); // 업체명은 사업자등록증 판독값을 견적서보다 우선

  const set = (k, val) => {
    touched.current.add(k);
    setAutoKeys((p) => p.filter((x) => x !== k));
    setV((p) => ({ ...p, [k]: val }));
  };

  const applyAuto = (vals) => {
    const keys = Object.keys(vals).filter((k) => vals[k] && !touched.current.has(k));
    if (!keys.length) return 0;
    setV((p) => ({ ...p, ...Object.fromEntries(keys.map((k) => [k, vals[k]])) }));
    setAutoKeys((p) => [...new Set([...p, ...keys])]);
    return keys.length;
  };

  const toFields = (k, f) => {
    if (k === "fQ") {
      const sup = f.supply_amount || (f.total_amount ? Math.round(f.total_amount / 1.1) : 0);
      const amount = site.vatIncluded === false ? sup : f.total_amount || Math.round(sup * 1.1);
      return { amt: amount ? fmtNum(String(amount)) : "", name: f.vendor_name?.trim() };
    }
    if (k === "fBiz") return { name: f.company_name?.trim(), ceo: f.ceo?.trim(), biz: digits(f.biz_no).length === 10 ? fmtBiz(f.biz_no) : "" };
    return { bB: f.bank_name?.trim(), bH: f.account_holder?.trim(), bA: f.account_number?.trim() };
  };

  async function runOcr(k, file) {
    const seq = (ocrSeq.current[k] || 0) + 1;
    ocrSeq.current[k] = seq;
    setOcrSt((p) => ({ ...p, [k]: { text: "서류 읽는 중… 칸이 자동으로 채워져요" } }));
    try {
      const fields = await readDoc(FILES.find((x) => x.k === k).key, file);
      if (ocrSeq.current[k] !== seq) return;
      // 견적서의 업체명은 사업자등록증 판독값이 있으면 그쪽을 우선
      const vals = toFields(k, fields);
      if (k === "fQ" && nameFromBiz.current) delete vals.name;
      if (k === "fBiz" && vals.name) nameFromBiz.current = true;
      const n = applyAuto(vals);
      setOcrSt((p) => ({
        ...p,
        [k]: n ? { text: "✓ 자동 입력됨 · 내용이 맞는지 확인해 주세요" } : { text: "읽을 값을 찾지 못했어요. 직접 입력해 주세요", err: true },
      }));
    } catch (e) {
      if (ocrSeq.current[k] !== seq) return;
      setOcrSt((p) => ({ ...p, [k]: { text: e.message, err: true } }));
    }
  }

  const filled = (k) => {
    if (k in files) return !!files[k];
    if (k === "biz") return digits(v.biz).length === 10;
    if (k === "tel") return digits(v.tel).length >= 10;
    if (k === "amt") return Number(digits(v.amt)) > 0;
    if (k === "media") return medias.length > 0 || pk;
    return !!String(v[k] || "").trim();
  };

  // 참고 페이지와 같은 순서: 신청자 → 업체 담당자 → 서류 → 매체·금액 → 업체 정보
  const groups = [
    ["bon", "team", "who"],
    ["staff", "tel"],
    ["fQ", "fBiz", "fBank"],
    ["media", ...(pk ? ["pkN"] : []), ...(pk && !medias.length ? ["pkM"] : []), "amt"],
    AUTO,
  ].map((g) =>
    g.filter((k) => (k === "pkM" ? !pkMediaList(v.pkM).length : !filled(k))),
  );
  const miss = groups.flat();
  const earlier = groups.slice(0, 4).flat();
  const popMiss = earlier.length ? earlier : groups[4];
  const isErr = (k) => shown.includes(k) && miss.includes(k);

  const amt = Number(digits(v.amt));
  const supply = Math.round(amt / 1.1);

  const popLine = (k) => {
    if (k in files) return josa(F[k], "을", "를") + " 올려 주세요";
    if (k === "amt" && ocr) return "견적서를 올리면 금액이 채워져요";
    if (k === "media") return "매체를 골라 주세요";
    return josa(F[k], "이", "가") + " 빠졌어요";
  };

  const setFile = (k, f) => {
    if (f && f.size > MAX_BYTES) {
      setPop({ title: "파일이 너무 커요", lines: [`${f.name}`], sub: "10MB 이하 파일로 올려 주세요" });
      return;
    }
    setFiles((p) => ({ ...p, [k]: f }));
    if (!f) {
      ocrSeq.current[k] = (ocrSeq.current[k] || 0) + 1;
      setOcrSt((p) => ({ ...p, [k]: null }));
    } else if (ocr) runOcr(k, f);
  };

  const toggleMedia = (m) => setMedias((p) => (p.includes(m) ? p.filter((x) => x !== m) : [...p, m]));

  const finalMedias = useMemo(
    () => [...new Set([...site.media.filter((m) => medias.includes(m)), ...(pk ? pkMediaList(v.pkM) : [])])],
    [medias, pk, v.pkM, site.media],
  );

  async function submit() {
    if (miss.length) {
      setShown(popMiss);
      setPop({ title: "아직 빠진 게 있어요", lines: popMiss.map(popLine) });
      return;
    }
    if (!site.gasUrl) {
      setPop({ title: "접수 연결 준비 중이에요", lines: ["관리자에게 문의해 주세요"] });
      return;
    }
    setSending(true);
    try {
      const enc = {};
      for (const f of FILES) {
        const file = files[f.k];
        enc[f.key] = { name: file.name, type: file.type, data: await readBase64(file) };
      }
      const body = {
        site: site.slug,
        bon: v.bon, team: v.team, who: v.who.trim(), staff: v.staff.trim(), tel: v.tel.trim(),
        medias: finalMedias, pkg: pk ? v.pkN.trim() : "", pkgMedias: pk ? pkMediaList(v.pkM).join(", ") : "",
        amt, rate: site.rate,
        name: v.name.trim(), ceo: v.ceo.trim(), bizno: v.biz,
        bankName: v.bB.trim(), bankHolder: v.bH.trim(), bankAcct: v.bA.trim(),
        files: enc,
      };
      // text/plain → CORS 사전요청(preflight) 없이 Apps Script로 바로 전송
      const res = await fetch(site.gasUrl, {
        method: "POST",
        headers: { "Content-Type": "text/plain;charset=utf-8" },
        body: JSON.stringify(body),
      });
      const out = await res.json();
      if (!out.ok) throw new Error(out.error || "접수에 실패했어요");
      setDone({ receiptNo: out.receiptNo, name: body.name });
      window.scrollTo(0, 0);
    } catch (e) {
      setPop({ title: "접수하지 못했어요", lines: [e.message || String(e)], sub: "잠시 후 다시 시도해 주세요" });
    } finally {
      setSending(false);
    }
  }

  const autoLabel = (t) => (
    <label>
      {t} {ocr && <span className={s.autotag}>자동 입력</span>}
    </label>
  );
  const autoInput = (k, props = {}) => (
    <input
      id={k}
      className={[ocr && s.autof, isErr(k) && s.errIn].filter(Boolean).join(" ")}
      placeholder={autoPh}
      value={v[k]}
      onChange={(e) => set(k, e.target.value)}
      {...props}
    />
  );

  if (done) {
    return (
      <main className={s.page}>
        <link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/variable/pretendardvariable-dynamic-subset.min.css" precedence="default" />
        <div className={`${s.card} ${s.form} ${s.done}`}>
          <div className={s.big}>✓</div>
          <h2 className={s.q} style={{ marginTop: 10 }}>신청 완료</h2>
          <p className={s.sub}>관리자 화면에 바로 올라가요</p>
          <div className={s.doneBox}>
            <b>접수번호</b>
            <div className={s.siteinfo} style={{ margin: "2px 0 8px" }}>
              서류 3개(견적서 · 사업자등록증 · 통장사본) 제출 완료. 문의할 때 이 접수번호를 알려 주세요. 꼭 저장해 두세요
            </div>
            <div className={s.receipt}>{done.receiptNo}</div>
            <div className={s.dropAct} style={{ marginTop: 10 }}>
              <button
                type="button"
                className={`${s.btn} ${s.dark}`}
                onClick={() => {
                  const t = `${done.name} 광고비 신청 접수번호 ${done.receiptNo}`;
                  navigator.clipboard?.writeText(t).then(() => setCopied(true), () => setCopied(false));
                }}
              >
                {copied ? "복사했어요" : "접수번호 복사"}
              </button>
            </div>
          </div>
          <button type="button" className={s.btn} onClick={() => location.reload()}>
            하나 더 신청하기
          </button>
        </div>
      </main>
    );
  }

  return (
    <main className={s.page}>
      <link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/variable/pretendardvariable-dynamic-subset.min.css" precedence="default" />
      <div className={s.form}>
        <h2 className={s.q}>광고비 신청</h2>
        <p className={s.sub}>{site.projectName}</p>

        <div className={s.card}>
          <div className={s.stepn}>
            1. 신청자 <small className={s.siteinfo}>필수</small>
          </div>
          <label>조직</label>
          <div className={s.two}>
            <select
              className={isErr("bon") ? s.errIn : ""}
              value={v.bon}
              onChange={(e) => setV((p) => ({ ...p, bon: e.target.value, team: "" }))}
            >
              <option value="">본부</option>
              {Object.keys(site.org).map((b) => (
                <option key={b} value={b}>{b}</option>
              ))}
            </select>
            <select className={isErr("team") ? s.errIn : ""} value={v.team} onChange={(e) => set("team", e.target.value)}>
              <option value="">팀</option>
              {(site.org[v.bon] || []).map((t) => (
                <option key={t} value={t}>{t}</option>
              ))}
            </select>
          </div>
          <label>
            신청자 이름 <small>조직 담당자</small>
          </label>
          <input className={isErr("who") ? s.errIn : ""} autoComplete="name" value={v.who} onChange={(e) => set("who", e.target.value)} />
        </div>

        <div className={s.card}>
          <div className={s.stepn}>
            2. 업체 담당자 · 연락처 <small className={s.siteinfo}>필수</small>
          </div>
          <div className={s.two}>
            <div>
              <label>업체 담당자</label>
              <input className={isErr("staff") ? s.errIn : ""} autoComplete="name" value={v.staff} onChange={(e) => set("staff", e.target.value)} />
            </div>
            <div>
              <label>담당자 연락처</label>
              <input
                className={isErr("tel") ? s.errIn : ""}
                inputMode="numeric"
                placeholder="연락처"
                autoComplete="tel"
                value={v.tel}
                onChange={(e) => set("tel", fmtTel(e.target.value))}
              />
            </div>
          </div>
        </div>

        <div className={s.card}>
          <div className={s.stepn}>
            3. 서류 올리기 <small className={s.siteinfo}>3개 필수</small>
          </div>
          {FILES.map((f, i) => (
            <div key={f.k}>
              <label>{"①②③"[i]} {f.t}</label>
              <DropBox id={f.k} file={files[f.k]} error={!files[f.k]} status={ocrSt[f.k]} onFile={(file) => setFile(f.k, file)} />
            </div>
          ))}
        </div>

        <div className={s.card}>
          <div className={s.stepn}>4. 매체 · 신청 금액</div>
          <label>매체</label>
          <div className={`${s.chips} ${isErr("media") ? s.chipsErr : ""}`}>
            {site.media.map((m) => (
              <button type="button" key={m} className={`${s.chip} ${medias.includes(m) ? s.on : ""}`} onClick={() => toggleMedia(m)}>
                {m}
              </button>
            ))}
            <button type="button" className={`${s.chip} ${s.pk} ${pk ? s.on : ""}`} onClick={() => setPk((p) => !p)}>
              패키지
            </button>
          </div>
          {pk && (
            <div className={s.pkBox}>
              <label>패키지명</label>
              <input className={isErr("pkN") ? s.errIn : ""} value={v.pkN} onChange={(e) => set("pkN", e.target.value)} />
              <label>구성 매체</label>
              <input
                className={isErr("pkM") ? s.errIn : ""}
                placeholder="예: 구글, 유튜브"
                value={v.pkM}
                onChange={(e) => set("pkM", e.target.value)}
              />
            </div>
          )}
          <label>
            신청 금액 ({vatLabel}) {ocr && <span className={s.autotag}>자동 입력</span>}
          </label>
          <input
            className={[ocr && s.autof, isErr("amt") && s.errIn].filter(Boolean).join(" ")}
            inputMode="numeric"
            placeholder={autoPh || "금액 입력"}
            value={v.amt}
            onChange={(e) => set("amt", fmtNum(e.target.value))}
          />
          {amt > 0 && (
            <div className={s.amtb}>
              <div>
                <span>공급가</span>
                <b>{won(supply)}</b>
              </div>
              <div>
                <span>부가세 (10%)</span>
                <b>{won(amt - supply)}</b>
              </div>
              <div>
                <span>지원 금액</span>
                <b className={s.ok}>{won(amt * site.rate)}</b>
              </div>
              <small>
                세금계산서 합계가 이 금액과 같아야 해요 · 지원 금액은 신청 금액({vatLabel})의 {Math.round(site.rate * 100)}%
              </small>
            </div>
          )}
        </div>

        <div className={s.card}>
          <div className={s.stepn}>5. 업체 정보 · 계좌</div>
          {autoKeys.length > 0 && <div className={s.ocr}>✓ 자동 입력됨</div>}
          <div className={s.two}>
            <div>
              {autoLabel("업체명")}
              {autoInput("name")}
            </div>
            <div>
              {autoLabel("대표자")}
              {autoInput("ceo")}
            </div>
          </div>
          {autoLabel("사업자번호")}
          {autoInput("biz", { inputMode: "numeric", placeholder: autoPh || "000-00-00000", onChange: (e) => set("biz", fmtBiz(e.target.value)) })}
          <div className={s.two}>
            <div>
              {autoLabel("은행")}
              {autoInput("bB")}
            </div>
            <div>
              {autoLabel("예금주")}
              {autoInput("bH")}
            </div>
          </div>
          {autoLabel("계좌번호")}
          {autoInput("bA", { inputMode: "numeric" })}
          <button
            type="button"
            className={`${s.btn} ${s.dark} ${s.submit} ${miss.length ? s.dim : ""}`}
            disabled={sending}
            onClick={submit}
          >
            {sending ? "서류 올리는 중…" : "신청하기"}
          </button>
          {sending && <p className={s.hint}>서류 크기에 따라 10~30초 걸릴 수 있어요. 창을 닫지 마세요</p>}
        </div>
      </div>

      {pop && (
        <div className={s.mp} onClick={(e) => e.target === e.currentTarget && setPop(null)}>
          <div className={s.mpB}>
            <div className={s.mpT}>{pop.title}</div>
            <ul>
              {pop.lines.map((l) => (
                <li key={l}>{l}</li>
              ))}
            </ul>
            {pop.sub && <div className={s.mpS}>{pop.sub}</div>}
            <button type="button" className={`${s.btn} ${s.dark} ${s.full}`} onClick={() => setPop(null)}>
              확인
            </button>
          </div>
        </div>
      )}
    </main>
  );
}
