// 아크메르 동탄 (ACMER DONGTAN) 단지마커용 PC·MO 페이지 — 경기도 화성시 동탄구 반송동 95, 99번지.
// 최고 49층, 총 1,808세대(95번지 812세대 · 99번지 996세대), 시공 ㈜포스코이앤씨.
// mobile-scroll 아크메르 동탄(acmer-dongtan, 아크메르동탄.addupapt.kr · 대표번호 1688-3224)과 같은 내용·이미지를
// 공식 홈페이지형 luxe 템플릿(SignatureLuxeOfficial)으로 구성. 로고는 텍스트형으로 새로 제작.
// 대표번호 1555-0913(단지마커용) · 상담 접수 알림 010-3266-2158(기존 아크메르 동탄과 동일) — 2026-12-09 사용자 요청.
const IMG = '/apt/acmer-dongtan-2'

const config = {
  slug: 'acmer-dongtan-2',
  // 아크메르동탄-2.addupapt.kr → /apt/acmer-dongtan-2 (mobile-scroll middleware.js)
  subdomain: '아크메르동탄-2',
  projectName: '아크메르동탄-2',
  shareTitle: '아크메르 동탄 - 동탄 하이퍼엔드 랜드마크의 탄생',
  telNumber: '1555-0913',
  ogImage: `https://adaptive-landing-ochre.vercel.app${IMG}/og.jpg`,
  // 상담신청 알림 수신번호
  adminPhones: ['01032662158'],
  sheetId: '',
  sheetTab: '아크메르동탄-2',
  showUtmInSms: true,
  // 상담 접수 알림을 카카오 알림톡으로 발송(실패 시 SMS 자동 폴백)
  kakao: true,
  kakaoTemplateId: 'KA01TP260622093537285QA4EPtdxJyI',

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
    luxe: {
      // 아크메르 로고 네이비 #13213c · 골드 #c9a46a
      palette: {
        '--navy': '#13213c',
        '--navy2': '#1c2d4f',
        '--steel': '#3a4a68',
        '--sky': '#c9a46a',
        '--skyLight': '#f0cf8e',
        '--ice': '#f3efe6',
        '--mist': '#f8f6f1',
        '--champ': '#c9a46a',
        '--deep': '#0b1424',
        '--deep-a': '#16233d',
        '--deep-b': '#0f1a2e',
        '--grad-a': '#3a4a68',
        '--grad-c': '#13213c',
        '--deep-rgb': '11, 20, 36',
        '--navy-rgb': '19, 33, 60',
        '--steel-rgb': '58, 74, 104',
        '--steel2-rgb': '28, 45, 79',
        '--sky-rgb': '201, 164, 106',
        '--skyLight-rgb': '240, 207, 142',
        '--ink-rgb': '10, 16, 28',
        '--pale-rgb': '233, 226, 212',
        '--tint-a': '#f3efe6',
        '--tint-b': '#e9e2d4',
        '--tint-c': '#faf8f4',
        '--tint-d': '#f4f1eb',
        '--tint-e': '#e9e9e9',
      },
      logo: {
        light: { src: `${IMG}/logo-white.png`, alt: 'ACMER 아크메르 동탄', width: 900, height: 279 },
        dark: { src: `${IMG}/logo-dark.png`, alt: 'ACMER 아크메르 동탄', width: 900, height: 279 },
      },
      nav: [
        { id: 'overview', label: '사업개요' },
        { id: 'location', label: '입지환경' },
        { id: 'lifestyle', label: '특화설계' },
        { id: 'premium', label: '프리미엄' },
        { id: 'complex', label: '단지배치' },
        { id: 'unit', label: '평면도' },
        { id: 'community', label: '커뮤니티' },
        { id: 'contact', label: '방문예약' },
      ],
      hero: {
        bg: { src: `${IMG}/hero.webp`, alt: '아크메르 동탄 야경 투시도' },
        bgMobile: { src: `${IMG}/hero-m.webp`, alt: '아크메르 동탄 대표 투시도' },
        mobileFitBar: true,
        eyebrow: 'ACMER DONGTAN · POSCO E&C',
        titleLight: '동탄 하이퍼엔드',
        titleStrong: '랜드마크의 탄생',
        name: '아크메르 동탄',
        badge: '1차 계약금 1천만원 · 선착순 동호수 지정',
        ringText: 'ACMER · DONGTAN · HYPER END · ',
        circleInfo: ['1,808세대', '최고 49층'],
      },
      concept: {
        image: { src: `${IMG}/logo-dark.png`, alt: 'ACMER 아크메르 동탄', width: 900, height: 279 },
        title: '포스코이앤씨가 선보이는 동탄의 새 기준',
        acronym: [['H', 'YPER-END'], ['L', 'ANDMARK'], ['D', 'ONGTAN']],
        desc: '최고 49층 · 총 1,808세대\n동탄 센트럴파크와 반석산을 품은 자리에\n하이퍼엔드 랜드마크가 들어섭니다.',
      },
      paradigm: {
        bg: { src: `${IMG}/premium-04.webp` },
        title: 'ACMER',
        script: 'of Dongtan',
        lead: '동탄의 스카이라인을\n새로 쓰는 랜드마크',
        desc: '최고 49층 1,808세대 · 자나이나 미레이로 디자인 외관\n아크메르 동탄 95 · 아크메르 동탄 99',
      },
      overview: {
        bg: { src: `${IMG}/overview-bg.webp` },
        small: '경기도 화성시 동탄구 반송동\n아크메르 동탄 95 · 아크메르 동탄 99',
        lead: '동탄 하이퍼엔드\n랜드마크의 탄생',
        word: 'ACMER',
        catch: '최고 49층\n총 1,808세대 · 17개 타입',
        stats: [
          { label: '총 세대수', value: '1,808', unit: '세대' },
          { label: '건축규모', pre: '최고', value: '49', unit: '층' },
          { label: '주택형', value: '17', unit: '타입' },
          { label: '단지 구성', value: '2', unit: '개 단지' },
        ],
        specs: [
          { label: '단지명', value: '아크메르 동탄 95 · 아크메르 동탄 99' },
          { label: '대지위치', value: '경기도 화성시 동탄구 반송동 95, 99번지' },
          { label: '세대수', value: '총 1,808세대 (95번지 812세대 · 99번지 996세대)' },
          { label: '건축규모', value: '최고 49층' },
          { label: '주택형(95)', value: '84C·F / 116A·B / 128A / 129B / PH184B / PH188A' },
          { label: '주택형(99)', value: '84A·B·C·D·E / 99A / PH148E / PH158D / PH162C' },
          { label: '시공', value: '㈜포스코이앤씨' },
        ],
        notice: '※ 상기 사업개요의 수치는 소비자의 이해를 돕기 위한 것으로 인·허가 및 사업 진행 과정에서 변경될 수 있으니 계약 전 반드시 입주자 모집공고를 확인하시기 바랍니다.',
      },
      location: {
        band: { src: `${IMG}/perspective-3.webp` },
        bandTop: 'HWASEONG · DONGTAN · BANSONG',
        bandWord: 'ACMER',
        eyebrow: 'LOCATION',
        title: '교통·직주근접·교육·자연을\n모두 갖춘 자리',
        desc: '동탄 센트럴파크와 반석산 근린공원 사이,\n동탄~인덕원선 반송역(예정, 가칭)과 삼성전자를 가까이 누리는 입지',
        points: [
          { num: '01', category: 'TRAFFIC', title: '반송역(예정, 가칭) 직결 계획', desc: '동탄~인덕원선 반송역(예정, 가칭) 직결 계획 · GTX-A 서울역 30분대' },
          { num: '02', category: 'JOB', title: '삼성전자 직주근접', desc: '삼성전자 화성·기흥 캠퍼스 인접 도보·셔틀 통근' },
          { num: '03', category: 'EDUCATION', title: '초·중·고와 학원가', desc: '단지 인접 초·중·고와 반송동 학원가' },
          { num: '04', category: 'NATURE', title: '더블 파노라마 뷰', desc: '동탄 센트럴파크·반석산 근린공원 더블 파노라마 뷰(일부 세대)' },
        ],
        map: {
          src: `${IMG}/location-map.webp`,
          alt: '아크메르 동탄 입지환경도 — 동탄~인덕원선 반송역(예정, 가칭), 동탄 센트럴파크, 반석산 근린공원, 삼성전자, GTX-A',
          width: 1200,
          height: 922,
        },
        note: '※ 입지환경도는 소비자의 이해를 돕기 위한 것으로 실제와 차이가 있으며, 동탄~인덕원선 직결, 반송역(예정, 가칭), GTX-A 등 개발계획은 관계기관 사정에 따라 변경 또는 취소될 수 있습니다.',
      },
      // 하이엔드 특화(마감·주방·욕실·창호)
      lifestyle: {
        bg: { src: `${IMG}/highend-01.webp` },
        kicker: '유럽산 오리지널 하이엔드 마감재 특화',
        title: 'HIGHEND\nLIFE 4',
        visual: { src: `${IMG}/highend-02.webp`, alt: '아크메르 동탄 주방 특화', width: 1200, height: 821 },
        eyebrow: 'HIGHEND LIFE',
        items: [
          { num: '01', tag: 'FINISH', title: '마감 특화', desc: '마치 호텔에 온 듯한 분위기를 자아내는 마감 특화' },
          { num: '02', tag: 'KITCHEN', title: '주방 특화', desc: '풍요로움이 한가득, 맛과 멋을 더하는 주방 특화' },
          { num: '03', tag: 'BATH', title: '욕실 특화', desc: '몸과 마음을 가볍게 새로운 하루를 준비하는 욕실 특화' },
          { num: '04', tag: 'WINDOW', title: '창호 특화', desc: 'LX하우시스 하이엔드 시스템 창호 론첼(LONCHEL)' },
        ],
        note: '※ 상기 이미지는 소비자의 이해를 돕기 위한 것으로 실제와 다를 수 있으며, 마감재는 본 공사 시 현장 여건에 따라 변경될 수 있습니다.',
      },
      premium: {
        headBg: { src: `${IMG}/perspective-1.webp` },
        headTitle: 'ACMER\nPREMIUM 5',
        headSub: '아크메르 동탄만의 다섯 가지 프리미엄',
        introTitle: '자연 · 교통 · 교육 · 랜드마크 · 직주근접,\n아크메르 동탄을 선택하는 이유',
        introLines: ['최고 49층 1,808세대, 동탄의 중심에 하이퍼엔드 랜드마크가 들어섭니다.'],
        cards: [
          { num: '01', image: `${IMG}/premium-01.webp`, alt: '아크메르 동탄 조감도', en: 'CENTER OF NATURE', title: '더블 파노라마 뷰', desc: '동탄 센트럴파크·반석산 근린공원 더블 파노라마 뷰(일부 세대)' },
          { num: '02', image: `${IMG}/premium-02.webp`, alt: '아크메르 동탄 원경 투시도', en: 'SPEED TRAFFIC', title: '반송역(예정, 가칭) 직결 계획', desc: '동탄~인덕원선 반송역(예정, 가칭) 직결 계획 · GTX-A 서울역 30분대' },
          { num: '03', image: `${IMG}/premium-03.webp`, alt: '교육환경 이미지컷', en: 'A WORLD OF EDUCATION', title: '초·중·고와 학원가', desc: '단지 인접 초·중·고와 반송동 학원가' },
          { num: '04', image: `${IMG}/premium-04.webp`, alt: '동탄 스카이라인 이미지컷', en: 'BEYOND THE SKYLINE', title: '최고 49층 랜드마크', desc: '최고 49층 1,808세대 · 자나이나 미레이로 디자인 외관' },
          { num: '05', image: `${IMG}/premium-05.webp`, alt: '삼성전자 직주근접 이미지컷', en: 'A LIFE WITH MORE TIME', title: '삼성전자 직주근접', desc: '삼성전자 화성·기흥 캠퍼스 인접 도보·셔틀 통근' },
        ],
        note: '※ 상기 이미지는 소비자의 이해를 돕기 위한 것으로 실제와 상이합니다. 동탄~인덕원선 직결, 반송역(예정, 가칭), GTX-A 등 개발계획은 관계기관 사정에 따라 변경 또는 취소될 수 있습니다.',
      },
      complex: {
        eyebrow: 'SITE PLAN',
        title: '단지배치',
        desc: '차별화된 외관부터 예술적 디테일까지',
        tabs: [
          { label: '아크메르 동탄 95', image: { src: `${IMG}/siteplan-95.webp`, width: 1200, height: 1483, alt: '아크메르 동탄 95 단지배치도' } },
          { label: '아크메르 동탄 99', image: { src: `${IMG}/siteplan-99.webp`, width: 1200, height: 1483, alt: '아크메르 동탄 99 단지배치도' } },
        ],
        note: '※ 상기 이미지는 소비자의 이해를 돕기 위한 것으로 실제와 다를 수 있사오니, 청약 및 계약 전 필히 입주자 모집공고, 현장, 견본주택 등을 확인 후 진행하시기 바랍니다.',
      },
      unit: {
        eyebrow: 'UNIT PLAN',
        title: '평면도',
        desc: '전용 84㎡부터 펜트하우스까지 17개 타입',
        tabColumnsMobile: 2,
        tabs: [
          unitTab('아크메르 동탄 95', ['84C', '84F', '116A', '116B', '128A', '129B', 'PH184B', 'PH188A'], 1),
          unitTab('아크메르 동탄 99', ['84A', '84B', '84C', '84D', '84E', '99A', 'PH148E', 'PH158D', 'PH162C'], 9),
        ],
        note: '※ 상기 평면도는 소비자의 이해를 돕기 위한 이미지이며, 위생기구·주방가구 등은 실제와 다를 수 있습니다. 동호라인별로 대칭세대가 있으니 반드시 견본주택에서 확인하시기 바랍니다.',
      },
      community: {
        eyebrow: 'COMMUNITY',
        title: '품격 높은 여유와 여가\n삶이 빛나는 커뮤니티',
        desc: '골프·피트니스부터 독서실·티하우스까지',
        items: [
          { name: '피트니스센터', desc: '단지 안에서 누리는 건강한 일상' },
          { name: '골프연습장', desc: '날씨와 상관없이 즐기는 골프 연습 공간' },
          { name: '필라테스실', desc: '몸과 마음을 가꾸는 운동 공간' },
          { name: '작은도서관 · 프리미엄독서실', desc: '책과 학습에 집중하는 공간' },
          { name: '어린이집', desc: '단지 안에서 안심하고 맡기는 보육 공간' },
          { name: '휴게시설 · 티하우스', desc: '이웃과 여유를 나누는 라운지' },
        ],
        plan: {
          src: `${IMG}/community.webp`,
          alt: '아크메르 동탄 커뮤니티 — 피트니스센터, 골프연습장, 필라테스실, 작은도서관, 어린이집, 프리미엄독서실, 휴게시설, 티하우스',
          width: 1200,
          height: 1508,
        },
        note: '※ 상기 CG 및 이미지는 소비자의 이해를 돕기 위한 것으로 실제와 다를 수 있으며, 단지별 설치 시설은 상이하니 반드시 견본주택에서 확인하시기 바랍니다.',
      },
      contact: {
        bg: { src: `${IMG}/premium-04.webp` },
        sub: '견본주택 방문은 예약 후 이용하시면 더욱 편리합니다.\n간단한 정보를 남겨주시면 분양 조건과 방문 일정을 가장 빠르게 안내해 드립니다.',
        places: [
          { label: '현장', addr: '경기도 화성시 동탄구 반송동 95, 99번지' },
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
      privacyText: `본 분양사업과 관련된 상담을 수행하는 상담사 (이하 "개인정보처리자")는 아래와 같이 귀하의 개인정보를 수집, 이용하고자 합니다.
수집된 개인정보는 명시된 목적 외의 용도로 이용되지 않으며, 「개인정보 보호법」 등 관계 법령을 준수하여 안전하게 처리됩니다.

1. 개인정보의 처리 목적 : 아크메르 동탄 분양 관련 정보 제공, 분양 상담 진행 및 고객 문의 응대
2. 처리하는 개인정보의 항목 : 성명, 휴대전화번호, 관심 서비스, 방문/상담 희망일시, 연령대
3. 개인정보의 처리 및 보유 기간 : 아크메르 동탄 분양 완료 시까지
4. 동의 거부 권리 및 거부 시 불이익 : 동의를 거부할 경우 관심고객 등록이 불가합니다.
5. 개인정보 처리 위탁 : 홈페이지 운영·관리 대행사 주식회사 더블루파트너스 (contact@addup.kr)`,
    },

    footer: {
      agencySlogan: '분양완판 전문가 그룹, (주) 더블루파트너스',
      companyLines: [
        { label: '현장', value: '경기도 화성시 동탄구 반송동 95, 99번지' },
        { label: '시공', value: '㈜포스코이앤씨' },
        // 분양대행사 사업자 정보(사업자등록증 기준) — 2026-12-23 사용자 요청
        { label: '분양대행사', value: '신림피앤디 주식회사', dividerBefore: true },
        { label: '대표자', value: '김상열' },
        { label: '사업자등록번호', value: '129-81-38048' },
        { label: '사업장주소', value: '서울특별시 서초구 강남대로27길 7-12, 6층 601호(양재동, 범아빌딩)' },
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

// 평면도 탭 한 칸 — 단지(95/99)별로 타입을 하위 버튼으로(이미지 unit-N.webp, start부터 순번)
function unitTab(label, types, start) {
  return {
    label,
    images: types.map((t, i) => ({
      label: t,
      src: `${IMG}/unit-${start + i}.webp`,
      alt: `${label} ${t} 평면도`,
      width: 1200,
      height: start + i === 1 ? 1292 : 1290,
    })),
  }
}

export default config
