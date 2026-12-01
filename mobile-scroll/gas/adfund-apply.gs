/**
 * 광고비 신청 접수 — Google Apps Script 웹앱
 *
 * 신청 페이지(app/adfund/[slug])가 이 웹앱으로 바로 POST 합니다.
 *  1) 접수번호 발급: YYYYMMDD-NNN (그날 순번, 동시 접수는 LockService로 직렬화)
 *  2) 첨부서류/연도/월/접수번호_업체명 폴더 자동 생성
 *  3) 견적서·사업자등록증·통장사본을 "접수번호_서류명.확장자"로 저장
 *  4) 광고비 신청 시트에 한 줄 기록(파일·폴더 링크 포함)
 *
 * 왜 Next.js API(서비스 계정)가 아니라 Apps Script인가:
 *  - 서비스 계정은 개인 드라이브(공유 드라이브 아님)에 파일을 올릴 저장 용량이 없음
 *  - Vercel 함수 요청 본문 4.5MB 제한 → 서류 3개 업로드에 부족
 *  Apps Script는 배포한 계정 권한으로 실행되어 그 계정 드라이브에 저장되고 본문 50MB까지 받음.
 *
 * 배포: 확장 프로그램 > Apps Script 에 붙여넣기 → 배포 > 새 배포 > 웹 앱
 *       실행: 나 / 액세스 권한: 모든 사용자 → 웹앱 URL을 data/adfund/[slug].js 의 gasUrl 에 입력
 *       코드 수정 후에는 배포 관리 > 편집 > 새 버전 으로 같은 URL 유지
 */

// ─── 현장 설정 ─────────────────────────────────────────────
var CONFIG = {
  // 광고비 신청 관리 시트 (URL의 /d/ 뒤 문자열)
  SHEET_ID: '14LeKjvB9NlbGscGdL_Si952zlSex3s0hZMsFcqabkvw',
  SHEET_TAB: '광고비신청',
  // 향남그로브스위첸_광고비 관리 > 첨부서류 폴더
  DOCS_FOLDER_ID: '1Pd-yBLJxZ1RA_09fsRXP3J8OAPFre69o',
  MAX_FILE_BYTES: 10 * 1024 * 1024,
};

// 시트 헤더 — 시트 1행이 비어 있으면 이 순서로 만들고, 이미 있으면 헤더 이름으로 맞춰 기록
// (열 순서를 바꾸거나 열을 추가해도 이름만 같으면 그대로 동작)
var HEADERS = [
  '접수번호', '접수일시', '본부', '팀', '신청자', '업체 담당자', '담당자 연락처',
  '매체', '패키지명', '구성 매체', '신청 금액', '공급가', '부가세', '지원 금액',
  '업체명', '대표자', '사업자번호', '은행', '예금주', '계좌번호',
  '견적서', '사업자등록증', '통장사본', '서류 폴더', '처리 상태',
];

var DOCS = [
  { key: 'quote', label: '견적서' },
  { key: 'biz', label: '사업자등록증' },
  { key: 'bank', label: '통장사본' },
];

var TZ = 'Asia/Seoul';

function doGet() {
  return json_({ ok: true, service: 'adfund-apply' });
}

function doPost(e) {
  var lock = LockService.getScriptLock();
  try {
    var data = JSON.parse(e.postData.contents);
    var err = validate_(data);
    if (err) return json_({ ok: false, error: err });

    lock.waitLock(30000);

    var sheet = getSheet_();
    var headers = ensureHeaders_(sheet);
    var now = new Date();
    var receiptNo = nextReceiptNo_(sheet, headers, now);
    var company = safeName_(data.name);

    var folder = getOrCreate_(
      getOrCreate_(getOrCreate_(DriveApp.getFolderById(CONFIG.DOCS_FOLDER_ID), Utilities.formatDate(now, TZ, 'yyyy') + '년'),
        Number(Utilities.formatDate(now, TZ, 'M')) + '월'),
      receiptNo + '_' + company);

    var links = {};
    DOCS.forEach(function (d) {
      var f = data.files[d.key];
      var bytes = Utilities.base64Decode(f.data);
      var blob = Utilities.newBlob(bytes, f.type || 'application/octet-stream', receiptNo + '_' + d.label + ext_(f.name, f.type));
      links[d.label] = folder.createFile(blob).getUrl();
    });

    var amt = Number(data.amt) || 0;
    var supply = Math.round(amt / 1.1);
    var row = {
      '접수번호': receiptNo,
      '접수일시': Utilities.formatDate(now, TZ, 'yyyy-MM-dd HH:mm:ss'),
      '본부': data.bon, '팀': data.team, '신청자': data.who,
      '업체 담당자': data.staff, '담당자 연락처': text_(data.tel),
      '매체': (data.medias || []).join(', '), '패키지명': data.pkg || '', '구성 매체': data.pkgMedias || '',
      '신청 금액': amt, '공급가': supply, '부가세': amt - supply, '지원 금액': Math.round(amt * (Number(data.rate) || 0)),
      '업체명': data.name, '대표자': data.ceo, '사업자번호': text_(data.bizno),
      '은행': data.bankName, '예금주': data.bankHolder, '계좌번호': text_(data.bankAcct),
      '견적서': links['견적서'], '사업자등록증': links['사업자등록증'], '통장사본': links['통장사본'],
      '서류 폴더': folder.getUrl(), '처리 상태': '접수',
    };
    sheet.appendRow(headers.map(function (h) { return row.hasOwnProperty(h) ? row[h] : ''; }));
    SpreadsheetApp.flush();

    return json_({ ok: true, receiptNo: receiptNo, folderUrl: folder.getUrl() });
  } catch (ex) {
    return json_({ ok: false, error: String(ex && ex.message ? ex.message : ex) });
  } finally {
    try { lock.releaseLock(); } catch (ignore) {}
  }
}

// ─── helpers ──────────────────────────────────────────────

function validate_(d) {
  if (!d || typeof d !== 'object') return '잘못된 요청이에요';
  var need = { bon: '본부', team: '팀', who: '신청자 이름', staff: '업체 담당자', tel: '담당자 연락처',
    name: '업체명', ceo: '대표자', bizno: '사업자번호', bankName: '은행', bankHolder: '예금주', bankAcct: '계좌번호' };
  for (var k in need) if (!String(d[k] || '').trim()) return need[k] + '이(가) 비어 있어요';
  if (!(Number(d.amt) > 0)) return '신청 금액이 비어 있어요';
  if (!d.files) return '서류가 없어요';
  for (var i = 0; i < DOCS.length; i++) {
    var f = d.files[DOCS[i].key];
    if (!f || !f.data) return DOCS[i].label + ' 파일이 없어요';
    if (f.data.length * 0.75 > CONFIG.MAX_FILE_BYTES) return DOCS[i].label + ' 파일이 10MB를 넘어요';
  }
  return '';
}

function getSheet_() {
  var ss = SpreadsheetApp.openById(CONFIG.SHEET_ID);
  return ss.getSheetByName(CONFIG.SHEET_TAB) || ss.insertSheet(CONFIG.SHEET_TAB);
}

function ensureHeaders_(sheet) {
  var lastCol = sheet.getLastColumn();
  var current = lastCol ? sheet.getRange(1, 1, 1, lastCol).getValues()[0].map(String) : [];
  if (!current.some(function (h) { return h.trim(); })) {
    sheet.getRange(1, 1, 1, HEADERS.length).setValues([HEADERS]).setFontWeight('bold').setBackground('#f1f3f4');
    sheet.setFrozenRows(1);
    return HEADERS.slice();
  }
  return current.map(function (h) { return h.trim(); });
}

// 오늘 날짜 접두사로 시작하는 접수번호 중 최대 순번 + 1
function nextReceiptNo_(sheet, headers, now) {
  var prefix = Utilities.formatDate(now, TZ, 'yyyyMMdd') + '-';
  var col = headers.indexOf('접수번호') + 1;
  var max = 0;
  var last = sheet.getLastRow();
  if (col > 0 && last > 1) {
    sheet.getRange(2, col, last - 1, 1).getDisplayValues().forEach(function (r) {
      var v = String(r[0]);
      if (v.indexOf(prefix) === 0) max = Math.max(max, Number(v.slice(prefix.length)) || 0);
    });
  }
  return prefix + ('00' + (max + 1)).slice(-3);
}

function getOrCreate_(parent, name) {
  var it = parent.getFoldersByName(name);
  return it.hasNext() ? it.next() : parent.createFolder(name);
}

function safeName_(s) {
  return String(s || '업체명없음').replace(/[\\/:*?"<>|\n\r\t]/g, ' ').replace(/\s+/g, ' ').trim().slice(0, 60) || '업체명없음';
}

function ext_(name, type) {
  var m = String(name || '').match(/\.([A-Za-z0-9]{1,5})$/);
  if (m) return '.' + m[1].toLowerCase();
  var map = { 'application/pdf': '.pdf', 'image/jpeg': '.jpg', 'image/png': '.png', 'image/heic': '.heic', 'image/webp': '.webp' };
  return map[type] || '';
}

// 숫자로 바뀌어 앞자리 0이 사라지지 않도록 텍스트로 기록
function text_(v) {
  v = String(v || '').trim();
  return v ? "'" + v : '';
}

function json_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}

// 권한 승인용 — 편집기에서 한 번 실행하면 드라이브·시트 권한 요청 창이 뜸
function authorize() {
  DriveApp.getFolderById(CONFIG.DOCS_FOLDER_ID).getName();
  ensureHeaders_(getSheet_());
}
