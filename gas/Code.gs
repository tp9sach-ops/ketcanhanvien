/**
 * GAS lưu trữ cho POS Nón Sơn.
 * Cách dùng: tạo 1 Google Sheet > Tiện ích mở rộng > Apps Script > dán file này.
 * Triển khai > Ứng dụng web > Thực thi bằng: Tôi > Ai có quyền truy cập: Bất kỳ ai > Triển khai.
 * Copy URL (/exec) dán vào nút ⚙ GAS trên trang POS.
 * Sheet tự tạo: SanPham, KhachHang, DonHang, CaBanHang.
 */
const HDR = {
  SanPham: ['Ma', 'Ten', 'Gia', 'Ton'],
  KhachHang: ['SDT', 'Ten'],
  DonHang: ['Id', 'Luc', 'NhanVien', 'SDT', 'ChiTiet', 'Tong', 'HinhThuc', 'GhiChu'],
  CaBanHang: ['Luc', 'TruongCa', 'NVBH', 'DauCa', 'BanTienMat', 'ThucTe', 'ChenhLech']
};

function sh_(n) {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let s = ss.getSheetByName(n);
  if (!s) {
    s = ss.insertSheet(n);
    s.appendRow(HDR[n]);
    s.setFrozenRows(1);
    if (n === 'SanPham' || n === 'KhachHang') s.getRange('A:A').setNumberFormat('@');
  }
  return s;
}
function out_(o) {
  return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
}
function rows_(n) {
  const s = sh_(n);
  return s.getLastRow() > 1 ? s.getRange(2, 1, s.getLastRow() - 1, HDR[n].length).getValues() : [];
}

function doGet(e) {
  if (e && e.parameter && e.parameter.action === 'init') {
    return out_({
      products: rows_('SanPham').map(r => ({ k: String(r[0]), n: r[1], p: +r[2] || 0, s: +r[3] || 0 })),
      customers: rows_('KhachHang').map(r => ({ p: String(r[0]), n: r[1] }))
    });
  }
  return out_({ ok: 1 });
}

function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(25000);
  try {
    const d = JSON.parse(e.postData.contents);
    if (d.action === 'order') order_(d.order);
    else if (d.action === 'session') session_(d.s);
    else if (d.action === 'customer') cust_(d.p, d.n);
    else if (d.action === 'import') import_(d.items);
    else return out_({ ok: 0, err: 'action?' });
    return out_({ ok: 1 });
  } catch (err) {
    return out_({ ok: 0, err: String(err) });
  } finally {
    lock.releaseLock();
  }
}

function order_(o) {
  sh_('DonHang').appendRow([o.id, o.at, o.staff || '', o.cust ? "'" + o.cust.p : '',
    o.lines.map(l => l.n + ' x' + l.q + (l.d ? ' (giảm ' + l.d + ')' : '')).join('; '),
    o.total, o.m === 'cash' ? 'Tiền mặt' : 'Chuyển khoản', o.note || '']);
  const sp = sh_('SanPham'), v = sp.getDataRange().getValues(), ix = {};
  v.forEach((r, i) => { if (i) ix[String(r[0])] = i; });
  o.lines.forEach(l => {
    const i = ix[l.k];
    if (i) { v[i][3] = (+v[i][3] || 0) - l.q; sp.getRange(i + 1, 4).setValue(v[i][3]); }
  });
}
function session_(s) {
  sh_('CaBanHang').appendRow([s.at, s.leader, s.staff, s.start, s.sales, s.real, s.real - s.start - s.sales]);
}
function cust_(p, n) {
  const s = sh_('KhachHang'), v = s.getDataRange().getValues();
  for (let i = 1; i < v.length; i++) if (String(v[i][0]) === String(p)) { s.getRange(i + 1, 2).setValue(n); return; }
  s.appendRow(["'" + p, n]);
}
function import_(items) {
  const sp = sh_('SanPham'), m = {};
  rows_('SanPham').forEach(r => { m[String(r[0])] = [String(r[0]), r[1], r[2], r[3]]; });
  items.forEach(x => { m[x.k] = [x.k, x.n, x.p, x.s]; });
  const rows = Object.keys(m).map(k => m[k]);
  if (sp.getLastRow() > 1) sp.getRange(2, 1, sp.getLastRow() - 1, 4).clearContent();
  if (rows.length) {
    sp.getRange(2, 1, rows.length, 1).setNumberFormat('@');
    sp.getRange(2, 1, rows.length, 4).setValues(rows);
  }
}
