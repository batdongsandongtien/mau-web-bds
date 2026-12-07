/* Cài đặt nhanh: điền thương hiệu, liên hệ, Google Sheet, địa chỉ web vào toàn bộ website.
   Thường chạy qua GitHub Actions (tab Actions → "1. Cài đặt website" → Run workflow).
   Chạy tay: THUONG_HIEU="..." DIEN_THOAI="..." node cong-cu/cai-dat.js
   Ô nào để trống thì giữ nguyên giá trị cũ. Chạy lại bao nhiêu lần cũng được. */
const fs = require("fs"), path = require("path"), vm = require("vm");
const GOC = path.join(__dirname, "..");
const doc = f => fs.readFileSync(path.join(GOC, f), "utf8");
const ghi = (f, s) => fs.writeFileSync(path.join(GOC, f), s);
const env = k => String(process.env[k] || "").trim();

// Đọc cấu hình hiện tại
const cfgText = doc("assets/config.js");
const ctx = { window: {} }; vm.runInNewContext(cfgText, ctx);
const cu = ctx.window.CAU_HINH;

// Địa chỉ web: ưu tiên tên miền riêng; không có thì suy ra từ tên repo GitHub
function diaChiWeb() {
  let d = env("DIA_CHI_WEB");
  if (d) { if (!/^https?:\/\//.test(d)) d = "https://" + d; return d.replace(/\/*$/, "/"); }
  const repo = env("GITHUB_REPOSITORY"); // vd: tenban/web-bds
  if (!repo) return cu.diaChiWeb;
  const [chu, ten] = repo.split("/");
  return ten.toLowerCase() === (chu + ".github.io").toLowerCase()
    ? `https://${chu.toLowerCase()}.github.io/` : `https://${chu.toLowerCase()}.github.io/${ten}/`;
}
// Nhận cả link Google Sheet lẫn mã sheet
function maSheet(v) { const m = v.match(/\/d\/([\w-]{20,})/); return m ? m[1] : v; }
const soDT = v => v.replace(/[^\d]/g, "");

const moi = {
  thuongHieu: env("THUONG_HIEU") || cu.thuongHieu,
  khauHieu: env("KHAU_HIEU") || cu.khauHieu,
  moTaNgan: env("MO_TA") || cu.moTaNgan,
  chuyenVien: env("TEN") || cu.chuyenVien,
  chucDanh: env("CHUC_DANH") || cu.chucDanh,
  dienThoai: soDT(env("DIEN_THOAI")) || cu.dienThoai,
  zalo: soDT(env("ZALO")) || soDT(env("DIEN_THOAI")) || cu.zalo,
  sheetId: env("GOOGLE_SHEET") ? maSheet(env("GOOGLE_SHEET")) : cu.sheetId,
  diaChiWeb: diaChiWeb()
};

// 1. Ghi assets/config.js (chỉ thay giá trị, giữ nguyên chú thích)
let cfg = cfgText;
for (const [k, v] of Object.entries(moi)) {
  const re = new RegExp(`(\\n\\s*${k}:\\s*)"(?:[^"\\\\]|\\\\.)*"`);
  if (!re.test(cfg)) throw new Error("Không thấy mục " + k + " trong assets/config.js");
  cfg = cfg.replace(re, (_, dau) => dau + JSON.stringify(v));
}
ghi("assets/config.js", cfg);

// 2. Sửa thẻ tiêu đề, mô tả, địa chỉ chia sẻ trong các trang HTML
const attr = s => String(s).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
const html = s => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;");
const TRANG = ["index.html", "bang-hang.html", "ban-do.html", "toa-nha.html", "bao-mat.html"];
for (const f of TRANG) {
  let s = doc(f);
  s = s.split(cu.diaChiWeb).join(moi.diaChiWeb);
  s = s.split(attr(cu.thuongHieu)).join(attr(moi.thuongHieu));
  s = s.split(html(cu.thuongHieu)).join(html(moi.thuongHieu));
  if (f === "index.html") {
    const tieuDe = attr(moi.thuongHieu + " | " + moi.khauHieu);
    s = s.replace(/<title>[^<]*<\/title>/, `<title>${tieuDe}</title>`)
      .replace(/(<meta property="og:title" content=")[^"]*"/, `$1${tieuDe}"`)
      .replace(/(<meta name="description" content=")[^"]*"/, `$1${attr(moi.moTaNgan)}"`)
      .replace(/(<meta property="og:description" content=")[^"]*"/, `$1${attr(moi.moTaNgan)}"`);
  }
  if (f === "bao-mat.html") {
    const n = new Date(), ngay = [n.getDate(), n.getMonth() + 1].map(x => String(x).padStart(2, "0")).join("/") + "/" + n.getFullYear();
    s = s.replace(/<span id="ngayApDung">đăng website<\/span>/, `<span id="ngayApDung">${ngay}</span>`);
  }
  ghi(f, s);
}

// 3. robots.txt và sitemap.xml
const hom = new Date().toISOString().slice(0, 10);
ghi("robots.txt", `User-agent: *\nAllow: /\n\nSitemap: ${moi.diaChiWeb}sitemap.xml\n`);
ghi("sitemap.xml", `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n` +
  ["", "bang-hang.html", "ban-do.html", "bao-mat.html"].map(p => `  <url><loc>${moi.diaChiWeb}${p}</loc><lastmod>${hom}</lastmod></url>`).join("\n") + "\n</urlset>\n");

console.log("Đã cài đặt:");
for (const [k, v] of Object.entries(moi)) console.log("  " + k + ": " + v);
if (!moi.sheetId) console.log("  (Chưa có Google Sheet: web đang dùng dữ liệu minh họa)");
