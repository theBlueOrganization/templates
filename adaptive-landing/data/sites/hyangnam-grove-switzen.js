// 향남역 그로브 스위첸(아파트) — 2026-12-15 신규 현장.
// 화면: 시화MTV 푸르지오 디오션과 같은 공식 홈페이지형 화면(signature.jeil → SignatureJeilOfficial)에
//   그로브 스위첸 콘텐츠를 넣고 색은 교육자료 네이비·베이지(theme). 띠 인트로(bandIntro)는 쓰지 않음.
//   메인 비주얼 → (luxeBlocks) 패러다임(야간 조감)·사업개요 → 단지특화 → PREMIUM 6 →
//   (luxeBlocks) 입지 → SPECIAL VALUE(계약 조건) → BRAND → 단지·세대안내(배치도 + 평면도 8타입 + 커뮤니티) → 방문예약.
// 자료:
//   - 수치(세대수·면적·입주시기·주차)·PREMIUM 6·브랜드 순위: 분양 측 "261120 향남역 그로브 스위첸_내부 직원 교육자료_ver.1" PDF
//     (카카오톡 받은 파일) 4·7·40·41·42쪽.
//   - 이미지·문구·계약 조건: 요청 때 받은 홍보 사이트(grove.대표상담.com). 사이트의 대표번호(1666-8108)는 쓰지 않음.
//   - 로고: 교육자료 표지 워드마크(향남역 그로브 스위첸 / SWITZEN)를 잘라 흰색·네이비로 만든 것.
// 대표번호 1833-7608, 상담 알림 010-2393-2284(2026-12-15 요청). 견본주택 주소는 자료에 없어 현장 주소만 표기.
const IMG = '/apt/hyangnam-grove-switzen'

const NOTE = 'ⓘ 상기 CG 및 이미지는 소비자의 이해를 돕기 위한 것으로 실제와 차이가 있을 수 있습니다.'

// 평면도 탭 — 교육자료 4쪽 사업개요표(전용·공급면적 ㎡ / 세대수)
const unit = (type, area, supply, households, w, h) => ({
  label: type,
  info: `전용 ${area}㎡ · 공급 ${supply}㎡ · ${households}세대`,
  image: { src: `${IMG}/unit-${type.toLowerCase()}.webp`, width: w, height: h, alt: `${type} 타입 평면도` },
})

const config = {
  slug: 'hyangnam-grove-switzen',
  subdomain: '향남역그로브스위첸',
  projectName: '향남역 그로브 스위첸',
  metaTitle: '향남역 그로브 스위첸',
  shortName: '향남역 그로브 스위첸',
  telNumber: '1833-7608',
  ogImage: 'https://adaptive-landing-ochre.vercel.app/apt/hyangnam-grove-switzen/og.jpg', // 투시도(풍경공원 쪽)
  adminPhones: ['01023932284'],
  // 상담 알림 — 카톡 알림톡(공통 템플릿 KAKAO_TEMPLATE_ID)과 문자 둘 다 발송(2026-12-15 요청)
  kakao: true,
  kakaoAndSms: true,
  sheetId: '',
  sheetTab: '향남역그로브스위첸',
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
      // 교육자료 네이비(#1D2547 계열) + 베이지 포인트
      theme: { '--slate': '#1D2547', '--ink': '#10162E', '--leaf': '#C2A988' },
      scrollTarget: 'paradigm',
      copyBlock: '| APARTMENT |',
      // 진입 팝업 — 요청 반영(2026-12-17) 동·호 지정 → 경품 순. 누르면 방문예약 폼
      popup: {
        delayMs: 1200,
        images: [
          { src: `${IMG}/popup-dongho.webp`, width: 671, height: 1026, alt: '향남역 그로브 스위첸 잔여세대 선착순 동·호 지정 계약중 — 향남의 새로운 주거중심, 대표번호 1833-7608' },
          { src: `${IMG}/popup-gift.webp`, width: 671, height: 1026, alt: '홈페이지 방문예약 고객 한정 — 방문고객 신세계상품권 증정, 계약고객 황금열쇠 증정. 대표번호 1833-7608' },
        ],
      },
      // 헤더 왼쪽 — 한 줄 워드마크(695x72). 히어로 위 흰색, 스크롤 후 네이비
      logo: {
        light: { src: `${IMG}/logo-line-white.png`, alt: '향남역 그로브 스위첸', width: 695, height: 72 },
        dark: { src: `${IMG}/logo-line.png`, alt: '향남역 그로브 스위첸', width: 695, height: 72 },
      },
      brandLogo: {
        alt: 'SWITZEN',
        white: `${IMG}/brand-symbol-white.png`,
        color: `${IMG}/brand-symbol.png`,
        footer: `${IMG}/logo-white.png`,
        footerWidth: 662,
        footerHeight: 150,
      },
      nav: [
        { id: 'overview', label: '사업개요' },
        { id: 'complex-plan', label: '단지특화' },
        { id: 'premium', label: '프리미엄' },
        { id: 'location', label: '입지환경' },
        { id: 'brand', label: '브랜드' },
        { id: 'plans', label: '세대안내' },
        { id: 'contact', label: '방문예약' },
      ],
      hero: {
        bg: `${IMG}/hero-bg.webp`,
        bgMobile: `${IMG}/hero-bg-mobile.webp`,
        // 투시도 위쪽이 하늘, 단지·공원이 가운데~아래라 가운데 기준
        bgPosition: 'center 60%',
        alt: '향남역 그로브 스위첸 투시도',
        lead: '풍경공원 숲세권 · 향남 직주근접',
        title: 'GROVE',
        nameBold: '향남역',
        nameLight: '그로브 스위첸',
        block: '| 향남의 새로운 주거중심 · 933세대 브랜드 대단지 |',
        ringText: 'HYANGNAMYEOK GROVE SWITZEN · ',
        registerLabel: '관심고객등록',
        open: { date: '933', label: '세대 브랜드 대단지' },
        note: NOTE,
      },
      complexPlan: {
        aerial: { src: `${IMG}/aerial-day.webp`, alt: '향남역 그로브 스위첸 조감도' },
        verticalEn: 'PARK COMPLEX',
        verticalKo: '향남역 그로브 스위첸 단지특화',
        titleBold: '공원형 단지 특화 설계,',
        titleLight: '건폐율 12.43%의 쾌적함',
        desc: '풍경공원과 직접 연결되는 공원형 배치에\n100% 남향 위주 배치 · 전 세대 유리난간 · 오픈 발코니 외관 특화 설계입니다.',
        items: [
          { img: `${IMG}/cp-park.webp`, width: 960, height: 600, alt: '향남역 그로브 스위첸 조감도', en: 'PARK COMPLEX', name: '풍경공원 직접 연결', desc: '약 43,298㎡ 풍경공원과 단지가 바로 이어지는\n공원형 대단지 · 100% 남향 위주 배치' },
          { img: `${IMG}/cp-balcony.webp`, width: 960, height: 600, alt: '오픈 발코니 외관 투시도', en: 'OPEN BALCONY', name: '오픈 발코니 · 유리난간', desc: '타워형 특화 오픈 발코니와\n전 세대 유리난간 창호로 탁 트인 개방감' },
          { img: `${IMG}/cp-gate.webp`, width: 960, height: 600, alt: '단지 정문 투시도', en: 'SIGNATURE GATE', name: '933세대 대단지의 정문', desc: '스위첸 문주와 함께하는 품격 있는 진입\n세대당 약 1.5대(총 1,400대) 여유로운 주차' },
        ],
        note: NOTE,
      },
      luxeBlocks: {
        // luxe 색 변수 — 네이비·베이지 톤
        palette: {
          '--navy': '#1D2547',
          '--navy2': '#26305A',
          '--steel': '#4A5578',
          '--sky': '#A88B66',
          '--skyLight': '#D8C6AC',
          '--ice': '#F2EEE9',
          '--mist': '#F8F6F3',
          '--champ': '#B89C78',
          '--deep': '#10162E',
          '--deep-a': '#18203F',
          '--deep-b': '#131a35',
          '--grad-a': '#4A5578',
          '--grad-c': '#1D2547',
          '--deep-rgb': '16, 22, 46',
          '--navy-rgb': '29, 37, 71',
          '--steel-rgb': '74, 85, 120',
          '--steel2-rgb': '38, 48, 90',
          '--sky-rgb': '168, 139, 102',
          '--skyLight-rgb': '216, 198, 172',
          '--ink-rgb': '12, 16, 34',
          '--pale-rgb': '232, 234, 240',
          '--tint-a': '#F2EEE9',
          '--tint-b': '#E8EAF0',
          '--tint-c': '#FAF9F7',
          '--tint-d': '#F4F5F8',
          '--tint-e': '#E9EBF1',
        },
        // 패러다임 — 야간 조감도 전체 화면, 문구는 교육자료 표지
        paradigm: {
          bg: { src: `${IMG}/aerial-night.webp` },
          title: 'GROVE',
          script: 'of Hyangnam',
          lead: '도심 속에서 완벽하게 누리는\n우리 가족만의 정원',
          desc: 'Grove — 숲, 정원.\n여유롭고 쾌적한 삶과 내일의 가치를 담은\n향남에서 가장 특별한 주거 단지',
        },
        // 사업개요 — 교육자료 4쪽
        overview: {
          bg: { src: `${IMG}/perspective-day.webp` },
          small: '경기도 화성시 향남읍 하길리 404번지 일원\n향남 하길지구 공동주택',
          lead: '향남의 새로운 주거중심\n933세대 브랜드 대단지',
          word: 'GROVE',
          catch: '지하 2층 ~ 지상 20~29층 7개동\n공동주택 총 933세대',
          stats: [
            { label: '총 세대수', value: '933', unit: '세대' },
            { label: '타입', pre: '전용 71~147㎡', value: '8', unit: '개' },
            { label: '건폐율', value: '12.43', unit: '%' },
            { label: '세대당 주차', value: '1.5', unit: '대' },
          ],
          specs: [
            { label: '사업명', value: '향남역 그로브 스위첸' },
            { label: '대지위치', value: '경기도 화성시 향남읍 하길리 404번지 일원' },
            { label: '대지면적', value: '53,119.0000㎡ (약 16,068평)' },
            { label: '연면적', value: '162,010.5346㎡ (약 49,008평)' },
            { label: '건축규모', value: '지하 2층 ~ 지상 20~29층, 7개동 / 공동주택 총 933세대' },
            { label: '공급타입', value: '전용 71㎡ · 84A · 84B · 84C · 84D · 107A · 107B · 147P' },
            { label: '용적률 / 건폐율', value: '199.48% / 12.43% (법정 200% / 60%)' },
            { label: '주차대수', value: '총 1,400대 (세대당 약 1.5대)' },
            { label: '입주시기', value: '2029년 6월(예정)' },
            { label: '시공', value: 'KCC건설' },
          ],
          notice: '※ 상기 사업개요의 수치는 소비자의 이해를 돕기 위한 것으로 사업 진행 과정에서 변경될 수 있으니 계약 전 반드시 확인하시기 바랍니다.',
        },
        // PREMIUM 6 — 교육자료 40쪽, 신분평 에피트 더웨이시티와 같은 카드형(SignatureLuxeInsert premium)
        premium: {
          headBg: { src: `${IMG}/site-top.webp` },
          headTitle: 'GROVE SWITZEN\nPREMIUM',
          headSub: '스위첸이기에 가능한 입지 · 상품 프리미엄 6',
          introTitle: '교통 · 학군 · 직주근접 · 상품 · 브랜드,\n향남역 그로브 스위첸을 선택하는 이유',
          introLines: ['풍경공원과 직접 이어진 933세대 브랜드 대단지, KCC건설 스위첸이 향남의 새로운 주거중심을 엽니다.'],
          cards: [
            { num: '01', image: `${IMG}/premium-01.webp`, alt: '향남역 그로브 스위첸 광역 위치도', en: 'TRAFFIC', title: '신안산선 연장(계획)의 교통비전', desc: '향남-여의도 60분 생활권(계획), 서해선 · KTX 연계 강화' },
            { num: '02', image: `${IMG}/premium-02.webp`, alt: '단지 내 상가 투시도', en: 'EDUCATION', title: '도보거리 초 · 중 · 고 안심 학군', desc: '화원초 · 하길중 · 하길고 약 500m, 상가 종로엠스쿨 입점 확정' },
            { num: '03', image: `${IMG}/premium-03.webp`, alt: 'H-테크노밸리 조감도', en: 'WORK & LIFE', title: '산업단지 가까운 직주근접 입지', desc: '향남제약 · 발안산단 인접, 삼성전자 CDC 확정 H-테크노밸리 계획' },
            { num: '04', image: `${IMG}/premium-04.webp`, alt: '향남역 그로브 스위첸 투시도', en: 'NEW APARTMENT', title: '희소성 높은 일반분양 신축 아파트', desc: '신규 공급이 귀한 향남에 들어서는 933세대 브랜드 대단지' },
            { num: '05', image: `${IMG}/premium-05.webp`, alt: '향남역 그로브 스위첸 조감도', en: 'PARKING', title: '세대당 약 1.5대 쾌적한 주차', desc: '총 1,400대 · 더 넓어진 주차폭으로 여유로운 주차 환경' },
            { num: '06', image: `${IMG}/premium-06.webp`, alt: '스위첸 문주 투시도', en: 'BRAND', title: 'KCC건설 스위첸의 브랜드 자부심', desc: '2025 시공능력평가 20위, 굿디자인 어워드 3년 연속 수상' },
          ],
          note: NOTE,
        },
        // 입지 — 교육자료 5·21~31쪽, 광역 위치도는 홍보 사이트 이미지
        location: {
          band: { src: `${IMG}/view-sunset.webp` },
          bandTop: 'HWASEONG · HYANGNAM · HAGIL',
          bandWord: 'HYANGNAM',
          eyebrow: 'LOCATION',
          title: '교육부터 생활, 직주근접까지\n향남의 중심을 누리는 곳',
          desc: '신안산선 연장(계획) 향남역 생활권,\n도보 통학 학군과 산업단지 직주근접,\n풍경공원과 직접 이어진 숲세권 대단지',
          points: [
            { num: '01', category: 'TRAFFIC', title: '신안산선 연장(계획) 향남역', desc: '신안산선 연장 개통 시 향남-여의도 60분 생활권(계획), 서해선 · KTX 연계로 서울 접근성 강화' },
            { num: '02', category: 'EDUCATION', title: '도보 통학 초 · 중 · 고', desc: '화원초 · 하길중 · 하길고 약 500m, 단지 내 상가 종로엠스쿨 입점 확정' },
            { num: '03', category: 'JOB', title: '산업단지 직주근접', desc: '향남제약산단 · 발안산단 인접, 삼성전자 CDC가 확정된 H-테크노밸리 조성 계획' },
            { num: '04', category: 'NATURE', title: '풍경공원 직접 연결', desc: '약 43,298㎡ 풍경공원과 단지가 바로 이어지는 숲세권, 공원 산책코스 약 5.65km' },
          ],
          map: { src: `${IMG}/location-map.webp`, alt: '향남역 그로브 스위첸 광역 위치도 — 향남역(신안산선 연장 계획), 향남1·2지구, 향남제약일반산업단지, 발안일반산업단지, H-테크노밸리 일반산업단지(계획), 서해선, KTX 경부선, 서해안고속도로', width: 2152, height: 1276 },
          note: '※ 본 위치도는 소비자의 이해를 돕기 위해 제작된 것으로 실제와 다를 수 있으며, 개발계획(예정)은 정부 및 지자체 정책에 따라 일정 및 내용이 변경, 지연, 취소될 수 있습니다.',
        },
      },
      offer: {
        bg: `${IMG}/hero-bg.webp`,
        title: 'SPECIAL VALUE',
        sub: '향남역 그로브 스위첸 계약 조건',
        items: [
          { small: '1차 계약금', strong: '1,000만원', tiny: '(정액제)' },
          { small: '입주까지', strong: '계약금 5%', tiny: '' },
          { small: '중도금', strong: '무이자 혜택', tiny: '' },
          { small: '분양권', strong: '전매 가능', tiny: '' },
        ],
        note: 'ⓘ 계약 조건은 타입·동호수에 따라 다를 수 있으니 상담 시 반드시 확인하시기 바랍니다.',
      },
      brand: {
        bg: `${IMG}/brand-bg.webp`,
        title: 'SWITZEN',
        lead: 'SWITZEN × HYANGNAM\nLifetime House 스위첸',
        since: 'BRAND STORY',
        slogan: '평생 살고 싶은 집',
        desc: 'SWITZERLAND와 ZEN의 합성어 — 스위스처럼 맑고 깨끗한 환경 속에서\n누리는 자연친화적 건강 아파트, KCC건설의 주거 브랜드',
        stats: [
          { big: '20', unit: '위', top: '2025년 기준', label: '시공능력평가' },
          { big: '14', unit: '위', top: '2025년 8월 기준', label: '아파트 브랜드평판' },
          { big: '3', unit: '년 연속', top: '굿디자인 어워드', label: '수상' },
        ],
        source: 'ⓘ 출처: 2025년도 종합건설사업자 시공능력평가액(2025.07.31), 한국기업평판연구소 브랜드평판지수(2025.08.19)',
      },
      plans: {
        eyebrow: 'UNIT PLAN',
        title: '단지 · 세대안내',
        desc: '7개동 총 933세대 · 전용 71~147㎡ 8개 타입\n작은도서관 · 피트니스 · 사우나 · 독서실 · 골프연습장 커뮤니티',
        tabCols: 6,
        tabColsMobile: 4,
        tabs: [
          { label: '배치도', info: '101~107동 · 풍경공원 직접 연결 · 100% 남향 위주 배치', image: { src: `${IMG}/site-plan.webp`, width: 1619, height: 1117, alt: '향남역 그로브 스위첸 단지 배치도' } },
          unit('71', '71.8178', '93.4493', 49, 1019, 1385),
          unit('84A', '84.9592', '109.7877', 371, 1390, 981),
          unit('84B', '84.9767', '110.1318', 138, 1135, 1328),
          unit('84C', '84.9221', '110.8140', 138, 1422, 877),
          unit('84D', '84.9140', '109.7898', 125, 965, 1420),
          unit('107A', '107.9722', '139.4518', 58, 1435, 941),
          unit('107B', '107.8263', '138.2513', 52, 1153, 1353),
          unit('147P', '147.9931', '193.4147', 2, 1442, 935),
          { label: '커뮤니티 Ⅰ', info: '피트니스 · 사우나 · 골프연습장 · 라운지', image: { src: `${IMG}/community-1.webp`, width: 1757, height: 722, alt: '커뮤니티 시설 투시도(피트니스 · 사우나 · 골프연습장)' } },
          { label: '커뮤니티 Ⅱ', info: '작은도서관 · 독서실 · 라운지', image: { src: `${IMG}/community-2.webp`, width: 1796, height: 730, alt: '커뮤니티 시설 투시도(작은도서관 · 독서실)' } },
        ],
        note: '※ 상기 평면도·배치도·커뮤니티 이미지는 소비자의 이해를 돕기 위한 것으로 실제와 차이가 있을 수 있으니 반드시 현장에서 확인하시기 바랍니다.',
      },
      contact: {
        bg: `${IMG}/aerial-day.webp`,
        title: '향남역 그로브 스위첸 방문예약',
        sub: '모델하우스 방문은 예약제로 운영됩니다.\n간단한 정보를 남겨주시면 가장 빠르게 안내해 드립니다.',
        scale: '지하 2층 ~ 지상 20~29층 · 7개동 933세대',
        places: [
          { label: '현장', addr: '경기도 화성시 향남읍 하길리 404번지 일원' },
        ],
        hours: '10:00 ~ 18:00',
        form: {
          title: '방문예약상담',
          desc: '방문 희망일과 시간을 남겨주시면 확인 후 연락드립니다.',
          serviceOptions: ['모델하우스 방문예약', '원하는시간 전화예약'],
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
        { label: '현장', value: '경기도 화성시 향남읍 하길리 404번지 일원' },
        { label: '시공', value: 'KCC건설' },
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
