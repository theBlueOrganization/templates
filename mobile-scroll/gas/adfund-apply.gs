/**
 * 광고비 신청 접수 — Google Apps Script 웹앱
 *
 * 모든 현장이 웹앱 하나를 같이 씀. 드라이브 구조:
 *
 *   광고비 신청                              ← ROOT_FOLDER_ID
 *   ├─ 광고비신청관리_공용템플릿              ← 구글 시트(신청내역·월별 집계·설정 탭)
 *   ├─ 향남그로브스위첸                       ← 현장 폴더 (신청 페이지 데이터의 driveFolder 와 이름이 같아야 함)
 *   │  ├─ 향남그로브스위첸_광고비신청관리     ← 구글 시트 (없으면 공용템플릿을 복사해 자동 생성)
 *   │  └─ 첨부서류                          ← (없으면 자동 생성) / 연도 / 월 / 접수번호_업체명
 *   └─ 다른 현장 …
 *
 * 새 현장은 드라이브에 현장 폴더만 만들면 됨 — 이 스크립트는 고치지 않음.
 * 현장 폴더는 스크립트가 만들지 않고, 미리 만들어진 것만 인정(아무 이름으로 폴더가 생기는 것 방지).
 *
 * 접수(action 없음)
 *  1) 접수번호 발급: YYYYMMDD-NNN (그날 순번, 동시 접수는 LockService로 직렬화)
 *  2) 첨부서류/연도/월/접수번호_업체명 폴더 자동 생성
 *  3) 견적서·사업자등록증·통장사본을 "접수번호_서류명.확장자"로 저장
 *  4) 광고비 신청 시트에 한 줄 기록(파일·폴더 링크 포함)
 * 자동 판독(action: "ocr")
 *  서류를 구글 드라이브 OCR로 읽어 업체명·대표자·사업자번호·금액·계좌를 돌려줌(무료)
 *
 * 왜 Next.js API(서비스 계정)가 아니라 Apps Script인가:
 *  - 서비스 계정은 개인 드라이브(공유 드라이브 아님)에 파일을 올릴 저장 용량이 없음
 *  - Vercel 함수 요청 본문 4.5MB 제한 → 서류 3개 업로드에 부족
 *  Apps Script는 배포한 계정 권한으로 실행되어 그 계정 드라이브에 저장되고 본문 50MB까지 받음.
 *
 * 배포·현장 추가 방법: gas/README.md
 */

// ─── 설정 ────────────────────────────────────────────────
var CONFIG = {
  // 최상위 "광고비 신청" 폴더 (URL의 /folders/ 뒤 문자열)
  ROOT_FOLDER_ID: '1SrIlscmyE9nx7RR0KR1-DuDfDZB-kqNU',
  TEMPLATE_NAME: '광고비신청관리_공용템플릿',
  SHEET_SUFFIX: '_광고비신청관리', // 현장 시트 이름 = 현장 폴더 이름 + 이 값
  APPLY_TAB: '신청내역',
  SETTINGS_TAB: '설정',
  DOCS_FOLDER_NAME: '첨부서류',
  MAX_FILE_BYTES: 10 * 1024 * 1024,
};

// 신청내역 1행이 비어 있을 때만 쓰는 기본 헤더(공용템플릿과 같은 순서).
// 헤더가 있으면 이름으로 맞춰 기록 — 띄어쓰기·괄호·"링크"는 무시하고 비교하므로
// "신청금액(VAT 별도)" = "신청 금액", "견적서 링크" = "견적서". 시트에 없는 항목은 기록하지 않음.
var HEADERS = [
  '접수번호', '접수일시', '본부', '팀', '신청자', '대표 전화번호', '업체 담당자', '담당자 연락처', '매체', '신청금액(VAT 별도)',
  '업체명', '대표자', '사업자번호', '은행', '예금주', '계좌번호',
  '견적서 링크', '사업자등록증 링크', '통장사본 링크', '서류 폴더 링크', '처리 상태', '관리자 메모', '정산일',
];

// 나중에 추가된 항목 — 이미 만들어진 시트(공용템플릿·현장 시트)에 열이 없으면 after 열 바로 뒤에 끼워 넣음.
// 열 삽입이라 월별 집계 등 다른 탭 수식의 참조는 시트가 알아서 옮겨 줌. after 열이 없는 양식은 손대지 않음
var ADDED_COLS = [
  { name: '대표 전화번호', after: '신청자' }, // 2026-12-02 추가 — 광고 내 기재 번호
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
  var data;
  try {
    data = JSON.parse(e.postData.contents);
  } catch (ex) {
    return json_({ ok: false, error: '잘못된 요청이에요' });
  }
  // 서류를 올리는 즉시 호출되는 자동 판독(구글 드라이브 OCR) — 접수와 별개, 잠금 불필요
  if (data && data.action === 'ocr') return json_(ocr_(data));
  return apply_(data);
}

function apply_(data) {
  var lock = LockService.getScriptLock();
  try {
    var site = resolveSite_(data && data.folder);
    if (!site) return json_({ ok: false, error: '드라이브에 현장 폴더가 없어요. 관리자에게 문의해 주세요' });
    var err = validate_(data);
    if (err) return json_({ ok: false, error: err });

    lock.waitLock(30000);

    var sheet = getSheet_(site, data);
    var headers = ensureHeaders_(sheet);
    var now = new Date();
    var receiptNo = nextReceiptNo_(sheet, headers, now);
    var company = safeName_(data.name);

    var folder = getOrCreate_(
      getOrCreate_(getOrCreate_(getOrCreate_(site.folder, CONFIG.DOCS_FOLDER_NAME), Utilities.formatDate(now, TZ, 'yyyy') + '년'),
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
    var sv = splitVat_(amt, data.vatIncluded !== false);
    var keys = headers.map(hkey_);
    var media = (data.medias || []).join(', ');
    // 패키지 전용 열이 없는 양식이면 매체 칸에 함께 기록
    if (data.pkg && keys.indexOf('패키지명') < 0) media += (media ? ' / ' : '') + '패키지: ' + data.pkg;
    var row = {
      '접수번호': receiptNo,
      '접수일시': now, // 날짜 값 — 월별 집계 수식이 이 값으로 월을 셈
      '본부': data.bon, '팀': data.team, '신청자': data.who, '대표전화번호': text_(data.repTel),
      '업체담당자': data.staff, '담당자연락처': text_(data.tel),
      '매체': media, '패키지명': data.pkg || '', '구성매체': data.pkgMedias || '',
      '신청금액': amt, '공급가': sv.supply, '부가세': sv.vat, '지원금액': Math.round(amt * (Number(data.rate) || 0)),
      '업체명': data.name, '대표자': data.ceo, '사업자번호': text_(data.bizno),
      '은행': data.bankName, '예금주': data.bankHolder, '계좌번호': text_(data.bankAcct),
      '견적서': links['견적서'], '사업자등록증': links['사업자등록증'], '통장사본': links['통장사본'],
      '서류폴더': folder.getUrl(), '처리상태': '접수',
    };
    sheet.appendRow(keys.map(function (k) { return row.hasOwnProperty(k) ? row[k] : ''; }));
    var dateCol = keys.indexOf('접수일시') + 1;
    if (dateCol > 0) sheet.getRange(sheet.getLastRow(), dateCol).setNumberFormat('yyyy-mm-dd hh:mm');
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
  // 대표 전화번호(repTel)는 페이지에서 필수 — 여기선 검사하지 않음(스크립트를 먼저 배포해도 이전 페이지 접수가 막히지 않게)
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

// 최상위 폴더 바로 아래의 현장 폴더(이미 있는 것만)
function resolveSite_(name) {
  name = String(name || '').trim();
  if (!name || /[\/]/.test(name)) return null;
  var it = DriveApp.getFolderById(CONFIG.ROOT_FOLDER_ID).getFoldersByName(name);
  return it.hasNext() ? { name: name, folder: it.next() } : null;
}

// 헤더 비교용 키: 띄어쓰기·괄호 내용·끝의 "링크" 제거 ("신청금액(VAT 별도)" → "신청금액")
function hkey_(h) {
  return String(h || '').replace(/\([^)]*\)/g, '').replace(/\s+/g, '').replace(/링크$/, '');
}

function findSheetFile_(folder, name) {
  var it = folder.getFilesByName(name);
  while (it.hasNext()) {
    var f = it.next();
    if (f.getMimeType() === MimeType.GOOGLE_SHEETS) return f;
  }
  return null;
}

// 현장 시트([현장폴더]_광고비신청관리)의 신청내역 탭.
// 없으면 공용템플릿을 복사해 만들고 설정 탭에 현장명·현장 코드를 채움(공용템플릿도 없으면 빈 시트)
function getSheet_(site, info) {
  var name = site.name + CONFIG.SHEET_SUFFIX;
  var file = findSheetFile_(site.folder, name);
  var created = false;
  if (!file) {
    var tpl = findSheetFile_(DriveApp.getFolderById(CONFIG.ROOT_FOLDER_ID), CONFIG.TEMPLATE_NAME);
    if (tpl) {
      file = tpl.makeCopy(name, site.folder);
    } else {
      file = DriveApp.getFileById(SpreadsheetApp.create(name).getId());
      file.moveTo(site.folder);
    }
    created = true;
  }
  var ss = SpreadsheetApp.open(file);
  prepareSettings_(ss, created ? { '현장명': info && info.projectName, '현장 코드': info && info.site } : {});
  return ss.getSheetByName(CONFIG.APPLY_TAB) || ss.getSheets()[0];
}

// 설정 탭(I열 항목명 / J열 값): 주어진 값 채우기 + 비어 있는 "집계 시작월"을 이번 달 1일로
// (엑셀 원본을 구글 시트로 변환하면 이 날짜 칸이 비어 월별 집계가 엉뚱한 연도로 나옴)
function prepareSettings_(ss, values) {
  // 엑셀에서 변환한 시트는 시간대가 미국으로 잡혀 접수일시·월 집계가 하루 밀림 → 한국 시간으로 고정.
  // 이때 미국 시간대로 채워졌던 집계 시작월(전달로 밀림)도 이번 달로 다시 씀
  var tzFixed = false;
  if (ss.getSpreadsheetTimeZone() !== TZ) {
    ss.setSpreadsheetTimeZone(TZ);
    tzFixed = true;
  }
  var st = ss.getSheetByName(CONFIG.SETTINGS_TAB);
  if (!st) return;
  var last = Math.min(st.getLastRow(), 60);
  if (last < 1) return;
  var labels = st.getRange(1, 9, last, 2).getValues();
  for (var r = 0; r < labels.length; r++) {
    var label = String(labels[r][0]).trim();
    var cell = st.getRange(r + 1, 10);
    if (values[label]) cell.setValue(values[label]);
    if (label === '집계 시작월' && (labels[r][1] === '' || tzFixed)) {
      // 한국 날짜 기준 이번 달 1일 — 문자열로 넣어 시트(한국 시간대)가 날짜로 해석하게 함
      cell.setValue(Utilities.formatDate(new Date(), TZ, 'yyyy-MM') + '-01').setNumberFormat('yyyy-mm');
    }
  }
}

function ensureHeaders_(sheet) {
  var lastCol = sheet.getLastColumn();
  var current = lastCol ? sheet.getRange(1, 1, 1, lastCol).getValues()[0].map(String) : [];
  if (!current.some(function (h) { return h.trim(); })) {
    sheet.getRange(1, 1, 1, HEADERS.length).setValues([HEADERS]).setFontWeight('bold').setBackground('#f1f3f4');
    sheet.setFrozenRows(1);
    return HEADERS.slice();
  }
  var headers = current.map(function (h) { return h.trim(); });
  ADDED_COLS.forEach(function (c) {
    var keys = headers.map(hkey_);
    if (keys.indexOf(hkey_(c.name)) >= 0) return;
    var at = keys.indexOf(hkey_(c.after));
    if (at < 0) return;
    sheet.insertColumnAfter(at + 1);
    var cell = sheet.getRange(1, at + 2);
    sheet.getRange(1, at + 1).copyTo(cell, SpreadsheetApp.CopyPasteType.PASTE_FORMAT, false);
    cell.setValue(c.name);
    headers.splice(at + 1, 0, c.name);
  });
  return headers;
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

// 신청 금액 → 공급가·부가세. VAT 별도면 금액 자체가 공급가 (lib/adfund/format.js splitVat 과 같은 규칙)
function splitVat_(amt, vatIncluded) {
  if (!vatIncluded) return { supply: amt, vat: Math.round(amt * 0.1) };
  var supply = Math.round(amt / 1.1);
  return { supply: supply, vat: amt - supply };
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

// ─── 서류 자동 판독 (구글 드라이브 OCR, 무료) ─────────────────
// 파일을 구글 문서로 변환(ocrLanguage=ko)해 글자를 뽑은 뒤, 항목 이름 주변의 값을 규칙으로 찾음.
// 임시 문서는 읽자마자 휴지통으로. 결과 형식은 신청 페이지가 그대로 칸에 채움.

var OCR_TYPES = { 'application/pdf': 1, 'image/jpeg': 1, 'image/png': 1, 'image/gif': 1, 'image/webp': 1 };

function ocr_(d) {
  try {
    if (!d || !resolveSite_(d.folder)) return { ok: false, error: '드라이브에 현장 폴더가 없어요' };
    if (!PARSERS[d.kind]) return { ok: false, error: '읽을 수 없는 서류예요' };
    if (!OCR_TYPES[d.type] || !d.data) return { ok: false, error: '이 형식은 자동으로 읽지 못해요. 직접 입력해 주세요' };
    if (d.data.length * 0.75 > CONFIG.MAX_FILE_BYTES) return { ok: false, error: '파일이 10MB를 넘어요' };
    var text = ocrText_(Utilities.newBlob(Utilities.base64Decode(d.data), d.type, 'ocr'));
    var out = { ok: true, kind: d.kind, fields: PARSERS[d.kind](text) };
    // 판독 규칙 점검용: debug:true 로 보내면 OCR 원문도 돌려줌(신청 페이지는 사용하지 않음)
    if (d.debug === true) out.text = text;
    return out;
  } catch (ex) {
    return { ok: false, error: '서류를 읽지 못했어요. 직접 입력해 주세요' };
  }
}

// Drive REST v3 multipart 업로드 → 구글 문서로 변환(OCR) → 텍스트 내보내기 → 임시 파일 삭제
function ocrText_(blob) {
  var token = ScriptApp.getOAuthToken();
  var boundary = 'adfund' + Utilities.getUuid();
  var meta = JSON.stringify({ name: 'adfund-ocr-tmp', mimeType: 'application/vnd.google-apps.document' });
  var payload = Utilities.newBlob(
    '--' + boundary + '\r\nContent-Type: application/json; charset=UTF-8\r\n\r\n' + meta +
    '\r\n--' + boundary + '\r\nContent-Type: ' + blob.getContentType() + '\r\n\r\n').getBytes()
    .concat(blob.getBytes())
    .concat(Utilities.newBlob('\r\n--' + boundary + '--').getBytes());
  var res = UrlFetchApp.fetch(
    'https://www.googleapis.com/upload/drive/v3/files?uploadType=multipart&ocrLanguage=ko&supportsAllDrives=true&fields=id', {
      method: 'post',
      contentType: 'multipart/related; boundary=' + boundary,
      payload: payload,
      headers: { Authorization: 'Bearer ' + token },
      muteHttpExceptions: true,
    });
  if (res.getResponseCode() >= 300) throw new Error('OCR 업로드 실패 ' + res.getResponseCode());
  var id = JSON.parse(res.getContentText()).id;
  try {
    var out = UrlFetchApp.fetch('https://www.googleapis.com/drive/v3/files/' + id + '/export?mimeType=text/plain', {
      headers: { Authorization: 'Bearer ' + token },
      muteHttpExceptions: true,
    });
    if (out.getResponseCode() >= 300) throw new Error('OCR 내보내기 실패 ' + out.getResponseCode());
    return out.getContentText('UTF-8');
  } finally {
    try { DriveApp.getFileById(id).setTrashed(true); } catch (ignore) {}
  }
}

// ─── 항목 추출 규칙 ───
// 값이 항목명과 같은 줄에 있거나 다음 줄에 있는 경우 모두 처리

function lines_(t) {
  return String(t || '').replace(/﻿/g, '').split(/\r?\n/)
    .map(function (l) { return l.replace(/[ \t 　]+/g, ' ').trim(); })
    .filter(function (l) { return l; });
}

// 항목명(정규식, 글자 사이 공백 허용) 뒤의 값. 같은 줄이 비면 다음 줄
function after_(ls, labelRe, stopRe) {
  for (var i = 0; i < ls.length; i++) {
    var m = ls[i].match(labelRe);
    if (!m) continue;
    var rest = ls[i].slice(m.index + m[0].length).replace(/^[\s:：)\]]+/, '');
    if (stopRe) rest = rest.split(stopRe)[0];
    rest = rest.trim();
    if (!rest && i + 1 < ls.length && !stopRe.test(ls[i + 1])) rest = ls[i + 1].split(stopRe)[0].trim();
    if (rest) return rest;
  }
  return '';
}

// 줄 맨 앞이 startRe 인 줄의 나머지(같은 줄에 값이 있을 때만)
function lineAfter_(ls, startRe, stopRe) {
  for (var i = 0; i < ls.length; i++) {
    var m = ls[i].match(startRe);
    if (!m) continue;
    var rest = ls[i].slice(m[0].length);
    if (stopRe) rest = rest.split(stopRe)[0];
    rest = rest.trim();
    if (rest) return rest;
  }
  return '';
}

function sp_(word) {
  return word.split('').join('\\s*');
}

function num_(s) {
  var n = Number(String(s || '').replace(/[^\d]/g, ''));
  return isFinite(n) ? n : 0;
}

function cleanName_(s) {
  return String(s || '').replace(/^[:：\s]+/, '').replace(/\s{2,}.*/, '').replace(/[|]/g, '').trim().slice(0, 40);
}

var BIZ_STOP = new RegExp('(' + ['대표자', '성명', '생년월일', '법인등록번호', '개업연월일', '사업장', '본점', '등록번호'].map(sp_).join('|') + ')');

function parseBiz_(t) {
  var ls = lines_(t);
  var all = ls.join('\n');
  var bm = all.match(/(\d{3})\s*[-–]\s*(\d{2})\s*[-–]\s*(\d{5})/);
  var company = cleanName_(after_(ls, new RegExp('(' + sp_('법인명') + '(\\s*\\(\\s*단체명\\s*\\))?|' + sp_('상호') + ')'), BIZ_STOP));
  // 법인 등록증은 "대표자(대표유형) : 홍길동" — 괄호 안 "대표유형"을 이름으로 읽지 않도록 항목명에 포함
  var ceo = after_(ls, new RegExp('(' + sp_('대표자') + '(\\s*\\(\\s*대\\s*표\\s*유\\s*형\\s*\\))?|' + sp_('성명') + ')'), BIZ_STOP);
  // 세로로 쓰인 "상 호"·"성 명"이 OCR에서 쪼개져 "호 : OO상사", "명: 홍길동"처럼 끝 글자+콜론만 남는 경우
  if (!company) company = cleanName_(lineAfter_(ls, /^호\s*[:：]\s*/, BIZ_STOP));
  if (!ceo) ceo = lineAfter_(ls, /^(명|표\s*자|자)\s*[:：]\s*/, BIZ_STOP);
  // "홍길동(공동대표),김철수(공동대표)" → "홍길동, 김철수"
  ceo = ceo.replace(/\([^)]*\)/g, ' ').split(/[,·]/).map(function (x) {
    return (x.match(/[가-힣]{2,5}(\s?외\s?\d+\s?명)?|[A-Za-z][A-Za-z ]{1,30}/) || [''])[0].trim();
  }).filter(function (x) { return x; }).slice(0, 3).join(', ');
  company = company.replace(/\s*-\s*/g, '-');
  return { company_name: company, ceo: ceo, biz_no: bm ? bm[1] + bm[2] + bm[3] : '' };
}

// 긴 이름 먼저 — "KEB하나"가 "하나"보다 먼저 잡히도록
var BANKS = [
  ['카카오뱅크', '카카오뱅크'], ['케이뱅크', '케이뱅크'], ['토스뱅크', '토스뱅크'], ['새마을금고', '새마을금고'],
  ['우체국', '우체국'], ['SC제일', 'SC제일은행'], ['제일은행', 'SC제일은행'], ['KEB하나', '하나은행'], ['하나은행', '하나은행'],
  ['KB국민', '국민은행'], ['국민은행', '국민은행'], ['NH농협', '농협은행'], ['농협', '농협은행'], ['IBK기업', '기업은행'],
  ['기업은행', '기업은행'], ['신한', '신한은행'], ['우리은행', '우리은행'], ['씨티', '씨티은행'], ['수협', '수협은행'],
  ['신협', '신협'], ['부산은행', '부산은행'], ['경남은행', '경남은행'], ['대구은행', '대구은행'], ['iM뱅크', 'iM뱅크'],
  ['광주은행', '광주은행'], ['전북은행', '전북은행'], ['제주은행', '제주은행'], ['산업은행', '산업은행'],
  ['Woori', '우리은행'], ['WOORI', '우리은행'], ['KB', '국민은행'], ['IBK', '기업은행'], ['하나', '하나은행'], ['우리', '우리은행'],
];

var BANK_STOP = new RegExp('(' + ['계좌번호', '계좌', '은행', '발급', '신규', '개설', '통장', '고객', '번호'].map(sp_).join('|') + ')');

function parseBank_(t) {
  var ls = lines_(t);
  var all = ls.join('\n');
  var bank = '';
  for (var i = 0; i < BANKS.length && !bank; i++) if (all.indexOf(BANKS[i][0]) >= 0) bank = BANKS[i][1];

  // 계좌번호: '계좌' 들어간 줄(또는 다음 줄)의 번호 우선, 없으면 문서 전체에서 10~14자리 번호
  var acctRe = /\d{2,6}(?:\s*-\s*\d{1,7}){1,4}|\d{10,14}/g;
  var okAcct = function (s) {
    var d = s.replace(/\D/g, '');
    return d.length >= 10 && d.length <= 16 && !/^01[016789]/.test(d) && !/^(19|20)\d{6}$/.test(d);
  };
  var acct = '';
  for (var j = 0; j < ls.length && !acct; j++) {
    if (!/계\s*좌|Account|No\./i.test(ls[j])) continue;
    [ls[j], ls[j + 1] || ''].forEach(function (l) {
      (l.match(acctRe) || []).forEach(function (c) { if (!acct && okAcct(c)) acct = c; });
    });
  }
  if (!acct) (all.match(acctRe) || []).forEach(function (c) { if (!acct && okAcct(c)) acct = c; });

  var holder = cleanName_(after_(ls, new RegExp('(' + sp_('예금주') + '|' + sp_('고객명') + '|' + sp_('성명') + '|' + sp_('명의') + ')'), BANK_STOP));
  holder = holder.replace(/\s*(고객님|님|귀하)$/, '');
  // "예금주" 항목 없이 "홍길동 님", "(주)더블루 고객님"처럼 인사말 줄에만 이름이 있는 통장
  if (!holder) {
    for (var h = 0; h < ls.length && !holder; h++) {
      var hm = ls[h].match(/^([가-힣A-Za-z0-9()㈜.,&\s]{2,30}?)\s*(고객님|님|귀하)\s*[,.!]?$/);
      if (hm && !/(감사|안녕|고객센터|이용)/.test(hm[1])) holder = hm[1].trim();
    }
  }
  return { bank_name: bank, account_holder: holder, account_number: acct.replace(/\s+/g, '') };
}

// 금액: 항목명 뒤 20자 안(줄바꿈 포함)의 첫 4자리 이상 숫자
function amountAfter_(all, words) {
  var re = new RegExp('(' + words.map(sp_).join('|') + ')[^\\d+]{0,20}?([\\d][\\d,\\.]{3,})', 'g');
  var m, best = 0;
  while ((m = re.exec(all))) {
    var n = num_(m[2].replace(/\.\d{1,2}$/, ''));
    if (n >= 1000) { best = n; break; }
  }
  return best;
}

function parseQuote_(t) {
  var ls = lines_(t);
  var all = ls.join('\n');
  var supply = amountAfter_(all, ['공급가액', '공급가', '공급금액']);
  var vat = amountAfter_(all, ['부가가치세', '부가세', '세액', 'VAT']);
  var total = amountAfter_(all, ['합계금액', '총합계', '총금액', '견적금액', '총액', '합계']);
  if (!total) {
    var won = all.match(/[₩￦]\s*([\d,]{4,})/);
    if (won) total = num_(won[1]);
  }
  if (!supply && total && vat && vat < total) supply = total - vat;
  // "부가세 별도" 견적서의 합계는 공급가
  if (!supply && total && /(부가세|VAT|부가가치세)\s*(별도|미포함)/i.test(all)) supply = total;
  // 공급자 상호: '공급자' 표 안의 상호를 우선
  var vendor = '';
  var si = ls.findIndex(function (l) { return /공\s*급\s*자(?!\s*받)/.test(l) && !/받\s*는/.test(l); });
  if (si >= 0) vendor = cleanName_(after_(ls.slice(si), new RegExp('(' + sp_('상호') + '|' + sp_('회사명') + '|' + sp_('업체명') + ')'), BIZ_STOP));
  if (!vendor) vendor = cleanName_(after_(ls, new RegExp('(' + sp_('상호') + '|' + sp_('회사명') + ')'), BIZ_STOP));
  return { vendor_name: vendor, supply_amount: supply, total_amount: total };
}

var PARSERS = { quote: parseQuote_, biz: parseBiz_, bank: parseBank_ };

// 권한 승인용 — 편집기에서 한 번 실행하면 드라이브·시트 권한 요청 창이 뜸
// 최상위 폴더 아래 모든 현장 폴더의 시트·첨부서류 폴더도 확인·준비(실행 로그에 현장별 결과)
function authorize() {
  UrlFetchApp.fetch('https://www.googleapis.com/drive/v3/about?fields=user', {
    headers: { Authorization: 'Bearer ' + ScriptApp.getOAuthToken() },
  });
  var root = DriveApp.getFolderById(CONFIG.ROOT_FOLDER_ID);
  var tpl = findSheetFile_(root, CONFIG.TEMPLATE_NAME);
  if (tpl) {
    var tss = SpreadsheetApp.open(tpl);
    prepareSettings_(tss, {});
    // 공용템플릿에도 추가 항목 열을 넣어 두어야 새 현장 시트(복사본)에 처음부터 열이 있음
    var tApply = tss.getSheetByName(CONFIG.APPLY_TAB);
    if (tApply) ensureHeaders_(tApply);
  }
  Logger.log(tpl ? '공용템플릿 OK' : '공용템플릿 없음 — 새 현장 시트는 빈 시트로 만들어짐');
  var it = root.getFolders();
  while (it.hasNext()) {
    var folder = it.next();
    getOrCreate_(folder, CONFIG.DOCS_FOLDER_NAME);
    var sheet = getSheet_({ name: folder.getName(), folder: folder }, null);
    var cols = ensureHeaders_(sheet).length;
    Logger.log(folder.getName() + ' OK — ' + sheet.getParent().getName() + ' / ' + sheet.getName() + ' 탭, 열 ' + cols + '개, 첨부서류 폴더 확인');
  }
}
