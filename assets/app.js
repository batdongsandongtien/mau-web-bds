/* Dữ liệu bảng hàng + hàm dùng chung cho mọi trang */
(function () {
  const C = window.CAU_HINH;

  // ---- Đọc CSV (có ngoặc kép, xuống dòng trong ô) ----
  function parseCSV(text) {
    const rows = []; let row = [], cell = "", q = false;
    for (let i = 0; i < text.length; i++) {
      const ch = text[i];
      if (q) {
        if (ch === '"') { if (text[i + 1] === '"') { cell += '"'; i++; } else q = false; }
        else cell += ch;
      } else if (ch === '"') q = true;
      else if (ch === ",") { row.push(cell); cell = ""; }
      else if (ch === "\n") { row.push(cell); rows.push(row); row = []; cell = ""; }
      else if (ch !== "\r") cell += ch;
    }
    if (cell !== "" || row.length) { row.push(cell); rows.push(row); }
    return rows;
  }

  // ---- Số: chấp nhận "28.00", "28,5", "7.7%", "1,234.5" ----
  function so(v) {
    if (v === undefined || v === null) return NaN;
    let s = String(v).trim().replace(/[^\d.,\-]/g, "");
    if (!s) return NaN;
    if (s.includes(",") && s.includes(".")) s = s.replace(/,/g, "");
    else if (s.includes(",")) s = s.replace(",", ".");
    return parseFloat(s);
  }
  function phanTram(v) {
    const n = so(v); if (!isFinite(n)) return NaN;
    return String(v).includes("%") ? n / 100 : (n > 1 ? n / 100 : n);
  }

  // Tên cột trong tab Web. Giữ đúng chữ tiêu đề cột trong Google Sheet; thứ tự cột không quan trọng.
  const COT = {
    ma: "Mã SP", loai: "Loại hình", hinhThuc: "Hình thức", duong: "Tên đường (công khai trên web)",
    phuong: "Phường (mới)", khuVuc: "Khu vực (quận cũ)", dtDat: "Diện tích đất (m²)", matTien: "Mặt tiền (m)",
    tang: "Số tầng", phong: "Số phòng / căn", ngo: "Đường / ngõ", phapLy: "Pháp lý", gia: "Giá bán (tỷ)",
    giaThue: "Giá cho thuê (tr/tháng)", donGia: "Đơn giá bán (tr/m²)", doanhThu: "Doanh thu thuê hiện tại (tr/tháng)", loiSuat: "Lợi suất gộp/năm",
    trangThai: "Trạng thái", capNhat: "Ngày cập nhật", dtSuDung: "DT sử dụng (m²)", dtXayDung: "DT xây dựng (m²)",
    hienTrang: "Hiện trạng", khoan: "Cho thuê khoán (tr/tháng)", moTa: "Mô tả ngắn (web)", anh: "Ảnh đại diện (link Drive, để công khai)",
    anhKhac: "Ảnh khác (web)", maCu: "Mã cũ", lat: "Vĩ độ (gần đúng, web)", lng: "Kinh độ (gần đúng, web)"
  };

  function chuanHoa(rows) {
    if (!rows.length) return [];
    const head = rows[0].map(h => h.trim());
    const idx = {}; for (const k in COT) idx[k] = head.indexOf(COT[k]);
    return rows.slice(1).filter(r => r.some(x => String(x).trim())).map(r => {
      const g = k => idx[k] >= 0 ? String(r[idx[k]] ?? "").trim() : "";
      const sp = {};
      for (const k in COT) sp[k] = g(k);
      sp.giaSo = so(sp.gia);
      sp.doanhThuSo = so(sp.doanhThu);
      sp.khoanSo = so(sp.khoan);
      sp.phongSo = so(sp.phong);
      sp.dtDatSo = so(sp.dtDat);
      sp.donGiaSo = so(sp.donGia);
      if (!isFinite(sp.donGiaSo) && sp.giaSo > 0 && sp.dtDatSo > 0) sp.donGiaSo = sp.giaSo * 1000 / sp.dtDatSo;
      sp.loiSuatSo = phanTram(sp.loiSuat);
      if (!isFinite(sp.loiSuatSo) && sp.giaSo > 0 && sp.doanhThuSo > 0) sp.loiSuatSo = sp.doanhThuSo * 12 / (sp.giaSo * 1000);
      sp.loiSuatKhoan = sp.giaSo > 0 && sp.khoanSo > 0 ? sp.khoanSo * 12 / (sp.giaSo * 1000) : NaN;
      // Tọa độ gần đúng (không phải vị trí chính xác của tòa)
      sp.latSo = so(sp.lat); sp.lngSo = so(sp.lng);
      sp.coViTri = isFinite(sp.latSo) && isFinite(sp.lngSo) && Math.abs(sp.latSo) <= 90 && Math.abs(sp.lngSo) <= 180;
      sp.anhUrl = anhDrive(sp.anh);
      // Bộ ảnh của tòa: ảnh đại diện trước, rồi các ảnh khác (mỗi link một dòng), bỏ trùng
      const links = [sp.anh, ...String(sp.anhKhac).split(/[\s,;]+/)].filter(Boolean);
      const seen = new Set();
      sp.boAnh = links.map(l => ({ lon: anhDrive(l), nho: anhDrive(l, 480) }))
        .filter(a => a.lon && !seen.has(a.lon) && seen.add(a.lon));
      return sp;
    }).filter(sp => sp.ma);
  }

  // Link Drive -> ảnh xem được (file phải để "ai có link đều xem được")
  function anhDrive(link, rong = 1600) {
    if (!link) return "";
    const m = link.match(/\/d\/([\w-]{20,})/) || link.match(/[?&]id=([\w-]{20,})/);
    if (m) return "https://drive.google.com/thumbnail?id=" + m[1] + "&sz=w" + rong;
    return /^https?:\/\//.test(link) ? link : "";
  }

  // Chưa điền sheetId hoặc mở trang với ?demo: dùng dữ liệu minh họa trong data/mau-bang-hang.csv
  async function taiBangHang() {
    const demo = new URLSearchParams(location.search).has("demo") || !String(C.sheetId || "").trim();
    if (demo) {
      const r = await fetch("data/mau-bang-hang.csv", { cache: "no-store" });
      return { ds: chuanHoa(parseCSV(await r.text())), demo: true };
    }
    const url = "https://docs.google.com/spreadsheets/d/" + C.sheetId.trim() + "/gviz/tq?tqx=out:csv&sheet=" + encodeURIComponent(C.sheetTab || "Web") + "&t=" + Date.now();
    const r = await fetch(url, { cache: "no-store" });
    if (!r.ok) throw new Error("HTTP " + r.status);
    const text = await r.text();
    if (/^\s*</.test(text)) throw new Error("Sheet chưa chia sẻ công khai");
    return { ds: chuanHoa(parseCSV(text)), demo: false };
  }

  // ---- Định dạng ----
  const fmt = (v, d = 0) => isFinite(v) ? v.toLocaleString("vi-VN", { minimumFractionDigits: d, maximumFractionDigits: d }) : "–";
  const pct = (v, d = 2) => isFinite(v) ? fmt(v * 100, d) + "%" : "–";
  const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const viTri = sp => [sp.duong, sp.khuVuc].filter(Boolean).join(", ");
  const dangBan = sp => !/đã bán|đã cho thuê|tạm dừng/i.test(sp.trangThai);
  const nhanTrangThai = sp => dangBan(sp) ? "Đang chào" : (sp.trangThai || "");

  // Số điện thoại 10 số hiện dạng 0900 000 000
  const soDep = v => String(v || "").replace(/\D/g, "").replace(/^(\d{4})(\d{3})(\d{3})$/, "$1 $2 $3");

  function giaoDienChung() {
    const tel = String(C.dienThoai || "").replace(/[^\d+]/g, ""), zalo = String(C.zalo || C.dienThoai || "").replace(/\D/g, "");
    if (C.mauNhan) document.documentElement.style.setProperty("--accent", C.mauNhan);
    document.querySelectorAll("[data-brand]").forEach(el => el.textContent = C.thuongHieu);
    document.querySelectorAll("[data-slogan]").forEach(el => el.textContent = C.khauHieu);
    document.querySelectorAll("[data-mo-ta]").forEach(el => el.textContent = C.moTaNgan);
    document.querySelectorAll("[data-so]").forEach(el => el.textContent = soDep(C.dienThoai));
    document.querySelectorAll("[data-ten]").forEach(el => el.textContent = C.chuyenVien);
    document.querySelectorAll("[data-chuc-danh]").forEach(el => el.textContent = C.chucDanh);
    document.querySelectorAll("[data-lien-he]").forEach(el => el.textContent = C.chuyenVien + " · " + soDep(C.dienThoai));
    document.querySelectorAll("[data-tel]").forEach(el => el.href = "tel:" + tel);
    document.querySelectorAll("[data-zalo]").forEach(el => { el.href = "https://zalo.me/" + zalo; el.target = "_blank"; el.rel = "noopener"; });
    document.querySelectorAll("[data-ghi-nguon]").forEach(el => {
      if (C.ghiNguon === false) return el.remove();
      el.innerHTML = 'Mẫu web từ <a href="https://batdongsandongtien.github.io/" target="_blank" rel="noopener">Minh Trí Group</a>';
    });
    const nam = document.querySelector("[data-nam]"); if (nam) nam.textContent = new Date().getFullYear();
  }

  // Ảnh hiện trọn khung, không cắt: nền là chính ảnh đó làm mờ, ảnh thật nằm giữa
  function khungAnh(url, alt, lazy) {
    if (!url) return "";
    const u = esc(url);
    // Nền dùng thẻ img (không dùng background-image) để giữ referrerpolicy, Drive mới trả ảnh
    return `<img class="ph-bg" src="${u}" alt="" aria-hidden="true"${lazy ? ' loading="lazy"' : ""} referrerpolicy="no-referrer"><img class="ph-img" src="${u}" alt="${esc(alt)}"${lazy ? ' loading="lazy"' : ""} referrerpolicy="no-referrer" onerror="this.previousElementSibling&&this.previousElementSibling.remove();this.remove()">`;
  }

  // Tìm tòa theo mã mới; link cũ dùng mã ZL-SPxxx vẫn mở được nhờ cột "Mã cũ"
  function timSP(ds, ma) {
    const k = String(ma || "").trim().toUpperCase();
    if (!k) return null;
    return ds.find(s => s.ma.toUpperCase() === k) || ds.find(s => s.maCu && s.maCu.toUpperCase() === k) || null;
  }

  window.BDS = { timSP, taiBangHang, fmt, pct, esc, viTri, dangBan, nhanTrangThai, giaoDienChung, so, khungAnh, soDep };
  document.addEventListener("DOMContentLoaded", giaoDienChung);
})();
