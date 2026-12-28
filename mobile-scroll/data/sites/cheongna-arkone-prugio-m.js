/**
 * 현장 슬러그: cheongna-arkone-prugio-m
 * URL: /apt/cheongna-arkone-prugio-m
 * 한글도메인: m청라아크원푸르지오.addupapt.kr
 * 청라 아크원 푸르지오 — mobile-scroll(모바일 최적화) 버전 (2026-12-28).
 * adaptive-landing의 cheongna-arkone-prugio(-2~-5)와 slug·한글도메인이 겹치지 않도록 '-m' 접미사.
 * 문구·이미지는 사용자가 전달한 arkone_onepage_final_v4.html(공식 사이트 arkone-prugio.com 이미지컷)에서 추출해
 * webp로 변환 — 인트로 → 히어로 → 관심고객 등록(고정 순서) → 사업개요·입지·프리미엄·단지·평면·인테리어.
 * 진입 팝업은 '아파트 선착순 계약 + 방문예약 와인 증정' 이벤트 이미지와 관심고객 등록 폼을 한 화면에 함께 노출(image.withForm).
 * 대표번호 1666-1050, 상담 알림 진의원(010-7190-1052)·김태금(010-8938-3020)·이수지(010-4808-6474)
 */

const IMG = "/apt/cheongna-arkone-prugio-m";

const config = {
  slug:        "cheongna-arkone-prugio-m",
  subdomain:   "m청라아크원푸르지오",
  projectName: "청라 아크원 푸르지오",
  shortName:   "청라 아크원 푸르지오",
  telNumber:   "1666-1050",
  ogImage:     `${IMG}/og.jpg`,
  // 상담 알림 문자 수신 — 진의원, 김태금, 이수지 (2026-12-28 사용자 전달)
  adminPhones:  ["01071901052", "01089383020", "01048086474"],
  sheetId:      "",
  sheetTab:     "청라아크원푸르지오m",

  // 진입 팝업 — 이벤트(선착순 계약·와인 증정)와 관심고객 등록 폼을 한 카드에
  popup: {
    enabled: true,
    image: {
      withForm:    true,
      formHeading: "관심고객 등록",
      src:         `${IMG}/wine-cut.webp`,
      alt:         "방문예약시 3만원 상당 와인 증정 — 이미지컷은 실제 제공 상품과 다를 수 있습니다.",
      headline: {
        sub:        "CHEONGNA ARK-ONE PRUGIO",
        title:      "아파트 선착순 계약",
        background: "#36325f",
        color:      "#c9d6ee",
        subColor:   "#dfe5f3",
      },
      maxWidth:       "420px",
      overlayPadding: "10px",
    },
  },

  // 관심고객 전용 링크(?utm_source=관심고객#contact-section-top) — 팝업 없이 바로 관심고객 등록 폼으로
  popupByUtm: {
    "관심고객": null,
  },
  popupHideOnHash: ["#contact-section", "#contact-section-top"],
  // 인트로(약 6초)가 끝난 뒤에 팝업 표시 — 인트로 위에 팝업이 겹치지 않도록
  popupAfterIntro: true,

  // 히어로 바로 다음에 관심고객 등록 폼 (하단 상담신청 섹션과 합쳐 총 2개)
  extraContactFormExcludeUtm: [],
  extraContactFormHeading:    "관심고객 등록",

  showUtmInSms: true,

  company: {
    name:      "주식회사 더블루파트너스",
    bizNumber: "789-81-03093",
    email:     "contact@addup.kr",
    phone:     "1666-1755",
  },

  visitTimeOptions: [
    "10:00 ~ 11:00",
    "11:00 ~ 12:00",
    "12:00 ~ 13:00",
    "13:00 ~ 14:00",
    "14:00 ~ 15:00",
    "15:00 ~ 16:00",
    "16:00 ~ 17:00",
    "17:00 ~ 18:00",
    "18시 이후",
  ],

  hero: {
    // 인트로: 원 2개 → 푸르지오 로고 → 원 안 조감도 → 화면 전체로 열림
    // 인트로: 전달 HTML 원본 인트로 — 흐릿한 바다 영상 위에 푸르지오 로고 → CHEONG NA → ARK-ONE PRUGIO → 국문 (약 4.8초)
    intro: {
      variant: "video",
      video:   `${IMG}/intro.mp4`,
      poster:  `${IMG}/intro-poster.webp`,
      logo:    { src: `${IMG}/logo.svg`, alt: "푸르지오", width: 90, height: 105 },
      lines:   ["CHEONG NA", "ARK-ONE PRUGIO", "청라 아크원 푸르지오"],
    },
    eyebrow:       "아파트 선착순계약｜방문예약 와인 증정",
    eyebrowUrgent: 1,
    brand:         "청라 아크원 푸르지오",
    title:         "청라의 새로운 기준,\n경이로운 조합",
    subtitle:      "문의) 1666-1050",
    bgColor:       "#36325f",
    accentKeyword: ["경이로운 조합"],
    image: {
      src:    `${IMG}/1.webp`,
      alt:    "청라 아크원 푸르지오 조감도",
      // 모바일 세로 원본(750x1380) — adaptive-landing cheongna-arkone-prugio hero-bg-mobile과 같은 이미지
      width:  750,
      height: 1380,
    },
  },

  sections: [
    {
      id:       "overview",
      type:     "image-then-spec",
      navLabel: "사업개요",
      title:    "사업개요",
      subtitle: "청라의 기다림에 답하는 새로운 기준",
      images: [
        { src: `${IMG}/1-1.webp`, alt: "청라 아크원 푸르지오 전체 동 조감도" },
      ],
      specItems: [
        { label: "사업명",   value: "청라 아크원 푸르지오" },
        { label: "대지위치", value: "인천 서구 청라동 86-1 일대 (청라국제도시 주상복합용지 M5BL)" },
        { label: "건축규모", value: "지하 5층 ~ 지상 49층, 총 6개동" },
        { label: "세대수",   value: "총 1,855세대 (아파트 868세대 · 오피스텔 987실)" },
        { label: "아파트",   value: "전용 84㎡, 103㎡" },
        { label: "오피스텔", value: "전용 105㎡, 121㎡, 136㎡" },
        { label: "대지면적", value: "35,306㎡" },
        { label: "건축면적", value: "12,278㎡" },
        { label: "연면적",   value: "424,558㎡" },
        { label: "주차대수", value: "3,124대" },
      ],
    },
    {
      id:          "location",
      type:        "features",
      navLabel:    "입지환경",
      layout:      "list",
      headerAlign: "center",
      eyebrow:     "LOCATION & LIFESTYLE",
      title:       "청라의 미래가 모이는 자리\n경이로운 조합",
      subtitle:    "문화 · 의료 · 금융 · 광역교통의 결합",
      leadImage:   { src: `${IMG}/2-0.webp`, alt: "청라 아크원 푸르지오 입지 안내 지도" },
      items: [
        {
          tag:   "METRO",
          title: "서울지하철 7호선 청라연장선(예정)",
          desc:  "국제업무단지역에서 강남구청역까지, 강남권역도 환승 없이 한 번에",
          image: { src: `${IMG}/2-1.webp`, alt: "7호선 청라연장선 설명용 이미지컷(실제 차량·역사 아님)" },
        },
        {
          tag:   "STARFIELD",
          title: "스타필드 청라 돔구장",
          desc:  "쇼핑·문화·스포츠가 함께하는 복합시설 계획",
          image: { src: `${IMG}/2-2.webp`, alt: "스타필드 청라 돔구장 조감도 이미지컷" },
        },
        {
          tag:   "MEDICAL",
          title: "서울아산청라병원",
          desc:  "청라 의료 인프라 확충 계획",
          image: { src: `${IMG}/2-3.webp`, alt: "서울아산청라병원 조감도 이미지컷" },
        },
        {
          tag:   "FINANCE",
          title: "하나금융 본사 이전",
          desc:  "금융 업무 인프라와 국제업무 중심지",
          image: { src: `${IMG}/2-4.webp`, alt: "하나금융 헤드쿼터 조감도 이미지컷" },
        },
        {
          tag:   "GTX",
          title: "GTX-D·E 반영",
          desc:  "수도권 광역급행철도 연결성에 대한 기대",
          image: { src: `${IMG}/2-5.webp`, alt: "GTX 열차 참고 이미지컷" },
        },
      ],
      note: "※ 개발 및 교통 계획은 관계기관의 추진 상황에 따라 변경·지연·취소될 수 있습니다. 상기 이미지는 소비자의 이해를 돕기 위한 이미지컷으로 실제와 다를 수 있습니다.",
    },
    {
      id:        "premium",
      type:      "features",
      navLabel:  "프리미엄",
      layout:    "list",
      dark:      true,
      sectionBg: "#36325f",
      eyebrow:   "ARK-ONE PREMIUM",
      title:     "일상의 기준을 높이는\n프리미엄 라이프",
      subtitle:  "청라의 새로운 주거 경험",
      items: [
        { tag: "LANDMARK", title: "랜드마크 주거", desc: "청라의 도시 경관을 완성하는 최고 49층 주거 공간",  image: { src: `${IMG}/1-0.webp`, alt: "청라 아크원 푸르지오 단지 이미지컷" } },
        { tag: "LIFESTYLE", title: "여유로운 일상", desc: "편안함과 감각을 함께 담은 공간",                    image: { src: `${IMG}/3-2.webp`, alt: "주거 공간 이미지컷" } },
        { tag: "DETAIL",    title: "섬세한 공간미", desc: "빛과 소재로 표현한 주거의 품격",                     image: { src: `${IMG}/3-3.webp`, alt: "인테리어 분위기 이미지컷" } },
      ],
    },
    {
      id:       "complex",
      type:     "image",
      navLabel: "단지안내",
      title:    "단지 배치",
      subtitle: "최고 49층 6개 동, 청라의 스카이라인을 완성하는 랜드마크",
      // 1단 탭 = 주거 유형, 2단 탭 = 도면 종류
      tabs: [
        {
          label: "아파트",
          subTabs: [
            { label: "단지배치도",     images: [{ src: `${IMG}/4-1.webp`, alt: "아파트 단지배치도" }] },
            { label: "동·호수 배치도", images: [{ src: `${IMG}/4-3.webp`, alt: "아파트 동·호수 배치도" }] },
          ],
        },
        {
          label: "오피스텔",
          subTabs: [
            { label: "단지배치도",     images: [{ src: `${IMG}/4-2.webp`, alt: "오피스텔 단지배치도" }] },
            { label: "동·호수 배치도", images: [{ src: `${IMG}/4-4.webp`, alt: "오피스텔 동·호수 배치도" }] },
          ],
        },
      ],
    },
    {
      id:       "landscape",
      type:     "features",
      layout:   "grid",
      headerAlign: "center",
      eyebrow:  "LANDSCAPE",
      title:    "자연을 담은 일상",
      subtitle: "단지 곳곳에 펼쳐지는 테마 조경",
      items: [
        { title: "펫파크",           image: { src: `${IMG}/4-5.webp`, alt: "펫파크 조경 이미지" } },
        { title: "리빙가든",         image: { src: `${IMG}/4-6.webp`, alt: "리빙가든 조경 이미지" } },
        { title: "잔디광장",         image: { src: `${IMG}/4-7.webp`, alt: "잔디광장 조경 이미지" } },
        { title: "포레스트 북 가든", image: { src: `${IMG}/4-8.webp`, alt: "포레스트 북 가든 조경 이미지" } },
      ],
    },
    {
      id:       "unit",
      type:     "image",
      navLabel: "평면도",
      title:    "평면도",
      subtitle: "아파트 84 · 103㎡ / 오피스텔 105 · 121 · 136㎡",
      // 평면도 이미지 = 윗줄 키맵 + 타입·면적(전용/공용/계약), 아랫줄 평면 전체폭 (PC용 원본에서 잘라 합성)
      tabWrap:  true,
      tabs: [
        { label: "84A",   images: [{ src: `${IMG}/5-84A.webp`,   alt: "아파트 84A 확장 기본형 평면도" }] },
        { label: "84B",   images: [{ src: `${IMG}/5-84B.webp`,   alt: "아파트 84B 확장 기본형 평면도" }] },
        { label: "84C",   images: [{ src: `${IMG}/5-84C.webp`,   alt: "아파트 84C 확장 기본형 평면도" }] },
        { label: "84D",   images: [{ src: `${IMG}/5-84D.webp`,   alt: "아파트 84D 확장 기본형 평면도" }] },
        { label: "103A",  images: [{ src: `${IMG}/5-103A.webp`,  alt: "아파트 103A 확장 기본형 평면도" }] },
        { label: "103B",  images: [{ src: `${IMG}/5-103B.webp`,  alt: "아파트 103B 확장 기본형 평면도" }] },
        { label: "105OA", images: [{ src: `${IMG}/5-105OA.webp`, alt: "오피스텔 105OA 기본형 평면도" }] },
        { label: "105OB", images: [{ src: `${IMG}/5-105OB.webp`, alt: "오피스텔 105OB 기본형 평면도" }] },
        { label: "105OC", images: [{ src: `${IMG}/5-105OC.webp`, alt: "오피스텔 105OC 기본형 평면도" }] },
        { label: "105OD", images: [{ src: `${IMG}/5-105OD.webp`, alt: "오피스텔 105OD 기본형 평면도" }] },
        { label: "121OA", images: [{ src: `${IMG}/5-121OA.webp`, alt: "오피스텔 121OA 기본형 평면도" }] },
        { label: "121OB", images: [{ src: `${IMG}/5-121OB.webp`, alt: "오피스텔 121OB 기본형 평면도" }] },
        { label: "136OA", images: [{ src: `${IMG}/5-136OA.webp`, alt: "오피스텔 136OA 기본형 평면도" }] },
        { label: "136OB", images: [{ src: `${IMG}/5-136OB.webp`, alt: "오피스텔 136OB 기본형 평면도" }] },
      ],
    },
    {
      id:       "interior",
      type:     "image",
      navLabel: "인테리어",
      title:    "인테리어",
      subtitle: "머무는 순간마다 느껴지는 공간의 여유",
      tabWrap:  true,
      tabs: [
        { label: "84A", images: [
          { src: `${IMG}/6-84a_09.webp`, alt: "84A 인테리어" },
          { src: `${IMG}/6-84a_13.webp`, alt: "84A 인테리어" },
          { src: `${IMG}/6-84a_12.webp`, alt: "84A 인테리어" },
        ] },
        { label: "103A", images: [
          { src: `${IMG}/6-103a_01.webp`, alt: "103A 인테리어" },
          { src: `${IMG}/6-103a_02.webp`, alt: "103A 인테리어" },
          { src: `${IMG}/6-103a_09.webp`, alt: "103A 인테리어" },
          { src: `${IMG}/6-103a_15.webp`, alt: "103A 인테리어" },
          { src: `${IMG}/6-103a_14.webp`, alt: "103A 인테리어" },
        ] },
        { label: "105OB", images: [
          { src: `${IMG}/6-105ob_001.webp`, alt: "오피스텔 105OB 인테리어" },
          { src: `${IMG}/6-105ob_002.webp`, alt: "오피스텔 105OB 인테리어" },
          { src: `${IMG}/6-105ob_005.webp`, alt: "오피스텔 105OB 인테리어" },
          { src: `${IMG}/6-105ob_006.webp`, alt: "오피스텔 105OB 인테리어" },
          { src: `${IMG}/6-105ob_007.webp`, alt: "오피스텔 105OB 인테리어" },
        ] },
        { label: "105OD", images: [
          { src: `${IMG}/6-105od_001.webp`, alt: "오피스텔 105OD 인테리어" },
          { src: `${IMG}/6-105od_002.webp`, alt: "오피스텔 105OD 인테리어" },
          { src: `${IMG}/6-105od_005.webp`, alt: "오피스텔 105OD 인테리어" },
          { src: `${IMG}/6-105od_006.webp`, alt: "오피스텔 105OD 인테리어" },
          { src: `${IMG}/6-105od_007.webp`, alt: "오피스텔 105OD 인테리어" },
        ] },
        { label: "121OA", images: [
          { src: `${IMG}/6-121oa_001.webp`, alt: "오피스텔 121OA 인테리어" },
          { src: `${IMG}/6-121oa_003.webp`, alt: "오피스텔 121OA 인테리어" },
          { src: `${IMG}/6-121oa_004.webp`, alt: "오피스텔 121OA 인테리어" },
          { src: `${IMG}/6-121oa_005.webp`, alt: "오피스텔 121OA 인테리어" },
          { src: `${IMG}/6-121oa_011.webp`, alt: "오피스텔 121OA 인테리어" },
        ] },
        { label: "136OB", images: [
          { src: `${IMG}/6-136ob_001.webp`, alt: "오피스텔 136OB 인테리어" },
          { src: `${IMG}/6-136ob_002.webp`, alt: "오피스텔 136OB 인테리어" },
          { src: `${IMG}/6-136ob_006.webp`, alt: "오피스텔 136OB 인테리어" },
          { src: `${IMG}/6-136ob_007.webp`, alt: "오피스텔 136OB 인테리어" },
          { src: `${IMG}/6-136ob_008.webp`, alt: "오피스텔 136OB 인테리어" },
        ] },
      ],
    },
  ],

  theme: {
    // ── 색상 체계 (전달 HTML 팔레트) ──
    // 인트로 영상(보랏빛 바다) 팔레트 — 딥바이올렛 #36325f: 히어로·폼 배경·버튼 / 라벤더 #786ea3: 강조 / 스카이라벤더 #c9d6ee: 어두운 배경 위 강조 글자
    hero: {
      curtainColor: "#36325f",
      textOverlay:  "linear-gradient(to bottom, rgba(54,50,95,0.9) 0%, rgba(54,50,95,0.55) 45%, rgba(54,50,95,0) 80%)",
      imagePosition: "center bottom",
    },

    FeatureSection: {
      accent: "#786ea3",
    },

    TopNav_active: {
      color:       "#36325f",
      borderColor: "#9aa8ca",
    },

    ImageSection_divider: {
      background: "linear-gradient(90deg, #36325f, #80abcd)",
      width:      "40px",
      height:     "3px",
    },

    eyebrow: {
      color:       "#36325f",
      borderColor: "#c9d6ee",
      background:  "#c9d6ee",
      fontSize:    "0.85rem",
      letterSpacing: "-0.01em",
    },
    eyebrowUrgent: {
      color:       "#c9d6ee",
      borderColor: "rgba(201,214,238,0.7)",
    },

    brand: {
      color:    "#ffffff",
      fontSize: "1rem",
      letterSpacing: "0.02em",
    },
    title: {
      color:       "#ffffff",
      fontSize:    "clamp(1.9rem,9vw,2.8rem)",
      accentColor: "#c9d6ee",
    },
    subtitle: {
      color:       "#ffffff",
      fontSize:    "1rem",
      letterSpacing: "0",
      accentColor: "#c9d6ee",
    },

    contactSection: {
      background: "#36325f",
    },
    ContactForm_submitBtn: {
      background:  "linear-gradient(105deg, #b2c6e1, #e4eaf5, #9aa8ca)",
      color:       "#36325f",
      fontSize:    "1.15rem",
      shadowColor: "rgba(54,50,95,0.35)",
    },

    ImageSection_tabActive: {
      background:  "#36325f",
      borderColor: "#36325f",
      color:       "#ffffff",
    },

    SiteFooter: {
      background: "#2a2749",
      textColor:  "#e4e8f4",
      subColor:   "#b9bfdc",
      faintColor: "#9196bd",
      lineColor:  "rgba(255,255,255,0.14)",
    },

    BottomBar_callBtn: {
      background: "#c9d6ee",
      color:      "#36325f",
    },
    BottomBar_regBtn: {
      background: "#36325f",
      color:      "#ffffff",
    },
  },

  privacyText: `본 분양사업과 관련된 상담을 수행하는 상담사 (이하 "개인정보처리자")는 아래와 같이 귀하의 개인정보를 수집, 이용하고자 합니다.
수집된 개인정보는 명시된 목적 외의 용도로 이용되지 않으며, 「개인정보 보호법」 등 관계 법령을 준수하여 안전하게 처리됩니다.

1. 개인정보의 처리 목적 : 청라 아크원 푸르지오 분양 관련 정보 제공, 방문예약 및 분양 상담 진행, 고객 문의 응대
2. 처리하는 개인정보의 항목 : 성명, 휴대전화번호, 방문 희망일시
3. 개인정보의 처리 및 보유 기간 : 청라 아크원 푸르지오 분양 완료 시까지
4. 동의 거부 권리 및 거부 시 불이익 : 동의를 거부할 경우 관심고객 등록이 불가합니다.
5. 개인정보 처리 위탁 : 홈페이지 운영·관리 대행사 주식회사 더블루파트너스 (contact@addup.kr)`,
};

export default config;
