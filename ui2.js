// ui2.js - nạp sau extra.js. Danh mục Nón Sơn (từ ảnh nonson.vn), màn hình mở ca / đóng ca / Trung tâm giống ảnh.
(function () {
  'use strict';
  // ---- Danh mục: mã web | tên | giá niêm yết | giá khuyến mãi web (0 = không). Nguồn: ảnh chụp nonson.vn/mu-bao-hiem-non-son
  const CAT = `BMP-TR143|Mũ bảo hiểm BMP-TR143|950000|0
SMP-XH569|Mũ bảo hiểm SMP-XH569|850000|425000
BTG-XM196|Mũ bảo hiểm BTG-XM196|750000|0
BTG-XH561|Mũ bảo hiểm BTG-XH561|750000|0
BMP-XM193|Mũ bảo hiểm BMP-XM193|950000|0
BMP-DN132|Mũ bảo hiểm BMP-DN132|950000|0
BKP-HG404|Mũ bảo hiểm BKP-HG404|1000000|0
SKP-XM182|Mũ bảo hiểm SKP-XM182|1000000|500000
BTG-TM450|Mũ bảo hiểm BTG-TM450|750000|0
SMP-DN090|Mũ bảo hiểm SMP-DN090|850000|425000
BTG-VG259|Mũ bảo hiểm BTG-VG259|750000|0
BTG-XM198|Mũ bảo hiểm BTG-XM198|750000|0
BTG-CM292|Mũ bảo hiểm BTG-CM292|750000|0
BTG-TM452|Mũ bảo hiểm BTG-TM452|750000|0
ATG-HG398|Mũ bảo hiểm ATG-HG398|650000|250000
ATG-XM194|Mũ bảo hiểm ATG-XM194|650000|250000
ATG-XH550|Mũ bảo hiểm ATG-XH550|650000|250000
BTG-XM197|Mũ bảo hiểm BTG-XM197|750000|0
CKT-XM197|Mũ bảo hiểm kính CKT-XM197|850000|0
BMP-XH549|Mũ bảo hiểm BMP-XH549|950000|0
BMP-XH551|Mũ bảo hiểm BMP-XH551|950000|0
BMP-DN131|Mũ bảo hiểm BMP-DN131|950000|0
BMP-HG404|Mũ bảo hiểm BMP-HG404|950000|0
SMP-HG402|Mũ bảo hiểm SMP-HG402|850000|425000
BTG-HG405|Mũ bảo hiểm BTG-HG405|750000|0
BMP-XH548|Mũ bảo hiểm BMP-XH548|950000|0
SMP-TR091|Mũ bảo hiểm SMP-TR091|850000|425000
BMP-TR141|Mũ bảo hiểm BMP-TR141|950000|0
BTG-DO363|Mũ bảo hiểm BTG-DO363|750000|0
SMP-TR101|Mũ bảo hiểm SMP-TR101|850000|425000
BTG-XH555|Mũ bảo hiểm BTG-XH555|750000|0
BTG-XH554|Mũ bảo hiểm BTG-XH554|750000|0
BTG-XH547|Mũ bảo hiểm BTG-XH547|750000|0
AKE-TR129|Mũ bảo hiểm trẻ em AKE-TR129|1000000|0
SMP-TR083|Mũ bảo hiểm SMP-TR083|850000|425000
BTG-DO362|Mũ bảo hiểm BTG-DO362|750000|0
BKP-TR137|Mũ bảo hiểm BKP-TR137|1000000|0
APE-TR140|Mũ bảo hiểm trẻ em APE-TR140|850000|0
BMP-TR140|Mũ bảo hiểm BMP-TR140|950000|0
BTG-XH542|Mũ bảo hiểm BTG-XH542|750000|350000
BMP-TR138|Mũ bảo hiểm BMP-TR138|950000|0
BMP-TR137|Mũ bảo hiểm BMP-TR137|950000|0
BMP-TM451|Mũ bảo hiểm BMP-TM451|950000|0
EMP-DN130|Mũ bảo hiểm thể thao EMP-DN130|1500000|0
EMP-DN125|Mũ bảo hiểm thể thao EMP-DN125|1500000|0
EMP-TR133|Mũ bảo hiểm thể thao EMP-TR133|1500000|0
BKP-DN089|Mũ bảo hiểm BKP-DN089|1000000|0
DMP-DN127-D|Mũ bảo hiểm DMP-DN127-D|1500000|0`.split('\n').map(l => { const a = l.split('|'); return { k: a[0], n: a[1], p: +a[2], s: +a[3] }; });
  const CATK = new Set(CAT.map(c => c.k)), SALE = {};
  CAT.forEach(c => SALE[c.k] = c.s);
  const BAR = { '201710073': '2240000230986' };
  const QUICK = ['209000001', '211100001', '302010001', '302010002', '302010003', '302010004', '302020001'];
  const esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const G = o => Object.assign(window, o);
  // sản phẩm danh mục web chưa nhập tồn thật => bán không bị chặn vì hết hàng
  const NOTR = k => CATK.has(k) && !(S.tr && S.tr[k]);
  Object.assign(STAFF, S.staffX || {});
  S.last = S.last || { at: '03/04/2026 21:54:36', real: 6996000 };

  function mergeCat() {
    CAT.forEach(c => { if (!PROD[c.k]) PROD[c.k] = [c.n, c.p, 0]; if (S.stock[c.k] == null) S.stock[c.k] = 0; });
    S.prod = PROD;
  }
  const _render = window.render;
  window.render = function () { mergeCat(); _render(); };

  // ---- ca bán hàng: tiện ích
  const ses = () => { const s = S.ses; s.deps = s.deps || []; s.exps = s.exps || []; s.tab = s.tab || 'pay'; return s; };
  const sum = a => a.reduce((x, y) => x + y.amt, 0);
  const dep = () => sum(ses().deps.filter(d => d.type === 'in'));
  const rdep = () => sum(ses().deps.filter(d => d.type === 'out'));
  const expT = () => sum(ses().exps);
  const expected = () => S.ses.start + S.ses.sales + dep() - rdep() - expT();
  const sno = () => { const d = new Date(), p = n => String(n).padStart(2, '0'); S.sesNo = (S.sesNo || 9883) + 1; return `POS/${d.getFullYear()}/${p(d.getMonth() + 1)}/${p(d.getDate())}/${S.sesNo}`; };
  const names = codes => String(codes || '').split(',').filter(Boolean).map(c => STAFF[c] ? c + ' - ' + STAFF[c] : c).join(', ');

  const css = document.createElement('style');
  css.textContent = `.rib{position:fixed;top:34px;left:-46px;width:220px;transform:rotate(-45deg);background:#e5484d;opacity:.85;color:#fff;text-align:center;font-size:10px;padding:4px;z-index:5;pointer-events:none}
.ver{position:fixed;left:0;bottom:0;background:#e5484d;color:#fff;font-size:12px;padding:6px 10px;z-index:5;opacity:.9}
.tag{display:inline-block;background:#7bb8c9;color:#fff;font-size:11px;padding:1px 5px;border-radius:2px}
.lc{margin:12px 0 0 auto;max-width:360px;font-size:14px}.lc div{display:flex;justify-content:space-between;padding:2px 0}
.qb{border:1px solid #e91e8c;color:#e91e8c;padding:1px 10px;border-radius:2px;display:inline-block}.red{color:#d33}
.qk{display:flex;align-items:center;gap:6px;background:#fff;padding:6px;overflow:hidden}.qk div.q{flex:1;display:flex;gap:6px;overflow-x:auto}.qk .qi{min-width:96px;text-align:center;color:#e91e8c;font-size:11px;cursor:pointer}.qk .qi i{display:block;width:34px;height:34px;margin:0 auto 2px;border-radius:50%;background:#eee;font-style:normal;line-height:34px;color:#aaa}
.qk .ar{border:0;background:#eee;color:#e91e8c;width:34px;height:34px;border-radius:50%;cursor:pointer}
.lg{color:#e91e8c;font-weight:900;font-size:13px;line-height:1;text-align:center;letter-spacing:1px}.lg b{display:block;font-size:26px}
.wf{color:#4caf50;font-weight:700}
.tb{display:flex;gap:2px;border-bottom:1px solid #ddd;margin-top:14px}.tb span{padding:9px 16px;background:#f3f3f3;cursor:pointer;font-size:13px}.tb .on{background:#714b67;color:#fff}
.two{display:flex;justify-content:space-between;gap:20px;flex-wrap:wrap}.two>div{min-width:280px;flex:1}.sm{max-width:360px}.sm div{display:flex;justify-content:space-between;padding:3px 0}
.hm{min-height:92vh;background:linear-gradient(135deg,#f3c9dc,#7c6473);color:#fff;padding:14px}.hm .top{display:flex;justify-content:space-between;font-size:13px}.hm .apps{text-align:center;margin-top:50px}.hm .app{color:#fff}.hm .lgo{text-align:center;margin-top:70px}
.nav{background:#714b67;color:#fff;display:flex;align-items:center;flex-wrap:wrap;gap:4px;padding:0 12px;position:relative}.nav b{font-size:18px;margin-right:14px;padding:12px 0;cursor:pointer}.nav a{color:#fff;padding:14px 8px;font-size:13px;cursor:pointer;white-space:nowrap}.nav a.on{background:#5a3c52}
.dd{position:absolute;right:120px;top:46px;background:#fff;color:#333;box-shadow:0 2px 8px #0005;min-width:250px;z-index:7;font-size:13px;padding:6px 0}.dd div{padding:6px 18px;cursor:pointer}.dd div:hover{background:#eee}.dd small{display:block;padding:6px 12px 0;color:#999;font-size:11px}
.kb{display:grid;grid-template-columns:repeat(auto-fill,minmax(230px,1fr));gap:12px;padding:12px}.kb>div{background:#fff;border-left:4px solid #e8a35a;padding:12px;min-height:110px}.kb h4{margin:0 0 12px;color:#00747a}.kb .rd{display:inline-block;background:#00a09d;color:#fff;font-size:12px;padding:6px 10px}
.fm{background:#fff;padding:16px 24px;margin:12px}.fm .r{display:flex;align-items:center;border-bottom:1px solid #ddd;padding:6px 0;gap:10px}.fm .r>b{width:200px;font-size:13px;color:#333}.fm .r input[type=text],.fm .r select{border:0;outline:0;flex:1;padding:4px}
.kt{background:#d9534f;color:#fff;font-size:12px;padding:2px 6px;margin-right:4px}.kt2{background:#555;color:#fff;font-size:12px;padding:2px 8px;border-radius:10px}
.acl{position:absolute;background:#fff;box-shadow:0 2px 8px #0005;z-index:6;font-size:13px;min-width:420px}.acl div{padding:7px 12px;cursor:pointer}.acl div:hover{background:#eee}`;
  document.head.appendChild(css);

  const RIB = `<div class="rib">Bắc Trung Bộ &amp; Tây Nam Bộ (POS)</div>`;
  const VER = `<div class="ver">POS version: Official v2.0.1</div>`;
  const BAR_ODOO = `<div class="odoo"><b>⠿ POS</b><span style="flex:1"></span><span>06001</span></div>`;
  const STEPS = n => `<div class="st">${['QUẢN LÝ MỞ CA', 'ĐANG XỬ LÝ', 'QUẢN LÝ ĐÓNG CA', 'ĐÃ ĐÓNG VÀ HẠCH TOÁN'].map((x, i) => `<span class="${i == n ? 'on' : ''}">${x}</span>`).join('')}</div>`;
  const LOGO = `<div class="lg"><b>S</b>NÓN SƠN</div>`;

  // ---- màn hình 1: thẻ POS (Quản lý mở ca)
  function cardView() {
    return `${RIB}${BAR_ODOO}<div class="pg"><div class="cf"><h3 style="margin:0">CH06001 - CTO Cần Thơ 1</h3><span class="tag">Quản lý mở ca</span><p>06001</p><button class="btn" onclick="ses_open()">MỞ CA BÁN HÀNG</button><button class="btn" onclick="init();toast('Đang cập nhật dữ liệu...')">CẬP NHẬT DỮ LIỆU</button><div class="lc"><div>Lần đóng ca cuối: <b>${esc(S.last.at)}</b></div><div>Số dư tiền mặt: <b>${fmt(S.last.real)}</b></div></div></div></div>${VER}`;
  }
  // ---- màn hình 2: form ca bán hàng (SỬA > nhập Trưởng ca / NVBH > LƯU > MỞ CA BÁN HÀNG)
  function formView() {
    const s = ses(), ed = s.edit;
    const dl = `<datalist id="dl">${Object.keys(STAFF).map(c => `<option value="${c}">${esc(STAFF[c])}</option>`).join('')}</datalist>`;
    return `${RIB}${BAR_ODOO}<div class="pg"><div style="color:#666">POS / ${esc(s.no)}</div>${ed ? `<button class="btn" onclick="ses_save()">LƯU</button><button class="btn g" onclick="S.ses.edit=false;save()">HỦY</button>` : `<button class="btn" onclick="S.ses.edit=true;save()">SỬA</button>`}<button class="btn" onclick="ses_doOpen()">MỞ CA BÁN HÀNG</button><button class="btn g" onclick="S.ses.step='card';save()">← Quay lại</button>${STEPS(0)}<div class="cf"><h2>Ca bán hàng: ${esc(s.no)}</h2>${dl}
<label>Người phụ trách</label><b>06001</b>
<label>Trưởng ca (nhập mã, VD CHT01)</label>${ed ? `<input id="f1" list="dl" value="${esc(s.leader)}" placeholder="Mã Trưởng ca">` : `<b>${esc(names(s.leader))}</b>`}
<label>Nhân viên bán hàng (nhập mã tất cả NV, cách nhau dấu phẩy)</label>${ed ? `<input id="f2" list="dl" value="${esc(s.staffAll || '')}" placeholder="VD: NS00451, NS00452">` : `<b>${esc(names(s.staffAll))}</b>`}
<label>POS</label><b>CH06001 - CTO Cần Thơ 1</b>${ed ? `<br><button class="btn g" onclick="staffDlg()">+ Thêm nhân viên mới</button>` : ''}<p style="margin-top:14px">Tổng tiền đầu ca: <b>${fmt(0)}</b></p></div>${tabsHTML(false)}</div>${VER}`;
  }
  const tabsHTML = live => {
    const s = ses(), t = s.tab;
    let body = '';
    if (t === 'pay') { const os = S.orders.filter(o => o.ses === s.no); body = os.length ? `<table><tr><th>Đơn</th><th>Thời gian</th><th>Hình thức</th><th>Tổng</th></tr>${os.map(o => `<tr><td>${esc(o.id)}</td><td>${esc(o.at)}</td><td>${o.m === 'cash' ? 'Tiền mặt' : 'Chuyển khoản'}</td><td>${fmt(o.total)}</td></tr>`).join('')}</table>` : '<p style="padding:10px;color:#888">Chưa có giao dịch</p>'; }
    if (t === 'dep') body = `${live ? '<button class="btn" onclick="depDlg()">+ Thêm đơn cọc</button>' : ''}${s.deps.length ? `<table><tr><th>Loại</th><th>Khách/Ghi chú</th><th>Số tiền</th></tr>${s.deps.map(d => `<tr><td>${d.type === 'in' ? 'Nhận cọc' : 'Trả cọc'}</td><td>${esc(d.who)}</td><td>${fmt(d.amt)}</td></tr>`).join('')}</table>` : '<p style="padding:10px;color:#888">Chưa có đơn cọc</p>'}`;
    if (t === 'exp') body = `${live ? '<button class="btn" onclick="expDlg()">+ Thêm chi phí</button>' : ''}${s.exps.length ? `<table><tr><th>Lý do</th><th>Số tiền</th></tr>${s.exps.map(d => `<tr><td>${esc(d.why)}</td><td>${fmt(d.amt)}</td></tr>`).join('')}</table>` : '<p style="padding:10px;color:#888">Chưa có chi phí</p>'}`;
    return `<div class="tb">${[['pay', 'Thanh toán'], ['dep', 'Đơn cọc'], ['exp', 'Chi Phí']].map(x => `<span class="${t === x[0] ? 'on' : ''}" onclick="S.ses.tab='${x[0]}';save()">${x[1]}</span>`).join('')}</div><div class="cf" style="margin-top:0">${body}</div>`;
  };
  // ---- màn hình 3: ca đang xử lý (TIẾP TỤC BÁN / ĐÓNG CA BÁN HÀNG)
  function openView() {
    const s = ses();
    return `${RIB}${BAR_ODOO}<div class="pg"><div style="color:#666">POS / ${esc(s.no)}</div><button class="btn" onclick="S.posing=1;save()">TIẾP TỤC BÁN</button><button class="btn" onclick="doClose()">ĐÓNG CA BÁN HÀNG</button>${STEPS(1)}<div class="cf"><h2>Ca bán hàng: ${esc(s.no)}</h2><div class="two"><div>Người phụ trách: <b>06001</b><br>Trưởng ca: <b>${esc(names(s.leader))}</b><br>Nhân viên bán hàng: <b>${esc(names(s.staffAll))}</b><br>POS: <b>CH06001 - CTO Cần Thơ 1</b></div><div>Ngày giờ mở ca: <b>${esc(s.at)}</b><br>Ghi chú: <span style="color:#999">${esc(s.note || '')}</span></div></div>
<div class="two" style="margin-top:14px"><div class="sm"><div><b>Tổng tiền đầu ca:</b><b>${fmt(s.start)}</b></div><div><span>+ Giao dịch:</span><span>${fmt(s.sales)}</span></div><div><span>+ Đơn nhận cọc:</span><span>${fmt(dep())}</span></div><div><span>- Đơn trả cọc:</span><span>${fmt(rdep())}</span></div><div><span>- Chi phí:</span><span>${fmt(expT())}</span></div><div><span>= Tổng tiền kết ca:</span><span>${fmt(expected())}</span></div></div><div class="sm"><div><b>Tổng tiền kết ca thực tế:</b><b>${fmt(s.real || 0)}</b></div><div style="margin-top:40px"><b>Chênh lệch:</b><b>${fmt(s.real ? s.real - expected() : 0)}</b></div></div></div></div>${tabsHTML(true)}</div>${VER}`;
  }
  // ---- màn hình bán hàng
  const lr = l => {
    const ref = (l.n.match(/NS\d{3}[A-Z]{3}/) || [])[0], pct = l.d > 0 && l.p * l.q ? Math.round(l.d / (l.p * l.q) * 100) : 0;
    return `<tr><td>${esc(l.k)}${BAR[l.k] ? `<br><small>${BAR[l.k]}</small>` : ''}</td><td>${esc(l.n)}${ref ? `<br><i><small>(${ref})</small></i>` : ''}<br><small>${l.d > 0 ? `Giảm giá: ${pct}%<br>` : ''}NV bán hàng: ${esc(l.staff)}</small>${l.d > 0 ? `<br><small class="red">Áp dụng chiết khấu tay</small>` : ''}</td><td><span class="qb">${l.q}</span></td><td>${fmt(l.p)}</td><td>${fmt(l.d || 0)}</td><td>${fmt(lineAmt(l))}</td></tr>`;
  };
  function sellView() {
    const T = totals();
    return `<div class="hd">${LOGO}<button class="c" onclick="qty(-1)">−</button><span>${S.cart.length ? S.cart[S.cart.length - 1].q : 0}</span><button class="c" onclick="qty(1)">+</button><span class="sp">CH06001 CTO Cần Thơ 1</span><input id="q" placeholder="🔍 Tìm kiếm (mã/tên SP, mã NV)" onkeydown="if(event.keyCode==13){search(this.value);this.value=''}"><span class="wf">${navigator.onLine === false ? '✖' : '◉'}</span><button class="btn g" onclick="S.posing=0;save()">Đóng</button></div><div class="pg" style="min-height:62vh">${S.cart.length ? `<table><tr><th>Mã SP</th><th>Sản phẩm</th><th>SL</th><th>Đơn giá</th><th>Chiết khấu</th><th>Thành tiền</th></tr>${S.cart.map(lr).join('')}</table>` : `<p style="text-align:center;margin-top:60px">🛒<br><b style="color:#e91e8c">Vui lòng chọn sản phẩm</b></p>`}<p style="text-align:center">Nhân viên bán hàng: <b>${esc(S.staff || '(B1: nhập mã nhân viên bán ở thanh tìm kiếm)')}</b></p>${S.cust ? `<p>Khách: <b>${esc(S.cust.n)}</b> - ${esc(S.cust.p)}</p>` : ''}${S.note ? `<p>Ghi chú: ${esc(S.note)}</p>` : ''}<div class="tot"><div><span>Tổng Tiền:</span><span>${fmt(T.sub)}</span></div><div><span>Giảm Giá:</span><span>${fmt(T.od)}</span></div><div class="t"><span>Thành Tiền:</span><span>${fmt(T.total)}</span></div></div></div><div class="bar"><button class="pay" onclick="pay()">Thanh toán ›</button><button onclick="custDlg()">👤<br>Khách hàng</button><button onclick="noteDlg()">✏️<br>Ghi chú</button><button onclick="todo('Đổi hàng')">⇄<br>Đổi hàng</button><button onclick="todo('Chênh lệch đổi')">▭<br>Chênh lệch đổi</button><button onclick="discStart()">%<br>Chiết khấu</button><button onclick="coupon()">🎁<br>Coupon/Voucher</button><button onclick="del()">✖<br>Xoá</button><button onclick="todo('Xuất HĐĐT')">📄<br>Xuất HĐĐT</button><button onclick="lookup()">📄<br>Tra cứu đơn hàng</button></div><div class="qk"><button class="ar" onclick="document.getElementById('qq').scrollBy(-250,0)">‹</button><div class="q" id="qq">${QUICK.map(c => `<div class="qi" onclick="quick('${c}')"><i>📷</i>${c}</div>`).join('')}</div><button class="ar" onclick="document.getElementById('qq').scrollBy(250,0)">›</button></div>`;
  }
  window.saleView = function () {
    const s = ses();
    if (s.st === 'open') return S.posing ? sellView() : openView();
    return s.step === 'form' ? formView() : cardView();
  };

  // ---- thao tác ca
  G({
    ses_open() { const s = ses(); s.st = 'new'; s.step = 'form'; s.edit = false; s.no = sno(); s.leader = ''; s.staff = ''; s.staffAll = ''; save(); },
    ses_save() {
      const s = ses(), l = $('#f1').value.trim().toUpperCase(), a = $('#f2').value.split(/[,;\s]+/).filter(Boolean).map(x => x.toUpperCase());
      if (l && !STAFF[l]) return toast('Mã Trưởng ca không đúng: ' + l);
      const bad = a.find(x => !STAFF[x]); if (bad) return toast('Mã nhân viên không đúng: ' + bad);
      s.leader = l; s.staffAll = a.join(','); s.staff = a[0] || ''; s.edit = false; save();
    },
    ses_doOpen() { const s = ses(); if (!s.leader || !s.staff) return toast('Bấm SỬA, nhập Trưởng ca + Nhân viên bán hàng rồi bấm LƯU'); doOpen(); },
    quick(c) { if (PROD[c]) return addP(c); toast('Mã ' + c + ' chưa có trong danh mục. Nhập từ Excel ở Trung tâm > Tồn kho'); },
    staffDlg() { modal('Thêm nhân viên', `<div style="padding:0 12px">Mã nhân viên<input id="sx1" placeholder="NS00453"> Họ tên<input id="sx2"></div>`, `<button class="btn p" onclick="staffSave()">Lưu</button>`); },
    staffSave() { const c = $('#sx1').value.trim().toUpperCase(), n = $('#sx2').value.trim(); if (!c || !n) return toast('Nhập mã và tên'); S.staffX = S.staffX || {}; S.staffX[c] = n; STAFF[c] = n; closeM(); save(); },
    depDlg() { modal('Thêm đơn cọc', `<div style="padding:0 12px">Loại<select id="d1"><option value="in">Nhận cọc</option><option value="out">Trả cọc</option></select>Khách / ghi chú<input id="d2">Số tiền<input id="d3" type="number" min="1"></div>`, `<button class="btn p" onclick="depSave()">Lưu</button>`); },
    depSave() { const a = +$('#d3').value; if (!(a > 0)) return toast('Nhập số tiền'); ses().deps.push({ type: $('#d1').value, who: $('#d2').value.trim(), amt: a }); closeM(); save(); },
    expDlg() { modal('Thêm chi phí', `<div style="padding:0 12px">Lý do chi<input id="e1">Số tiền<input id="e2" type="number" min="1"></div>`, `<button class="btn p" onclick="expSave()">Lưu</button>`); },
    expSave() { const a = +$('#e2').value, w = $('#e1').value.trim(); if (!(a > 0) || !w) return toast('Nhập lý do và số tiền'); ses().exps.push({ why: w, amt: a }); closeM(); save(); },
    chkClose() { const t = sumC(), e = expected(); $('#df').innerHTML = `Chênh lệch: <b style="color:${t == e ? 'green' : 'red'}">${fmt(t - e)}</b>`; return t; },
    doClose() {
      const s = ses();
      modal('Đóng ca bán hàng', `<div style="padding:0 12px;line-height:1.9">Tổng tiền đầu ca: ${fmt(s.start)}<br>+ Giao dịch: ${fmt(s.sales)}<br>+ Đơn nhận cọc: ${fmt(dep())}<br>- Đơn trả cọc: ${fmt(rdep())}<br>- Chi phí: ${fmt(expT())}<br><b>= Tổng tiền kết ca: ${fmt(expected())}</b><br>Đếm tiền thực tế:</div>` + countHTML() + `<div id="df" style="padding:8px 12px"></div>`, `<button class="btn" onclick="chkClose()">Tính chênh lệch</button><button class="btn p" onclick="confirmClose()">ĐÓNG CA</button>`);
    },
    confirmClose() {
      const t = chkClose(), s = ses(), e = expected();
      s.st = 'closed'; s.real = t; s.step = 'card'; S.last = { at: new Date().toLocaleString('vi-VN'), real: t };
      post('session', { s: { at: s.at, no: s.no, leader: STAFF[s.leader], staff: names(s.staffAll), start: s.start, sales: s.sales, dep: dep(), rdep: rdep(), exp: expT(), expected: e, real: t } });
      S.cart = []; S.posing = 0; closeM(); toast('Đã đóng ca. Chênh lệch ' + fmt(t - e)); save();
    },
    addP(k) {
      if (!NOTR(k) && (S.stock[k] ?? 0) <= 0) return toast('Hết hàng tồn kho');
      closeM(); const l = S.cart.find(l => l.k === k && l.q > 0);
      l ? l.q++ : S.cart.push({ k, n: PROD[k][0], p: PROD[k][1], q: 1, d: 0, staff: S.staff }); save();
    },
    search(v) {
      v = v.trim(); if (!v) return; const U = v.toUpperCase();
      if (STAFF[U]) { S.staff = STAFF[U]; return save(); }
      if (!S.staff) return toast('B1: nhập mã nhân viên bán trước');
      const q = v.toLowerCase(), m = PROD[v] ? [v] : PROD[U] ? [U] : Object.keys(PROD).filter(k => k.toLowerCase().includes(q) || PROD[k][0].toLowerCase().includes(q));
      if (!m.length) return toast('Không tìm thấy mã/sản phẩm');
      if (m.length > 1) { MM = m.slice(0, 40); return list('Chọn sản phẩm (' + m.length + ' kết quả)', MM.map(k => PROD[k][0] + ' — ' + k + ' — ' + fmt(PROD[k][1]) + (SALE[k] ? ' (web KM ' + fmt(SALE[k]) + ')' : '') + ' — tồn ' + (NOTR(k) ? 'chưa nhập' : (S.stock[k] ?? 0))), 'i=>addP(MM[i])'); }
      addP(m[0]);
    }
  });
  const _confirmOpen = window.confirmOpen;
  window.confirmOpen = function () { _confirmOpen(); const s = ses(); s.deps = []; s.exps = []; s.tab = 'pay'; s.edit = false; s.real = 0; save(); };
  const _doOpen = window.doOpen;
  window.doOpen = function () { _doOpen(); const g = document.querySelector('#m .f .g'); if (g) g.textContent = 'HỦY'; };
  const _doPay = window.doPay;
  window.doPay = function () {
    const ks = S.cart.map(l => l.k), n0 = S.orders.length;
    _doPay();
    if (S.orders.length > n0) S.orders[0].ses = S.ses.no;
    ks.forEach(k => { if (NOTR(k)) S.stock[k] = 0; });
    save();
  };
  const _doImp = window.doImp;
  window.doImp = function () {
    const ks = []; (($('#imp') || { value: '' }).value).split('\n').forEach(l => { const c = l.split(l.includes('\t') ? '\t' : ';')[0].trim(); if (c) ks.push(c); });
    _doImp(); S.tr = S.tr || {}; ks.forEach(k => { if (PROD[k]) S.tr[k] = 1; }); save();
  };
  const _init = window.init;
  window.init = async function () { await _init(); S.tr = S.tr || {}; Object.keys(PROD).forEach(k => { if (S.stock[k] > 0) S.tr[k] = 1; }); save(); };

  // ---- LINK TRUNG TÂM
  let Q = { sp: '', inc0: true, inc1: false, kho: true }, R = null;
  const MENU = [['Màn hình điều khiển', 'dash'], ['Tất cả phiếu kho', 'x:Tất cả phiếu kho'], ['Nhập điều chuyển từ Excel', 'x:Nhập điều chuyển từ Excel'], ['Điều chuyển kho', 'x:Điều chuyển kho'], ['Kiểm kê', 'x:Kiểm kê'], ['Dữ liệu gốc', 'x:Dữ liệu gốc']];
  const REP = [['Tồn kho', null], ['Tồn kho hiện tại', 'cur'], ['Tồn kho điều phối', 'x:Tồn kho điều phối'], ['Báo cáo xuất nhập tồn', 'x:Báo cáo xuất nhập tồn'], ['Báo cáo xuất nhập tồn chi tiết', 'x:Báo cáo xuất nhập tồn chi tiết'], ['Dự báo mức tồn kho', 'x:Dự báo mức tồn kho'], ['Điều chuyển', null], ['Điều chuyển kho chi tiết', 'x:Điều chuyển kho chi tiết'], ['Điều chuyển sửa chữa chi tiết', 'x:Điều chuyển sửa chữa chi tiết'], ['Dòng dịch chuyển', null], ['Dịch chuyển kho', 'x:Dịch chuyển kho'], ['Dịch chuyển sản phẩm', 'mv'], ['Mã vận đơn', 'x:Mã vận đơn']];
  const KB = ['Nhập kho hàng mua', 'Xuất kho trả hàng mua', 'Xuất bán online', 'Trả hàng bán Online', 'Nhập kho trả hàng không bill (ONLINE)', 'Xuất kho hàng bán', 'Xuất hàng điều chuyển', 'Nhập hàng điều chuyển', 'Dịch chuyển nội bộ', 'Điều chỉnh giảm tồn'];
  const navHTML = () => `<div class="nav"><b onclick="S.cview='';save()">⠿ Tồn kho</b>${MENU.map(m => `<a class="${S.cm === m[1] ? 'on' : ''}" onclick="cgo('${m[1]}')">${m[0]}</a>`).join('')}<a class="${S.rmenu || (S.cm === 'cur' || S.cm === 'mv') ? 'on' : ''}" onclick="S.rmenu=!S.rmenu;save()">Báo cáo</a><span style="flex:1"></span><span style="font-size:13px">CTO Cần Thơ 1</span>${S.rmenu ? `<div class="dd">${REP.map(r => r[1] ? `<div onclick="cgo('${r[1]}')">${r[0]}</div>` : `<small>${r[0]}</small>`).join('')}</div>` : ''}</div>`;
  const rows = () => {
    const q = Q.sp.trim().toLowerCase();
    return Object.keys(PROD).filter(k => !q || k.toLowerCase().includes(q) || PROD[k][0].toLowerCase().includes(q)).map(k => ({ k, n: PROD[k][0], p: PROD[k][1], s: NOTR(k) ? null : (S.stock[k] ?? 0) })).filter(r => Q.inc0 || r.s == null || r.s !== 0);
  };
  function curView() {
    const tot = R ? R.reduce((a, r) => a + (r.s || 0), 0) : 0;
    return `<div class="fm"><div class="r"><b>Khu vực</b><select><option>Tây Nam Bộ</option></select></div><div class="r"><b>Tỉnh / Thành phố</b><select><option>Cần Thơ</option></select></div><div class="r"><b>Kho</b>${Q.kho ? `<button class="btn" style="background:#d9534f" onclick="Qkho(0)">🗑 Gỡ bỏ tất cả</button><span class="kt2">CH06001: CTO Cần Thơ 1 <a style="cursor:pointer" onclick="Qkho(0)">✖</a></span>` : `<button class="btn g" onclick="Qkho(1)">Chọn kho CH06001: CTO Cần Thơ 1</button>`}</div><div class="r"><b>Vị trí</b><input type="text"></div><div class="r"><b>Ngành hàng</b><input type="text" value="Mũ bảo hiểm"></div><div class="r"><b>Màu sắc</b><input type="text"></div><div class="r" style="position:relative"><b>Sản phẩm</b><input type="text" id="sp" value="${esc(Q.sp)}" autocomplete="off" placeholder="Nhập mã/tên sản phẩm (bỏ trống để dò tồn đầu ngày)" oninput="acSug(this.value)"><div id="ac" class="acl" style="top:34px;left:200px"></div></div><div class="r"><b>Bao gồm SL = 0</b><input type="checkbox" id="i0" ${Q.inc0 ? 'checked' : ''}></div><div class="r"><b>Bao gồm các cửa hàng đã đóng cửa</b><input type="checkbox" id="i1" ${Q.inc1 ? 'checked' : ''}></div><div class="r"><b>Tổng SL hiện tại</b><span>${tot}</span><span style="margin-left:auto">SL sắp nhập 0</span></div><div style="margin-top:14px"><button class="btn" style="background:#00a09d" onclick="loadR()">TẢI DỮ LIỆU</button><button class="btn g" onclick="expR()">XUẤT BÁO CÁO</button><button class="btn p" onclick="impDlg()">NHẬP SẢN PHẨM TỪ EXCEL</button><button class="btn" onclick="pushCat()">ĐẨY DANH MỤC LÊN GAS</button></div></div>${R ? `<div style="margin:12px;overflow-x:auto"><table><tr><th>Sản phẩm</th><th>Mã tham chiếu cũ</th><th>Giá bán</th><th>Màu sắc</th><th>Vị trí</th><th>Kho</th><th>Khu vực</th><th>SL hiện tại</th><th>SL sắp nhập</th><th>SL sắp xuất</th><th>SL dự kiến</th></tr>${R.slice(0, 300).map(r => `<tr><td>${esc(r.n)}</td><td>${esc(r.k)}</td><td>${fmt(r.p)}</td><td></td><td></td><td>CH06001</td><td>Tây Nam Bộ</td><td>${r.s == null ? '—' : r.s}</td><td>0</td><td>0</td><td>${r.s == null ? '—' : r.s}</td></tr>`).join('')}</table><p style="padding:6px">${R.length} dòng${R.length > 300 ? ' (hiển thị 300 dòng đầu)' : ''}. Dấu — = chưa nhập tồn thật cho mã này (danh mục lấy từ web, chưa có tồn).</p></div>` : ''}`;
  }
  function mvView() {
    const ls = []; S.orders.forEach(o => o.lines.forEach(l => ls.push({ o, l })));
    return `<div class="fm"><h3>Dịch chuyển sản phẩm (xuất bán tại cửa hàng)</h3>${ls.length ? `<table><tr><th>Đơn</th><th>Thời gian</th><th>Sản phẩm</th><th>SL</th></tr>${ls.slice(0, 200).map(x => `<tr><td>${esc(x.o.id)}</td><td>${esc(x.o.at)}</td><td>${esc(x.l.n)}</td><td>${-x.l.q}</td></tr>`).join('')}</table>` : '<p>Chưa có dịch chuyển</p>'}</div>`;
  }
  window.centerView = function () {
    if (S.cview !== 'stock') {
      return `<div class="hm"><div class="top"><span>‹</span><span>◔ CTO Cần Thơ 1</span></div><div class="apps"><div class="app" onclick="go('sale')"><i style="background:#666">🖥</i>POS</div><div class="app" onclick="S.cview='stock';S.cm='dash';save()"><i style="background:#c9524a">🏢</i>Tồn kho</div><div class="app" onclick="todo('Sửa chữa hàng')"><i style="background:#8aa63a">🔧</i>Sửa chữa hàng...</div><div class="app" onclick="todo('Mã vạch')"><i style="background:#2b2f5c">▥</i>Mã vạch</div><div class="app" onclick="todo('SMS Log')"><i style="background:#fff;color:#357">✉</i>SMS Log</div></div><div class="lgo">${LOGO}</div><p style="text-align:center;font-size:12px;opacity:.9;margin-top:40px">Sản phẩm trong hệ thống: <b>${Object.keys(PROD).length}</b> ${GAS ? '(đồng bộ GAS)' : '(chỉ lưu trên máy này, chưa kết nối GAS)'}</p></div>`;
    }
    const c = S.cm || 'dash';
    let b;
    if (c === 'dash') b = `<div class="kb">${KB.map(t => `<div><h4>${t}</h4><span class="rd">0 SẴN SÀNG</span></div>`).join('')}</div>`;
    else if (c === 'cur') b = curView();
    else if (c === 'mv') b = mvView();
    else b = `<div class="fm"><h3>${esc(c.slice(2))}</h3><p>Màn hình này chưa có dữ liệu trong bản hiện tại.</p></div>`;
    return navHTML() + b;
  };
  G({
    cgo(c) { S.cm = c; S.rmenu = false; R = null; save(); },
    Qkho(v) { Q.kho = !!v; save(); },
    acSug(v) {
      Q.sp = v; const q = v.trim().toLowerCase(), el = $('#ac'); if (!el) return;
      const m = q ? Object.keys(PROD).filter(k => k.toLowerCase().includes(q) || PROD[k][0].toLowerCase().includes(q)).slice(0, 8) : [];
      el.innerHTML = m.map(k => `<div onclick="acPick('${k}')">[${esc(k)}] ${esc(PROD[k][0])}</div>`).join('');
    },
    acPick(k) { Q.sp = k; const i = $('#sp'); if (i) i.value = k; $('#ac').innerHTML = ''; },
    loadR() {
      Q.sp = $('#sp').value; Q.inc0 = $('#i0').checked; Q.inc1 = $('#i1').checked;
      if (!Q.kho) return toast('B3: chọn kho cần kiểm tra tồn');
      R = rows(); render();
    },
    expR() {
      if (!R) return toast('Bấm TẢI DỮ LIỆU trước');
      const c = '\ufeffSản phẩm,Mã tham chiếu cũ,Giá bán,Kho,Khu vực,SL hiện tại\n' + R.map(r => ['"' + r.n.replace(/"/g, '""') + '"', r.k, r.p, 'CH06001', 'Tây Nam Bộ', r.s == null ? '' : r.s].join(',')).join('\n');
      const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([c], { type: 'text/csv' })); a.download = 'ton-kho-hien-tai.csv'; a.click();
    },
    pushCat() {
      if (!GAS) return toast('Chưa kết nối GAS (bấm ⚙ GAS ở thanh tab)');
      const items = Object.keys(PROD).map(k => ({ k, n: PROD[k][0], p: PROD[k][1], s: NOTR(k) ? 0 : (S.stock[k] ?? 0) }));
      post('import', { items }); toast('Đã gửi ' + items.length + ' sản phẩm lên GAS');
    }
  });
  mergeCat(); save();
})();
