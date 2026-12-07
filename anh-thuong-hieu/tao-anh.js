/* Tạo toàn bộ ảnh thương hiệu từ mau.html + assets/config.js
   Chạy: node anh-thuong-hieu/tao-anh.js
   Kết quả: anh-thuong-hieu/ket-qua/*.png và assets/img/og/*.jpg (ảnh chia sẻ link) */
const { chromium } = require("playwright");
const path = require("path"), fs = require("fs");
const GOC = __dirname, RA = path.join(GOC, "ket-qua"), OG = path.join(GOC, "..", "assets", "img", "og");

// [mẫu, nền, rộng, cao, tỉ lệ điểm ảnh, file ra]
const DS = [
  ["og-trang-chu", "sang", 1200, 630, 2, path.join(OG, "trang-chu.jpg")],
  ["og-bang-hang", "sang", 1200, 630, 2, path.join(OG, "bang-hang.jpg")],
  ["og-ban-do", "sang", 1200, 630, 2, path.join(OG, "ban-do.jpg")],
  ["fb-bia", "sang", 1640, 924, 2048 / 1640, path.join(RA, "fb-bia-sang.png")],
  ["fb-bia", "toi", 1640, 924, 2048 / 1640, path.join(RA, "fb-bia-toi.png")],
  ["zalo-zstyle", "sang", 1080, 2340, 1, path.join(RA, "zalo-zstyle-sang.png")],
  ["zalo-zstyle", "toi", 1080, 2340, 1, path.join(RA, "zalo-zstyle-toi.png")],
  ["zalo-oa-bia", "sang", 1280, 720, 1, path.join(RA, "zalo-oa-bia.png")],
  ["logo", "sang", 1080, 1080, 1, path.join(RA, "logo-sang.png")],
  ["logo", "toi", 1080, 1080, 1, path.join(RA, "logo-toi.png")],
  ["bai-dang-1", "sang", 1080, 1350, 2048 / 1350, path.join(RA, "bai-dang-1.png")],
  ["bai-dang-2", "sang", 1080, 1350, 2048 / 1350, path.join(RA, "bai-dang-2.png")],
  ["bai-dang-3", "sang", 1080, 1350, 2048 / 1350, path.join(RA, "bai-dang-3.png")],
  ["bai-dang-4", "sang", 1080, 1350, 2048 / 1350, path.join(RA, "bai-dang-4.png")]
];

(async () => {
  fs.mkdirSync(RA, { recursive: true }); fs.mkdirSync(OG, { recursive: true });
  const b = await chromium.launch();
  for (const [loai, nen, w, h, dsf, ra] of DS) {
    const p = await b.newPage({ viewport: { width: w, height: h }, deviceScaleFactor: dsf });
    await p.goto("file://" + path.join(GOC, "mau.html") + `?loai=${loai}&nen=${nen}`);
    await p.waitForLoadState("networkidle");
    await p.evaluate(() => window.vuaKhung());
    await p.waitForTimeout(400);
    const jpg = ra.endsWith(".jpg");
    await p.screenshot({ path: ra, clip: { x: 0, y: 0, width: w, height: h }, ...(jpg ? { type: "jpeg", quality: 88 } : {}) });
    console.log("Đã tạo", path.relative(path.join(GOC, ".."), ra));
    await p.close();
  }
  await b.close();
})();
