// 천왕역 모아엘가 트레뷰(아파트) — 2026-12-30 신규 현장.
// 화면: 향남역 그로브 스위첸과 같은 공식 홈페이지형 화면(signature.jeil → SignatureJeilOfficial).
//   문구는 요청 때 받은 채널톡 문구 위주: 히어로 → 사업개요 → 단지 → PREMIUM 6 → 입지 → SPECIAL BENEFIT → 세대안내 → 방문예약.
// mobile-scroll에도 같은 현장(slug cheonwang-moaelga-treview)이 있어 slug·sheetTab을 -2로 구분.
// 자료:
//   - 채널톡 문구(2026-12-30 요청) — 혜택·PREMIUM·팝업
//   - "천왕역 모아 아파트 교육자료" PDF — 사업개요(2쪽), 평면도 면적·세대수(8~10쪽), 커뮤니티(11~14쪽), 분양가(15쪽, 67㎡ 8억대)
//     일반공급 세대수는 2쪽(84B 33)과 10·15쪽(84B 34)이 달라 합계는 표기하지 않고, 타입별은 평면도·가격표 기준.
//   - 이미지: mobile-scroll 현장 이미지와 교육자료 원본에서 잘라 씀. 크루즈 팝업은 채널톡 문구 + 받은 크루즈 사진(2026-12-30)으로 제작, 와인 팝업은 mobile-scroll 것.
// 대표번호 1688-0814, 상담 알림 010-9402-6953. 홍보관 주소는 자료에 없어 현장 주소만 표기.
const IMG = '/apt/cheonwang-moaelga-treview-2'

const NOTE = 'ⓘ 상기 CG 및 이미지는 소비자의 이해를 돕기 위한 것으로 실제와 차이가 있을 수 있습니다.'
const ADDRESS = '서울시 구로구 오류동 213번지 일대'

// 세대 평면 — 교육자료 8~10쪽(전용·공급면적 ㎡ / 일반공급 세대수)
const units = [
  { type: '67', area: '67.9639', supply: '93.3752', total: 73, general: 11, h: 913, h3d: 787 },
  { type: '84A', area: '84.5396', supply: '120.0682', total: 100, general: 95, h: 934, h3d: 811 },
  { type: '84B', area: '84.8949', supply: '121.1726', total: 91, general: 34, h: 813, h3d: 786 },
]
const unitTabs = (suffix, kind, heightKey) =>
  units.map((u) => ({
    label: `${u.type} 타입`,
    info: `전용 ${u.area}㎡ · 공급 ${u.supply}㎡\n총 ${u.total}세대 중 일반공급 ${u.general}세대`,
    image: { src: `${IMG}/unit-${u.type.toLowerCase()}${suffix}.webp`, width: 1200, height: u[heightKey], alt: `${u.type} 타입 ${kind}` },
  }))

const config = {
  slug: 'cheonwang-moaelga-treview-2',
  subdomain: '천왕역모아엘가트레뷰',
  projectName: '천왕역 모아엘가 트레뷰',
  metaTitle: '천왕역 모아엘가 트레뷰',
  shortName: '천왕역 모아엘가 트레뷰',
  telNumber: '1688-0814',
  ogImage: 'https://adaptive-landing-ochre.vercel.app/apt/cheonwang-moaelga-treview-2/og.jpg?v=1231',
  adminPhones: ['01094026953'],
  sheetId: '',
  sheetTab: '천왕역모아엘가트레뷰2',
  showUtmInSms: true,
  kakao: true,
  blockPastVisitDate: true,

  company: {
    name: '주식회사 더블루파트너스',
    bizNumber: '789-81-03093',
    email: 'contact@addup.kr',
  },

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
      // 로고 네이비 + 골드 포인트
      theme: { '--slate': '#102A52', '--ink': '#0B1B36', '--leaf': '#E3B04B', '--nav-gap-sm': '18px' },
      scrollTarget: 'overview',
      copyBlock: '| APARTMENT |',
      popup: {
        delayMs: 1200,
        noBorder: true,
        images: [
          { src: `${IMG}/popup-cruise.webp`, width: 1200, height: 1720, alt: '크루즈 타고 유럽여행 가시죠! — 문자를 받으신 고객님께 드리는 혜택, 4년 전 가격으로 만나는 7호선 도보 1분, 전세가로 서울 신축 아파트 즉시 입주, 토지거래허가구역 제외, 상담만 받으셔도 와인 증정. 대표번호 1688-0814' },
          { src: `${IMG}/popup-wine.webp`, width: 1200, height: 1720, alt: '방문고객 와인증정 — 홍보관 100% 방문 예약제, 방문 예약 고객 전원 프리미엄 와인 1병 증정' },
        ],
      },
      logo: {
        light: { src: `${IMG}/logo-white.png`, alt: '천왕역 모아엘가 트레뷰', width: 390, height: 50 },
        dark: { src: `${IMG}/logo-navy.png`, alt: '천왕역 모아엘가 트레뷰', width: 390, height: 50 },
      },
      brandLogo: {
        alt: '모아엘가',
        white: `${IMG}/brand-white.png`,
        color: `${IMG}/brand-navy.png`,
        footer: `${IMG}/brand-white.png`,
        footerWidth: 123,
        footerHeight: 102,
      },
      navCenter: true, // PC 메뉴를 화면 정가운데로
      nav: [
        { id: 'overview', label: '사업개요' },
        { id: 'complex-plan', label: '단지안내' },
        { id: 'premium', label: '프리미엄' },
        { id: 'location', label: '입지환경' },
        { id: 'offer', label: '특별혜택' },
        { id: 'plans', label: '세대안내' },
        { id: 'contact', label: '방문예약' },
      ],
      hero: {
        bg: `${IMG}/hero-bg.webp`,
        bgMobile: `${IMG}/hero-bg-mobile.webp`,
        bgPosition: 'center 100%', // 단지 하단 상가까지 보이게,
        alt: '천왕역 모아엘가 트레뷰 투시도',
        lead: '대한민국 모두가 살고 싶은 특별한 아파트',
        title: '4년 전 가격으로 만나는 7호선 도보 1분!',
        impact: { lines: [{ text: '4년 전 가격', accent: true }, { text: '7호선 도보 1분' }] },
        // 히어로 바로 아래 네이비 띠 — 채널톡 핵심 조건
        strip: [
          { icon: 'price', small: '전용 67㎡', strong: '서울 8억대' },
          { icon: 'key', small: '전세가로', strong: '즉시 입주' },
          { icon: 'pin', small: '토지거래허가구역 제외', strong: '지방 계약 가능' },
          { icon: 'wine', small: '상담만 받으셔도', strong: '와인 증정' },
        ],
        nameBold: '천왕역 모아엘가',
        nameLight: '트레뷰',
        ringText: 'CHEONWANG STATION · MOA ELGAA · ',
        registerLabel: '관심고객등록',
        note: NOTE,
      },
      complexPlan: {
        aerial: { src: `${IMG}/aerial-front.webp`, alt: '천왕역 모아엘가 트레뷰 조감도' },
        verticalEn: 'MOA ELGAA',
        verticalKo: '천왕역 모아엘가 트레뷰 단지안내',
        titleBold: '단지 안에서 누리는',
        titleLight: '특별한 일상',
        desc: '단지 내 도서관 및 어린이집 보유!\n정남향 92% 배치로 채광까지 챙긴 440세대 단지입니다.',
        items: [
          { img: `${IMG}/pre-library.webp`, width: 535, height: 350, alt: '도서관 이미지컷', en: 'LIBRARY & KIDS', name: '단지 내 도서관 · 어린이집', desc: '책 읽는 시간도, 아이 등하원도\n단지 안에서 가깝게' },
          { img: `${IMG}/cp-garden.webp`, width: 600, height: 250, alt: '단지 내 정원과 산책로 조감도', en: 'GARDEN', name: '벚꽃길과 놀이터', desc: '플레이그라운드 · 유아놀이터 · 주민운동시설이\n이어지는 단지 안 산책길' },
          { img: `${IMG}/retail.webp`, width: 1096, height: 556, alt: '단지 상가 투시도', en: 'STREET MALL', name: '단지와 이어진 상업시설', desc: '병원 · 약국 · 학원 및\n대형 다이소 입점!' },
        ],
        note: NOTE,
      },
      luxeBlocks: {
        palette: {
          '--navy': '#102A52',
          '--navy2': '#1B3C70',
          '--steel': '#3F5F8C',
          '--sky': '#C8325F',
          '--skyLight': '#F0C3CF',
          '--ice': '#EEF3F9',
          '--mist': '#F6F9FC',
          '--champ': '#E3B04B',
          '--deep': '#0B1B36',
          '--deep-a': '#112748',
          '--deep-b': '#0E203D',
          '--grad-a': '#3F5F8C',
          '--grad-c': '#102A52',
          '--deep-rgb': '11, 27, 54',
          '--navy-rgb': '16, 42, 82',
          '--steel-rgb': '63, 95, 140',
          '--steel2-rgb': '27, 60, 112',
          '--sky-rgb': '200, 50, 95',
          '--skyLight-rgb': '240, 195, 207',
          '--ink-rgb': '8, 18, 36',
          '--pale-rgb': '232, 238, 246',
          '--tint-a': '#EEF3F9',
          '--tint-b': '#E3EBF5',
          '--tint-c': '#F9FBFD',
          '--tint-d': '#F3F6FA',
          '--tint-e': '#E6EDF6',
        },
        // 사업개요 — 교육자료 2쪽
        overview: {
          bg: { src: `${IMG}/hero-bg.webp` },
          small: ADDRESS,
          lead: '서울에서 만나기 힘든\n특별한 분양가!',
          word: 'ELGAA',
          catch: '지하 4층 ~ 지상 26층 4개동\n아파트 총 440세대',
          stats: [
            { label: '총 세대수', value: '440', unit: '세대' },
            { label: '분양가', pre: '전용 67㎡', value: '8', unit: '억대' },
            { label: '천왕역(7호선)', pre: '도보', value: '1', unit: '분' },
            { label: '정남향 배치', value: '92', unit: '%' },
          ],
          specs: [
            { label: '사업명', value: '천왕역 모아엘가 트레뷰' },
            { label: '대지위치', value: ADDRESS },
            { label: '용도지역', value: '2종일반주거지역, 준주거지역' },
            { label: '대지면적', value: '10,463.5㎡ (3,165.2평)' },
            { label: '건축면적', value: '3,212.55㎡ (971.79평)' },
            { label: '연면적', value: '73,641.98㎡ (22,276.69평)' },
            { label: '건축규모', value: '지하 4층 ~ 지상 26층, 4개동 / 총 440세대' },
            { label: '일반공급 타입', value: '전용 67㎡ · 84㎡A · 84㎡B' },
            { label: '건폐율 / 용적률', value: '31.86% / 442.18%' },
            { label: '주차대수', value: '총 530대' },
          ],
          notice: `※ 분양가는 타입·층에 따라 다르며, 상기 수치는 사업 진행 과정에서 변경될 수 있으니 계약 전 반드시 확인하시기 바랍니다. ${NOTE}`,
        },
        // PREMIUM 6 — 채널톡 ☞ 문구
        premium: {
          headBg: { src: `${IMG}/aerial-road.webp` },
          headTitle: '천왕역 모아엘가 트레뷰\nPREMIUM 6',
          headSub: '대한민국 모두가 살고 싶은 특별한 아파트',
          introTitle: '더 저렴하고\n좋은 조건이 있다면\n그 아파트를 계약하세요!',
          introLines: ['비교해 보실수록 확실해지는 여섯 가지 이유입니다.'],
          cards: [
            { num: '01', image: `${IMG}/pre-price.webp`, alt: '천왕역 모아엘가 트레뷰 투시도', en: 'PRICE', title: '서울에서 만나기 힘든 특별한 분양가!', desc: '4년 전 가격으로 만나는 서울 신축 아파트' },
            { num: '02', image: `${IMG}/pre-movein.webp`, alt: '천왕역 모아엘가 트레뷰 조감도', en: 'MOVE IN', title: '전세가로 서울 신축 아파트 즉시 입주!', desc: '기다림 없이 바로 시작하는 새 아파트 생활' },
            { num: '03', image: `${IMG}/pre-subway.webp`, alt: '지하철 이미지컷', en: 'STATION', title: '7호선 천왕역 도보 1분!', desc: '집 앞에서 바로 타는 7호선 초역세권' },
            { num: '04', image: `${IMG}/pre-road.webp`, alt: '도심 도로 이미지컷', en: 'NO PERMIT ZONE', title: '토지거래허가구역 제외!', desc: '지방 고객도 계약 가능!' },
            { num: '05', image: `${IMG}/pre-study.webp`, alt: '학습 이미지컷', en: 'LIBRARY & KIDS', title: '단지 내 도서관 및 어린이집 보유!', desc: '아이 키우는 일상이 단지 안에서 편리하게' },
            { num: '06', image: `${IMG}/pre-retail.webp`, alt: '단지 상가 투시도', en: 'ONE-STOP LIFE', title: '병원, 약국, 학원 및 대형 다이소 입점!', desc: '멀리 나가지 않아도 되는 원스톱 생활' },
          ],
          note: NOTE,
        },
        location: {
          band: { src: `${IMG}/hero-bg.webp` },
          bandTop: 'CHEONWANG STATION',
          bandWord: 'MOA ELGAA\nTREVIEW',
          bandWordStyle: { fontSize: 'clamp(34px, 8.6vw, 124px)', letterSpacing: '0.1em', lineHeight: 1.15 }, // 두 줄이라 기본보다 작게
          eyebrow: 'LOCATION',
          title: '7호선 도보 1분!\n서울 생활이 가까워지는 자리',
          desc: '천왕역 바로 앞, 학교와 숲이 가까운\n구로구 오류동의 역세권 단지',
          points: [
            { num: '01', category: 'TRAFFIC', title: '7호선 천왕역 도보 1분', desc: '환승 없이 강남까지 이어지는 7호선, 한 정거장 거리 온수역에서 1호선 환승' },
            { num: '02', category: 'EDUCATION', title: '가까운 학교', desc: '단지와 맞닿은 오남중학교, 오류남초 · 천왕중 등 주변 학교' },
            { num: '03', category: 'LIFE', title: '단지에서 해결하는 생활', desc: '병원 · 약국 · 학원 및 대형 다이소 입점' },
            { num: '04', category: 'NATURE', title: '천왕산 · 개웅산 · 푸른수목원', desc: '구로올레길과 가족캠핑장까지 가까운 숲세권' },
          ],
          map: { src: `${IMG}/location-map.webp`, alt: '천왕역 모아엘가 트레뷰 위치도 — 7호선 천왕역, 1·7호선 온수역, 1호선 오류동역, 오남중학교, 오류남초등학교, 천왕산, 개웅산', width: 1156, height: 910 },
          note: `※ 본 위치도는 소비자의 이해를 돕기 위해 제작된 것으로 실제와 다를 수 있으며, 개발계획(예정)은 정부 및 지자체 정책에 따라 변경, 지연, 취소될 수 있습니다. ${NOTE}`,
        },
      },
      offer: {
        bg: `${IMG}/hero-dark.webp`,
        title: 'SPECIAL BENEFIT',
        sub: '천왕역 모아엘가 트레뷰에서만 만나는 특별한 조건',
        items: [
          { small: '문자를 받으신 고객님께', strong: '크루즈 유럽여행', tiny: '' },
          { small: '서울 신축 아파트', strong: '4년 전 가격', tiny: '' },
          { small: '전세가로', strong: '즉시 입주', tiny: '' },
          { small: '상담만 받으셔도', strong: '와인 증정', tiny: '' },
        ],
        note: `※ 혜택의 대상·지급 조건과 계약 조건은 상담 시 반드시 확인하시기 바랍니다. ${NOTE}`,
      },
      plans: {
        eyebrow: 'UNIT PLAN',
        title: '세대 · 단지안내',
        desc: '전용 67㎡ · 84㎡A · 84㎡B 일반공급\n이미지를 누르면 크게 보실 수 있습니다.',
        groups: [
          { label: '평면도', tabs: unitTabs('', '평면도', 'h') },
          { label: '입체도', tabs: unitTabs('-3d', '입체 평면도', 'h3d') },
          {
            label: '단지 · 커뮤니티',
            tabColsMobile: 3,
            tabs: [
              { label: '입지 조감도', info: '7호선 천왕역 앞 · 천왕산과 푸른수목원 인접', image: { src: `${IMG}/aerial-map.webp`, width: 1096, height: 636, alt: '천왕역 모아엘가 트레뷰 입지 조감도' } },
              { label: '단지 배치도', info: '101~104동 · 정남향 92%', image: { src: `${IMG}/site-plan.webp`, width: 1096, height: 740, alt: '천왕역 모아엘가 트레뷰 단지 배치도' } },
              { label: '커뮤니티 2층', info: '대로변 기준 2층 — 북카페 · 키즈룸 · 동호회실', image: { src: `${IMG}/community-2f.webp`, width: 1200, height: 729, alt: '커뮤니티 2층 북카페 · 키즈룸 · 동호회실' } },
              { label: '커뮤니티 3층', info: '대로변 기준 3층 — 도서관 · 휘트니스 · GX룸', image: { src: `${IMG}/community-3f.webp`, width: 1200, height: 777, alt: '커뮤니티 3층 도서관 · 휘트니스 · GX룸' } },
              { label: '커뮤니티 4층', info: '대로변 기준 4층 — 도서관 자유열람실 · 스터디룸', image: { src: `${IMG}/community-4f.webp`, width: 1200, height: 835, alt: '커뮤니티 4층 도서관 자유열람실 · 스터디룸' } },
            ],
          },
        ],
        note: '※ 상기 평면도·배치도·커뮤니티 이미지는 소비자의 이해를 돕기 위한 것으로 실제와 차이가 있을 수 있으니 반드시 현장에서 확인하시기 바랍니다.',
      },
      contact: {
        bg: `${IMG}/aerial-dark.webp`,
        title: '상담만 받으셔도 와인 증정!',
        sub: '간단한 정보를 남겨주시면 담당자가 확인 후 안내해 드립니다.',
        scale: '지하 4층 ~ 지상 26층 · 4개동 440세대',
        places: [{ label: '현장', addr: ADDRESS }],
        hours: '10:00 ~ 18:00',
        note: NOTE,
        form: {
          title: '방문예약상담',
          desc: '방문 희망일과 시간을 남겨주시면 확인 후 연락드립니다.',
          serviceOptions: ['방문예약', '원하는시간 전화예약'],
          ageOptions: ['20대 이하', '30대', '40대', '50대', '60대 이상'],
          submitLabel: '방문예약상담 신청',
        },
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
        { label: '현장', value: ADDRESS },
        { label: '광고 운영·관리 대행사', value: '더블루파트너스', dividerBefore: true },
        { label: '전화번호', value: '1666-1755' },
        { label: '사업자등록번호', value: '789-81-03093' },
        { label: '이메일', value: 'contact@addup.kr' },
      ],
      disclaimers: [
        '※ 본 사이트에 사용된 CG 및 이미지는 소비자의 이해를 돕기 위해 제작된 것으로 실제와 다를 수 있습니다.',
        '※ 본 사이트에 표기된 개발계획(예정) 등은 각 지방자치단체 및 언론보도자료를 인용한 것으로, 관계 기관의 사업추진 중 변경, 지연, 취소될 수 있습니다.',
        '※ 제작, 편집 과정상 오탈자 등의 오류가 있을 수 있으니, 계약 전 반드시 현장 관계자에게 문의하시기 바랍니다.',
      ],
    },
  },
}

export default config
