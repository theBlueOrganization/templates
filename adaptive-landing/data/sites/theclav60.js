// 더 클라브 60 (THE CLAV 60 · WORK & STAY YEOUIDO) — 서울특별시 영등포구 여의도동 14-23. 지하 4층 ~ 지상 13층, 오피스텔 60실(5타입 × 12실).
// 9호선 국회의사당역 도보 3분. 시행·신탁 한국투자부동산신탁, 시공 대상건설, 운영 TFAG(예정). 입주예정 2028년 2월.
// 출처: 2026-12-01 사용자 제공 '더클라브60_상담북_Ver4_1115' PDF(사업개요·타입 면적·프로모션·규제 비교)
//   + 공식 홈페이지 https://theclav60.com/ (카피·이미지). 공식 홈페이지 대표번호(1566-6690)는 사용 안 함.
// 화면 구성: 이안 강서(iaan-gangseo)와 같은 공식 홈페이지형 luxe 템플릿(SignatureLuxeOfficial) — 2026-12-01 사용자 요청
// 이미지: 공식 홈페이지 이미지를 크롭/webp 변환(public/apt/theclav60/). B·E 타입 평면은 배경 + 평면 + 3D를 합성.
// 대표번호·상담 접수 알림 모두 010-5561-3396 — 2026-12-01 사용자 전달값.
const config = {
  slug: 'theclav60',
  // 더클라브60.addupapt.kr → /apt/theclav60 (middleware.js)
  subdomain: '더클라브60',
  projectName: '더 클라브 60',
  shareTitle: '더 클라브 60 - 오피스도 하우스도 호텔처럼, 여의도 WORK & STAY',
  telNumber: '010-5561-3396',
  ogImage: 'https://adaptive-landing-ochre.vercel.app/apt/theclav60/og.jpg',
  // 상담신청 알림 수신번호
  adminPhones: ['01055613396'],
  sheetId: '',
  sheetTab: '더클라브60',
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
      // 더 클라브 60 브랜드 컬러(상담북·공식 홈페이지) — 토프 브라운 #3d332d · 브론즈 #a3825e · 웜 아이보리
      palette: {
        '--navy': '#3d332d',
        '--navy2': '#4a3f38',
        '--steel': '#5f5048',
        '--sky': '#a3825e',
        '--skyLight': '#d2b48f',
        '--ice': '#f4efea',
        '--mist': '#faf7f3',
        '--champ': '#c4a47c',
        '--deep': '#1c1714',
        '--deep-a': '#3a302a',
        '--deep-b': '#241e1a',
        '--grad-a': '#6b5a4e',
        '--grad-c': '#3d332d',
        '--deep-rgb': '28, 23, 20',
        '--navy-rgb': '61, 51, 45',
        '--steel-rgb': '95, 80, 72',
        '--steel2-rgb': '74, 63, 56',
        '--sky-rgb': '163, 130, 94',
        '--skyLight-rgb': '210, 180, 143',
        '--ink-rgb': '20, 16, 14',
        '--pale-rgb': '236, 226, 214',
        '--tint-a': '#f4efea',
        '--tint-b': '#e9e0d6',
        '--tint-c': '#faf8f5',
        '--tint-d': '#f4f1ed',
        '--tint-e': '#e9e9e9',
      },
      logo: {
        light: { src: '/apt/theclav60/logo-white.png', alt: '더 클라브 60 THE CLAV 60 WORK & STAY YEOUIDO', width: 1020, height: 293 },
        dark: { src: '/apt/theclav60/logo-dark.png', alt: '더 클라브 60 THE CLAV 60 WORK & STAY YEOUIDO', width: 1020, height: 293 },
      },
      nav: [
        { id: 'overview', label: '사업개요' },
        { id: 'location', label: '입지환경' },
        { id: 'lifestyle', label: '계약혜택' },
        { id: 'premium', label: '프리미엄' },
        { id: 'complex', label: '단지안내' },
        { id: 'unit', label: '타입안내' },
        { id: 'community', label: '커뮤니티' },
        { id: 'contact', label: '방문예약' },
      ],
      // 진입 팝업 — 공식 홈페이지 2026년 연말 감사 특별 프로모션
      popup: {
        delayMs: 1200,
        formAfterClose: false,
        closeIcon: true,
        image: {
          src: '/apt/theclav60/popup1.webp',
          alt: '더 클라브 60 2026년 연말 감사 특별 프로모션 — 상담완료 고객 특별 프로모션: 홍보라운지 예약방문 후 상담완료 고객분께 고급와인과 신세계 상품권 2만원권 증정 / 12월 정계약자 특별 프로모션: 12월 정계약자 중 선착순 3명에게 계약 축하 상품권 1천만원과 메리어트 이그제큐티브 아파트먼트 서울 Soo Fitness & Spa 1년 멤버십권 증정',
          width: 350,
          height: 530,
        },
      },
      // 상담북 표지·공식 홈페이지 메인 카피
      hero: {
        bg: { src: '/apt/theclav60/hero.webp', alt: '더 클라브 60 야간 항공 조감도 — 여의도 국회의사당 앞' },
        bgMobile: { src: '/apt/theclav60/hero-m-aerial.webp', alt: '더 클라브 60 야간 항공 조감도' },
        // 배경 자동 전환(5.5초) — 야간 항공 조감도 → 석양 투시도
        slides: [
          { src: '/apt/theclav60/hero.webp', srcMobile: '/apt/theclav60/hero-m-aerial.webp', alt: '더 클라브 60 야간 항공 조감도', mobileDim: 0.3 },
          { src: '/apt/theclav60/hero-2.webp', srcMobile: '/apt/theclav60/hero-m.webp', alt: '더 클라브 60 투시도' },
        ],
        slideMs: 5500,
        mobileFitBar: true,
        eyebrow: 'THE CLAV 60 · WORK & STAY YEOUIDO',
        titleLight: '여의도를 새롭게 사는 공간 공식',
        titleStrong: '오피스도 하우스도 호텔처럼',
        name: '더 클라브 60',
        badge: '9호선 국회의사당역 도보 3분 · 단 60실',
        // 모바일 390폭에서 두 줄이 각각 한 줄에 들어가도록 조금 줄임
        titleScale: { mobile: 0.8, desktop: 1 },
        ringText: 'THE CLAV 60 · WORK & STAY · ',
        circleInfo: ['단 60실', '5타입'],
      },
      // 상담북 2쪽 'CLAV' 브랜드 의미
      concept: {
        image: { src: '/apt/theclav60/logo-dark.png', alt: '더 클라브 60 THE CLAV 60 WORK & STAY YEOUIDO', width: 1020, height: 293 },
        title: '여의도 최초 Executive Private HQ',
        acronym: [['C', 'LASS · 품격'], ['C', 'LEVER · 지성'], ['C', 'LOVER · 행운'], ['C', 'LOUD · 확장성']],
        desc: "'CLAV'는 Chief로 시작하는 조직 내 최상위 의사결정권자,\n'C-Level'을 이미지화하여 대한민국 정치·사회·경제·문화를\n책임지는 여의도의 정체성과 조직의 하이 클래스를 상징합니다.",
      },
      // 공식 홈페이지 'New Paradigm of Yeouido' 섹션(2026-12-01 사용자 요청). 공식 영상(Vimeo)은 theclav60.com 도메인 전용이라
      // 우선 야간 항공 조감도를 천천히 확대하는 배경으로. mp4를 받으면 video: { src: '/apt/theclav60/paradigm.mp4', poster: '/apt/theclav60/night.webp' } 추가
      paradigm: {
        bg: { src: '/apt/theclav60/night.webp' },
        title: 'NEW PARADIGM',
        script: 'of Yeouido',
        lead: '여의도의 높이보다,\n당신의 시간이 흐르는 높이를 봅니다',
        desc: '완벽한 몰입을 위한 깊은 침묵 속에서, 성공의 속도를 조절하는 당신만의 공간\n일과 쉼의 경계가 아름답게 허물어지는 곳, 워크 앤 스테이 여의도\n최고의 중심 여의도에서 일과 삶의 패러다임이 바뀝니다.',
      },
      // 상담북 13쪽 사업개요 + 공식 홈페이지 사업개요
      overview: {
        bg: { src: '/apt/theclav60/overview-bg.webp' },
        small: '13층 사옥, 4개 층 공유 인프라\n여의도 정중앙의 새로운 비즈니스 자산',
        lead: '일하는 공간과 머무는 공간의 결합\nWORK & STAY 오피스텔',
        word: 'CLAV',
        catch: '단 60실 · 5타입\n오피스도 하우스도 호텔처럼',
        stats: [
          { label: '공급규모', value: '60', unit: '실' },
          { label: '전용면적', value: '31~84', unit: '㎡' },
          { label: '건축규모', pre: '지상', value: '13', unit: '층' },
          { label: '역세권', pre: '도보', value: '3', unit: '분' },
        ],
        specs: [
          { label: '단지명', value: '더 클라브 60 (THE CLAV 60 WORK & STAY YEOUIDO)' },
          { label: '대지위치', value: '서울특별시 영등포구 여의도동 14-23' },
          { label: '지역·지구', value: '도시지역, 일반상업지역, 가로구역별 최고높이 제한지역' },
          { label: '용도', value: '업무시설(오피스텔)' },
          { label: '건축규모', value: '지하 4층 ~ 지상 13층, 1개동' },
          { label: '공급규모', value: '오피스텔 60실\nA 84㎡ · B 51㎡ · C 59㎡ · D 84㎡ · E 31㎡ (타입별 12실)' },
          { label: '대지면적', value: '671.00㎡ (203.0평)' },
          { label: '용적률/건폐율', value: '737.52% / 59.98%' },
          { label: '주차대수', value: '62대' },
          { label: '사업관계자', value: '시행·신탁 한국투자부동산신탁(주) · 시공 대상건설(주)\n운영 TFAG(예정) · 입주예정 2028년 2월' },
        ],
        notice: '※ 상기 사업개요의 수치는 소비자의 이해를 돕기 위한 것으로 인·허가 및 사업 진행 과정에서 변경될 수 있으니 계약 전 반드시 확인하시기 바랍니다.',
      },
      // 상담북 8~14쪽 입지 여건
      location: {
        band: { src: '/apt/theclav60/location-band.webp' },
        bandTop: 'YEOUIDO · YBD · SEOUL',
        bandWord: 'YEOUIDO',
        eyebrow: 'LOCATION',
        title: '정치·금융·미디어의\n절대적 허브, 여의도 정중앙',
        desc: '서울 대표 비즈니스 벨트 YBD 권역의 중심,\n9호선 국회의사당역 바로 앞 초역세권',
        points: [
          { num: '01', category: 'TRAFFIC', title: '국회의사당역 도보 3분', desc: '9호선 국회의사당역 초역세권, 5·9호선 여의도역 환승. 신안산선(2028년 12월 개통 목표)·GTX-B(2030년 말 개통 목표) 더블 임팩트, 올림픽대로·마포대교·서강대교' },
          { num: '02', category: 'BUSINESS', title: '대한민국 정치·금융·방송 1번가', desc: '국회의사당·KRX한국거래소·KBS 인접. 여의도 오피스 공실률 2.4%, 서울 주요 업무권역 중 최저 수준' },
          { num: '03', category: 'LIFE', title: '한강·공원·하이엔드 쇼핑', desc: '여의도공원 직선거리 300m 도보 4분, 여의도한강공원, 더현대서울·IFC몰 반경 1km, 한림성심병원·여의도성모병원' },
          { num: '04', category: 'VISION', title: '글로벌 디지털 금융중심지', desc: '「2040 서울도시기본계획」 3도심 지정, 국회의사당 주변 고도지구 완화 논의로 서여의도 핵심 유망지 부상' },
        ],
        map: {
          src: '/apt/theclav60/location-map.webp',
          alt: '더 클라브 60 지역도 — 국회의사당역, 여의도역, 여의나루역, 샛강역, 여의도공원, 여의도한강공원, 더현대서울, IFC몰, 콘래드서울, KRX한국거래소, 마포대교, 서강대교',
          width: 1600,
          height: 1020,
        },
        note: '※ 지역도는 소비자의 이해를 돕기 위한 것으로 실제와 차이가 있으며, 개발 및 교통계획(신안산선·GTX-B·고도지구 완화 등)은 관계기관 사정에 따라 변경·취소될 수 있습니다.',
      },
      // 상담북 36쪽 '26년 계약자 프로모션 + 41쪽 유사상품 비교(오피스텔·60실)
      lifestyle: {
        bg: { src: '/apt/theclav60/life-bg.webp' },
        kicker: "'26년 계약자 한정 특별 프로모션",
        title: 'THE CLAV\nBENEFIT 8',
        visual: { src: '/apt/theclav60/life-visual.webp', alt: '더 클라브 60 히든 주방 인테리어', width: 900, height: 560 },
        eyebrow: 'CONTRACT BENEFIT',
        items: [
          { num: '01', tag: 'CONCIERGE', title: '관리 서비스 1년 무상', desc: '발렛 · 룸서비스 · 비서 서비스 등 호텔식 컨시어지' },
          { num: '02', tag: 'VOUCHER', title: '바우처 최대 2,000만원', desc: '리무진 등 유료 서비스 이용(타입별 상이)' },
          { num: '03', tag: 'MEMBERSHIP', title: '5성급 호텔 회원권 1년', desc: '조식 · 피트니스 · 객실 · 라운지 이용(협의 중)' },
          { num: '04', tag: 'WHISKY', title: '조니워커 블루 최대 12병', desc: 'Executive Meeting Lounge 비치(타입별 상이)' },
          { num: '05', tag: 'FINANCE', title: '중도금 무이자', desc: '계약자 자금 부담 완화' },
          { num: '06', tag: 'FREE TRANSFER', title: '전매 자유', desc: '단 60실(100실 미만)로 전매제한 없이 자유롭게' },
          { num: '07', tag: 'NO SUBSCRIPTION', title: '청약통장 불필요', desc: '청약통장 없이 누구나 계약 가능' },
          { num: '08', tag: 'NO FUNDING PLAN', title: '자금조달계획서 불필요', desc: '업무시설(오피스텔), 각종 규제에서 자유로운 상품' },
        ],
        note: '타입별 바우처 금액 · 위스키 수량 등 세부 프로모션 내용은 상담 시 자세히 안내해 드립니다. 호텔 회원권 · 운영사는 동급 이상으로 대체될 수 있습니다.',
      },
      // 상담북 5쪽 Revolution 3 + 공식 홈페이지 프리미엄
      premium: {
        headBg: { src: '/apt/theclav60/night.webp' },
        headTitle: 'THE CLAV 60\nPREMIUM',
        headSub: '오피스 오피스텔의 새로운 패러다임, Revolution 3',
        introTitle: '공간 혁명 · 공유 혁명 · 운영 혁명,\n여의도를 새롭게 사는 여섯 가지 이유',
        introLines: ['일하는 공간과 머무는 공간을 결합한 5세대 WORK & STAY, 공간 경쟁을 넘어 운영 경쟁으로.'],
        cards: [
          { num: '01', image: '/apt/theclav60/premium-01.webp', alt: '여의도 스카이라인과 한강', en: 'YEOUIDO CENTER', title: '여의도 정중앙 입지', desc: '9호선 국회의사당역 도보 3분, 정치·금융·방송의 절대적 허브 여의도' },
          { num: '02', image: '/apt/theclav60/premium-02.webp', alt: '입주민 전용 회의실 Executive Meeting Lounge', en: 'EXECUTIVE SOCIETY', title: '입주민 전용 회의실', desc: '전략적인 미팅부터 품격 있는 대화까지, C-Level을 위한 프라이빗 컨퍼런스 룸' },
          { num: '03', image: '/apt/theclav60/premium-03.webp', alt: '프라이빗 라운지', en: 'PRIVATE LOUNGE', title: '최고급 라운지 · 리저브 펍', desc: '치열한 비즈니스 뒤의 온전한 쉼, 리더들과의 자연스러운 교류가 시작되는 곳' },
          { num: '04', image: '/apt/theclav60/premium-04.webp', alt: '히든 주방 인테리어', en: 'HIDDEN DESIGN', title: '히든 주방 · 히든 도어', desc: '방문객에게 주방이 보이지 않는 히든 슬라이딩 도어, 가구처럼 보이는 침실·욕실 입구' },
          { num: '05', image: '/apt/theclav60/premium-05.webp', alt: '세대 내 업무 공간 인테리어', en: 'WORK & STAY', title: '완벽히 분리된 두 개의 모드', desc: '퍼블릭한 소통(Work)과 프라이빗한 몰입(Stay), 하나의 공간에서 두 가지 라이프스타일' },
          { num: '06', image: '/apt/theclav60/premium-06.webp', alt: '리저브 펍', en: 'HOTEL OPERATION', title: 'TFAG 호텔식 운영(예정)', desc: '페어필드 바이 메리어트 운영사 TFAG, 발렛 · 하우스키핑 · 비서 서비스' },
        ],
        note: '※ 상기 이미지(이미지컷 포함)는 소비자의 이해를 돕기 위한 것으로 실제와 차이가 있을 수 있으며, 운영사 및 서비스 내용은 협의에 따라 변경될 수 있습니다.',
      },
      complex: {
        eyebrow: 'COMPLEX',
        title: '단지안내',
        desc: '지하 4층 ~ 지상 13층 · 오피스텔 60실 · 4개 층 공유 인프라',
        tabs: [
          { label: '단지 배치', image: { src: '/apt/theclav60/complex-layout.webp', width: 1100, height: 1525, alt: '더 클라브 60 단지 배치도 및 타입별 호실 배치 — 2~13층 A·B·C·D·E 타입 각 12실, 1층 로비·카페·프런트데스크, 지하1층 대형회의실·소형회의실·라운지·리저브펍, 지하2~3층 주차장·멀티룸, 지하4층 기전실' } },
          { label: '히든 설계', image: { src: '/apt/theclav60/complex-hidden.webp', width: 1100, height: 807, alt: '더 클라브 60 HIDDEN SPACE — 가구와 동선을 숨겨 공간의 일체감과 프라이버시를 극대화한 히든 인테리어' } },
          { label: 'WORK & STAY', image: { src: '/apt/theclav60/complex-stay.webp', width: 1100, height: 1263, alt: '더 클라브 60 WORK & STAY — 공간이 숨겨진 디테일로 일과 삶의 경계를 디자인한 공간의 미학' } },
          { label: '컨시어지', image: { src: '/apt/theclav60/complex-concierge.webp', width: 1100, height: 3468, alt: '더 클라브 60 컨시어지 서비스 — TFAG 호텔식 운영(예정), 발렛·하우스키핑·비서 서비스' } },
        ],
        note: '※ 상기 이미지는 소비자의 이해를 돕기 위한 것으로 실제와 차이가 있을 수 있으며, 호실 배치 및 시설 구성은 인 · 허가 과정에서 변경될 수 있습니다.',
      },
      unit: {
        eyebrow: 'UNIT PLAN',
        title: '타입안내',
        desc: '하나의 공간, 완벽히 분리된 두 개의 모드\n31㎡ · 51㎡ · 59㎡ · 84㎡ 5타입',
        tabColumnsMobile: 5,
        tabs: [
          unitTab('A 84㎡', 'a', '12실 · 완벽한 프라이버시를 지켜주는 레이아웃', '전용 84.24㎡ · 공급 105.28㎡ · 계약 145.37㎡ · 전용률 57.9%'),
          unitTab('B 51㎡', 'b', '12실 · 비즈니스의 성공과 휴식의 깊이가 남다른 완성', '전용 51.45㎡ · 공급 66.25㎡ · 계약 90.74㎡ · 전용률 56.7%'),
          unitTab('C 59㎡', 'c', '12실 · 일상의 몰입으로 아이디어를 주는 공간', '전용 59.82㎡ · 공급 77.15㎡ · 계약 105.64㎡ · 전용률 56.6%'),
          unitTab('D 84㎡', 'd', '12실 · 절제됨이 주는 완벽한 휴식과 집중의 공간 미학', '전용 84.91㎡ · 공급 106.37㎡ · 계약 146.78㎡ · 전용률 57.8%'),
          unitTab('E 31㎡', 'e', '12실 · 덜어낼수록 채워지는 몰입과 휴식', '전용 31.39㎡ · 공급 40.35㎡ · 계약 55.29㎡ · 전용률 56.8%'),
        ],
        // 공식 홈페이지 FLEXIBLE SPACE 인테리어 사진 — 평면 아래 별도 격자(사진 누르면 크게)
        gallery: {
          eyebrow: 'FLEXIBLE SPACE',
          title: '인테리어',
          desc: '사진을 누르면 크게 볼 수 있습니다',
          images: Array.from({ length: 12 }, (_, i) => {
            const n = String(i + 1).padStart(2, '0')
            return { src: `/apt/theclav60/gallery-${n}.webp`, width: 1100, height: 790, alt: `더 클라브 60 세대 인테리어 이미지 ${n}` }
          }),
        },
        note: '※ 평면 및 인테리어 이미지는 소비자의 이해를 돕기 위한 것으로 실제와 차이가 있을 수 있으며, 빌트인 가전 · 가구 사양은 타입별로 상이합니다.',
      },
      // 상담북 27~32쪽 공용 공간(지상 1층 · 지하 1~3층)
      community: {
        eyebrow: 'EXECUTIVE SOCIETY',
        title: '비즈니스와 휴식이 공존하는\n프라이빗 네트워크',
        desc: '비즈니스 미팅부터 휴식까지,\n성공한 리더의 일상에 품격 있는 경험을 완성합니다',
        items: [
          { name: '로비 & 웰컴 라운지 (1F)', desc: '프런트데스크와 회전문 방풍실을 갖춘 호텔식 로비' },
          { name: '브런치 카페 (1F)', desc: '회원 전용 카페에서 가볍게 샌드위치와 주스 한 잔' },
          { name: 'Executive Meeting Lounge (B1)', desc: '방음이 적용된 정숙한 프리미엄 회의실' },
          { name: '프라이빗 라운지 (B1)', desc: '최고를 위한 완벽한 휴식과 격조 높은 교류의 공간' },
          { name: '리저브 펍 (B1)', desc: '한 잔의 여운과 함께 비즈니스 이후의 시간을 완성하는 공간' },
          { name: '브리핑룸 · 미니시어터 (B2·B3)', desc: '미팅 브리핑, 소규모 강연이 가능한 다목적 공간' },
        ],
        plan: {
          src: '/apt/theclav60/community-plan.webp',
          alt: '더 클라브 60 EXECUTIVE SOCIETY — 비즈니스의 영리한 통찰과 완벽한 휴식이 공존하는 곳, Executive Meeting Lounge(회의실)',
          width: 1100,
          height: 1120,
        },
        note: '※ 공용 공간 CG는 소비자의 이해를 돕기 위해 제작된 것으로 실제와 다르며, 인 · 허가 과정에서 시설 구성 및 면적이 변경될 수 있습니다.',
      },
      contact: {
        bg: { src: '/apt/theclav60/night.webp' },
        sub: '홍보라운지 방문은 예약제로 운영됩니다.\n간단한 정보를 남겨주시면 방문 일정과 계약 혜택을 가장 빠르게 안내해 드립니다.',
        places: [
          { label: '홍보관', addr: '서울특별시 강남구 언주로 853' },
          { label: '사업지', addr: '서울특별시 영등포구 여의도동 14-23' },
        ],
        hours: '10:00 ~ 18:00 (방문 전 예약 권장)',
        form: {
          title: '방문예약 상담',
          desc: '연락처를 남겨주시면 담당자가 확인 후 순차적으로 연락드립니다.',
          serviceOptions: ['홍보관 방문예약', '원하는 시간 전화상담'],
          ageOptions: ['20대 이하', '30대', '40대', '50대', '60대 이상'],
          submitLabel: '방문예약 신청하기',
        },
      },
    },

    vipForm: {
      privacyText: `[개인정보 수집 및 이용에 관한 안내] 주식회사 더블루파트너스는 귀하의 개인정보를 소중하게 생각하며, 『개인정보보호법』 등 관련 법규를 철저히 준수하고 있습니다. 당사는 분양 정보 제공 및 방문 예약 서비스의 원활한 이행을 위하여 아래와 같이 개인정보를 수집 및 이용합니다.

1. 수집하는 개인정보의 항목 (필수) - 성명, 휴대전화번호, 관심 서비스, 방문/상담 희망일시, 연령대
2. 개인정보의 수집 및 이용 목적 - 홍보관 방문예약 접수 및 상담 일정 조율 - 분양 일정, 이벤트 등 관련 마케팅 및 광고 정보 제공 - 고객 문의에 대한 정확한 확인 및 응대
3. 개인정보의 보유 및 이용 기간 - 귀하의 개인정보는 수집 및 이용 목적이 달성된 후, 또는 당해 분양 완료 후 6개월 이내에 지체 없이 파기됩니다. 단, 관련 법령의 규정에 의하여 보존할 필요가 있는 경우, 당사는 관련 법령에서 정한 일정한 기간 동안 개인정보를 보관합니다. 또한 정보주체의 파기요청이 있을 시 즉각 파기 처리됩니다.
4. 동의 거부권 및 미동의 시 불이익 - 귀하는 위와 같은 개인정보 수집 및 이용에 대한 동의를 거부할 권리가 있습니다. 단, 필수 항목 수집에 동의하지 않으실 경우, 홍보관 방문 예약 및 원활한 상담, 정보 수신 등의 서비스 제공이 제한될 수 있습니다.`,
    },

    footer: {
      agencySlogan: '분양완판 전문가 그룹, (주) 더블루파트너스',
      companyLines: [
        { label: '홍보관', value: '서울특별시 강남구 언주로 853' },
        { label: '시행·신탁', value: '한국투자부동산신탁(주)' },
        { label: '시공', value: '대상건설(주)' },
        { label: '광고 운영·관리 대행사', value: '더블루파트너스', dividerBefore: true },
        { label: '전화번호', value: '1666-1755' },
        { label: '사업자등록번호', value: '789-81-03093' },
        { label: '이메일', value: 'contact@addup.kr' },
      ],
      disclaimers: [
        '※ 본 사이트에 사용된 CG 및 사진, 이미지, 일러스트 등은 소비자의 이해를 돕기 위해 제작된 것으로 실제와 다소 상이할 수 있습니다.',
        '※ 각종 개발계획, 교통시설 및 주변현황, 예정사항은 정부정책 및 관계기관의 사정, 사업주체의 진행 상황에 따라 변경 또는 취소될 수 있습니다.',
        '※ 운영사(TFAG)·호텔 회원권·바우처 등 서비스 및 프로모션은 협의 중인 사항을 포함하며, 동급 이상으로 대체되거나 타입별로 상이할 수 있습니다.',
        '※ 제작, 편집 과정상 오탈자 등의 오류가 있을 수 있으니, 계약 전 반드시 홍보관 관계자에게 문의하시기 바랍니다.',
      ],
    },
  },
}

// 타입안내 탭 한 칸 — 공식 홈페이지 타입 상세(1100×1138, 평면 + 3D)
function unitTab(label, file, where, area) {
  return {
    label,
    info: `${where}\n${area}`,
    image: { src: `/apt/theclav60/unit-${file}.webp`, alt: `${label} 타입(${where}) — ${area}`, width: 1100, height: 1138 },
  }
}

export default config
