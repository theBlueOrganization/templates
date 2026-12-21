// 남성역 헤르니티(2026-12-18 재오픈) — 기존 slug namseong-hernity는 '남성역 헤머튼'(남성역헤머튼.addupapt.kr)으로 바뀌어 그대로 유지하고,
//   이 현장은 현장명 변경 직전(2d7faba^)의 헤르니티 문구·이미지를 새 slug로 복원한 것. 시트 탭은 헤머튼이 쓰는 '남성역헤르니티'와 겹치지 않게 '남성역헤르니티2'.
// 화면(2026-12-18 요청): 한강 푸르지오 리버프론트와 같은 공식 홈페이지형 화면(signature.jeil → SignatureJeilOfficial).
//   메인 비주얼 → (luxeBlocks) 패러다임·사업개요 → 단지설계 → PREMIUM 6 → (luxeBlocks) 입지 → 단지·세대안내 → 방문예약.
//   시공 브랜드가 없는 지역주택조합이라 BRAND 섹션·헤더 시공사 마크는 쓰지 않음. 예전 원형 인트로·방문예약 진입 팝업도 이 화면엔 없음.
// 사업 내용: 서울특별시 동작구 솔밭로 98(사업지). 지하 4층~지상 최고 37층 7개 동(101~107동), 총 1,210세대(59·84·106㎡).
//   지역주택조합 조합원 모집 사업(「주택법 시행규칙」 제11조의5 조합원 모집 광고 고지 필수 — 푸터 disclaimers).
// 출처(2026-11-10): 참고 홈페이지(https://ledgold.co.kr/) 사업개요·입지·프리미엄 6·커뮤니티 문구,
//   참고 페이지(https://www.bunyangtop.kr/namseong-hernity_main) 평면(59A·84A·106A, 타입별 세대수)·위치도·커뮤니티·인테리어,
//   사용자 제공 CG(광역 조감도·투시도·조감도·단지배치도·드랍존·메인광장·보행통로·상가). 로고는 'HERNITY / 남성역 헤르니티' 텍스트 워드마크.
// 2026-12-21: 세대안내(5개 타입 84B·84C 추가)·커뮤니티(7종 면적)를 교육자료 PDF
//   (카톡 받은 파일 '260911_남성역 헤르니티 지역주택조합 교육자료_최종_납부조건변경') 8·46~57쪽 기준으로 교체.
// 대표번호 1522-6440, 상담 접수 알림 010-2499-4200 — 2026-11-10 사용자 전달값.
const IMG = '/apt/namseong-hernity-2'

const NOTE = 'ⓘ 상기 CG 및 이미지는 소비자의 이해를 돕기 위한 것으로 실제와 차이가 있을 수 있습니다.'

// 단지·세대안내 탭 한 칸
const tab = (label, info, file, width, height, alt, extra) => ({
  label,
  info,
  image: { src: `${IMG}/${file}.webp`, width, height, alt },
  ...extra,
})

const config = {
  slug: 'namseong-hernity-2',
  // 남성역헤르니티.addupapt.kr → /apt/namseong-hernity-2 (middleware.js)
  subdomain: '남성역헤르니티',
  projectName: '남성역 헤르니티',
  metaTitle: '남성역 헤르니티',
  shortName: '남성역 헤르니티',
  telNumber: '1522-6440',
  ogImage: 'https://adaptive-landing-ochre.vercel.app/apt/namseong-hernity-2/og.jpg',
  // 상담신청 알림 수신번호
  adminPhones: ['01024994200'],
  sheetId: '',
  sheetTab: '남성역헤르니티2',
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
    jeil: {
      // CG 외관 톤 — 슬레이트 블루 #3c5370 · 딥네이비 #1d2b3f · 샴페인 골드 #a8895a
      theme: { '--slate': '#3c5370', '--ink': '#1d2b3f', '--leaf': '#a8895a' },
      scrollTarget: 'paradigm',
      copyBlock: '| HERNITY |',
      // 로고가 'HERNITY / 남성역 헤르니티' 두 줄 워드마크(1252x308)라 기본(18·24px)보다 크게
      logoHeight: { mobile: 30, pc: 40 },
      // PC 헤더 메뉴 가운데 정렬(2026-12-21 요청)
      navCenter: true,
      logo: {
        light: { src: `${IMG}/logo-white.png`, alt: '남성역 헤르니티', width: 1252, height: 308 },
        dark: { src: `${IMG}/logo-navy.png`, alt: '남성역 헤르니티', width: 1252, height: 308 },
      },
      // 시공사 마크 없음(white/color 생략) — 푸터 로고만
      brandLogo: {
        alt: '남성역 헤르니티',
        footer: `${IMG}/logo-white.png`,
        footerWidth: 1252,
        footerHeight: 308,
      },
      nav: [
        { id: 'overview', label: '사업개요' },
        { id: 'complex-plan', label: '단지설계' },
        { id: 'premium', label: '프리미엄' },
        { id: 'location', label: '입지환경' },
        { id: 'plans', label: '단지·세대안내' },
        { id: 'contact', label: '방문예약' },
      ],
      hero: {
        bg: `${IMG}/hero.webp`,
        bgMobile: `${IMG}/hero-m.webp`,
        alt: '남성역 헤르니티 투시도',
        align: 'left',
        lead: '7호선 남성역 1,210세대 대단지',
        title: '강남생활권 랜드마크',
        nameBold: '',
        nameLight: '남성역 헤르니티',
        ringText: 'NAMSEONG HERNITY · VISIT RESERVATION · ',
        registerLabel: '관심고객등록',
        open: { words: ['선착순', '모집중'] },
        note: NOTE,
      },
      complexPlan: {
        aerial: { src: `${IMG}/complex-bird.webp`, alt: '남성역 헤르니티 조감도' },
        verticalEn: 'NEW LANDMARK',
        verticalKo: '남성역 헤르니티 단지설계',
        titleBold: '자연과 도심의',
        titleLight: '완벽한 조화',
        desc: '최고 37층, 남향 위주 배치와 넓은 통경축,\n메인 광장과 공공 보행 통로까지 담은 1,210세대 대단지입니다.',
        items: [
          { img: `${IMG}/complex-plaza.webp`, width: 1600, height: 1010, alt: '메인광장 투시도 — 수경시설·데크 광장과 어린이놀이터', en: 'MAIN PLAZA', name: '메인광장', desc: '수경시설과 데크 광장, 어린이놀이터가\n어우러진 단지 중심의 휴식 공간' },
          { img: `${IMG}/complex-walk.webp`, width: 1600, height: 1010, alt: '공공 보행통로 투시도', en: 'GREEN WALK', name: '공공 보행통로', desc: '단지를 가로지르는 녹음 가득한\n보행 통로와 산책 동선' },
          { img: `${IMG}/complex-drop.webp`, width: 1600, height: 1010, alt: '드롭존·맘스테이션 투시도 — 차량 동선과 보행로를 분리한 안전한 등하원', en: 'SAFE ZONE', name: '드롭존 · 맘스테이션', desc: '차량 동선과 보행로를 분리한\n안전한 등하원 공간' },
        ],
        note: NOTE,
      },
      luxeBlocks: {
        // luxe 색 변수 — 슬레이트 블루·딥네이비·샴페인 골드 톤
        palette: {
          '--navy': '#3c5370',
          '--navy2': '#4a6383',
          '--steel': '#5a6f8a',
          '--sky': '#7f93ad',
          '--skyLight': '#c9d3e0',
          '--ice': '#eef1f5',
          '--mist': '#f6f7f9',
          '--champ': '#a8895a',
          '--deep': '#1d2b3f',
          '--deep-a': '#233349',
          '--deep-b': '#1a2738',
          '--grad-a': '#4a6383',
          '--grad-c': '#2c3f57',
          '--deep-rgb': '29, 43, 63',
          '--navy-rgb': '60, 83, 112',
          '--steel-rgb': '90, 111, 138',
          '--steel2-rgb': '74, 99, 131',
          '--sky-rgb': '127, 147, 173',
          '--skyLight-rgb': '201, 211, 224',
          '--ink-rgb': '17, 26, 40',
          '--pale-rgb': '232, 236, 242',
          '--tint-a': '#eef1f5',
          '--tint-b': '#e8ecf2',
          '--tint-c': '#f8f9fb',
          '--tint-d': '#f2f4f7',
          '--tint-e': '#e6eaf0',
        },
        // 패러다임 — 광역 조감도(한강·남산 방향) 전체 화면, 문구는 참고 홈페이지 메인 카피
        paradigm: {
          bg: { src: `${IMG}/complex-aerial2.webp` },
          title: 'HERNITY',
          script: 'of Namseong',
          lead: '자연과 도심의 완벽한 조화',
          desc: '7호선 남성역 1,210세대 대단지, 그 중심에 당신을 초대합니다\n일상의 여유에 삶의 품격을 더하는\n강남생활권 핵심입지의 새로운 랜드마크',
        },
        // 사업개요 — 참고 홈페이지 사업개요
        overview: {
          bg: { src: `${IMG}/overview-photo.webp` },
          small: '서울특별시 동작구 솔밭로 98\n지역주택조합 공동주택',
          lead: '7호선 남성역 초역세권\n1,210세대 대단지',
          word: 'HERNITY',
          catch: '지하 4층 ~ 지상 최고 37층 7개 동\n총 1,210세대',
          stats: [
            { label: '총 세대수', value: '1,210', unit: '세대' },
            { label: '주택형', pre: '59 · 84 · 106㎡', value: '5', unit: '개 타입' },
            { label: '최고층', value: '37', unit: '층' },
            { label: '세대당 주차', value: '1.34', unit: '대' },
          ],
          specs: [
            { label: '단지명', value: '남성역 헤르니티' },
            { label: '대지위치', value: '서울특별시 동작구 솔밭로 98' },
            { label: '건축규모', value: '지하 4층 ~ 지상 최고 37층, 7개 동' },
            { label: '세대수', value: '총 1,210세대' },
            { label: '주택형', value: '59A 502세대 · 84A 198세대 · 84B 262세대\n84C 206세대 · 106 42세대' },
            { label: '타입별 가격대', value: '59㎡ 7억대 · 84㎡ 8억대 · 106㎡ 10억대' },
            { label: '사업 진행', value: '지구단위계획 완료(2024년 12월)\n교통영향평가 완료(2025년 12월)' },
            { label: '대지/연면적', value: '31,856.80㎡ / 199,162.94㎡' },
            { label: '주차대수', value: '1,616대 (세대당 약 1.34대)' },
          ],
          notice: '※ 상기 사업개요의 계획상 수치는 인·허가 과정에서 변경될 수 있습니다.',
        },
        // PREMIUM 6 — 참고 홈페이지 '헤르니티가 선보이는 프리미엄 6', 리버프론트와 같은 카드형(SignatureLuxeInsert premium)
        premium: {
          headBg: { src: `${IMG}/premium-split.webp` },
          headTitle: 'HERNITY\nPREMIUM',
          headSub: '헤르니티가 선보이는 프리미엄 6',
          introTitle: '교통 · 자연 · 생활 · 교육 · 커뮤니티,\n남성역 헤르니티를 선택하는 이유',
          introLines: ['7호선 남성역 초역세권 1,210세대 대단지, 강남생활권 핵심입지의 새로운 랜드마크입니다.'],
          cards: [
            { num: '01', image: `${IMG}/premium-01.webp`, alt: '남성역·이수역·사당역 주변 광역 조감도', en: 'TRAFFIC', title: '서울 전역을 잇는 교통망', desc: '도보 4분 남성역 초역세권에 서리풀터널·강남순환도시고속도로, GTX-D 노선 사업·사당복합환승센터 조성 추진' },
            { num: '02', image: `${IMG}/premium-02.webp`, alt: '단지 옆 녹지 조감도', en: 'NATURE', title: '까치산공원 공세권', desc: '까치산공원 바로 앞, 총 144만㎡ 국립서울현충원 인접, 반포한강공원·관악산까지 차량 10분대' },
            { num: '03', image: `${IMG}/premium-03.webp`, alt: '단지 내 상가 투시도', en: 'LIFE', title: '풍부한 생활 인프라', desc: '약 1,898평 단지 내 근린생활시설과 이수역 이마트·메가박스, 사당·서초·강남 생활권을 가깝게' },
            { num: '04', image: `${IMG}/premium-04.webp`, alt: '드롭존·맘스테이션 투시도', en: 'EDUCATION', title: '안심 교육 환경', desc: '도보 3분 행림초(배정 예상), 사당중·동작고 인접, 드롭존·맘스테이션으로 안전한 등하원' },
            { num: '05', image: `${IMG}/premium-05.webp`, alt: '남성역 헤르니티 조감도', en: 'LANDMARK', title: '1,210세대 대단지', desc: '최고 37층, 남향 위주 배치와 넓은 통경축, 메인 광장과 공공 보행 통로' },
            { num: '06', image: `${IMG}/premium-06.webp`, alt: '메인광장·어린이놀이터 투시도', en: 'COMMUNITY', title: '품격 있는 커뮤니티', desc: '피트니스·사우나·골프연습장·카페테리아, 작은도서관·경로당·어린이집·돌봄센터' },
          ],
          note: '※ 상기 이미지는 소비자의 이해를 돕기 위한 것으로 실제와 차이가 있을 수 있으며, 인·허가 과정 및 실제 시공 시 변경될 수 있습니다.',
        },
        // 입지 — 참고 홈페이지 FAST TRAFFIC / SMART EDU / CONVENIENT LIFE / REFRESHING NATURE
        location: {
          band: { src: `${IMG}/location-map.webp` },
          bandTop: 'DONGJAK · SADANG · NAMSEONG',
          bandWord: 'NAMSEONG',
          eyebrow: 'LOCATION',
          title: '강남은 가깝게,\n자연은 완벽하게',
          desc: '7호선 남성역 초역세권에 이수역 4·7호선 더블 역세권,\n서리풀터널로 서초·강남까지 빠르게 연결되는\n준강남 입지',
          points: [
            { num: '01', category: 'TRAFFIC', title: '7호선 남성역 초역세권', desc: '남성역 도보 4분, 이수역 4·7호선 더블 역세권, 서리풀터널로 서초 직통' },
            { num: '02', category: 'EDUCATION', title: '행림초 도보 통학', desc: '도보 3분 행림초(배정 예상)·병설유치원, 사당중·동작고 인접, 중앙대·숭실대·총신대' },
            { num: '03', category: 'LIFESTYLE', title: '이수~사당 생활권', desc: '이수역 이마트·메가박스 등 이수역~사당역 상권과 단지 내 근린생활시설' },
            { num: '04', category: 'NATURE', title: '까치산공원 공세권', desc: '까치산공원 바로 앞, 국립서울현충원 인접, 반포한강공원·관악산 차량 10분대' },
          ],
          map: { src: `${IMG}/location-map2.webp`, alt: '남성역 헤르니티 위치도 — 7호선 남성역·이수역·사당역·내방역, 까치산공원, 행림초, 국립서울현충원, 서리풀터널, 남부순환로, GTX-D(예정), 서부선(예정), 사당·이수 지구단위계획구역', width: 1400, height: 1074 },
          note: '※ 지역도는 소비자의 이해를 돕기 위한 것으로 실제와 차이가 있으며, 노선 및 시설의 예정·계획 표기는 관계기관 계획에 따라 변경될 수 있습니다. 학교 배정 관련 사항은 해당 교육청의 결정사항으로 당사와 무관합니다.',
        },
      },
      plans: {
        eyebrow: 'UNIT PLAN',
        title: '단지 · 세대안내',
        desc: '7개 동 총 1,210세대 · 59A · 84A · 84B · 84C · 106\n피트니스·사우나 · 골프연습장 · 경로당 · 작은도서관 · 카페테리아 · 어린이집 · 돌봄센터',
        groupStyle: 'card',
        groups: [
          {
            label: '단지안내',
            en: 'COMPLEX',
            desc: '101~107동 · 중앙광장 · 근린생활시설 · 프리미엄 커뮤니티',
            tabCols: 4,
            tabColsMobile: 4,
            tabs: [
              tab('단지배치도', '101~107동 · 중앙광장 · 어린이놀이터 · 주민운동시설 · 근린생활시설', 'complex-siteplan', 1600, 1133, '남성역 헤르니티 단지배치도 — 101~107동, 중앙광장, 어린이놀이터, 주민운동시설, 작은도서관, 카페테리아, 어린이집, 근린생활시설'),
              tab('조감도', '남향 위주 배치와 넓은 통경축', 'complex-bird', 1600, 1133, '남성역 헤르니티 조감도'),
              tab('투시도', '최고 37층 7개 동 스카이라인', 'complex-street', 1600, 1133, '남성역 헤르니티 투시도'),
              tab('광역 조감도', '한강·남산 방향 광역 조감도', 'complex-aerial2', 1600, 800, '남성역 헤르니티 광역 조감도 — 한강·남산 방향'),
              tab('메인광장', '수경시설 · 데크 광장 · 어린이놀이터', 'complex-plaza', 1600, 1010, '메인광장 투시도 — 수경시설·데크 광장과 어린이놀이터'),
              tab('단지 내 상가', '약 1,898평 근린생활시설', 'complex-retail', 1600, 1010, '단지 내 상가(근린생활시설) 투시도'),
              // 교육자료 PDF 46~52쪽 커뮤니티 7종(면적은 근사치)
              tab('커뮤니티', '피트니스·사우나 · 골프연습장 · 경로당 · 작은도서관 · 카페테리아 · 어린이집 · 돌봄센터', 'complex-community', 1300, 4874, '커뮤니티 — 피트니스 약 720.16㎡·사우나 약 392.95㎡, 골프연습장 약 947.19㎡, 경로당 약 595.61㎡, 작은도서관 약 272.78㎡, 카페테리아 약 139.72㎡, 어린이집 약 589.41㎡, 돌봄센터 약 125.66㎡', { narrow: true }),
              tab('인테리어', '거실 · 주방 · 침실 · 서재 · 화장실 · 드레스룸', 'complex-interior', 1200, 3580, '인테리어 이미지 — 거실, 주방, 침실1, 침실2, 서재, 화장실, 드레스룸', { narrow: true }),
            ],
          },
          {
            label: '세대안내',
            en: 'UNIT PLAN',
            desc: '59A · 84A · 84B · 84C · 106 기본형 평면',
            // 교육자료 PDF 55~57쪽 평면도(타입별 면적표·3D·평면) — 2026-12-21 교체
            tabCols: 5,
            tabColsMobile: 3,
            tabs: [
              tab('59A', '전용 59.99㎡ · 공급 85.05㎡ · 502세대', 'unit-59a', 1140, 1140, '59A 타입 평면 — 전용 59.99㎡, 공급 85.05㎡, 계약 127.39㎡, 502세대'),
              tab('84A', '전용 84.98㎡ · 공급 119.19㎡ · 198세대', 'unit-84a', 1160, 1140, '84A 타입 평면 — 전용 84.98㎡, 공급 119.19㎡, 계약 179.17㎡, 198세대'),
              tab('84B', '전용 84.98㎡ · 공급 119.23㎡ · 262세대', 'unit-84b', 1140, 1140, '84B 타입 평면 — 전용 84.98㎡, 공급 119.23㎡, 계약 179.22㎡, 262세대'),
              tab('84C', '전용 84.98㎡ · 공급 119.09㎡ · 206세대', 'unit-84c', 1160, 1140, '84C 타입 평면 — 전용 84.98㎡, 공급 119.09㎡, 계약 179.07㎡, 206세대'),
              tab('106', '전용 106.91㎡ · 공급 149.63㎡ · 42세대', 'unit-106', 1400, 1010, '106 타입 평면 — 전용 106.91㎡, 공급 149.63㎡, 계약 225.09㎡, 42세대'),
            ],
          },
        ],
        note: '※ 상기 평면도·배치도·커뮤니티 이미지는 소비자의 이해를 돕기 위한 것으로 실제와 차이가 있을 수 있으며, 인·허가 과정 및 실제 시공 시 변경될 수 있습니다.',
      },
      contact: {
        bg: `${IMG}/complex-street.webp`,
        title: '남성역 헤르니티 방문예약',
        sub: '홍보관은 예약제로 운영됩니다.\n간단한 정보를 남겨주시면 방문 예약과 상담 일정을 가장 빠르게 안내해 드립니다.',
        scale: '지하 4층 ~ 지상 최고 37층 · 7개 동 1,210세대',
        places: [
          { label: '사업지', addr: '서울특별시 동작구 솔밭로 98' },
        ],
        hours: '10:00 ~ 18:00 (주말 동일)',
        form: {
          title: '방문예약상담',
          desc: '방문 희망일과 시간을 남겨주시면 확인 후 연락드립니다.',
          serviceOptions: ['홍보관 방문예약', '원하는시간 전화예약'],
          ageOptions: ['20대 이하', '30대', '40대', '50대', '60대 이상'],
          submitLabel: '방문예약상담 신청',
        },
      },
    },

    vipForm: {
      privacyText: `[개인정보 수집 및 이용에 관한 안내] 주식회사 더블루파트너스는 귀하의 개인정보를 소중하게 생각하며, 『개인정보보호법』 등 관련 법규를 철저히 준수하고 있습니다. 당사는 분양 정보 제공 및 방문 예약 서비스의 원활한 이행을 위하여 아래와 같이 개인정보를 수집 및 이용합니다.

1. 수집하는 개인정보의 항목 (필수) - 성명, 휴대전화번호, 관심 서비스, 방문/상담 희망일시, 연령대
2. 개인정보의 수집 및 이용 목적 - 홍보관 방문예약 접수 및 상담 일정 조율 - 사업 일정, 조합원 모집 안내, 이벤트 등 관련 마케팅 및 광고 정보 제공 - 고객 문의에 대한 정확한 확인 및 응대
3. 개인정보의 보유 및 이용 기간 - 귀하의 개인정보는 수집 및 이용 목적이 달성된 후, 또는 당해 사업 완료 후 6개월 이내에 지체 없이 파기됩니다. 단, 관련 법령의 규정에 의하여 보존할 필요가 있는 경우, 당사는 관련 법령에서 정한 일정한 기간 동안 개인정보를 보관합니다. 또한 정보주체의 파기요청이 있을 시 즉각 파기 처리됩니다.
4. 동의 거부권 및 미동의 시 불이익 - 귀하는 위와 같은 개인정보 수집 및 이용에 대한 동의를 거부할 권리가 있습니다. 단, 필수 항목 수집에 동의하지 않으실 경우, 홍보관 방문 예약 및 원활한 상담, 정보 수신 등의 서비스 제공이 제한될 수 있습니다.`,
    },

    footer: {
      agencySlogan: '분양완판 전문가 그룹, (주) 더블루파트너스',
      companyLines: [
        { label: '현장', value: '서울특별시 동작구 솔밭로 98' },
        { label: '광고 운영·관리 대행사', value: '더블루파트너스', dividerBefore: true },
        { label: '전화번호', value: '1666-1755' },
        { label: '사업자등록번호', value: '789-81-03093' },
        { label: '이메일', value: 'contact@addup.kr' },
      ],
      disclaimers: [
        '※ 본 광고는 「주택법 시행규칙」 제11조의5(조합원 모집 광고 등에 관한 준수사항)에 의거한 지역주택조합의 조합원 모집을 위한 광고입니다.',
        '※ 본 사이트에 사용된 CG 및 일러스트, 이미지 등은 소비자의 이해를 돕기 위해 제작된 것으로 실제와 다를 수 있으며, 계획안 이미지는 확정된 계획이 아닙니다.',
        '※ 본 자료에 표현된 현황, 개발계획, 예정사항 등은 관계기관의 사정 및 인·허가 과정에 따라 지연, 변경 또는 취소될 수 있습니다.',
        '※ 제작, 편집 과정상 오탈자 등의 오류가 있을 수 있으니, 계약 전 반드시 홍보관 관계자에게 문의하시기 바랍니다.',
      ],
    },
  },
}

export default config
