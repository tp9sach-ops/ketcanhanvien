// Chức năng bổ sung cho pos.html: Đổi hàng, Chênh lệch đổi, Xuất HĐĐT (bản xem trước).
// Ghi đè các hàm toàn cục của pos.html: addP, qty, pay, doPay, todo. Tái sử dụng S, fmt, lineAmt, totals, modal, list, closeM, toast, save.
(function () {
  const esc = s => String(s == null ? '' : s).replace(/[&<>]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c]));
  const avail = (o, j) => o.lines[j].q - ((o.ret || {})[j] || 0);
  let EX = {}, EI = null;

  // thêm sản phẩm: không gộp vào dòng hàng trả (q < 0)
  window.addP = function (k) {
    if ((S.stock[k] ?? 0) <= 0) return toast('Hết hàng tồn kho');
    closeM();
    const l = S.cart.find(l => l.k === k && l.q > 0);
    l ? l.q++ : S.cart.push({ k, n: PROD[k][0], p: PROD[k][1], q: 1, d: 0, staff: S.staff });
    save();
  };
  window.qty = function (d) {
    const l = [...S.cart].reverse().find(l => !l.ret);
    if (!l) return;
    l.q = Math.max(1, l.q + d);
    if (l.d) l.d = 0;
    save();
  };

  // thanh toán: nếu tổng âm (trả nhiều hơn mua) thì hoàn tiền cho khách
  const _pay = window.pay;
  window.pay = function () {
    const t = totals().total;
    if (!S.cart.length || t >= 0) return _pay();
    modal('Hoàn tiền cho khách ' + fmt(-t),
      `<div style='padding:0 12px'>Hình thức<select id='pm'><option value='cash'>Tiền mặt</option><option value='bank'>Chuyển khoản</option></select><input id='pr' type='hidden' value='${t}'></div>`,
      `<button class='btn p' onclick='doPay()'>XÁC NHẬN HOÀN TIỀN</button>`);
  };
  // sau khi thanh toán đổi/trả thành công: ghi số lượng đã trả vào đơn gốc (chống trả trùng)
  const _doPay = window.doPay;
  window.doPay = function () {
    const rl = S.cart.filter(l => l.ret), before = S.orders.length;
    _doPay();
    if (S.orders.length > before && rl.length) {
      rl.forEach(l => {
        const o = S.orders.find(x => x.id === l.ret);
        if (o) { o.ret = o.ret || {}; o.ret[l.j] = (o.ret[l.j] || 0) - l.q; }
      });
      save();
    }
  };

  // Đổi hàng
  function exch() {
    if (!S.orders.length) return toast('Chưa có đơn hàng nào để đổi/trả');
    list('Đổi hàng - chọn đơn hàng cũ',
      S.orders.slice(0, 30).map(o => `${o.id} - ${o.at} - ${fmt(o.total)}${o.cust ? ' - ' + o.cust.n : ''}`),
      'i=>exchPick(i)');
  }
  window.exchPick = function (i) {
    const o = S.orders[i];
    EX = { o };
    const rows = o.lines.map((l, j) => ({ l, j })).filter(x => x.l.q > 0 && avail(o, x.j) > 0);
    if (!rows.length) return toast('Đơn này không còn hàng để đổi/trả');
    modal('Chọn hàng khách trả - ' + o.id,
      rows.map(x => `<div class='it'><label><input type='checkbox' class='xr' data-j='${x.j}' style='width:auto'> ${esc(x.l.n)} (còn trả được ${avail(o, x.j)})</label><br>SL trả <input type='number' min='1' max='${avail(o, x.j)}' value='${avail(o, x.j)}' class='xq' data-j='${x.j}' style='width:80px'></div>`).join(''),
      `<button class='btn p' onclick='exchGo()'>XÁC NHẬN ĐỔI/TRẢ</button>`);
  };
  window.exchGo = function () {
    const o = EX.o;
    let n = 0;
    document.querySelectorAll('.xr').forEach(c => {
      if (!c.checked) return;
      const j = +c.dataset.j, l = o.lines[j];
      const q = Math.min(+document.querySelector(`.xq[data-j='${j}']`).value || 0, avail(o, j));
      if (q < 1) return;
      const unit = lineAmt(l) / l.q;
      S.cart.push({ k: l.k, n: '[ĐỔI/TRẢ ' + o.id + '] ' + l.n, p: l.p, q: -q, d: -(l.p * q - unit * q), staff: S.staff || l.staff, ret: o.id, j });
      n++;
    });
    if (!n) return toast('Chưa chọn hàng nào');
    closeM();
    toast('Đã thêm hàng trả. Chọn sản phẩm mới để đổi, rồi bấm Thanh toán');
    save();
  };

  // Chênh lệch đổi
  function diffX() {
    const r = S.cart.filter(l => l.q < 0).reduce((s, l) => s - lineAmt(l), 0);
    const n = S.cart.filter(l => l.q > 0).reduce((s, l) => s + lineAmt(l), 0);
    if (!r) return toast('Chưa có hàng đổi/trả trong giỏ. Bấm Đổi hàng trước');
    const d = n - r;
    modal('Chênh lệch đổi',
      `<div style='padding:0 12px;line-height:2'>Giá trị hàng khách trả: <b>${fmt(r)}</b><br>Giá trị hàng mới: <b>${fmt(n)}</b><br><b style='color:#e91e8c'>${d > 0 ? 'Khách trả thêm: ' + fmt(d) : d < 0 ? 'Cửa hàng hoàn lại khách: ' + fmt(-d) : 'Không chênh lệch'}</b></div>`);
  }

  // Xuất HĐĐT (bản xem trước để in, CHƯA phát hành qua nhà cung cấp hóa đơn điện tử)
  function einv() {
    if (!S.orders.length) return toast('Chưa có đơn hàng để xuất hóa đơn');
    list('Xuất HĐĐT - chọn đơn hàng',
      S.orders.slice(0, 30).map(o => `${o.id} - ${o.at} - ${fmt(o.total)}`), 'i=>einvForm(i)');
  }
  window.einvForm = function (i) {
    EI = S.orders[i];
    modal('Thông tin xuất hóa đơn - ' + EI.id,
      `<div style='padding:0 12px'>Tên khách / đơn vị<input id='ei1' value='${esc(EI.cust ? EI.cust.n : '')}'>Mã số thuế (nếu có)<input id='ei2'>Địa chỉ<input id='ei3'>Email nhận hóa đơn<input id='ei4'></div>`,
      `<button class='btn p' onclick='einvPrint()'>Xem / In hóa đơn</button>`);
  };
  window.einvPrint = function () {
    const o = EI, g = n => document.querySelector('#ei' + n).value.trim();
    const rec = { id: o.id, name: g(1), mst: g(2), addr: g(3), mail: g(4), at: new Date().toLocaleString('vi-VN') };
    (S.einv = S.einv || []).unshift(rec);
    closeM();
    save();
    const w = window.open('', '_blank');
    if (!w) return toast('Trình duyệt chặn cửa sổ mới, hãy cho phép');
    w.document.write(`<!doctype html><meta charset='utf-8'><title>Hóa đơn ${esc(o.id)}</title><body style='font-family:Arial;max-width:760px;margin:20px auto'><h2 style='text-align:center'>HÓA ĐƠN BÁN HÀNG<br><small style='color:#c00'>Bản xem trước - chưa phát hành qua nhà cung cấp HĐĐT</small></h2><p>Cửa hàng: ${STORE}<br>Số đơn: ${esc(o.id)} - ${esc(o.at)}<br>Nhân viên: ${esc(o.staff)}</p><p>Khách: <b>${esc(rec.name)}</b><br>MST: ${esc(rec.mst)}<br>Địa chỉ: ${esc(rec.addr)}<br>Email: ${esc(rec.mail)}</p><table border='1' cellpadding='6' style='border-collapse:collapse;width:100%'><tr><th>Sản phẩm</th><th>SL</th><th>Đơn giá</th><th>Chiết khấu</th><th>Thành tiền</th></tr>${o.lines.map(l => `<tr><td>${esc(l.n)}</td><td>${l.q}</td><td>${fmt(l.p)}</td><td>${fmt(l.d || 0)}</td><td>${fmt(lineAmt(l))}</td></tr>`).join('')}</table><h3 style='text-align:right'>Tổng thanh toán: ${fmt(o.total)}</h3><p style='text-align:center'><button onclick='print()'>In</button></p></body>`);
    w.document.close();
  };

  const _todo = window.todo;
  window.todo = function (n) {
    if (n === 'Đổi hàng') return exch();
    if (n === 'Chênh lệch đổi') return diffX();
    if (n === 'Xuất HĐĐT') return einv();
    return _todo(n);
  };
})();

// nạp ui2.js (danh mục Nón Sơn + màn hình theo ảnh)
(function () { const s = document.createElement('script'); s.src = 'ui2.js?v=1'; document.body.appendChild(s); })();
