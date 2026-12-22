// 청라 아크원 푸르지오5 (청라아크원푸르지오e.addupapt.kr) — 5차 분양팀 사이트(2026-12-08).
// 대표번호 1811-4166, 상담 알림 010-4441-1561.
// 화면: 요청 반영(2026-12-08 '제일풍경채 광주 포에듀 같은 스타일로') — 제일풍경채 광주 포에듀와 같은
//   띠 인트로(signature.bandIntro → SignatureBandIntro) + 공식 홈페이지형 화면(signature.jeil → SignatureJeilOfficial)에
//   아크원 콘텐츠를 넣고, 색만 아크원 딥그린(theme)으로 바꿈.
//   메인 비주얼 → (신분평 구조) 아크원이란·ARK-ONE·사업개요 → 단지설계 → PREMIUM 6 → (신분평 구조) 입지 →
//   SPECIAL VALUE → BRAND → 세대안내(평면도 탭) → 오시는 길·방문예약.
// 이미지(/apt/cheongna-arkone-prugio-5/):
//   시행사 전달 "261105_청라아크원푸르지오_CG및전단시안" — 메인투시도(히어로·인트로·OG·방문예약 배경), 조감도(단지설계),
//   주경투시도(오피스텔측, 브랜드 배경), APT 평면도 84A~D·103A~B(확장기본형, 여백 잘라 webp), A4 전단 2면 위치도(크롭).
//   프리미엄·입지 카드 사진은 기존 아크원 사이트에서 쓰던 공식 홈페이지 이미지를 잘라 씀.
// 문구는 같은 자료의 A4 전단(1105) 기준(GRAND OPEN·청약일정 등 날짜성 내용은 뺌).
// 평면도(APT·OT·상가)는 2026-12-11 공식 홈페이지 세대안내·근린생활시설 배치도 이미지로 교체/추가(아래 unitTab·otTab·cmTab).
//
// 청라 아크원 푸르지오 — 인천 서해구 청라동 86-1(청라국제도시 M5BL), 지하5~지상49층 6개동
// APT 868세대(84/103㎡) + OT 987실(105/121/136㎡). 시행 (주)청라스마트시티, 시공 (주)대우건설.
const IMG = '/apt/cheongna-arkone-prugio-5'
const A = '/apt/cheongna-arkone-prugio'

const NOTE = 'ⓘ 상기 CG 및 이미지는 소비자의 이해를 돕기 위한 것으로 실제와 차이가 있을 수 있습니다.'

// 평면도 — 요청 반영(2026-12-11 '공식 홈페이지 퀄리티로') 공식 홈페이지(arkone-prugio.com) 세대안내 원본(2600px)에서
//   첫 평면 블록(확장기본형/기본형 + KEY MAP)만 잘라 webp. 세대수·면적도 공식 홈페이지 평면정보 기준.
const unitTab = (type, h, count, area) => ({
  label: `${type.replace(/[A-D]$/, '')}㎡${type.slice(-1)}`,
  info: `APT ${type} · 일반분양 ${count}세대\n주거전용 ${area}㎡ · 확장기본형`,
  image: { src: `${IMG}/unit-${type.toLowerCase()}.webp`, width: 2600, height: h, alt: `APT ${type} 타입 평면도(확장기본형)` },
})
const otTab = (type, h, count, area) => ({
  label: type,
  info: `오피스텔 ${type} · 총 ${count}실\n전용 ${area}㎡ · 기본형`,
  image: { src: `${IMG}/unit-ot-${type.toLowerCase()}.webp`, width: 2600, height: h, alt: `오피스텔 ${type} 타입 평면도(기본형)` },
})
// 상가 — 공식 홈페이지 근린생활시설 배치도 중 '청라 아크원 푸르지오 애비뉴'(피크원 애비뉴는 다른 단지라 뺌)
const cmTab = (floor, stores) => ({
  label: floor,
  info: `청라 아크원 푸르지오 애비뉴 ${floor} · ${stores}개 점포`,
  narrow: true,
  image: { src: `${IMG}/cm-${floor.toLowerCase()}.webp`, width: 1394, height: 1022, alt: `청라 아크원 푸르지오 애비뉴 ${floor} 근린생활시설 배치도` },
})

const config = {
  slug: 'cheongna-arkone-prugio-5',
  subdomain: '청라아크원푸르지오e',
  // 문자 제목·공유 제목 — 원본과 같은 형식이 되도록 "5" 없이
  projectName: '청라 아크원 푸르지오',
  metaTitle: '청라 아크원 푸르지오',
  shortName: '청라 아크원 푸르지오',
  telNumber: '1811-4166',
  ogImage: 'https://adaptive-landing-ochre.vercel.app/apt/cheongna-arkone-prugio-5/og.jpg', // 메인투시도
  adminPhones: ['01044411561'],
  sheetId: '',
  sheetTab: '청라아크원푸르지오5',
  showUtmInSms: true,

  company: {
    name: '주식회사 더블루파트너스',
    bizNumber: '789-81-03093',
    email: 'contact@addup.kr',
  },

  // 방문예약 폼 방문희망일에서 지난 날짜 선택 불가 — 요청 반영(2026-12-22, 아크원 전 현장 공통)
  blockPastVisitDate: true,

  visitTimeOptions: [
    '10:00 ~ 11:00',
    '11:00 ~ 12:00',
    '12:00 ~ 13:00',
    '13:00 ~ 14:00',
    '14:00 ~ 15:00',
    '15:00 ~ 16:00',
    '16:00 ~ 17:00',
    '17:00 ~ 18:00',
  ],

  signature: {
    jeil: {
      // 아크원 브랜드 컬러(공식 사이트 token.css — primary-500 #004B45 / primary-900 #002521 / secondary #8B7F71)
      theme: { '--slate': '#004B45', '--ink': '#002521', '--leaf': '#C9B99A' },
      scrollTarget: 'concept',
      copyBlock: '| M5BL |',
      // 헤더 왼쪽 — 청라 아크원 푸르지오 공식 워드마크(161x26). 히어로 위 흰색, 스크롤 후 검정
      logo: {
        light: { src: `${A}/logo-white.svg`, alt: '청라 아크원 푸르지오', width: 161, height: 26 },
        dark: { src: `${A}/logo.svg`, alt: '청라 아크원 푸르지오', width: 161, height: 26 },
      },
      // 헤더 오른쪽 브랜드 심볼(PRUGIO 심볼) · 푸터 로고(워드마크 흰색)
      brandLogo: {
        alt: 'PRUGIO',
        white: `${IMG}/brand-symbol-white.svg`,
        color: `${IMG}/brand-symbol.svg`,
        footer: `${A}/logo-white.svg`,
        footerWidth: 161,
        footerHeight: 26,
      },
      // 진입 팝업 — 요청 반영(2026-12-11) '와인' 이미지(현장 방문 상담 EVENT · 와인 증정). 누르면 방문예약 폼
      popup: {
        delayMs: 1200,
        width: 440,
        // 이미지 자체에 X가 있어 흰 테두리·'팝업닫기 X' 없이 이미지만 띄움(요청 2026-12-11)
        frameless: true,
        images: [
          // closeArea — 이미지 오른쪽 위에 그려진 X 자리(이미지 대비 비율). 여기를 누르면 팝업이 닫힘(요청 2026-12-11)
          { src: `${IMG}/popup-wine.webp`, width: 1235, height: 1274, closeArea: { x: 0.88, y: 0, w: 0.12, h: 0.09 }, alt: '청라아크원 푸르지오 현장 방문 상담 EVENT — 상담 고객 대상 와인 증정 이벤트! 현장에서 상담을 받으신 고객님께 감사의 마음을 담아 와인을 드립니다. 현장 방문 후 상담을 완료하신 고객에 한해 1인 1병 증정, 한정 수량으로 조기 종료될 수 있습니다.' },
        ],
      },
      // 요청 반영(2026-12-11) — 헤더 오른쪽에 방문예약 버튼(누르면 방문예약 폼)
      headerCta: '방문예약',
      nav: [
        { id: 'overview', label: '사업개요' },
        { id: 'complex-plan', label: '단지설계' },
        { id: 'premium', label: '프리미엄' },
        { id: 'location', label: '입지환경' },
        { id: 'offer', label: '분양조건' },
        { id: 'brand', label: '브랜드' },
        { id: 'plans', label: '세대안내' },
        { id: 'sales', label: '오피스텔·상가' },
        // '방문예약' 메뉴는 헤더 방문예약 버튼(headerCta)과 겹쳐 뺌(2026-12-11)
      ],
      hero: {
        bg: `${IMG}/hero-bg.webp`,
        bgMobile: `${IMG}/hero-bg-mobile.webp`,
        // PC에서 기본(아래 기준)으로 자르면 넓은 화면일수록 가운데 타워 꼭대기가 잘려서 위 기준으로(아래 도로 쪽이 잘림)
        bgPosition: 'center top',
        alt: '청라 아크원 푸르지오 메인 투시도',
        // 전단 1면 메인 카피
        lead: '청라의 정점을 빛내는',
        title: '푸르지오의 완성',
        nameBold: '청라 아크원',
        nameLight: '푸르지오',
        block: '| M5BL |',
        ringText: 'ARK-ONE PRUGIO · ARK-ONE PRUGIO · ',
        registerLabel: '관심고객등록',
        open: { date: '1,855', label: '가구 대단지' },
        note: 'ⓘ 상기 CG 및 이미지는 소비자의 이해를 돕기 위한 것으로 실제와 차이가 있을 수 있습니다.',
      },
      complexPlan: {
        aerial: { src: `${IMG}/overview-photo.webp`, alt: '청라 아크원 푸르지오 조감도' },
        verticalEn: 'COMPLEX PLAN',
        verticalKo: '청라 아크원 푸르지오 단지설계',
        titleBold: '지하 5층 ~ 지상 49층,',
        titleLight: '청라의 새로운 랜드마크',
        desc: '총 6개동 1,855가구(APT 868세대 · OT 987실) 규모로\n청라국제도시 주상복합용지 M5BL에 들어서는 푸르지오 대규모 브랜드타운입니다.',
        items: [
          { img: `${IMG}/cp-01.webp`, width: 430, height: 269, alt: '청라 아크원 푸르지오 메인 투시도', en: 'APARTMENT', name: 'APT 868세대', desc: '전용 84㎡ · 103㎡\n분양가 상한제 적용 아파트' },
          { img: `${IMG}/cp-02.webp`, width: 308, height: 192, alt: '청라 아크원 푸르지오 주경 투시도(오피스텔측)', en: 'OFFICETEL', name: 'OT 987실', desc: '전용 105㎡ · 121㎡ · 136㎡\n멀티 발코니와 2.6M 우물천장' },
          { img: `${IMG}/cp-03.webp`, width: 222, height: 229, alt: '오션·시티뷰 이미지컷', en: 'OCEAN & CITY VIEW', name: '조망 특화', desc: '오션 · 시티뷰를 동시에 누리는\n2면 or 3면 개방구조(일부세대)' },
        ],
        note: NOTE,
      },
      premium: {
        bg: `${A}-4/overview-bg.webp`,
        kicker: '정점을 넘어 완성된 라이프',
        title: 'PREMIUM',
        num: '6',
        // 전단 2면 "PERFECT LIFESTYLE" 항목
        cards: [
          { num: '01', img: `${IMG}/pre-01.webp`, alt: '지하철 이미지', small: '서울과 하나되는', title: '교통 네트워크', desc: '강남, 강북을 잇는 국제업무단지역(예정), 청라국제도시역, 경인고속국도 지하화(예정)로 서울이 더 빠르게' },
          { num: '02', img: `${IMG}/pre-02.webp`, alt: '업무지구 이미지', small: '청라국제업무단지', title: '대표 브랜드타운', desc: '청라의 새로운 주거중심, 청라국제업무단지를 대표하는 푸르지오 브랜드타운의 완성' },
          { num: '03', img: `${IMG}/pre-03.webp`, alt: '오션뷰 이미지', small: '오션 · 시티뷰', title: '조망 특화', desc: '오션 · 시티뷰를 동시에 누리는 2면 or 3면 개방구조(일부세대)' },
          { num: '04', img: `${IMG}/pre-04.webp`, alt: '단지 앞 거리 이미지', small: '단지 앞 안전한 통학길', title: '교육 프리미엄', desc: '도보 5분 초교 신설(예정), 중교 신설(계획), 도보거리 경연초·중교, 청라달튼외국인학교' },
          { num: '05', img: `${IMG}/pre-05.webp`, alt: '거실 이미지', small: '높은 희소가치와', title: '합리적 분양가', desc: '청라가 기다려온 신규공급, 2017년 이후 10년만의 분양가 상한제 공급 아파트(500세대 이상 대단지 기준)' },
          { num: '06', img: `${IMG}/pre-06.webp`, alt: '수납공간 이미지', small: '공간의 여유와 디자인', title: '수납 & 스타일링', desc: '고급 건식세면대(전 가구), 현관수납 및 드레스룸 특화, 와이드형 팬트리, 멀티 발코니와 2.6M 우물천장(OT)' },
        ],
        note: NOTE,
      },
      // 요청 반영(2026-12-08 '신분평 에피트 더웨이시티 구조 참고 — 사업개요·입지·브랜드 컨셉/패러다임') —
      //   신분평(luxe 화면)과 같은 마크업·CSS의 섹션을 SignatureLuxeInsert로 끼워 넣음.
      //   브랜드 컨셉·패러다임·사업개요는 히어로 다음, 입지는 프리미엄 다음(포에듀의 '광주가 빠르게 변할지도' 자리).
      luxeBlocks: {
        // luxe 색 변수를 아크원 딥그린·샌드 톤으로(신분평 palette와 같은 키)
        palette: {
          '--navy': '#004B45',
          '--navy2': '#00564F',
          '--steel': '#2E6B63',
          '--sky': '#A8916C',
          '--skyLight': '#D9C7A6',
          '--ice': '#F3F0EC',
          '--mist': '#F8F6F3',
          '--champ': '#B39C7A',
          '--deep': '#002521',
          '--deep-a': '#003A35',
          '--deep-b': '#002E2A',
          '--grad-a': '#2E6B63',
          '--grad-c': '#004B45',
          '--deep-rgb': '0, 37, 33',
          '--navy-rgb': '0, 75, 69',
          '--steel-rgb': '46, 107, 99',
          '--steel2-rgb': '0, 86, 79',
          '--sky-rgb': '168, 145, 108',
          '--skyLight-rgb': '217, 199, 166',
          '--ink-rgb': '0, 26, 23',
          '--pale-rgb': '230, 238, 236',
          '--tint-a': '#F3F0EC',
          '--tint-b': '#E6EEEC',
          '--tint-c': '#FAF9F7',
          '--tint-d': '#F4F6F5',
          '--tint-e': '#E8EEEC',
        },
        // 브랜드 컨셉 — 아크원(ARK-ONE)이란?(전단 1면 문구) + 공식 엠블럼
        concept: {
          image: { src: `${A}-4/hero-brand-img.webp`, alt: 'CHEONG NA ARK-ONE PRUGIO 엠블럼', width: 1428, height: 1500 },
          title: '아크원(ARK-ONE)이란?',
          acronym: [['A', 'BSOLUTE'], ['R', 'EMAR'], ['K', 'ABLE'], ['ONE', '']],
          desc: '청라의 절대적 기준이 될\n단 하나의 주거명작을 상징합니다.',
        },
        // 패러다임 — 전체 화면 배경(주경투시도) 위 큰 타이틀
        paradigm: {
          bg: { src: `${IMG}/premium-intro-bg.webp` },
          title: 'ARK-ONE',
          script: 'of Cheongna',
          lead: '청라의 정점을 빛내는\n푸르지오의 완성',
          desc: '청라국제업무단지를 대표하는 브랜드타운,\n최고 49층 총 2,911가구(청라 피크원 푸르지오 포함) 규모의\n청라를 대표하는 푸르지오 대규모 브랜드타운이 완성됩니다.',
        },
        // 사업개요 — 공식 사이트 사업개요(푸르지오4 summary와 같은 수치), 대지위치는 전단 표기(서해구)
        overview: {
          bg: { src: `${IMG}/contact-bg.webp` },
          small: '청라국제도시 주상복합용지 M5BL\n청라 아크원 푸르지오',
          lead: '인천 서해구 청라동\n청라국제업무단지 대표 브랜드타운',
          word: 'ARK-ONE',
          catch: '지하 5층 ~ 지상 49층\n총 6개동 1,855가구',
          stats: [
            { label: '총 가구수', value: '1,855', unit: '가구' },
            { label: '아파트', pre: '전용 84·103㎡', value: '868', unit: '세대' },
            { label: '오피스텔', pre: '전용 105·121·136㎡', value: '987', unit: '실' },
            { label: '건축규모', pre: '지상', value: '49', unit: '층' },
          ],
          specs: [
            { label: '사업명', value: '청라 아크원 푸르지오' },
            { label: '대지위치', value: '인천광역시 서해구 청라동 86-1번지 (청라국제도시 주상복합용지 M5BL)' },
            { label: '대지면적', value: '35,306.00㎡ (10,680.07평)' },
            { label: '건축규모', value: '지하 5층 ~ 지상 49층, 총 6개동\nAPT 868세대(전용 84㎡·103㎡) · OT 987실(전용 105㎡·121㎡·136㎡) · 근린생활시설 1~2층' },
            { label: '연면적', value: 'APT 173,952.7508㎡ · OT 245,645.4826㎡\n근린생활시설 4,959.8424㎡' },
            { label: '주차대수', value: '총 3,124대 (APT 1,389대 · OT 1,695대 · 근린생활시설 40대)' },
            { label: '사업관계자', value: '시행 (주)청라스마트시티 · 시공 (주)대우건설' },
          ],
          notice: '※ 상기 사업개요의 수치는 소비자의 이해를 돕기 위한 것으로 인·허가 및 사업 진행 과정에서 변경될 수 있으니 계약 전 반드시 입주자 모집공고를 확인하시기 바랍니다.',
        },
        // 입지 — 전단 2면 CENTRAL LOCATION 문구 + 전단 위치도
        location: {
          band: { src: `${IMG}/overview-photo.webp` },
          bandTop: 'INCHEON · SEOHAE-GU · CHEONGNA',
          bandWord: 'CHEONGNA',
          eyebrow: 'CENTRAL LOCATION',
          title: '청라의 기다림이\n완성되는 곳',
          desc: '푸르지오의 품격을 더하다 —\n청라국제업무단지 앞, 서울이 더 가까워지는 교통망과\n트렌디한 생활특권까지 누리는 청라의 새로운 중심',
          points: [
            { num: '01', category: 'TRAFFIC', title: '더 가까워지는 서울!', desc: '공항철도·9호선 직결(계획)로 마곡나루역, 7호선 청라연장선(예정)으로 강남구청역까지 한 번에, 경인고속국도 지하화(예정) & 신월여의지하도로로 여의도를 더 빠르게' },
            { num: '02', category: 'LIFE', title: '완벽해지는 청라의 트렌디한 생활특권', desc: "돔구장 & 스타필드 청라('28년 개장 예정), 서울아산청라병원('29년 예정), 코스트코 청라 등" },
            { num: '03', category: 'EDUCATION', title: '단지 앞 안전한 통학길', desc: '도보 5분 초교 신설(예정), 중교 신설(계획), 도보거리 경연초·중교, 청라달튼외국인학교' },
            { num: '04', category: 'VISION', title: '완성되고 있는 핵심 개발비전', desc: "하나드림타운, 영상문화복합단지('31년 계획), 인천로봇랜드(예정), I-CON City(계획) 등" },
          ],
          map: { src: `${IMG}/location-map.webp`, alt: '청라 아크원 푸르지오 위치도 — 청라국제도시 M5, 견본주택, 청라국제업무단지, 7호선 청라연장선(예정), 국제업무단지역(예정), 9호선 직결(계획), BRT(청라~강서)노선, 경인고속국도 지하화(예정), 스타필드 청라, 서울아산청라병원, 하나드림타운', width: 1400, height: 1414 },
          note: '※ 본 위치도는 소비자의 이해를 돕기 위해 제작된 것으로 실제와 다를 수 있으며, 표기된 개발계획 및 교통계획은 관계기관의 발표를 참조한 것으로 추후 관계기관의 사정에 따라 변경, 지연, 취소될 수 있고 이는 당사와 무관합니다.',
        },
      },
      offer: {
        bg: `${A}-4/contact-bg.webp`,
        title: 'SPECIAL VALUE',
        sub: '청라 아크원 푸르지오만의 특별한 가치',
        items: [
          { small: '분양가 상한제', strong: '적용 단지', tiny: '2017년 이후 10년만의 공급' },
          { small: '총 1,855가구', strong: '대단지', tiny: '(APT 868세대 · OT 987실)' },
          { small: '오션 · 시티뷰', strong: '조망 특화', tiny: '(2면 or 3면 개방구조, 일부세대)' },
          { small: '멀티 발코니', strong: '2.6M 우물천장', tiny: '(OT)' },
        ],
        note: NOTE,
      },
      brand: {
        // 주경투시도(오피스텔측) 위쪽 하늘을 늘려 제일 포에듀 브랜드 배경처럼 "하늘 + 아래 건물" 구도로
        bg: `${IMG}/brand-bg.webp`,
        title: 'PRUGIO',
        lead: 'THE NATURAL NOBILITY\n본연이 지니는 고귀함',
        since: 'BRAND STORY',
        slogan: '공간을 넘어 삶의 깊이를 담습니다',
        desc: '견고한 기본에 더해진 세련된 편안함, 내 삶의 본연을 집에서 찾다',
        stats: [
          { big: '49', unit: '층', top: '지하 5층 ~ 지상 49층', label: '청라의 새로운 랜드마크' },
          { big: '1,855', unit: '가구', top: 'APT 868세대 · OT 987실', label: '푸르지오 대단지' },
          { big: '6', unit: '개동', top: '청라국제도시 M5BL', label: '주상복합' },
        ],
        source: 'ⓘ 시행 (주)청라스마트시티 · 시공 (주)대우건설',
      },
      plans: {
        eyebrow: 'UNIT PLAN',
        title: '세대안내',
        desc: '아파트 · 오피스텔 · 상가\n타입별 평면도를 확인하세요.',
        // 요청 반영(2026-12-11) — 오피스텔·상가 평면도도 함께(상품 선택 버튼 → 타입 탭)
        groups: [
          {
            label: '아파트',
            desc: 'APT 868세대 · 전용 84㎡ · 103㎡',
            tabs: [
              unitTab('84A', 1153, 248, '84.9443'),
              unitTab('84B', 1395, 124, '84.9210'),
              unitTab('84C', 1143, 124, '84.8592'),
              unitTab('84D', 1416, 124, '84.9540'),
              unitTab('103A', 1257, 124, '103.8518'),
              unitTab('103B', 1464, 124, '103.9916'),
            ],
          },
          {
            label: '오피스텔',
            desc: 'OT 987실 · 전용 105㎡ · 121㎡ · 136㎡',
            tabs: [
              otTab('105OA', 1201, 141, '105.8507'),
              otTab('105OB', 1201, 141, '105.9997'),
              otTab('105OC', 1201, 94, '105.9992'),
              otTab('105OD', 1204, 47, '105.9949'),
              otTab('121OA', 1200, 141, '121.9951'),
              otTab('121OB', 1202, 141, '121.9796'),
              otTab('136OA', 1203, 141, '136.8426'),
              otTab('136OB', 1202, 141, '136.9776'),
            ],
          },
          {
            label: '상가',
            desc: '청라 아크원 푸르지오 애비뉴 · 지상 1~2층 총 43개 점포',
            tabs: [cmTab('1F', 18), cmTab('2F', 25)],
          },
        ],
        note: '※ 상기 평면도는 소비자의 이해를 돕기 위한 것으로 실제와 차이가 있을 수 있으며, 제작 과정상 오류가 있을 수 있으니 반드시 견본주택에서 확인하시기 바랍니다.',
      },
      // 요청 반영(2026-12-11) — 오피스텔·상가 분양 정보 섹션 추가(세대안내 다음).
      //   수치는 이 파일의 사업개요(공식 사이트·전단) 기준, 오피스텔 상담조건(무상 옵션·중도금 무이자)은 c2 사이트 데스크상담북 문구 기준.
      //   OT 평면도·상가 배치도는 세대안내(plans.groups)에 있음.
      sales: {
        id: 'sales',
        eyebrow: 'OFFICETEL & COMMERCIAL',
        title: '오피스텔 · 상가 분양안내',
        desc: '청라국제업무단지 앞, 아크원 푸르지오의\n오피스텔과 단지 내 상업시설을 함께 만나보세요.',
        items: [
          {
            badge: '오피스텔 분양중',
            img: `${IMG}/premium-intro-bg.webp`,
            alt: '청라 아크원 푸르지오 주경 투시도(오피스텔측)',
            en: 'OFFICETEL',
            name: '오피스텔 987실',
            lead: '중대형 주거형 오피스텔,\n오션 · 시티뷰와 넓은 공간을 함께 누리세요.',
            specs: [
              { label: '공급규모', value: '987실' },
              { label: '전용면적', value: '105㎡ · 121㎡ · 136㎡' },
              { label: '특화설계', value: '멀티 발코니 · 2.6M 우물천장' },
              { label: '조망', value: '오션 · 시티뷰, 2면 or 3면 개방구조(일부세대)' },
              { label: '상담조건', value: '무상 옵션 · 중도금 무이자\n(최종 계약조건 기준, 현장 상담 시 확인)' },
            ],
            points: ['중대형 주거형', '멀티 발코니', '2.6M 우물천장', '오션뷰'],
            ctaLabel: '오피스텔 분양문의',
          },
          {
            badge: '상가 분양문의',
            img: `${IMG}/hero-bg.webp`,
            alt: '청라 아크원 푸르지오 메인 투시도',
            en: 'COMMERCIAL',
            name: '단지 내 상가',
            lead: 'APT·OT 총 1,855가구의 고정 수요를 품은\n청라국제업무단지 앞 근린생활시설.',
            specs: [
              { label: '위치', value: '청라 아크원 푸르지오 1 ~ 2층' },
              { label: '용도', value: '근린생활시설' },
              { label: '연면적', value: '4,959.8424㎡' },
              { label: '주차', value: '근린생활시설 40대' },
              { label: '배후수요', value: 'APT 868세대 · OT 987실 총 1,855가구' },
            ],
            points: ['단지 내 고정수요', '청라국제업무단지 앞', '1~2층 근린생활시설'],
            ctaLabel: '상가 분양문의',
          },
        ],
        note: '※ 상기 내용은 소비자의 이해를 돕기 위한 것으로 인·허가 및 사업 진행 과정에서 변경될 수 있으며, 상담조건·분양조건은 반드시 견본주택에서 확인하시기 바랍니다. ⓘ 상기 CG 및 이미지는 실제와 차이가 있을 수 있습니다.',
      },
      contact: {
        bg: `${IMG}/contact-bg.webp`,
        title: '청라 아크원 푸르지오 오시는 길',
        sub: '견본주택 관람은 방문예약제로 운영됩니다.\n간단한 정보를 남겨주시면 가장 빠르게 안내해 드립니다.',
        scale: 'APT 868세대 · OT 987실 총 1,855가구',
        // 전단 하단 표기(2026 행정구역 개편 후 "서해구")
        places: [
          { label: '견본주택', addr: '인천광역시 서해구 청라동 87-1번지' },
          { label: '현장', addr: '인천광역시 서해구 청라동 86-1번지' },
        ],
        hours: '10:00 ~ 18:00',
        form: {
          title: '방문예약상담',
          desc: '방문 희망일과 시간을 남겨주시면 확인 후 연락드립니다.',
          serviceOptions: ['견본주택 방문예약', '원하는시간 전화예약', '아파트·오피스텔·상가 분양문의'],
          // 요청 반영(2026-12-11) — 관심상품 구분 버튼. 선택값은 문자 '희망서비스'에 "서비스 / 상품"으로 붙음
          productOptions: ['아파트', '오피스텔', '상가'],
          ageOptions: ['20대 이하', '30대', '40대', '50대', '60대 이상'],
          submitLabel: '방문예약상담 신청',
        },
      },
    },

    // 인트로 — 제일풍경채 광주 포에듀와 같은 띠 인트로. 띠 사진 3장(메인투시도·주경투시도·조감도) →
    //   전체 화면 메인투시도 위에 흰 "CHEONG NA ARK-ONE PRUGIO" 타이틀
    bandIntro: {
      ariaLabel: '청라 아크원 푸르지오를 소개하는 인트로',
      title: 'Absolute Remarkable One',
      images: [`${IMG}/hero-bg.webp`, `${IMG}/premium-intro-bg.webp`, `${IMG}/overview-photo.webp`],
      logo: { src: `${A}/logo.svg`, alt: '청라 아크원 푸르지오', width: 161, height: 26 },
      bg: '#e9ecea',
      ink: '#004B45',
      note: 'ⓘ 상기 CG 및 이미지는 소비자의 이해를 돕기 위한 것으로 실제와 차이가 있을 수 있습니다.',
      finale: {
        bg: `${IMG}/hero-bg.webp`,
        bgMobile: `${IMG}/hero-bg-mobile.webp`,
        script: { src: `${A}/hero-title.svg`, alt: 'CHEONG NA ARK-ONE PRUGIO', width: 540, height: 303 },
      },
    },

    vipForm: {
      privacyText: `[개인정보 수집 및 이용에 관한 안내] 주식회사 더블루파트너스는 귀하의 개인정보를 소중하게 생각하며, 『개인정보보호법』 등 관련 법규를 철저히 준수하고 있습니다. 당사는 분양 정보 제공 및 방문 예약 서비스의 원활한 이행을 위하여 아래와 같이 개인정보를 수집 및 이용합니다.

1. 수집하는 개인정보의 항목 (필수) - 성명, 휴대전화번호, 관심 서비스, 방문/상담 희망일시, 연령대
2. 개인정보의 수집 및 이용 목적 - 현장 방문예약 접수 및 상담 일정 조율 - 분양 일정, 이벤트 등 관련 마케팅 및 광고 정보 제공 - 고객 문의에 대한 정확한 확인 및 응대
3. 개인정보의 보유 및 이용 기간 - 귀하의 개인정보는 수집 및 이용 목적이 달성된 후, 또는 당해 분양 완료 후 6개월 이내에 지체 없이 파기됩니다. 단, 관련 법령의 규정에 의하여 보존할 필요가 있는 경우, 당사는 관련 법령에서 정한 일정한 기간 동안 개인정보를 보관합니다. 또한 정보주체의 파기요청이 있을 시 즉각 파기 처리됩니다.
4. 동의 거부권 및 미동의 시 불이익 - 귀하는 위와 같은 개인정보 수집 및 이용에 대한 동의를 거부할 권리가 있습니다. 단, 필수 항목 수집에 동의하지 않으실 경우, 현장 방문 예약 및 원활한 상담, 정보 수신 등의 서비스 제공이 제한될 수 있습니다.`,
    },

    footer: {
      agencySlogan: '분양완판 전문가 그룹, (주) 더블루파트너스',
      companyLines: [
        { label: '현장', value: '인천광역시 서해구 청라동 86-1번지' },
        { label: '견본주택', value: '인천광역시 서해구 청라동 87-1번지' },
        { label: '시행', value: '(주)청라스마트시티' },
        { label: '시공', value: '(주)대우건설' },
        { label: '광고 운영·관리 대행사', value: '더블루파트너스', dividerBefore: true },
        { label: '전화번호', value: '1666-1755' },
        { label: '사업자등록번호', value: '789-81-03093' },
        { label: '이메일', value: 'contact@addup.kr' },
      ],
      disclaimers: [
        '※ 본 사이트에 사용된 CG 및 이미지는 소비자의 이해를 돕기 위해 제작된 것으로 실제와 다를 수 있습니다.',
        '※ 사업지 인근의 개발사업과 관련된 사항은 지자체, 개발주체 및 관계기관의 사정에 따라 변경, 지연, 취소될 수 있습니다.',
        '※ 제작, 편집 과정상 오탈자 등의 오류가 있을 수 있으니, 계약 전 반드시 견본주택 관계자에게 문의하시기 바랍니다.',
      ],
    },
  },
}

export default config
