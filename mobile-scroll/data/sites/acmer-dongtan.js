/**
 * 현장 슬러그: acmer-dongtan
 * URL: /apt/acmer-dongtan
 * 한글도메인: 아크메르동탄.addupapt.kr
 * 구성은 산곡역자이힐스테이트&하늘채(sangok-xi-hillstate-hanulche)와 같은 이미지 섹션형
 * 이미지: 공식 홈페이지(아크메르동탄.kr) 사업개요·단지배치·입지·프리미엄·커뮤니티·특화·평면도 → 1200px webp
 */

const config = {
  slug:        "acmer-dongtan",
  subdomain:   "아크메르동탄",
  projectName: "아크메르 동탄",
  shortName:   "아크메르 동탄",
  telNumber:   "1688-3224",
  // LMS ?utm_source=LMS · 관심고객 ?utm_source=관심고객#contact-section 링크 모두 이 번호
  // 단지마커용(1555-0913)은 PC·MO 별도 페이지 adaptive-landing acmer-dongtan-2(아크메르동탄-2.addupapt.kr)
  ogImage:     "/apt/acmer-dongtan/share_img.jpg",
  adminPhones:  ["01032662158"],
  kakao:        true,
  kakaoTemplateId: "KA01TP260622093537285QA4EPtdxJyI",
  sheetId:      "",
  sheetTab:     "아크메르동탄",

  popup: {
    enabled: false,
    image: {
      src: "/apt/acmer-dongtan/4.webp",
      alt: "아크메르 동탄 팝업",
    },
  },

  // 하단 시공사 + 분양대행사 사업자 정보(사업자등록증 기준) — 2026-12-23 사용자 요청
  // ClientFooter가 더블루파트너스(운영대행사) 정보 위에 표시
  clientCompany: [
    {
      roleLabel: "시공",
      name:      "(주)포스코이앤씨",
    },
    {
      roleLabel:      "분양대행사",
      name:           "신림피앤디 주식회사",
      representative: "김상열",
      bizNumber:      "129-81-38048",
      address:        "서울특별시 서초구 강남대로27길 7-12, 6층 601호(양재동, 범아빌딩)",
    },
  ],

  company: {
    name:      "주식회사 더블루파트너스",
    bizNumber: "789-81-03093",
    email:     "contact@addup.kr",
    phone:     "1666-1755",
  },

  visitTimeOptions: [
    "10시 이전",
    "10:00 ~ 11:00",
    "11:00 ~ 12:00",
    "12:00 ~ 13:00",
    "13:00 ~ 14:00",
    "14:00 ~ 15:00",
    "15:00 ~ 16:00",
    "16:00 ~ 17:00",
    "17:00 ~ 18:00",
  ],

  hero: {
    // 히어로는 요소를 최소화 — 핵심 혜택은 배지 2개(뜻 단위로 줄바꿈되게 분리), 제목 2줄, 규모는 서브타이틀 한 줄
    eyebrow:       "1차 계약금 1천만원｜선착순 동호수 지정",
    brand:         "ACMER 아크메르 동탄 · 포스코이앤씨",
    title:         "동탄 하이퍼엔드\n랜드마크의 탄생",
    subtitle:      "최고 49층 · 총 1,808세대",
    bgColor:       "linear-gradient(to bottom, rgb(120 160 205), rgb(200 220 240))",
    accentKeyword:  ["하이퍼엔드"],
    image: {
      src:    "/apt/acmer-dongtan/1.webp",
      alt:    "아크메르 동탄 대표 이미지",
      width:  1200,
      height: 1250,
    },
  },

  sections: [
    {
      id:       "overview",
      type:     "image-then-spec",
      navLabel: "사업개요",
      title:    "사업개요",
      subtitle: "동탄 하이퍼엔드 랜드마크의 탄생",
      images: [
        { src: "/apt/acmer-dongtan/1-1.webp", alt: "아크메르 동탄 투시도" },
        { src: "/apt/acmer-dongtan/1-2.webp", alt: "아크메르 동탄 야경 투시도" },
        { src: "/apt/acmer-dongtan/1-3.webp", alt: "아크메르 동탄 원경 투시도" },
      ],
      specItems: [
        { label: "단지명",   value: "아크메르 동탄 95 · 아크메르 동탄 99" },
        { label: "대지위치", value: "경기도 화성시 동탄구 반송동 95, 99번지" },
        { label: "세대수",   value: "총 1,808세대 (95번지 812세대 · 99번지 996세대)" },
        { label: "건축규모", value: "최고 49층" },
        { label: "주택형(95)", value: "84C·F / 116A·B / 128A / 129B / PH184B / PH188A" },
        { label: "주택형(99)", value: "84A·B·C·D·E / 99A / PH148E / PH158D / PH162C" },
        { label: "시공",     value: "㈜포스코이앤씨" },
      ],
    },
    {
      id:       "siteplan",
      type:     "image",
      title:    "단지배치",
      subtitle: "차별화된 외관부터 예술적 디테일까지",
      tabCompact: true,
      tabs: [
        { label: "아크메르 동탄 95", images: [{ src: "/apt/acmer-dongtan/2-1.webp", alt: "아크메르 동탄 95 단지배치도" }] },
        { label: "아크메르 동탄 99", images: [{ src: "/apt/acmer-dongtan/2-2.webp", alt: "아크메르 동탄 99 단지배치도" }] },
      ],
    },
    {
      id:       "location",
      type:     "image",
      navLabel: "입지환경",
      title:    "입지환경",
      subtitle: "교통·직주근접·교육·자연을 모두 갖춘 자리",
      images: [
        { src: "/apt/acmer-dongtan/3-0.webp", alt: "아크메르 동탄 입지환경도" },
      ],
    },
    {
      id:        "premium",
      type:      "features",
      navLabel:  "프리미엄",
      layout:    "premium",
      sectionBg: "linear-gradient(180deg, #f7f5f0 0%, #ece6da 100%)",
      titleLead: "아크메르 동탄만의",
      titleWord: "PREMIUM",
      titleNum:  "5",
      note:      "※ 상기 이미지는 소비자의 이해를 돕기 위한 것으로 실제와 상이합니다. 동탄~인덕원선 직결, 반송역(예정, 가칭), GTX-A 등 개발계획은 관계기관 사정에 따라 변경 또는 취소될 수 있습니다.",
      items: [
        { icon: "eco",     lead: "동탄 센트럴파크·반석산 근린공원 더블 파노라마 뷰(일부 세대)", strong: "CENTER OF NATURE",  image: { src: "/apt/acmer-dongtan/4-1.webp", alt: "아크메르 동탄 조감도" } },
        { icon: "train",   lead: "동탄~인덕원선 반송역(예정, 가칭) 직결 계획 · GTX-A 서울역 30분대", strong: "SPEED TRAFFIC", image: { src: "/apt/acmer-dongtan/4-2.webp", alt: "아크메르 동탄 원경 투시도" }, iconTone: "dark", strongTone: "dark" },
        { icon: "school",  lead: "단지 인접 초·중·고와 반송동 학원가",                       strong: "A WORLD OF EDUCATION", image: { src: "/apt/acmer-dongtan/4-3.webp", alt: "교육환경 이미지컷" }, iconTone: "dark", strongTone: "dark" },
        { icon: "city",    lead: "최고 49층 1,808세대 · 자나이나 미레이로 디자인 외관",      strong: "BEYOND THE SKYLINE",  image: { src: "/apt/acmer-dongtan/4-4.webp", alt: "동탄 스카이라인 이미지컷" } },
        { icon: "diamond", lead: "삼성전자 화성·기흥 캠퍼스 인접 도보·셔틀 통근",             strong: "A LIFE WITH MORE TIME", image: { src: "/apt/acmer-dongtan/4-5.webp", alt: "삼성전자 직주근접 이미지컷" } },
      ],
    },
    {
      id:        "community",
      type:      "features",
      navLabel:  "커뮤니티",
      layout:    "grid",
      headerAlign: "center",
      accent:    "#13213c",
      eyebrow:   "COMMUNITY",
      title:     "품격 높은 여유와 여가\n삶이 빛나는 커뮤니티",
      subtitle:  "골프·피트니스부터 독서실·티하우스까지",
      note:      "※ 상기 CG 및 이미지는 소비자의 이해를 돕기 위한 것으로 실제와 다를 수 있으며, 단지별 설치 시설은 상이하니 반드시 견본주택에서 확인하시기 바랍니다.",
      items: [
        { tag: "FITNESS",   title: "피트니스센터",   image: { src: "/apt/acmer-dongtan/5-1.webp", alt: "피트니스센터" } },
        { tag: "GOLF",      title: "골프연습장",     image: { src: "/apt/acmer-dongtan/5-2.webp", alt: "골프연습장" } },
        { tag: "PILATES",   title: "필라테스실",     image: { src: "/apt/acmer-dongtan/5-3.webp", alt: "필라테스실" } },
        { tag: "LIBRARY",   title: "작은도서관",     image: { src: "/apt/acmer-dongtan/5-4.webp", alt: "작은도서관" } },
        { tag: "KIDS",      title: "어린이집",       image: { src: "/apt/acmer-dongtan/5-5.webp", alt: "어린이집" } },
        { tag: "STUDY",     title: "프리미엄독서실", image: { src: "/apt/acmer-dongtan/5-6.webp", alt: "프리미엄독서실" } },
        { tag: "LOUNGE",    title: "휴게시설",       image: { src: "/apt/acmer-dongtan/5-7.webp", alt: "휴게시설" } },
        { tag: "TEA HOUSE", title: "티하우스",       image: { src: "/apt/acmer-dongtan/5-8.webp", alt: "티하우스" } },
      ],
    },
    {
      id:        "highend",
      type:      "features",
      layout:    "list",
      headerAlign: "center",
      accent:    "#13213c",
      eyebrow:   "HIGHEND LIFE",
      title:     "강남조차 부러워할\n하이엔드 랜드마크",
      subtitle:  "유럽산 오리지널 하이엔드 마감재 특화",
      note:      "※ 상기 이미지는 소비자의 이해를 돕기 위한 것으로 실제와 다를 수 있으며, 마감재는 본 공사 시 현장 여건에 따라 변경될 수 있습니다.",
      items: [
        { tag: "FINISH",  title: "마감 특화", desc: "마치 호텔에 온 듯한 분위기를 자아내는 마감 특화",            image: { src: "/apt/acmer-dongtan/6-1.webp", alt: "마감 특화" } },
        { tag: "KITCHEN", title: "주방 특화", desc: "풍요로움이 한가득, 맛과 멋을 더하는 주방 특화",              image: { src: "/apt/acmer-dongtan/6-2.webp", alt: "주방 특화" } },
        { tag: "BATH",    title: "욕실 특화", desc: "몸과 마음을 가볍게 새로운 하루를 준비하는 욕실 특화",        image: { src: "/apt/acmer-dongtan/6-3.webp", alt: "욕실 특화" } },
        { tag: "WINDOW",  title: "창호 특화", desc: "LX하우시스 하이엔드 시스템 창호 론첼(LONCHEL)",              image: { src: "/apt/acmer-dongtan/6-4.webp", alt: "창호 특화" } },
      ],
    },
    {
      id:       "unitplan",
      type:     "image",
      navLabel: "평면도",
      title:    "평면도",
      subtitle: "전용 84㎡부터 펜트하우스까지 17개 타입",
      // 단지(95/99) 탭 → 타입 서브탭 2단계 — 17개 타입을 한 번에 나열하지 않도록
      tabCompact: true,
      tabs: [
        {
          label: "아크메르 동탄 95",
          subTabs: [
            { label: "84C", images: [{ src: "/apt/acmer-dongtan/7-1.webp", alt: "아크메르 동탄 95 84C 평면도" }] },
            { label: "84F", images: [{ src: "/apt/acmer-dongtan/7-2.webp", alt: "아크메르 동탄 95 84F 평면도" }] },
            { label: "116A", images: [{ src: "/apt/acmer-dongtan/7-3.webp", alt: "아크메르 동탄 95 116A 평면도" }] },
            { label: "116B", images: [{ src: "/apt/acmer-dongtan/7-4.webp", alt: "아크메르 동탄 95 116B 평면도" }] },
            { label: "128A", images: [{ src: "/apt/acmer-dongtan/7-5.webp", alt: "아크메르 동탄 95 128A 평면도" }] },
            { label: "129B", images: [{ src: "/apt/acmer-dongtan/7-6.webp", alt: "아크메르 동탄 95 129B 평면도" }] },
            { label: "PH184B", images: [{ src: "/apt/acmer-dongtan/7-7.webp", alt: "아크메르 동탄 95 PH184B 평면도" }] },
            { label: "PH188A", images: [{ src: "/apt/acmer-dongtan/7-8.webp", alt: "아크메르 동탄 95 PH188A 평면도" }] },
          ],
        },
        {
          label: "아크메르 동탄 99",
          subTabs: [
            { label: "84A", images: [{ src: "/apt/acmer-dongtan/7-9.webp", alt: "아크메르 동탄 99 84A 평면도" }] },
            { label: "84B", images: [{ src: "/apt/acmer-dongtan/7-10.webp", alt: "아크메르 동탄 99 84B 평면도" }] },
            { label: "84C", images: [{ src: "/apt/acmer-dongtan/7-11.webp", alt: "아크메르 동탄 99 84C 평면도" }] },
            { label: "84D", images: [{ src: "/apt/acmer-dongtan/7-12.webp", alt: "아크메르 동탄 99 84D 평면도" }] },
            { label: "84E", images: [{ src: "/apt/acmer-dongtan/7-13.webp", alt: "아크메르 동탄 99 84E 평면도" }] },
            { label: "99A", images: [{ src: "/apt/acmer-dongtan/7-14.webp", alt: "아크메르 동탄 99 99A 평면도" }] },
            { label: "PH148E", images: [{ src: "/apt/acmer-dongtan/7-15.webp", alt: "아크메르 동탄 99 PH148E 평면도" }] },
            { label: "PH158D", images: [{ src: "/apt/acmer-dongtan/7-16.webp", alt: "아크메르 동탄 99 PH158D 평면도" }] },
            { label: "PH162C", images: [{ src: "/apt/acmer-dongtan/7-17.webp", alt: "아크메르 동탄 99 PH162C 평면도" }] },
          ],
        },
      ],
    },
  ],

  theme: {
    // ── 히어로 커튼 색상 ──
    hero: {
      curtainColor: "#13213c",  // 아크메르 로고 네이비
      // 밝은 하늘 위 흰 타이틀 가독성용 — 상단만 네이비로 살짝 눌러 줌
      textOverlay:  "linear-gradient(to bottom, rgba(12,22,42,0.85) 0%, rgba(12,22,42,0.5) 40%, rgba(12,22,42,0) 70%)",
    },

    // 단지배치·평면도 탭 — 선택된 단지 탭은 네이비, 평면 타입 서브탭은 골드
    ImageSection_tabActive: {
      background:  "#13213c",
      borderColor: "#13213c",
      color:       "#ffffff",
    },
    ImageSection_subTabActive: {
      background:  "#c9a46a",
      borderColor: "#c9a46a",
      color:       "#13213c",
    },

    // 상단 메뉴바 선택 항목 — 기본 파랑 대신 현장 네이비
    TopNav_active: {
      color:       "#13213c",
      borderColor: "#13213c",
    },

    // 사진 카드 섹션(프리미엄·커뮤니티·특화) — 미지정 시 기본 테라코타라 현장 색으로 지정
    FeatureSection: {
      accent:        "#13213c",
      premiumAccent: "#13213c",  // 네이비
      premiumDark:   "#a8874f",  // 골드 포인트
    },

    // 섹션 헤더 구분선
    ImageSection_divider: {
      background: "linear-gradient(90deg, #13213c, #c9a46a)",
      width:      "40px",
      height:     "3px",
    },

    // 히어로 배지 (eyebrow)
    eyebrow: {
      color:       "#f0cf8e",
      borderColor: "rgba(240,207,142,0.7)",
      background:  "rgba(12,22,42,0.45)",
      fontSize:    "0.9rem",
    },

    // 히어로 브랜드명
    brand: {
      color:    "rgb(255, 255, 255)",
      fontSize: "1rem",
    },
    // 히어로 메인 타이틀
    title: {
      color:       "#ffffff",
      fontSize:    "clamp(1.9rem,9vw,2.8rem)",
      accentColor: "#f0cf8e",
    },
    // 히어로 서브타이틀
    subtitle: {
      color:    "rgb(255, 255, 255)",
      fontSize: "0.95rem",
    },

    // 상담 신청 섹션 배경
    contactSection: {
      background: "#13213c",
    },
    // 상담 신청 버튼
    ContactForm_submitBtn: {
      background: "#c9a46a",
      color:      "#13213c",
      fontSize:   "1.15rem",
    },

    // 하단 고정 버튼바
    BottomBar_callBtn: {
      background: "#f3eee4",
      color:      "#13213c",
    },
    BottomBar_regBtn: {
      background: "#13213c",
      color:      "#ffffff",
    },
  },

  privacyText: `본 분양사업과 관련된 상담을 수행하는 상담사 (이하 "개인정보처리자")는 아래와 같이 귀하의 개인정보를 수집, 이용하고자 합니다.
수집된 개인정보는 명시된 목적 외의 용도로 이용되지 않으며, 「개인정보 보호법」 등 관계 법령을 준수하여 안전하게 처리됩니다.

1. 개인정보의 처리 목적 : 아크메르 동탄 분양 관련 정보 제공, 분양 상담 진행 및 고객 문의 응대
2. 처리하는 개인정보의 항목 : 성명, 휴대전화번호
3. 개인정보의 처리 및 보유 기간 : 아크메르 동탄 분양 완료 시까지
4. 동의 거부 권리 및 거부 시 불이익 : 동의를 거부할 경우 관심고객 등록이 불가합니다.
5. 개인정보 처리 위탁 : 홈페이지 운영·관리 대행사 주식회사 더블루파트너스 (contact@addup.kr)`,
};

export default config;
