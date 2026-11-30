/**
 * Backend tiket KPKNL Lhokseumawe (Google Apps Script, terikat ke Google Sheet).
 * Setup: lihat README.md bagian "Google Sheets".
 * Petugas cukup mengubah kolom STATUS / POSISI di sheet -> langsung terbaca di website.
 */
const SHEET_NAME = 'Tiket';
const HEADERS = [
  'ticket_number', 'created_at', 'name', 'email', 'phone',
  'service_name', 'description', 'status', 'position_note', 'updated_at',
];
const COL_STATUS = 8, COL_NOTE = 9, COL_UPDATED = 10;

function doPost(e) {
  try {
    const body = JSON.parse(e.postData.contents);
    const secret = PropertiesService.getScriptProperties().getProperty('SHARED_SECRET');
    if (!secret || body.secret !== secret) return out_({ ok: false, error: 'unauthorized' });
    if (body.action === 'lookup') return out_(lookup_(String(body.ticketNumber || '')));
    if (body.action === 'create') return out_(create_(body.data || {}));
    return out_({ ok: false, error: 'bad_action' });
  } catch (err) {
    console.error(err);
    return out_({ ok: false, error: 'server_error' });
  }
}

function lookup_(raw) {
  const num = raw.trim().toUpperCase();
  if (!/^[A-Z0-9-]{6,40}$/.test(num)) return { ok: true, found: false };
  const sheet = sheet_();
  const last = sheet.getLastRow();
  if (last < 2) return { ok: true, found: false };
  const cell = sheet.getRange(2, 1, last - 1, 1)
    .createTextFinder(num).matchEntireCell(true).matchCase(false).findNext();
  if (!cell) return { ok: true, found: false };
  const r = sheet.getRange(cell.getRow(), 1, 1, HEADERS.length).getValues()[0];
  // Hanya kolom non-sensitif yang dikembalikan (tanpa nama/email/telepon).
  return {
    ok: true, found: true,
    ticket: {
      ticket_number: String(r[0]), service_name: String(r[5]),
      status: String(r[7] || 'Diterima'), position_note: r[8] ? String(r[8]) : null,
      updated_at: new Date(r[9] || r[1]).toISOString(),
    },
  };
}

function create_(d) {
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const props = PropertiesService.getScriptProperties();
    const year = new Date().getFullYear();
    const key = 'seq_' + year;
    const seq = Number(props.getProperty(key) || '0') + 1;
    props.setProperty(key, String(seq));
    const number = 'KPKNL-LHK-' + year + '-' + ('0000' + seq).slice(-4);
    const now = new Date();
    sheet_().appendRow([
      number, now, safe_(d.name, 100), safe_(d.email, 120), "'" + safe_(d.phone, 20),
      safe_(d.service_name, 80), safe_(d.description, 1000),
      'Diterima', 'Menunggu verifikasi berkas oleh petugas', now,
    ]);
    return { ok: true, ticket_number: number };
  } finally {
    lock.releaseLock();
  }
}

/** Petugas mengubah Status/Posisi manual -> updated_at terisi otomatis. */
function onEdit(e) {
  const s = e.range.getSheet();
  if (s.getName() !== SHEET_NAME || e.range.getRow() < 2) return;
  const c = e.range.getColumn();
  if (c === COL_STATUS || c === COL_NOTE) s.getRange(e.range.getRow(), COL_UPDATED).setValue(new Date());
}

function sheet_() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let s = ss.getSheetByName(SHEET_NAME);
  if (!s) {
    s = ss.insertSheet(SHEET_NAME);
    s.appendRow(HEADERS);
    s.setFrozenRows(1);
  }
  return s;
}

// Cegah formula injection (=, +, -, @) dan batasi panjang.
function safe_(v, max) {
  let t = String(v == null ? '' : v).replace(/[\u0000-\u001f]/g, ' ').trim().slice(0, max);
  if (/^[=+\-@]/.test(t)) t = "'" + t;
  return t;
}

function out_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}
