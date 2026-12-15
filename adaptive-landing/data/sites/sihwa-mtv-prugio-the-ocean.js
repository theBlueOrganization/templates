// 시화MTV 푸르지오 디오션(오피스텔) — 2026-12-14 신규 현장.
// 화면: 청라 아크원 푸르지오5와 같은 공식 홈페이지형 화면(signature.jeil → SignatureJeilOfficial)에
//   디오션 콘텐츠를 넣고 색은 푸르지오 딥그린(theme). 띠 인트로(bandIntro)는 쓰지 않음.
//   메인 비주얼 → (luxeBlocks) 패러다임(실제 촬영 오션뷰)·사업개요 → 상품특화(복층·테라스·조망) → PREMIUM 6 →
//   (luxeBlocks) 입지 → SPECIAL VALUE → BRAND → 단지·세대안내(배치도 + 평면도 15타입) → 오시는 길·방문예약.
// 자료:
//   - 최신 수치·평면도·배치도·실제 조망 사진: 시행·분양 측 "시화MTV푸르지오디오션 교육자료_배포용(261203)" PDF
//     (카카오톡 받은 파일). 평면도는 PDF 13~27쪽(1층 + 다락)을 잘라 webp, 119P는 PDF에 평면이 없어 제외.
//   - 분위기 이미지(야간 조감도·아트리움·테라스·웨이브파크 사진·복층 연출컷 등): 기존 홍보 사이트(시화mtv푸르지오.com)
//     이미지. 이 사이트의 '26년 상반기 입주예정' 등 2022년 문구는 쓰지 않음(현재 준공, 2026-11 실제 촬영본 있음).
//   - 로고: 카톡으로 받은 "시화 로고.png"(흰색 PRUGIO + 시화MTV 푸르지오 디오션), 헤더 한 줄 로고는 PDF 워드마크.
// 대표번호·상담 알림 모두 010-9294-0223(2026-12-14 요청). 견본주택(홍보관) 주소는 자료에 없어 현장 주소만 표기.
const IMG = '/apt/sihwa-mtv-prugio-the-ocean'
const BRAND = '/apt/cheongna-arkone-prugio-5' // PRUGIO 심볼(흰색·딥그린) 공용

const NOTE = 'ⓘ 상기 CG 및 이미지는 소비자의 이해를 돕기 위한 것으로 실제와 차이가 있을 수 있습니다.'

// 평면도 탭 — 교육자료 1쪽 사업개요표 기준(전용면적 ㎡ / 호실 수). 53T* = 1.5R형, 나머지 2R형, 모두 복층(다락)·테라스
const unit = (type, area, rooms, w, h) => ({
  label: type,
  info: `전용 ${area}㎡ · ${rooms}실 · ${type.startsWith('53') ? '1.5R' : '2R'} 복층형(다락)`,
  image: { src: `${IMG}/unit-${type.toLowerCase()}.webp`, width: w, height: h, alt: `${type} 타입 평면도(1층 · 다락)` },
})

const config = {
  slug: 'sihwa-mtv-prugio-the-ocean',
  subdomain: '시화mtv푸르지오',
  projectName: '시화MTV 푸르지오 디오션',
  metaTitle: '시화MTV 푸르지오 디오션',
  shortName: '시화MTV 푸르지오 디오션',
  telNumber: '010-9294-0223',
  ogImage: 'https://adaptive-landing-ochre.vercel.app/apt/sihwa-mtv-prugio-the-ocean/og.jpg', // 조감도
  adminPhones: ['01092940223'],
  sheetId: '',
  sheetTab: '시화MTV푸르지오디오션',
  showUtmInSms: true,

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
      // 교육자료 PDF 딥그린(#00504B 계열) — 아크원5와 같은 푸르지오 톤
      theme: { '--slate': '#004B45', '--ink': '#002521', '--leaf': '#C9B99A' },
      scrollTarget: 'paradigm',
      copyBlock: '| OFFICETEL |',
      // 헤더 왼쪽 — 한 줄 워드마크(448x47). 히어로 위 흰색, 스크롤 후 딥그린
      logo: {
        light: { src: `${IMG}/logo-line-white.png`, alt: '시화MTV 푸르지오 디오션', width: 448, height: 47 },
        dark: { src: `${IMG}/logo-line.png`, alt: '시화MTV 푸르지오 디오션', width: 448, height: 47 },
      },
      brandLogo: {
        alt: 'PRUGIO',
        white: `${BRAND}/brand-symbol-white.svg`,
        color: `${BRAND}/brand-symbol.svg`,
        footer: `${IMG}/logo-white.png`,
        footerWidth: 228,
        footerHeight: 74,
      },
      nav: [
        { id: 'overview', label: '사업개요' },
        { id: 'complex-plan', label: '상품특화' },
        { id: 'premium', label: '프리미엄' },
        { id: 'location', label: '입지환경' },
        { id: 'brand', label: '브랜드' },
        { id: 'plans', label: '세대안내' },
        { id: 'contact', label: '방문예약' },
      ],
      hero: {
        bg: `${IMG}/hero-bg.webp`,
        bgMobile: `${IMG}/hero-bg-mobile.webp`,
        // 조감도 위쪽이 바다·하늘, 단지가 가운데~아래라 가운데 기준
        bgPosition: 'center 60%',
        alt: '시화MTV 푸르지오 디오션 조감도',
        lead: '시화호를 품은 푸르지오의 오션 라이프',
        title: 'THE OCEAN',
        nameBold: '시화MTV',
        nameLight: '푸르지오 디오션',
        block: '| 전 호실 복층 · 테라스 오피스텔 |',
        ringText: 'PRUGIO THE OCEAN · PRUGIO THE OCEAN · ',
        registerLabel: '관심고객등록',
        open: { date: '584', label: '실 오피스텔' },
        note: NOTE,
      },
      complexPlan: {
        aerial: { src: `${IMG}/perspective-day.webp`, alt: '시화MTV 푸르지오 디오션 투시도' },
        verticalEn: 'UNIT DESIGN',
        verticalKo: '시화MTV 푸르지오 디오션 상품특화',
        titleBold: '전 호실 복층 · 테라스,',
        titleLight: '설계부터 다른 오피스텔',
        desc: '1.5R형 31.5% · 2R형 68.5%, 16개 타입 584실 전 호실에\n복층(다락)과 테라스를 제공하는 특화 설계입니다.',
        items: [
          { img: `${IMG}/cp-loft.webp`, width: 640, height: 400, alt: '복층(다락) 공간 연출 이미지', en: 'DUPLEX', name: '전 호실 복층형', desc: '다락을 더한 높은 층고의 복층 설계\n수납·취미·게스트룸으로 자유롭게' },
          { img: `${IMG}/cp-terrace.webp`, width: 640, height: 400, alt: '테라스 특화 투시도', en: 'TERRACE', name: '전 호실 테라스', desc: '모든 호실에 나만의 테라스 제공\n저층부 테라스하우스 타입(65RG·66GTA 등)' },
          { img: `${IMG}/cp-view.webp`, width: 640, height: 400, alt: '101동 3102호에서 촬영한 실제 조망(2026.11.12)', en: 'OCEAN & CITY VIEW', name: '조망 특화', desc: '시화호 오션뷰와 시티뷰를 함께\n최고 31층(101·102동) 고층 조망' },
        ],
        note: 'ⓘ 복층·테라스 이미지는 연출된 이미지로 실제와 차이가 있을 수 있으며, 조망 사진은 101동 3102호 실제 촬영본(2026.11.12)으로 호실별 조망은 다를 수 있습니다.',
      },
      premium: {
        bg: `${IMG}/premium-bg.webp`,
        kicker: '바다 위에 완성된 푸르지오의 가치',
        title: 'PREMIUM',
        num: '6',
        cards: [
          { num: '01', img: `${IMG}/pre-01.webp`, alt: '101동 3102호 실제 조망 사진', small: '실제 촬영으로 확인하는', title: '시화호 오션뷰', desc: '101동 3102호 실제 촬영본(2026.11.12) — 시화호와 웨이브파크가 한눈에 펼쳐지는 탁 트인 조망' },
          { num: '02', img: `${IMG}/pre-02.webp`, alt: '웨이브파크 사진', small: '단지 앞 해양레저', title: '웨이브파크 & 거북섬', desc: '단지 바로 앞 웨이브파크와 거북섬 해양레저 인프라, 일상이 휴양이 되는 라이프' },
          { num: '03', img: `${IMG}/pre-03.webp`, alt: '시화MTV 푸르지오 디오션 투시도', small: '대우건설이 짓는', title: '푸르지오 브랜드', desc: '2025년 도급순위 3위 · APT 브랜드 평판지수 3위, 대우건설 푸르지오의 프리미엄' },
          { num: '04', img: `${IMG}/pre-04.webp`, alt: '시화MTV 주거단지 CG', small: '1만여 세대', title: '신주거단지 중심', desc: '파라곤·호반써밋·금강펜테리움 등 시화MTV 신주거단지와 초·중학교·유치원 용지가 가까운 입지' },
          { num: '05', img: `${IMG}/pre-05.webp`, alt: '아트리움 투시도', small: '단지 안에서 누리는', title: '아트리움 & 상업시설', desc: '대형 아트리움과 단지 내 판매시설(2F), 시화MTV 보니타가 복합스트리트몰 인접' },
          { num: '06', img: `${IMG}/pre-06.webp`, alt: '시화MTV 개발 조감도', small: '약 300만평 개발', title: '시화MTV 미래가치', desc: "시흥·안산 일원 약 300만평 멀티테크노밸리, 사업기간 '27년 12월까지 연장(예정)" },
        ],
        note: NOTE,
      },
      luxeBlocks: {
        // luxe 색 변수 — 아크원5와 같은 딥그린·샌드 톤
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
        // 패러다임 — 101동 3102호 실제 일몰 촬영본(교육자료 12쪽) 전체 화면
        paradigm: {
          bg: { src: `${IMG}/view-sunset.webp` },
          title: 'THE OCEAN',
          script: 'of Sihwa MTV',
          lead: '바다를 마주한 일상,\n시화MTV 푸르지오 디오션',
          desc: '실제 101동 3102호에서 바라본 시화호의 일몰(2026.11.12 촬영).\n시화 멀티테크노밸리 핵심 입지(주상복합용지)에\n오피스텔 584실과 상업시설이 함께 들어섭니다.',
        },
        // 사업개요 — 교육자료 5쪽
        overview: {
          bg: { src: `${IMG}/hero-bg.webp` },
          small: '경기도 시흥시 정왕동 2715\n시화MTV 주상복합용지',
          lead: '시화 멀티테크노밸리 핵심 입지\n푸르지오 디오션 오피스텔',
          word: 'THE OCEAN',
          catch: '지하 2층 ~ 지상 35층 4개동\n오피스텔 584실 · 근린생활시설',
          stats: [
            { label: '오피스텔', value: '584', unit: '실' },
            { label: '타입', pre: '전용 53~119㎡', value: '16', unit: '개' },
            { label: '2R형 비율', value: '68.5', unit: '%' },
            { label: '오피스텔 주차', value: '630', unit: '대' },
          ],
          specs: [
            { label: '사업명', value: '시화MTV 푸르지오 디오션 오피스텔' },
            { label: '대지위치', value: '경기도 시흥시 정왕동 일반 2715' },
            { label: '대지면적', value: '12,968.76㎡ (3,923.05평)' },
            { label: '지역지구', value: '도시지역, 일반상업, 지구단위계획구역' },
            { label: '건축규모', value: '지하 2층 ~ 지상 35층, 4개동 / 오피스텔 584실\n(오피스텔 101·102동 31층, 103·104동 26층)' },
            { label: '용도', value: '아파트, 오피스텔, 근린생활시설, 판매시설' },
            { label: '연면적', value: '178,962.9837㎡ (54,136.30평)' },
            { label: '건폐율 / 용적률', value: '53.60% (법정 70.00%) / 399.97% (법정 400.00%)' },
            { label: '주차대수', value: '총 1,395대 中 오피스텔 630대' },
            { label: '시공', value: '(주)대우건설' },
          ],
          notice: '※ 상기 사업개요의 수치는 소비자의 이해를 돕기 위한 것으로 사업 진행 과정에서 변경될 수 있으니 계약 전 반드시 확인하시기 바랍니다.',
        },
        // 입지 — 교육자료 7쪽 토지이용 지도 + 11쪽 배치도 주변 표기
        location: {
          band: { src: `${IMG}/aerial-mtv.webp` },
          bandTop: 'SIHEUNG · JEONGWANG-DONG · SIHWA MTV',
          bandWord: 'SIHWA MTV',
          eyebrow: 'LOCATION',
          title: '시화MTV의 중심,\n바다와 도시를 함께 누리는 곳',
          desc: '시화 멀티테크노밸리 핵심 주상복합용지 —\n시화호 오션뷰와 신주거단지 시티뷰를 동시에 누리는\n시화MTV의 새로운 중심',
          points: [
            { num: '01', category: 'OCEAN LEISURE', title: '단지 앞 웨이브파크', desc: '웨이브파크(인공 서핑파크)와 거북섬 해양레저 인프라를 단지 바로 앞에서' },
            { num: '02', category: 'TRAFFIC', title: '오이도역 · 정왕역 방면 접근', desc: '단지 앞 20m · 24.5m 도로로 오이도역 · 정왕역 방면 이동이 편리한 입지' },
            { num: '03', category: 'LIFE', title: '1만여 세대 신주거단지', desc: "파라곤센트럴오션시티('23) · 호반써밋 더퍼스트오션('22) · 호반써밋 더프라임('23) · 시흥금강펜테리움오션베이('23), 힐스테이트 더웨이브시티('27 예정)" },
            { num: '04', category: 'EDUCATION & VISION', title: '학교 용지 · 300만평 개발', desc: "초·중학교 · 유치원 · 대학교 용지 인접, 시화MTV 약 300만평 개발('27.12 완료 예정)" },
          ],
          map: { src: `${IMG}/location-map.webp`, alt: '시화MTV 토지이용 위치도 — 시화MTV 푸르지오 디오션, 파라곤센트럴오션시티, 호반써밋 더퍼스트오션, 호반써밋 더프라임, 시흥금강펜테리움오션베이, 힐스테이트 더웨이브시티(27년 예정), 초/중학교, 유치원, 대학교 용지', width: 1125, height: 813 },
          note: '※ 본 위치도는 소비자의 이해를 돕기 위해 제작된 것으로 실제와 다를 수 있으며, 시화MTV 개발계획은 정부 및 지자체 정책에 따라 일정 및 내용이 변경될 수 있습니다.',
        },
      },
      offer: {
        bg: `${IMG}/offer-bg.webp`,
        title: 'SPECIAL VALUE',
        sub: '시화MTV 푸르지오 디오션만의 특별한 가치',
        items: [
          { small: '전 호실', strong: '복층형(다락)', tiny: '16개 타입 584실' },
          { small: '전 호실', strong: '테라스 제공', tiny: '(저층부 테라스하우스 타입 포함)' },
          { small: '2R형', strong: '68.5%', tiny: '(1.5R형 31.5%)' },
          { small: '최상층', strong: '펜트하우스', tiny: '(119P 8실)' },
        ],
        note: NOTE,
      },
      brand: {
        bg: `${IMG}/view-day.webp`,
        title: 'PRUGIO',
        lead: 'PRUGIO × SIHWA MTV\n프리미엄 브랜드 푸르지오',
        since: 'BRAND STORY',
        slogan: '푸르지오가 선보이는 주거공간',
        desc: '대한민국을 대표하는 대우건설의 주거 브랜드',
        stats: [
          { big: '3', unit: '위', top: '2025년 기준', label: '도급순위' },
          { big: '3', unit: '위', top: '2025년 기준', label: 'APT 브랜드 평판지수' },
          { big: '7', unit: '년 연속', top: '한국서비스대상 아파트 부문', label: '종합 대상(2026)' },
        ],
        source: 'ⓘ 출처: 국토교통부, 한국기업평판연구소(2025년 기준), 대우건설 홈페이지',
      },
      plans: {
        eyebrow: 'UNIT PLAN',
        title: '단지 · 세대안내',
        desc: '오피스텔 584실 · 16개 타입\n전 호실 복층(다락) · 테라스',
        tabCols: 8,
        tabColsMobile: 4,
        tabs: [
          { label: '배치도', info: '101~104동 오피스텔 · 201~204동 아파트', image: { src: `${IMG}/site-plan.webp`, width: 2000, height: 1170, alt: '시화MTV 푸르지오 디오션 단지 배치도' } },
          unit('53TA', '53.8765', 60, 1743, 919),
          unit('53TB', '53.8765', 60, 1772, 918),
          unit('53TC', '53.4655', 64, 1764, 931),
          unit('64TA1', '64.0164', 59, 1724, 904),
          unit('64TA2', '64.0888', 59, 1738, 857),
          unit('65TB1', '65.6050', 60, 1738, 913),
          unit('65TB2', '65.5531', 60, 1796, 863),
          unit('65TC1', '65.0979', 59, 1798, 942),
          unit('65TC2', '65.1703', 59, 1815, 894),
          unit('65RG', '65.5244', 10, 1897, 829),
          unit('66GTA', '66.5068', 10, 1918, 872),
          unit('65GTB', '65.1703', 5, 1930, 878),
          unit('65GTC', '65.0979', 5, 1918, 938),
          unit('67TB1', '67.6735', 3, 1800, 966),
          unit('67TB2', '67.6213', 3, 1802, 902),
        ],
        note: '※ 상기 평면도·배치도는 소비자의 이해를 돕기 위한 것으로 실제와 차이가 있을 수 있으니 반드시 현장에서 확인하시기 바랍니다. (119P 펜트하우스 평면은 상담 시 안내)',
      },
      contact: {
        bg: `${IMG}/contact-bg.webp`,
        title: '시화MTV 푸르지오 디오션 오시는 길',
        sub: '방문 관람은 예약제로 운영됩니다.\n간단한 정보를 남겨주시면 가장 빠르게 안내해 드립니다.',
        scale: '지하 2층 ~ 지상 35층 · 오피스텔 584실',
        places: [
          { label: '현장', addr: '경기도 시흥시 정왕동 2715 (시화MTV)' },
        ],
        hours: '10:00 ~ 18:00',
        form: {
          title: '방문예약상담',
          desc: '방문 희망일과 시간을 남겨주시면 확인 후 연락드립니다.',
          serviceOptions: ['현장 방문예약', '원하는시간 전화예약'],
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
        { label: '현장', value: '경기도 시흥시 정왕동 2715' },
        { label: '시행', value: '주식회사 휴레스코' },
        { label: '대표자', value: '송원종' },
        { label: '사업자등록번호', value: '215-87-16973' },
        { label: '주소', value: '서울특별시 강남구 강남대로 310, 602호(역삼동, 유니온센터오피스텔)' },
        { label: '광고 운영·관리 대행사', value: '더블루파트너스', dividerBefore: true },
        { label: '전화번호', value: '1666-1755' },
        { label: '사업자등록번호', value: '789-81-03093' },
        { label: '이메일', value: 'contact@addup.kr' },
      ],
      disclaimers: [
        '※ 본 사이트에 사용된 CG 및 이미지는 소비자의 이해를 돕기 위해 제작된 것으로 실제와 다를 수 있습니다.',
        '※ 시화MTV 개발계획 및 사업지 인근의 개발사업과 관련된 사항은 정부, 지자체 및 관계기관의 사정에 따라 변경, 지연, 취소될 수 있습니다.',
        '※ 제작, 편집 과정상 오탈자 등의 오류가 있을 수 있으니, 계약 전 반드시 현장 관계자에게 문의하시기 바랍니다.',
      ],
    },
  },
}

export default config
