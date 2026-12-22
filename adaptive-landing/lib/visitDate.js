'use client'

import { useEffect, useState } from 'react'

// 방문희망일에서 지난 날짜를 막기 위한 도구 — 요청 반영(2026-12-22, 청라 아크원 푸르지오 전 현장)

// 오늘 날짜(한국 시간) 'YYYY-MM-DD'
export const todayKst = () => new Date(Date.now() + 9 * 60 * 60 * 1000).toISOString().slice(0, 10)

// <input type="date" min={...}>에 넣을 값. 서버 렌더와 어긋나지 않도록 브라우저에서 띄운 뒤에 채우며,
// 고정 날짜가 아니라 접속한 날 기준이라 매일 자동으로 바뀐다. enabled=false면 제한 없음(undefined).
export function useVisitDateMin(enabled = true) {
  const [min, setMin] = useState(undefined)
  useEffect(() => { if (enabled) setMin(todayKst()) }, [enabled])
  return enabled ? min : undefined
}

// 일부 아이폰 달력은 min을 무시하므로 접수 직전에 한 번 더 확인. 지난 날짜면 안내 후 true 반환.
export function rejectPastVisitDate(value) {
  if (value && value < todayKst()) {
    alert('지난 날짜는 선택할 수 없습니다. 방문희망일을 다시 선택해 주세요.')
    return true
  }
  return false
}
