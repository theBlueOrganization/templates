# theBlueOrganization/templates — 프로젝트 컨텍스트

이 레포는 분양(아파트 청약) 마케팅 랜딩페이지 템플릿 모노레포입니다.
현재 활성 템플릿: `mobile-scroll/` (Next.js App Router, 모바일 전용 스크롤형 랜딩페이지)

## 아키텍처 핵심

- **동적 라우팅**: `app/apt/[slug]/page.jsx` 하나가 모든 현장을 렌더링. 현장별 분기 없음.
- **데이터 = 코드 밖**: 현장 고유 정보는 전부 `data/sites/[slug].js` 설정 객체로 분리. 컴포넌트/페이지 코드는 절대 건드리지 않음.
- **레지스트리 패턴**: `data/siteRegistry.js`가 모든 현장을 import해서 배열로 관리 (`getSiteBySlug`, `getAllSlugs`).
- **공유 컴포넌트**: `components/` 아래 모든 현장이 공유 — TopNav, HeroSection, ImageSection, VideoSection, OfficeShell, PopupBanner, ContactForm, ClientFooter, BottomBar, SiteFooter.
- **섹션 타입**: `sections[]`의 각 항목은 `type`에 따라 `page.jsx`가 다른 컴포넌트로 렌더링 — `"image"`/`"image-then-spec"`(기본, 미지정 시 `"image"`)은 `ImageSection`, `"video"`는 `VideoSection`(`youtubeId` 또는 `src`+`poster`, 유튜브면 `youtubeId` 우선, 둘 다 없으면 섹션 자체가 렌더링되지 않음). `"features"`는 `FeatureSection`(통이미지 대신 실사 사진 + HTML 텍스트 카드 — `eyebrow`, `title`/`subtitle`, `leadImage`(위치도 등 대표 이미지), `items[{ image, tag?, title, desc? }]`(
 줄바꿈), `layout: "list"|"grid"|"premium"|"simple"`(simple은 카드 없이 "제목(item.titleStrong만 굵게) + 영문 tag" → 사진 → 설명, grid는 2열, premium은 호반써밋 첨단3지구 "PREMIUM 8" 카드형 — `titleLead`/`titleWord`/`titleNum` + item `{ image, icon, lead, strong, iconTone?/strongTone?: "dark" }`, 색상은 `theme.FeatureSection.premiumAccent`/`premiumDark`), `dark: true`(어두운 배경), `note`(하단 유의문구), `headerAlign: "center"`(헤더 가운데 정렬), `accent`(이 섹션만 강조색 지정), 강조색은 `theme.FeatureSection.accent`). `"film"`은 `FilmSection`(어두운 배경 "영상으로 먼저 만나는 OO" — `eyebrow`, `titleLine1`/`titleAccent`, `desc`, `numbers[{ value, label }]`, `scenes[{ youtubeId, tag?, title, desc? }]`, 영상은 음소거 자동재생·반복, 강조색은 `theme.FilmSection.accent`). `"intro-banner"`는 `IntroBannerSection`(전경 사진 위 도입 문구 배너 — `bgImage`(`src` 모바일용 + `srcWide` 500px 이상 화면용 가로 원본, 있으면 섹션 높이도 사진 비율로), `introLines[가는 줄, 굵은 줄]`, `title`(밑줄 타이틀), `footnote`). navLabel/extraContactFormAfterSectionId 등 `sections[]` 공통 동작은 타입과 무관하게 동일하게 적용됨.
- **테마 주입**: 색상/폰트 등 현장별 시각 커스터마이징은 `site.theme` 객체를 컴포넌트에 prop으로 전달하는 방식. 컴포넌트 자체 스타일 하드코딩 금지.
- **한글 서브도메인**: `middleware.js`가 `site.subdomain` (공백 없는 한글 문자열)이 있는 현장만 `[subdomain].addupapt.kr` → `/apt/[slug]`로 rewrite. 없으면 `/apt/[slug]` 경로로만 접근.
- **Multi-Zone(adaptive-landing 연동)**: `*.addupapt.kr` 와일드카드 도메인은 이 프로젝트(theblue-apt)에만 연결되어 있어서, 다른 템플릿(`adaptive-landing`, 별도 Vercel 프로젝트)으로 보여줄 현장도 이 프로젝트의 `middleware.js`가 게이트웨이 역할을 함. 방법: (1) `adaptive-landing/data/sites/[slug].js`에 현장 등록(그 프로젝트 방식대로), (2) **이 프로젝트의 `siteRegistry.js`에도** 같은 slug로 최소 정보(`slug`, `subdomain`, `template: "adaptive-landing"`)만 담은 항목을 추가 — 이 프로젝트가 실제로 렌더링하진 않고 라우팅 정보로만 사용됨. `middleware.js`가 `template`값을 보고 `adaptive-landing` 배포(`ADAPTIVE_LANDING_ORIGIN` 환경변수)로 요청을 프록시함(정적 자산은 `/apt2` basePath 접두사로 구분). `adaptive-landing` 프로젝트 쪽은 `next.config.mjs`에 `basePath: '/apt2'`가 설정되어 있어야 함.

## 새 현장 추가 시 (반복 작업 — 판단 불필요, 패턴 고정)

1. `data/sites/[slug].js` 생성 (기존 파일 복사 후 필드만 교체)
2. `data/siteRegistry.js`에 import + `sites` 배열 추가 (2줄)
3. `public/apt/[slug]/` 폴더에 이미지 추가
4. git push → Vercel 자동 배포

**이미지 규칙**:
- 실제 서비스에 쓰이는 이미지 에셋은 **가로 1200px** (webp)
- 목업(디자인 검토용) 캔버스는 **750px**
- 네이밍: `1.webp`(히어로), `1-1/1-2`(섹션1 서브), `2-1/2-2`, `3-1/3-2`(섹션별 서브), `4.webp`(팝업) — 섹션 순서에 맞춰 숫자 부여
- 폰트 사이즈는 **320px(최소 뷰포트) 기준으로 역산**하는 게 원칙. 이미지에 텍스트가 베이크되어 있으면 뷰포트 가변폭에서 깨지지 않는지 확인.

**기본 필드** (`data/sites/[slug].js`): `slug`, `projectName`, `shortName`, `telNumber`, `adminPhones`, `ogImage`, `sheetId`, `sheetTab`, `popup`, `company`, `visitTimeOptions`, `hero`, `sections`, `theme`, `privacyText`

**선택 필드** (필요한 현장만):
| 필드 | 용도 |
|---|---|
| `subdomain` | 한글 서브도메인 (`[subdomain].addupapt.kr`) |
| `favicon` | 브라우저 탭 파비콘 경로 |
| `offices[]` | 오피스(창구) 여러 개 지원 — `?office=id`로 `telNumber`/`adminPhones` 분기. `id`+`telNumber`가 상담 접수 시 구글시트 마지막 컬럼(접수 오피스)에 자동 기록됨 |
| `telNumberByUtm` / `adminPhonesByUtm` | `?utm_source=`별로 화면 노출 번호·SMS 수신번호를 다르게 (오피스와 별개 메커니즘) |
| `showUtmInSms`, `utmSources[]` | 상담 폼에 유입경로 드롭다운 노출 + 관리자 알림 문자에 유입매체 포함 |
| `smsProjectNameByUtm` | 특정 유입경로 상담 시 알림 문자의 현장명 뒤에 접미사 추가 |
| `kakao`, `kakaoTemplateId` | 카카오 알림톡 사용 여부 + 템플릿ID (미사용 시 SMS로 자동 폴백) |
| `kakaoByUtm` | 특정 유입경로만 카카오 알림톡으로 발송 (나머지는 SMS) |
| `heroByUtm` | 특정 유입경로 방문자에게만 히어로 타이틀/서브타이틀 등을 다르게 표시 |
| `benefits.variant` | `"condition"`이면 혜택 리스트를 더샵 송도그란테르 "특별한 4가지 조건" 스타일로 표시(제목 둘째 줄 가는 대형 글씨, 세리프 번호, 스크롤로 화면 가운데 온 항목 카드를 `theme.BenefitsSection.activeBackground`/`activeTextColor`/`activeSubColor`(NO.N 태그)로 채움). 미설정 시 기존 스타일 |
| `theme.eyebrow.background` | 히어로 배지(eyebrow) 배경색 — 미설정 시 기존처럼 테두리만 |
| `theme.eyebrow/brand/subtitle.letterSpacing` | 히어로 배지·브랜드명·서브타이틀 자간 — 미설정 시 기존 CSS 값(0.06em/0.12em/0.08em) |
| `hero.intro` | `{ logo?: { src, alt, width, height }, title?, clipBg }` — 시티오씨엘 9단지 스타일 인트로(모바일 구조: 원 2개 드로잉 → 로고 → 원 안 사진 → 화면 전체로 열림, 약 6초, SKIP·스크롤·터치로 건너뜀)를 먼저 재생한 뒤 커튼 없이 히어로 시작. `HeroIntro` 컴포넌트. `intro.variant`로 다른 연출 선택 가능 — `"video"`: `{ video, poster?, logo?, lines: [영문 소, 영문 대, 국문], background? }` 흐릿한 배경 영상 위 로고·문구 순차 등장(4.8초, 예: cheongna-arkone-prugio-m) / `"reveal"`: `{ images: [사진1, 사진2?], kicker?, title?, sub? }` 흰 화면 → 원 안 사진 → 화면 전체로 열림 → 곡선+카피(7.2초) |
| `hero.highlight` | `{ label?, prefix?, value, unit?, desc?, variant?: "plain" }`(plain이면 박스 없이 큰 숫자 타이포만) — 히어로 타이틀 아래에 핵심 혜택(예: 1차 계약금 500만원)을 초대형 숫자 카드로 강조. 색상은 `theme.highlight`(`borderColor`/`valueGradient`/`labelBackground`/`labelColor`)로 오버라이드 |
| 섹션 `tabCompact` | `true`면 탭 버튼 좌우 여백을 줄이고 글자 줄바꿈을 막아 모바일에서도 한 줄로 나열(탭 3개 내외) |
| 섹션 `tabWrap` | `true`면 탭이 한 줄을 넘칠 때 여러 줄로 줄바꿈(평면도 타입이 많은 경우 등). 미설정 시 기존처럼 한 줄 |
| `hero.enableVariants` | `?v=1` 쿼리스트링으로 히어로 타입(레이아웃 변형) 전환 허용 |
| `popupByUtm` | 특정 유입경로 방문자에게만 팝업 구성을 다르게 표시. 값이 이미지 객체면 첫 번째 팝업만 교체(나머지 순서 유지), 배열이면 그 유입경로만 팝업 전체를 다른 개수·순서로 교체(예: 특정 유입경로에만 팝업 2개), `null`이면 해당 유입경로는 팝업을 완전히 숨김. 값이 없는(=키가 없는) 유입경로는 기본 `popup` 그대로 노출 |
| `popupHideOnHash` | `["#contact-section"]` 처럼 해시 배열 — 해당 해시로 바로 들어온 방문자에게는 팝업을 띄우지 않음(상담신청·방문예약 다이렉트 링크용, utm 없이 `도메인/#contact-section`만으로 동작) |
| `clientCompany` | `{ name, bizNumber, representative, address }` — 값이 있을 때만 `ClientFooter`가 `SiteFooter` 바로 위에 렌더링 (고객사/분양사 정보, 대행사 정보보다 강조된 톤). 분양대행사 하나만 표기하면 객체 하나, 분양대행사+시행사처럼 두 곳 이상을 함께 표기해야 하면 배열로 지정(`[{...}, {roleLabel: "시행사", ...}]`) — 배열의 첫 번째 항목에만 대표 전화번호(telNumber)와 강조 톤이 적용되고, 두 번째부터는 구분선과 함께 기본 톤으로 표시되며 `roleLabel`이 있으면 상호명 앞에 붙어서 노출됨. 폰트사이즈/컬러는 `ClientFooter.module.css`에 반응형 공통값(clamp)으로 이미 설정되어 있어 대부분 현장은 그대로 사용하면 됨 — 고객사 요청이 있을 때만 `theme.ClientFooter_name`(상호명, color+fontSize)/`theme.ClientFooter_leadContact`(전화번호·사업자번호, color+fontSize)/`theme.ClientFooter_key`·`_value`(대표자·주소, color만)로 개별 오버라이드. 회사가 여러 곳(배열)일 때 이 theme 값들도 배열로 지정하면 `clientCompany` 배열과 같은 인덱스끼리 매칭되어 회사별로 다르게 커스터마이징 가능(객체 하나만 주면 전체 공통 적용) |
| `extraContactFormByUtm` | `{ [utm_source]: true }` — 등록된 유입경로 방문자에게만 히어로 섹션과 첫 번째 섹션 사이에 상담신청 폼을 하나 더 노출 (기존 하단 상담신청 섹션은 그대로 유지되어 총 2개가 됨). 등록되지 않은 유입경로는 기존처럼 하단 폼 1개만 노출 |
| `theme.ImageSection_background` / `theme.ImageSection_dark` | 콘텐츠 섹션(사업개요·입지환경 등) 전체 배경색을 현장 공통으로 지정. `_dark: true`면 제목/부제/탭/스펙표 텍스트·테두리가 밝은 톤으로 자동 전환됨(어두운 배경용). 특정 섹션만 예외로 다른 배경을 쓰려면 그 섹션 객체에 `sectionBg` 필드 추가(`ImageSection_background`보다 우선) |

**팝업 안 상담폼**: `popup.image.withForm: true`면 이미지(이벤트 배너) 아래에 압축형 상담폼(`ContactForm variant="popup"`)을 같은 카드에 붙여 한 화면에 노출 — `formHeading`(폼 제목), `headline: { title, sub?, background?, color?, subColor? }`(이미지 위 HTML 타이틀 띠), `cardBackground` 선택. 접수 성공 시 팝업이 닫힘. 접수는 같은 시트 탭·알림번호(유입경로·오피스 분기 동일). 예: cheongna-arkone-prugio-m. `hero.intro`가 있는 현장은 `popupAfterIntro: true`로 인트로가 끝난 뒤(SKIP 포함) 팝업을 띄울 수 있음(미설정 시 기존처럼 2.9초 후라 인트로 위에 겹침). `extraContactFormHeading`으로 히어로 아래 추가 폼 제목도 바꿀 수 있음(미설정 시 "상담신청 및 방문예약").

**`popup` 필드 형태**: 단일 객체 `{ enabled, image }` 또는 배열 `[{ enabled, image }, ...]` 둘 다 지원. 배열이면 팝업을 순차 표시 — 하나를 닫으면 다음 팝업이 이어서 뜨고(우측 상단에 "1/2" 표시), 마지막 팝업을 닫으면 완전히 사라짐. `image.cta`(이미지 위에 보이지 않는 핫스폿 버튼, `rect`% 좌표 필요)와 별개로, `image.actionButton: { label, target, background?, color? }`을 추가하면 이미지 바로 아래(항상 보이는 영역, 이미지 자체 스크롤박스 밖)에 CTA 버튼이 노출됨 — 클릭 시 남은 팝업은 모두 건너뛰고 `target`(예: `"#contact-section"`) 섹션으로 스크롤 이동. `cta`와 마찬가지로 반드시 `image` 객체 안에 넣어야 함(팝업 항목의 형제 필드로 두면 무시됨). `image.closeRect: { top, left, width, height }`(% 좌표)를 넣으면 이미지 안에 그려진 X 위치에 보이지 않는 닫기 버튼을 두고 기본 ✕ 버튼은 숨김. `image.maxWidth`(예: `"min(640px, 84vh)"`)로 팝업 카드 최대 폭을 기본 500px에서 변경 (모바일에서 더 크게 보이려면 `image.overlayPadding`, 예: `"6px"`로 화면 가장자리 여백(기본 1rem)도 축소) — 카드가 세로로 스크롤되면 `%` 핫스폿 위치가 어긋나므로 vh로도 제한할 것.

**섹션 바로가기 링크**: URL 끝에 `#섹션id`(예: `#contact-section`)를 붙이면 그 섹션으로 바로 열림 — 위쪽 이미지가 늦게 로드돼 위치가 밀리는 걸 `HashScrollFix`(page.jsx 공통)가 진입 후 10초간 보정(사용자가 스크롤하면 중단). 팝업 없이 상담 섹션으로 보내는 "관심고객 링크"는 `popupByUtm: { "관심고객": null }` + `?utm_source=관심고객#contact-section` 조합으로 만듦(예: city-ociel-9-m) — 같은 시트 탭·알림번호로 접수되고 유입매체로 구분됨.

**상담 접수 데이터 흐름**: `ContactForm` 제출 → `/api/sms` → ① `adminPhones`로 SMS(또는 카카오) 발송 ② 구글시트에 행 추가. 시트 컬럼 순서: `신청시간, 현장명, 이름, 연락처, 방문예약일, 방문예약시간, 사은품등록, 개인정보동의, 유입매체, 접수오피스`(10번째, `offices` 없는 현장은 빈 값). 전체 현장 시트를 한 곳에 모으는 "통합DB" 탭은 스프레드시트에 바인딩된 Apps Script(`mergeAllSheets`, 확장 프로그램 > Apps Script)가 담당 — 시트 컬럼 개수를 바꾸면 이 스크립트의 하드코딩된 컬럼 수(A~J = 10)도 같이 맞춰야 함.

## 광고비 신청 페이지 (`/adfund/[slug]`) — 분양 랜딩과 별개

공식광고사가 광고비 지원을 신청하는 폼(신청자 조직·업체 담당자·견적서/사업자등록증/통장사본 첨부·매체·금액·업체 계좌). 현장별 차이는 데이터 파일에만 둠.

- **페이지**: `app/adfund/[slug]/page.jsx` → `components/adfund/AdfundApplyForm.jsx`(폼), `AdfundDropBox.jsx`(첨부칸). 공용 헬퍼 `lib/adfund/format.js`(포맷·조사), `lib/adfund/docs.js`(서류 인코딩·자동 판독 호출·판독값→칸 변환)
- **데이터**: `data/adfund/[slug].js` + `data/adfund/index.js`(등록부, 필드 설명, 공용 `ADFUND_GAS_URL`)
- **접수·저장·판독**: `gas/adfund-apply.gs`(Apps Script 웹앱, 모든 현장 공용). 드라이브 `광고비 신청/{광고비신청관리_공용템플릿, [현장 폴더]/{[현장 폴더]_광고비신청관리 시트, 첨부서류}}` 구조를 이름으로 찾음(현장 시트가 없으면 공용템플릿 복사, `신청내역` 탭에 헤더 이름으로 맞춰 기록) — 현장 추가 시 스크립트 수정 없음. 배포·운영은 `gas/README.md`
- **자동 입력 엔진**(`autoFill`): `"google"`(기본, Apps Script의 구글 드라이브 OCR, 무료) | `"claude"`(`app/api/adfund-ocr`, `ANTHROPIC_API_KEY`, 유료) | `false`
- 서류 판독 규칙(`parseBiz_`/`parseBank_`/`parseQuote_`)을 고치면 Apps Script를 새 버전으로 다시 배포해야 반영됨

**새 현장 추가**
1. 드라이브 `광고비 신청` 아래에 현장 폴더 생성(현장 시트는 첫 접수 때 공용템플릿을 복사해 자동 생성, 첨부서류 폴더도 자동)
2. `data/adfund/hyangnam-grove-switzen.js`를 복사해 `data/adfund/[slug].js` 작성 — `driveFolder`는 1의 폴더 이름과 철자까지 같게 → `data/adfund/index.js`의 `adfundSites`에 추가
3. push → `https://www.addupapt.kr/adfund/[slug]`

## 새 필드/기능을 추가할 때 (템플릿 진화 작업 — 판단 필요, 신중히)

- 기존 현장들에 영향 없는지 항상 확인 (`data/sites/*.js` 전체 grep해서 해당 필드 optional 처리했는지 체크)
- 공유 컴포넌트(`SiteFooter` 등)에 새 필드를 참조하는 코드를 추가하면, 그 필드가 없는 기존 현장 전부에서 빈 값으로 나타난다는 점을 반드시 감안 — 필요하면 전체 현장 파일에 일괄 반영
- Hero 타입 변형은 query-string 라우팅 방식 유지
- 컴포넌트 수정 시 반드시 최소 1개 이상의 기존 현장으로 렌더 확인

## Git 컨벤션

- **브랜치명**: `format/initials/date-time/project-name`
  (예: `feat/eunji/20260701-1400/gyeongsan-hobansummit-1`)
- 커밋 메시지 타입: `feat`, `fix`, `style`, `docs`, `refactor`, `chore` (CONTRIBUTING.md 참조)
- PR 제목: `[템플릿명] 작업 내용 요약`
- merge는 경력자 담당

## 하지 말아야 할 것

- `app/apt/[slug]/page.jsx`에 현장별 조건 분기(`if slug === ...`) 추가 금지 — 반드시 데이터 파일로 분리
- 컴포넌트에 특정 현장 이름/색상 하드코딩 금지
- 이미지 폭 1200px 외 임의 사이즈로 업로드 금지 (레이아웃 깨짐)