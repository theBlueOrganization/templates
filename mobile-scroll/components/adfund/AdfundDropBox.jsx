"use client";

import { useRef, useState } from "react";
import s from "./AdfundApplyForm.module.css";

/** 서류 첨부 칸 — 클릭/끌어놓기, 파일 바꾸기·삭제, 자동 판독 상태 표시 */
export default function DropBox({ id, file, error, onFile, status }) {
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
