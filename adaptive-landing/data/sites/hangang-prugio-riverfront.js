// 한강 푸르지오 리버프론트(아파트) — 2026-12-17 신규 현장.
// 화면: 향남역 그로브 스위첸과 같은 공식 홈페이지형 화면(signature.jeil → SignatureJeilOfficial)에
//   리버프론트 콘텐츠를 넣고 색은 홍보 사이트의 푸르지오 딥그린(#004F51) + 한강 블루(theme). 띠 인트로(bandIntro)는 쓰지 않음.
//   메인 비주얼 → (luxeBlocks) 패러다임(조감)·사업개요 → 단지설계 → PREMIUM 6 →
//   (luxeBlocks) 입지 → BRAND → 단지·세대안내(배치도 + 평면도 12타입 + 커뮤니티) → 방문예약.
//   계약 조건(offer)은 받은 자료가 없어 넣지 않음.
// 자료: 요청 때 받은 홍보 사이트(hangang-riverfront.com) — 사업개요·입지·프리미엄·단지설계·커뮤니티 문구와 이미지,
//   평면도(사이버 모델하우스 기본형 부분만 잘라 씀)·타입별 면적·세대수(getCyber.json, 합계 2,432세대).
//   로고: 홍보 사이트 헤더 RIVERFRONT 워드마크 + 푸르지오 심볼 SVG를 PNG로 만든 것.
//   사이트의 분양문의 번호(1877-9896)는 쓰지 않음.
// 이미지 화질(2026-12-17 요청): 배경은 홍보 사이트의 큰 원본(조감 영상 4000x2000 프레임, 서브 상단 배경 1920px,
//   조경 1851px)으로 교체. 프리미엄 카드는 880x480 — 교통·학군 2장만 원본(440px)이 작아 2배 보간.
// 대표번호 1668-4968, 상담 알림 010-5178-0565(2026-12-17 요청). 견본주택 주소는 자료에 없어 현장 주소만 표기.
const IMG = '/apt/hangang-prugio-riverfront'

const NOTE = 'ⓘ 상기 CG 및 이미지는 소비자의 이해를 돕기 위한 것으로 실제와 차이가 있을 수 있습니다.'

// 평면도 탭 — 홍보 사이트 평면정보(전용·공급면적 ㎡ / 세대수)
const unit = (type, area, supply, households, h) => ({
  label: type,
  info: `전용 ${area}㎡ · 공급 ${supply}㎡ · ${households}세대`,
  image: { src: `${IMG}/unit-${type.toLowerCase()}.webp`, width: 1200, height: h, alt: `${type} 타입 평면도` },
})

const config = {
  slug: 'hangang-prugio-riverfront',
  subdomain: '한강푸르지오리버프론트',
  projectName: '한강 푸르지오 리버프론트',
  metaTitle: '한강 푸르지오 리버프론트',
  shortName: '한강 푸르지오 리버프론트',
  telNumber: '1668-4968',
  ogImage: 'https://adaptive-landing-ochre.vercel.app/apt/hangang-prugio-riverfront/og.jpg', // 한강변 석양 투시도
  adminPhones: ['01051780565'],
  sheetId: '',
  sheetTab: '한강푸르지오리버프론트',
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
      // 푸르지오 딥그린(#004F51) + 한강 블루 포인트
      theme: { '--slate': '#004F51', '--ink': '#0A2B2D', '--leaf': '#7FA7C9' },
      scrollTarget: 'paradigm',
      copyBlock: '| APARTMENT |',
      // 진입 팝업(2026-12-17 요청) — 요청 때 받은 완성 이미지(동·호지정 선착순 계약중 + 핵심 조건 4가지, 1122x1402) 그대로.
      //   이미지를 누르면 방문예약 폼이 열림.
      popup: {
        delayMs: 1200,
        // 크게(2026-12-17 요청): PC는 화면 높이에 맞춰 최대 600px, 모바일은 좌우 여백 8px씩. 오늘 하루 보지 않기 없음
        width: 'min(600px, 70vh)',
        edge: 16,
        noToday: true,
        images: [
          { src: `${IMG}/popup-dongho-v2.webp`, width: 1122, height: 1402, alt: '한강 푸르지오 리버프론트 동·호지정 선착순 계약중 — 총 2,432세대, 일부 세대 한강 조망, 분양가상한제 적용 단지, 약 1,800평 대형광장 및 조경' },
        ],
      },
      // 헤더 왼쪽 — 푸르지오 심볼 + RIVER FRONT 한 줄 워드마크(625x72). 히어로 위 흰색, 스크롤 후 딥그린
      logo: {
        light: { src: `${IMG}/logo-line-white.png`, alt: '한강 푸르지오 리버프론트', width: 625, height: 72 },
        dark: { src: `${IMG}/logo-line.png`, alt: '한강 푸르지오 리버프론트', width: 625, height: 72 },
      },
      brandLogo: {
        alt: 'PRUGIO',
        white: `${IMG}/brand-symbol-white.png`,
        color: `${IMG}/brand-symbol.png`,
        footer: `${IMG}/logo-white.png`,
        footerWidth: 1142,
        footerHeight: 130,
      },
      nav: [
        { id: 'overview', label: '사업개요' },
        { id: 'complex-plan', label: '단지설계' },
        { id: 'premium', label: '프리미엄' },
        { id: 'location', label: '입지환경' },
        { id: 'brand', label: '브랜드' },
        { id: 'plans', label: '단지·세대안내' },
        { id: 'contact', label: '방문예약' },
      ],
      hero: {
        bg: `${IMG}/hero-bg.webp`,
        bgMobile: `${IMG}/hero-bg-mobile.webp`,
        // 4000x2000 조감 영상(main_visual_video_2) 프레임 — 단지가 가운데, 왼쪽 한강
        bgPosition: 'center 55%',
        alt: '한강 푸르지오 리버프론트 투시도',
        // 공식 홈페이지 메인 비주얼처럼 왼쪽 정렬: 필기체 Riverfront → 리드 → 굵은 타이틀 → 현장명
        align: 'left',
        script: { src: `${IMG}/hero-script.png`, alt: 'Riverfront', width: 944, height: 266 },
        lead: '김포의 시선을 바꿀 단 하나의 이름',
        title: '마침내 한강 앞에 서다',
        nameBold: '',
        nameLight: '한강 푸르지오 리버프론트',
        ringText: 'HANGANG PRUGIO RIVERFRONT · ',
        registerLabel: '관심고객등록',
        open: { words: ['GRAND', 'OPEN'] },
        note: NOTE,
      },
      complexPlan: {
        aerial: { src: `${IMG}/aerial-day.webp`, alt: '한강 푸르지오 리버프론트 조감도' },
        verticalEn: 'SIGNATURE LANDMARK',
        verticalKo: '한강 푸르지오 리버프론트 단지설계',
        titleBold: '한강 프리미엄 벨트의',
        titleLight: '시그니처 랜드마크',
        desc: '한강 조망을 고려한 주동 배치와 남향 위주 설계,\n약 5,950㎡ 대형 광장과 썬큰까지 담은 2,432세대 대단지입니다.',
        items: [
          { img: `${IMG}/perspective-day.webp`, width: 899, height: 525, alt: '한강 푸르지오 리버프론트 외관 투시도', en: 'LANDMARK DESIGN', name: '랜드마크 외관 디자인', desc: '한강의 물결을 따라 펼쳐지는 세련된 라인과\n수변 풍경과 어우러지는 감각적인 스카이라인' },
          { img: `${IMG}/perspective-sunset.webp`, width: 899, height: 525, alt: '한강변 투시도', en: 'RIVER VIEW', name: '한강 조망 주동 배치', desc: '대형 평형 구성 및 한강 조망을 고려한 주동 배치,\n풍부한 일조와 통풍의 남향 위주 설계' },
          { img: `${IMG}/landscape-plaza.webp`, width: 1200, height: 600, alt: '중앙광장 조경 투시도', en: 'CENTRAL PLAZA', name: '약 5,950㎡ 대형 광장', desc: '놀이와 휴게공간이 어우러진 커뮤니티 광장,\n바닥분수 광장 · 놀이숲 · 휴게정원' },
        ],
        note: NOTE,
      },
      luxeBlocks: {
        // luxe 색 변수 — 딥그린·한강 블루 톤
        palette: {
          '--navy': '#004F51',
          '--navy2': '#0C5E60',
          '--steel': '#3F6E78',
          '--sky': '#5F8DB5',
          '--skyLight': '#B9D0E4',
          '--ice': '#EDF3F7',
          '--mist': '#F6F9FA',
          '--champ': '#8BB0D3',
          '--deep': '#0A2B2D',
          '--deep-a': '#0F3537',
          '--deep-b': '#0C2F31',
          '--grad-a': '#3F6E78',
          '--grad-c': '#004F51',
          '--deep-rgb': '10, 43, 45',
          '--navy-rgb': '0, 79, 81',
          '--steel-rgb': '63, 110, 120',
          '--steel2-rgb': '12, 94, 96',
          '--sky-rgb': '95, 141, 181',
          '--skyLight-rgb': '185, 208, 228',
          '--ink-rgb': '6, 28, 30',
          '--pale-rgb': '228, 238, 246',
          '--tint-a': '#EDF3F7',
          '--tint-b': '#E4EEF6',
          '--tint-c': '#F8FAFB',
          '--tint-d': '#F2F6F7',
          '--tint-e': '#E6EEF0',
        },
        // 패러다임 — 조감도 전체 화면, 문구는 홍보 사이트 메인
        paradigm: {
          bg: { src: `${IMG}/sea-sunset.webp` },
          title: 'RIVERFRONT',
          script: 'of Hangang',
          lead: '김포가 기다린 한강,\n푸르지오가 완성할 프리미엄',
          desc: 'FAST TO SEOUL, FIRST TO THE HANGANG RIVER\n한강과 하늘이 맞닿은 풍경 위에\n도심의 편리함과 자연의 여유를 함께 누리는 프리미엄 라이프',
        },
        // 사업개요 — 홍보 사이트 사업개요
        overview: {
          bg: { src: `${IMG}/aerial-sunset.webp` },
          small: '경기도 김포시 고촌읍 향산리 588-45번지 일원\n공동주택 · 오피스텔',
          lead: '마침내 한강 앞에 서다\n2,432세대 압도적 대단지',
          word: 'RIVERFRONT',
          catch: '지하 4층 ~ 지상 38층 12개동\n공동주택 총 2,432세대',
          stats: [
            { label: '총 세대수', value: '2,432', unit: '세대' },
            { label: '타입', pre: '전용 84~180㎡', value: '12', unit: '개' },
            { label: '최고층', value: '38', unit: '층' },
            { label: '세대당 주차', value: '1.4', unit: '대' },
          ],
          specs: [
            { label: '현장명', value: '한강 푸르지오 리버프론트' },
            { label: '대지위치', value: '경기도 김포시 고촌읍 향산리 588-45번지 일원' },
            { label: '건축규모(공동주택)', value: '총 2,432세대 (지하 4층 ~ 지상 38층, 12개동)' },
            { label: '건축규모(오피스텔)', value: '총 250실 (지하 2층 ~ 지상 27층, 1개동)' },
            { label: '주택형(공동주택)', value: '전용 84㎡ / 106㎡ / 122㎡ / 180㎡ PH' },
            { label: '주택형(오피스텔)', value: '전용 84㎡ / 90㎡' },
          ],
          notice: '※ 금회 공급분은 공동주택에 한합니다. 상기 사업개요의 수치는 소비자의 이해를 돕기 위한 것으로 사업 진행 과정에서 변경될 수 있으니 계약 전 반드시 확인하시기 바랍니다.',
        },
        // PREMIUM 6 — 홍보 사이트 프리미엄, 향남역 그로브 스위첸과 같은 카드형(SignatureLuxeInsert premium)
        premium: {
          headBg: { src: `${IMG}/sea-blue.webp` },
          headTitle: 'RIVERFRONT\nPREMIUM',
          headSub: '한강 앞에서 완성되는 프리미엄 6',
          introTitle: '한강 · 교통 · 분양가 · 학군 · 미래가치,\n한강 푸르지오 리버프론트를 선택하는 이유',
          introLines: ['김포의 한강라인을 새롭게 바꿀 2,432세대 대단지, 푸르지오가 한강 앞의 새로운 기준을 엽니다.'],
          cards: [
            { num: '01', image: `${IMG}/premium-01.webp`, alt: '한강 수면 이미지', en: 'LANDMARK', title: '한강라인은 더 웅장하게', desc: '김포의 한강라인을 새롭게 바꿀 압도적 사이즈의 2,432세대 대단지 랜드마크' },
            { num: '02', image: `${IMG}/premium-02.webp`, alt: '도로 교통 이미지', en: 'TRAFFIC', title: '서울 접근은 더 신속하게', desc: '서울 5호선(예타 통과), 인천 2호선(계획)과 김포한강로(올림픽대로) · 48번 국도' },
            { num: '03', image: `${IMG}/premium-03.webp`, alt: '서재 인테리어 이미지', en: 'VALUE', title: '내 집 마련은 더 현명하게', desc: '분양가 상한제 적용으로 경제적 부담을 낮춘 분양가(입주 전 전매 가능)' },
            { num: '04', image: `${IMG}/premium-04.webp`, alt: '학생 이미지', en: 'EDUCATION', title: '안심 통학은 더 안전하게', desc: '단지 앞 유치원(계획), 초등학교(29년 예정), 중학교(계획)의 도보권 통학' },
            { num: '05', image: `${IMG}/premium-05.webp`, alt: '건축 디테일 이미지', en: 'FUTURE', title: '내일의 기대는 더 크게', desc: '한강시네폴리스 산업단지 개발과 메디컬캠퍼스 계획으로 더 눈부신 미래가치' },
            { num: '06', image: `${IMG}/premium-06.webp`, alt: '정원 산책로 이미지', en: 'HEALING', title: '힐링 라이프는 더 특별하게', desc: '단지 내 약 5,950㎡ 대형 광장과 실내 체육관을 갖춘 다채로운 커뮤니티' },
          ],
          note: '※ 세부사항은 추후 확정되는 입주자 모집공고문 및 견본주택에서 직접 확인하시기 바라며, 인허가 및 실제 시공 시 다르게 변경될 수 있습니다.',
        },
        // 입지 — 홍보 사이트 입지환경
        location: {
          band: { src: `${IMG}/garden-path.webp` },
          bandTop: 'GIMPO · GOCHON · HANGANG',
          bandWord: 'HANGANG',
          eyebrow: 'LOCATION',
          title: '서울을 더 빠르게,\n한강 조망은 눈앞에',
          desc: '서울 5호선(예타 통과) · 인천 2호선(계획) 교통망,\n탁 트인 한강 라인과 원스톱 학세권,\n산업단지 직주근접과 풍족한 생활 인프라',
          points: [
            { num: '01', category: 'SPEED', title: '더 빨라지는 서울', desc: '5호선(예타 통과), 인천2호선(계획), 김포한강로(올림픽대로), 48번국도가 잇는 쾌속 교통망' },
            { num: '02', category: 'ACCESS', title: '더 가까워지는 한강', desc: '탁 트인 한강 라인과 영구조망(일부 세대)으로 삶의 품격을 높이는 한강 라이프' },
            { num: '03', category: 'EDUCATION', title: '더 든든해지는 교육', desc: '단지 앞 유치원(계획), 초등학교(29년 예정), 중학교(계획)로 원스톱 학세권' },
            { num: '04', category: 'LIFESTYLE', title: '더 풍부해지는 생활', desc: '산업단지 직주근접과 이마트 트레이더스, 현대프리미엄아울렛 등 풍족한 인프라' },
          ],
          map: { src: `${IMG}/location-map.webp`, alt: '한강 푸르지오 리버프론트 광역 위치도 — 김포 고촌읍 한강변, 서울 5호선·인천2호선 연장(계획), 김포한강로, 48번 국도', width: 1200, height: 1084 },
          note: '※ 본 위치도는 소비자의 이해를 돕기 위해 제작된 것으로 실제와 다를 수 있습니다. 서울 5호선 김포·검단 연장: 예비타당성조사 통과(2026.3.10) / 미착공, 개통시기 미정. 인천2호선 연장: 예타 진행 중, 개통시기 미정. 각종 개발계획은 사업주체나 해당기관의 사정에 따라 변경·연기·취소될 수 있습니다.',
        },
      },
      brand: {
        bg: `${IMG}/brand-lawn.webp`,
        title: 'PRUGIO',
        lead: 'PRUGIO × HANGANG\nTHE NATURAL NOBILITY',
        since: 'BRAND STORY',
        slogan: '본연이 지니는 고귀함',
        desc: '견고한 기본에 더해진 세련된 편안함, 내 삶의 본연을 집에서 찾다\n사람과 자연이 함께하는 프리미엄 주거문화 공간, 푸르지오',
        // 브랜드 수치 — 같은 푸르지오 현장(sihwa-mtv-prugio-the-ocean)에 쓰던 값·출처 그대로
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
        desc: '12개동 총 2,432세대 · 전용 84~180㎡ 12개 타입\n실내체육관 · 골프클럽 · 피트니스 · 그리너리 스튜디오 · 그리너리 카페 커뮤니티',
        // 홍보 사이트 메뉴처럼 단지안내(배치도·동호수표·조경·커뮤니티) / 세대안내(평면 12타입)로 나눔
        groupStyle: 'card',
        groups: [
          {
            label: '단지안내',
            en: 'COMPLEX',
            desc: '12개동 총 2,432세대 · 약 5,950㎡ 중앙광장 · 그리너리 라운지 커뮤니티',
            tabCols: 5,
            tabColsMobile: 3,
            tabs: [
              { label: '단지배치도', info: '12개동 · 한강 조망 주동 배치 · 약 5,950㎡ 중앙광장', image: { src: `${IMG}/site-plan.webp`, width: 1800, height: 1595, alt: '한강 푸르지오 리버프론트 단지 배치도' } },
              { label: '동호수표', info: '101~112동 동·호수 및 타입 배치', image: { src: `${IMG}/dongho.webp`, width: 1200, height: 2393, alt: '한강 푸르지오 리버프론트 동호수표' } },
              { label: '단지조경', info: '중앙광장 · 바닥분수 광장 · 놀이숲 · 주민운동시설 · 휴게정원', image: { src: `${IMG}/landscape-plaza.webp`, width: 1200, height: 600, alt: '중앙광장 조경 투시도' } },
              { label: '커뮤니티 Ⅰ', info: 'B1F · B2F SPORTS ZONE — 실내체육관 · GX룸 · 필라테스 · 피트니스 · 골프클럽 · 사우나', image: { src: `${IMG}/community-1.webp`, width: 1797, height: 923, alt: '그리너리 라운지 SPORTS ZONE 배치도' } },
              { label: '커뮤니티 Ⅱ', info: '1F CULTURE & EDU ZONE — 그리너리 카페 · 키즈클럽 · 시네마룸 · 그리너리 스튜디오 · 독서실 · 게스트하우스', image: { src: `${IMG}/community-2.webp`, width: 1799, height: 1029, alt: '그리너리 라운지 CULTURE & EDU ZONE 배치도' } },
            ],
          },
          {
            label: '세대안내',
            en: 'UNIT PLAN',
            desc: '전용 84~180㎡ 12개 타입 · 기본형 평면',
            tabCols: 6,
            tabColsMobile: 4,
            tabs: [
              unit('84A', '84.7402', '113.0210', 888, 776),
              unit('84B', '84.5605', '113.2751', 68, 668),
              unit('84C', '84.9219', '112.5506', 537, 599),
              unit('84D', '84.8168', '113.9384', 148, 690),
              unit('84E', '84.7060', '112.9669', 98, 666),
              unit('84F', '84.9001', '112.6296', 36, 634),
              unit('106A', '106.8713', '141.6004', 288, 761),
              unit('106B', '106.9778', '141.5485', 144, 880),
              unit('122', '122.7490', '163.0800', 216, 793),
              unit('180A', '180.2607', '237.3821', 4, 623),
              unit('180B', '180.9387', '238.7052', 2, 746),
              unit('180C', '180.9315', '237.6252', 3, 938),
            ],
          },
        ],
        note: '※ 상기 평면도·배치도·커뮤니티 이미지는 소비자의 이해를 돕기 위한 것으로 실제와 차이가 있을 수 있으니 반드시 현장에서 확인하시기 바랍니다.',
      },
      contact: {
        bg: `${IMG}/aerial-sunset-2.webp`,
        title: '한강 푸르지오 리버프론트 방문예약',
        sub: '모델하우스 방문은 예약제로 운영됩니다.\n간단한 정보를 남겨주시면 가장 빠르게 안내해 드립니다.',
        scale: '지하 4층 ~ 지상 38층 · 12개동 2,432세대',
        places: [
          { label: '현장', addr: '경기도 김포시 고촌읍 향산리 588-45번지 일원' },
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
        { label: '현장', value: '경기도 김포시 고촌읍 향산리 588-45번지 일원' },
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
