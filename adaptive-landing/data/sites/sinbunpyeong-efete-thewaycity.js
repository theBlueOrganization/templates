// 신분평 에피트 더웨이시티 (EFETE THE WAY CITY) — 충청북도 청주시 서원구 장성동 135번지 일원(장성지구 A2블럭).
// 지하 2층 ~ 지상 29층, 992세대(59㎡A·B, 75㎡A·B, 84㎡A·B, 112㎡). 시행 에이치엠서빈, 시공 HL디앤아이한라(주).
// 출처: 2026-12-03 공식 홈페이지 https://brand.hldni.com/thewaycity/mobile (카피·사업개요·타입 면적·이미지).
//   공식 홈페이지 대표번호(1533-6700)·OG 이미지(번호 포함)·브랜드 모델 사진은 사용 안 함.
// 화면 구성: 더 클라브 60(theclav60)과 같은 공식 홈페이지형 luxe 템플릿(SignatureLuxeOfficial)
// 이미지: 공식 홈페이지 이미지를 webp 변환(public/apt/sinbunpyeong-efete-thewaycity/). 로고는 공식 SVG를 EFETE·한글명 두 줄로 재배치해 PNG(흰색/진회색) 변환.
// 대표번호 1668-0072 · 상담 접수 알림 010-3434-5494 — 2026-12-04 사용자 전달값(기존 1800-0072 / 010-5426-9870에서 변경).
// 평면 이미지 원본 크기(공식 홈페이지 평면을 그대로 webp 변환)
const UNIT_SIZE = {
  '59a-basic': { width: 780, height: 606 }, '59a-option': { width: 850, height: 655 },
  '59b-basic': { width: 616, height: 652 }, '59b-option': { width: 640, height: 660 },
  '75a-basic': { width: 801, height: 590 }, '75a-option': { width: 819, height: 630 },
  '75b-basic': { width: 610, height: 652 }, '75b-option': { width: 600, height: 661 },
  '84a-basic': { width: 688, height: 503 }, '84a-option': { width: 752, height: 537 },
  '84b-basic': { width: 600, height: 574 }, '84b-option': { width: 649, height: 653 },
  '112-basic': { width: 773, height: 602 }, '112-option': { width: 812, height: 620 },
}

const config = {
  slug: 'sinbunpyeong-efete-thewaycity',
  // 신분평에피트더웨이시티.addupapt.kr → /apt/sinbunpyeong-efete-thewaycity (middleware.js)
  subdomain: '신분평에피트더웨이시티',
  projectName: '신분평 에피트 더웨이시티',
  shareTitle: '신분평 에피트 더웨이시티 - 3,948세대 브랜드타운, 청주 첫 에피트',
  telNumber: '1668-0072',
  ogImage: 'https://adaptive-landing-ochre.vercel.app/apt/sinbunpyeong-efete-thewaycity/og.jpg',
  // 상담신청 알림 수신번호
  adminPhones: ['01034345494'],
  sheetId: '',
  sheetTab: '신분평에피트더웨이시티',
  showUtmInSms: true,
  // 상담 접수 알림을 카카오 알림톡으로 발송(실패 시 SMS 자동 폴백)
  kakao: true,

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
    // 공식 홈페이지형 일반 스크롤 화면(components/sections/SignatureLuxeOfficial, page.jsx의 sig.luxe 분기).
    // 이 값이 있으면 vipForm.privacyText · footer.companyLines/disclaimers/agencySlogan만 함께 쓰임
    luxe: {
      // 에피트 브랜드 컬러(공식 홈페이지) — 웜 차콜 브라운 #3f3536 · 코퍼 #c1856a · 샌드 #d6d0c6
      palette: {
        '--navy': '#3f3536',
        '--navy2': '#4a3f3f',
        '--steel': '#5e5252',
        '--sky': '#c1856a',
        '--skyLight': '#dba17d',
        '--ice': '#f3efea',
        '--mist': '#f8f6f3',
        '--champ': '#ca8465',
        '--deep': '#1f1a1a',
        '--deep-a': '#352f30',
        '--deep-b': '#2a2425',
        '--grad-a': '#5e5252',
        '--grad-c': '#3f3536',
        '--deep-rgb': '31, 26, 26',
        '--navy-rgb': '63, 53, 54',
        '--steel-rgb': '94, 82, 82',
        '--steel2-rgb': '74, 63, 63',
        '--sky-rgb': '193, 133, 106',
        '--skyLight-rgb': '219, 161, 125',
        '--ink-rgb': '24, 20, 20',
        '--pale-rgb': '214, 208, 198',
        '--tint-a': '#f3efea',
        '--tint-b': '#e7e1da',
        '--tint-c': '#faf8f6',
        '--tint-d': '#f4f1ee',
        '--tint-e': '#e9e9e9',
      },
      logo: {
        light: { src: '/apt/sinbunpyeong-efete-thewaycity/logo-white.png', alt: 'EFETE 신분평 에피트 더웨이시티', width: 900, height: 279 },
        dark: { src: '/apt/sinbunpyeong-efete-thewaycity/logo-dark.png', alt: 'EFETE 신분평 에피트 더웨이시티', width: 900, height: 279 },
      },
      nav: [
        { id: 'overview', label: '사업개요' },
        { id: 'location', label: '입지환경' },
        { id: 'lifestyle', label: '단지특화' },
        { id: 'premium', label: '프리미엄' },
        { id: 'complex', label: '단지안내' },
        { id: 'unit', label: '세대안내' },
        { id: 'community', label: '커뮤니티' },
        { id: 'contact', label: '방문예약' },
      ],
      // 공식 홈페이지 메인 비주얼(야경 투시도 — 2순환로·이마트·3,948세대 브랜드타운·장성초등학교(예정) 표기)
      hero: {
        bg: { src: '/apt/sinbunpyeong-efete-thewaycity/hero.webp', alt: '신분평 에피트 더웨이시티 야경 투시도 — 2순환로, 이마트, 3,948세대 브랜드타운, 장성초등학교(예정)' },
        bgMobile: { src: '/apt/sinbunpyeong-efete-thewaycity/hero-m.webp', alt: '신분평 에피트 더웨이시티 야경 투시도' },
        mobileFitBar: true,
        eyebrow: 'EFETE THE WAY CITY · CHEONGJU',
        titleLight: '3,948세대 브랜드타운의 새 중심',
        titleStrong: '청주 첫 에피트 프리미엄',
        name: '신분평 에피트 더웨이시티',
        badge: '지하 2층 ~ 지상 29층 · 992세대',
        // 모바일 390폭에서 두 줄이 각각 한 줄에 들어가도록 조금 줄임
        titleScale: { mobile: 0.82, desktop: 1 },
        ringText: 'EFETE · THE WAY CITY · ',
        circleInfo: ['992세대', '7타입'],
      },
      // 공식 홈페이지 BRAND STORY
      concept: {
        image: { src: '/apt/sinbunpyeong-efete-thewaycity/logo-dark.png', alt: 'EFETE 신분평 에피트 더웨이시티', width: 900, height: 279 },
        title: 'HL디앤아이한라가 선보이는 아파트의 새 이름',
        acronym: [['E', "VERYONE'S"], ['F', 'AVORITE'], ['C', 'OMPLETE']],
        desc: "에피트(EFETE)는 'Everyone’s Favorite, Complete'에서 시작된 브랜드로\n모두가 선호하는 완벽함으로, 원하는 삶을\n온전히 만족시킨다는 의미를 담고 있습니다.",
      },
      // 공식 홈페이지 단지설계 '미래가치를 선점할 새중심 프리미엄'
      paradigm: {
        bg: { src: '/apt/sinbunpyeong-efete-thewaycity/night.webp' },
        title: 'THE WAY CITY',
        script: 'of Cheongju',
        lead: '미래가치를 선점할\n새중심 프리미엄',
        desc: '1·2·3순환로를 품은 교통망에\n청주를 대표할 새로운 주거타운이 형성됩니다.\n1단지의 성공분양을 이어갈 3,948세대 브랜드타운의 2단지',
      },
      // 공식 홈페이지 사업개요
      overview: {
        bg: { src: '/apt/sinbunpyeong-efete-thewaycity/overview-bg.webp' },
        small: '장성지구 A2블럭\n신분평 3,948세대 브랜드타운 2단지',
        lead: '청주 서원구 장성동\n청주 첫 에피트',
        word: 'EFETE',
        catch: '지하 2층 ~ 지상 29층\n992세대 · 7타입',
        stats: [
          { label: '총 세대수', value: '992', unit: '세대' },
          { label: '전용면적', value: '59~112', unit: '㎡' },
          { label: '건축규모', pre: '지상', value: '29', unit: '층' },
          { label: '브랜드타운', value: '3,948', unit: '세대' },
        ],
        specs: [
          { label: '단지명', value: '신분평 에피트 더웨이시티' },
          { label: '대지위치', value: '충청북도 청주시 서원구 장성동 135번지 일원(장성지구 A2블럭)' },
          { label: '건축규모', value: '지하 2층 ~ 지상 29층' },
          { label: '세대수', value: '992세대\n59㎡A · 59㎡B · 75㎡A · 75㎡B · 84㎡A · 84㎡B · 112㎡' },
          { label: '대지/건축면적', value: '46,473.00㎡ / 8,198.5530㎡' },
          { label: '연면적', value: '160,113.0171㎡' },
          { label: '건폐율/용적률', value: '17.64% / 229.75%' },
          { label: '사업관계자', value: '시행 에이치엠서빈 · 시공 HL디앤아이한라(주)' },
        ],
        notice: '※ 상기 사업개요의 수치는 소비자의 이해를 돕기 위한 것으로 인·허가 및 사업 진행 과정에서 변경될 수 있으니 계약 전 반드시 입주자 모집공고를 확인하시기 바랍니다.',
      },
      // 공식 홈페이지 입지환경 · 프리미엄
      location: {
        band: { src: '/apt/sinbunpyeong-efete-thewaycity/aerial.webp' },
        bandTop: 'CHEONGJU · SEOWON-GU · JANGSEONG',
        bandWord: 'THE WAY',
        eyebrow: 'LOCATION',
        title: '1·2·3순환로를 품은\n청주의 새로운 주거중심',
        desc: '분평2지구(개발예정) 비전을 품은 신흥주거벨트 앞자리,\n이마트 · 무심천 · 장성초(예정)까지 다 갖춘 중심생활',
        points: [
          { num: '01', category: 'TRAFFIC', title: '1·2·3순환로 품은 교통망', desc: '청주 2순환로·3순환로와 1순환로를 잇는 교통망으로 출퇴근 속도를 높이는 입지, 양청JC·17번 국도 접근' },
          { num: '02', category: 'EDUCATION', title: '압도적 초품아 교육환경', desc: '장성초(가칭) 2029년 9월 개교 예정, 단지 바로 옆 초등학교로 안심 통학' },
          { num: '03', category: 'LIFE', title: '이마트 · 무심천 · 준주거시설(계획)', desc: '대형마트와 무심천 수변 여가, 준주거시설(계획)까지 누리는 중심생활' },
          { num: '04', category: 'VISION', title: '분평2지구(개발예정) 신흥주거벨트', desc: '1단지 1,448세대(분양완료) · 2단지 992세대 · 3단지 1,508세대(예정) 총 3,948세대 브랜드타운' },
        ],
        map: {
          src: '/apt/sinbunpyeong-efete-thewaycity/location-map.webp',
          alt: '신분평 에피트 더웨이시티 광역 입지도 — 청주 1·2·3순환로, 양청JC, 장성초(가칭) 2029년 9월 개교 예정, 1단지 1,448세대 분양완료 · 2단지 992세대 · 3단지 1,508세대(예정), 분평2지구 개발예정',
          width: 1300,
          height: 853,
        },
        note: '※ 입지도는 소비자의 이해를 돕기 위한 것으로 실제와 차이가 있으며, 각종 개발계획·학교 개교 등은 관계기관 사정에 따라 변경·취소될 수 있습니다. 학교 배정은 해당 교육청의 결정사항입니다.',
      },
      // 공식 홈페이지 단지설계 특장점 4 + 프리미엄 06(주차)
      lifestyle: {
        bg: { src: '/apt/sinbunpyeong-efete-thewaycity/life-bg.webp' },
        kicker: '모두가 선호하는 완벽함, 에피트의 설계',
        title: 'EFETE\nDESIGN 5',
        visual: { src: '/apt/sinbunpyeong-efete-thewaycity/life-visual.webp', alt: '신분평 에피트 더웨이시티 주출입구 투시도', width: 640, height: 474 },
        eyebrow: 'COMPLEX DESIGN',
        items: [
          { num: '01', tag: 'LANDSCAPE', title: '자연친화 조경단지', desc: '자연 친화적 조경배치로 우수한 조경디자인' },
          { num: '02', tag: 'BRAND', title: '브랜드 프리미엄', desc: '총 3,948세대 브랜드타운에 청주 첫 에피트 프리미엄' },
          { num: '03', tag: 'SOUTH FACING', title: '남향위주 단지배치', desc: '남향 위주의 단지배치로 탁트인 일조와 조망' },
          { num: '04', tag: 'STORAGE', title: '여유로운 수납공간', desc: '팬트리, 현관창고 등 넉넉한 수납공간' },
          { num: '05', tag: 'PARKING', title: '1.48대 1 주차대수', desc: '공동주택 기준 1.48대 1의 넉넉한 주차 계획' },
        ],
        note: '※ 타입별 수납공간 구성은 상이하며, 세부 설계내용은 향후 인·허가 과정에서 변동될 수 있습니다.',
      },
      // 공식 홈페이지 PREMIUM 6
      premium: {
        headBg: { src: '/apt/sinbunpyeong-efete-thewaycity/night.webp' },
        headTitle: 'THE WAY CITY\nPREMIUM',
        headSub: '청주의 새 중심을 여는 여섯 가지 프리미엄',
        introTitle: '교통 · 브랜드 · 교육 · 생활 · 미래가치,\n신분평 에피트 더웨이시티를 선택하는 이유',
        introLines: ['1단지의 성공분양을 이어갈 3,948세대 브랜드타운, 청주 첫 에피트가 신분평에 들어섭니다.'],
        cards: [
          { num: '01', image: '/apt/sinbunpyeong-efete-thewaycity/premium-01.webp', alt: '도심 야경 도로 이미지컷', en: 'TRAFFIC', title: '1·2·3 순환로 품은 교통망', desc: '출퇴근 속도를 높이는 청주 순환로 교통망' },
          { num: '02', image: '/apt/sinbunpyeong-efete-thewaycity/premium-02.webp', alt: '브랜드타운 이미지컷', en: 'BRAND TOWN', title: '3,948세대 브랜드타운 형성', desc: '1단지의 성공분양을 이어갈 대단지 브랜드타운' },
          { num: '03', image: '/apt/sinbunpyeong-efete-thewaycity/premium-03.webp', alt: '초등학교 교육환경 이미지컷', en: 'EDUCATION', title: '압도적 초품아 교육환경', desc: '2029년 9월 개교 예정인 장성초(가칭)' },
          { num: '04', image: '/apt/sinbunpyeong-efete-thewaycity/premium-04.webp', alt: '생활 인프라 이미지컷', en: 'LIFE', title: '다 갖춘 중심생활', desc: '이마트, 무심천, 준주거시설(계획)' },
          { num: '05', image: '/apt/sinbunpyeong-efete-thewaycity/premium-05.webp', alt: '청주 도시 야경 이미지컷', en: 'VISION', title: '신흥주거벨트 앞자리', desc: '분평2지구(개발예정) 비전을 품은 입지' },
          { num: '06', image: '/apt/sinbunpyeong-efete-thewaycity/premium-06.webp', alt: '에피트 프리미엄 이미지컷', en: 'EFETE PREMIUM', title: '수준 높은 주거문화', desc: '1.48대 1(공동주택) 주차대수와 에피트 프리미엄' },
        ],
        note: '※ 상기 이미지는 이미지컷으로 소비자의 이해를 돕기 위한 것이며 실제와 차이가 있습니다. 각종 개발계획 및 예정사항은 관계기관 사정에 따라 변경 및 취소될 수 있습니다.',
      },
      complex: {
        eyebrow: 'COMPLEX',
        title: '단지안내',
        desc: '남향 위주의 단지배치 · 자연친화 조경 · 992세대',
        tabs: [
          { label: '단지설계', image: { src: '/apt/sinbunpyeong-efete-thewaycity/complex-design.webp', width: 1300, height: 1686, alt: '신분평 에피트 더웨이시티 투시도 · 조감도 · 주출입구 — 자연친화 조경단지, 브랜드 프리미엄, 남향위주 단지배치, 여유로운 수납공간' } },
          { label: '동·호수배치도', image: { src: '/apt/sinbunpyeong-efete-thewaycity/complex-dongho.webp', width: 1300, height: 1856, alt: '신분평 에피트 더웨이시티 단지배치도 및 동·호수배치도(201~210동)' } },
          { label: '조경', image: { src: '/apt/sinbunpyeong-efete-thewaycity/complex-landscape.webp', width: 1300, height: 2517, alt: '신분평 에피트 더웨이시티 조경 — 자연이 공원처럼 흐르는 여유로운 단지' } },
        ],
        note: '※ 상기 이미지는 소비자의 이해를 돕기 위한 것으로 실제와 다를 수 있사오니, 청약 및 계약 전 필히 입주자 모집공고, 현장, 견본주택 등을 확인 후 진행하시기 바랍니다.',
      },
      unit: {
        eyebrow: 'UNIT PLAN',
        title: '세대안내',
        desc: '에피트만의 트렌디한 평면\n59㎡ · 75㎡ · 84㎡ · 112㎡ 7타입',
        tabColumnsMobile: 4,
        tabs: [
          unitTab('59㎡A', '59a', 256, '59.9536', '86.1272', '127.3135'),
          unitTab('59㎡B', '59b', 29, '59.9960', '85.3075', '126.5230'),
          unitTab('75㎡A', '75a', 49, '75.7230', '102.4451', '154.4644'),
          unitTab('75㎡B', '75b', 51, '75.8917', '102.2496', '154.3858'),
          unitTab('84㎡A', '84a', 345, '84.9568', '112.1578', '170.5209'),
          unitTab('84㎡B', '84b', 174, '84.9882', '111.6549', '170.0393'),
          unitTab('112㎡', '112', 88, '112.8127', '140.1584', '217.6580'),
        ],
        note: '※ 상기 평면도는 소비자의 이해를 돕기 위한 이미지이며, 위생기구·주방가구 등은 실제와 다를 수 있습니다. 동호라인별로 대칭세대가 있으니 반드시 견본주택에서 확인하시기 바랍니다.',
      },
      // 공식 홈페이지 커뮤니티(주민공동시설 B1F)
      community: {
        eyebrow: 'COMMUNITY',
        title: '꿈꾸던 일상이 펼쳐지는\n에피트 특화 커뮤니티',
        desc: '생활의 즐거움을 키우고 여가시간의 다채로움을 높이는\n에피트만의 커뮤니티에서 일상이 더욱 특별해집니다',
        items: [
          { name: '휘트니스 센터', desc: '넓은 공간의 운동시설로 단지 안에서 누리는 건강한 일상' },
          { name: '실내골프연습장 · 스크린골프장', desc: '날씨와 상관없이 즐기는 골프 연습 공간' },
          { name: '필라테스 · GX룸', desc: '요가, 필라테스, 그룹운동을 위한 다목적 공간' },
          { name: '작은도서관 · 북라운지', desc: '책과 함께 머무는 여유로운 라운지' },
          { name: '독서실 · 1인독서실', desc: '집중이 필요한 학습을 위한 독립 공간' },
          { name: '맘스카페 · 다함께돌봄센터', desc: '이웃과 소통하고 아이를 함께 돌보는 공간' },
        ],
        plan: {
          src: '/apt/sinbunpyeong-efete-thewaycity/community-plan.webp',
          alt: '신분평 에피트 더웨이시티 주민공동시설(B1F) — 휘트니스 센터, 스크린 골프장, 실내골프연습장, 필라테스, GX룸, 탈의/샤워실, 주민회의실, 맘스카페, 독서실/1인독서실, 다함께돌봄센터, 작은도서관·북라운지, 관리사무소',
          width: 1209,
          height: 862,
        },
        note: '※ 커뮤니티 시설은 인·허가 협의 결과에 따라 위치·동선·규격 등이 변경될 수 있으며, 가구·운동기구 등은 이해를 돕기 위한 이미지로 별도 제공되지 않을 수 있습니다.',
      },
      contact: {
        bg: { src: '/apt/sinbunpyeong-efete-thewaycity/night.webp' },
        sub: '견본주택 방문은 예약 후 이용하시면 더욱 편리합니다.\n간단한 정보를 남겨주시면 분양 조건과 방문 일정을 가장 빠르게 안내해 드립니다.',
        places: [
          { label: '견본주택', addr: '충청북도 청주시 상당구 용암동 2980번지' },
          { label: '현장', addr: '충청북도 청주시 서원구 장성동 135번지 일원' },
        ],
        hours: '방문 전 대표번호로 예약 권장',
        form: {
          title: '방문예약 상담',
          desc: '연락처를 남겨주시면 담당자가 확인 후 순차적으로 연락드립니다.',
          serviceOptions: ['견본주택 방문예약', '원하는 시간 전화상담'],
          ageOptions: ['20대 이하', '30대', '40대', '50대', '60대 이상'],
          submitLabel: '방문예약 신청하기',
        },
      },
    },

    vipForm: {
      privacyText: `[개인정보 수집 및 이용에 관한 안내] 주식회사 더블루파트너스는 귀하의 개인정보를 소중하게 생각하며, 『개인정보보호법』 등 관련 법규를 철저히 준수하고 있습니다. 당사는 분양 정보 제공 및 방문 예약 서비스의 원활한 이행을 위하여 아래와 같이 개인정보를 수집 및 이용합니다.

1. 수집하는 개인정보의 항목 (필수) - 성명, 휴대전화번호, 관심 서비스, 방문/상담 희망일시, 연령대
2. 개인정보의 수집 및 이용 목적 - 견본주택 방문예약 접수 및 상담 일정 조율 - 분양 일정, 이벤트 등 관련 마케팅 및 광고 정보 제공 - 고객 문의에 대한 정확한 확인 및 응대
3. 개인정보의 보유 및 이용 기간 - 귀하의 개인정보는 수집 및 이용 목적이 달성된 후, 또는 당해 분양 완료 후 6개월 이내에 지체 없이 파기됩니다. 단, 관련 법령의 규정에 의하여 보존할 필요가 있는 경우, 당사는 관련 법령에서 정한 일정한 기간 동안 개인정보를 보관합니다. 또한 정보주체의 파기요청이 있을 시 즉각 파기 처리됩니다.
4. 동의 거부권 및 미동의 시 불이익 - 귀하는 위와 같은 개인정보 수집 및 이용에 대한 동의를 거부할 권리가 있습니다. 단, 필수 항목 수집에 동의하지 않으실 경우, 견본주택 방문 예약 및 원활한 상담, 정보 수신 등의 서비스 제공이 제한될 수 있습니다.`,
    },

    footer: {
      agencySlogan: '분양완판 전문가 그룹, (주) 더블루파트너스',
      companyLines: [
        { label: '견본주택', value: '충청북도 청주시 상당구 용암동 2980번지' },
        { label: '시행', value: '에이치엠서빈' },
        { label: '시공', value: 'HL디앤아이한라(주)' },
        { label: '광고 운영·관리 대행사', value: '더블루파트너스', dividerBefore: true },
        { label: '전화번호', value: '1666-1755' },
        { label: '사업자등록번호', value: '789-81-03093' },
        { label: '이메일', value: 'contact@addup.kr' },
      ],
      disclaimers: [
        '※ 본 사이트에 사용된 CG 및 사진, 이미지, 일러스트 등은 소비자의 이해를 돕기 위해 제작된 것으로 실제와 다소 상이할 수 있습니다.',
        '※ 각종 개발계획, 교통시설 및 주변현황, 예정사항은 정부정책 및 관계기관의 사정, 사업주체의 진행 상황에 따라 변경 또는 취소될 수 있습니다.',
        '※ 학교 배정 및 관련 사항은 해당 교육청의 결정사항으로, 상기 내용은 단지 주변 교육시설을 단순 안내한 것입니다.',
        '※ 제작, 편집 과정상 오탈자 등의 오류가 있을 수 있으니, 청약 및 계약 전 반드시 입주자 모집공고와 견본주택을 확인하시기 바랍니다.',
      ],
    },
  },
}

// 세대안내 탭 한 칸 — 공식 홈페이지 평면(확장 기본형 / 확장 옵션형)
function unitTab(label, file, households, exclusive, supply, contract) {
  const info = `총 ${households}세대\n전용 ${exclusive}㎡ · 공급 ${supply}㎡ · 계약 ${contract}㎡`
  const base = `/apt/sinbunpyeong-efete-thewaycity/unit-${file}`
  return {
    label,
    info,
    images: [
      { label: '확장 기본형', src: `${base}-basic.webp`, alt: `${label} 확장 기본형 평면도 — 총 ${households}세대, 전용 ${exclusive}㎡`, ...UNIT_SIZE[`${file}-basic`] },
      { label: '확장 옵션형', src: `${base}-option.webp`, alt: `${label} 확장 옵션형 평면도 — 총 ${households}세대, 전용 ${exclusive}㎡`, ...UNIT_SIZE[`${file}-option`] },
    ],
  }
}

export default config
