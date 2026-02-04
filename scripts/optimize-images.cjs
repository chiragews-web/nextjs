// scripts/optimize-images.cjs
const imageminModule = require("imagemin");
const imageminMozjpeg = require("imagemin-mozjpeg");
const imageminPngquant = require("imagemin-pngquant");

// 🧠 Fix for CommonJS + Imagemin v9:
const imagemin = imageminModule.default || imageminModule;

(async () => {
  console.log("🔧 Optimizing images in /public and /src/assets...");

  // Optimize public images
  const publicFiles = await imagemin(["public/*.{jpg,jpeg,png}"], {
    destination: "public",
    plugins: [
      imageminMozjpeg({ quality: 75 }),
      imageminPngquant({ quality: "60-80" }),
    ],
  });

  // Optimize src/assets images
  const srcFiles = await imagemin(["src/assets/**/*.{jpg,jpeg,png}"], {
    destination: "src/assets",
    plugins: [
      imageminMozjpeg({ quality: 75 }),
      imageminPngquant({ quality: "60-80" }),
    ],
  });

  console.log(`✅ Optimized ${publicFiles.length + srcFiles.length} image(s).`);
})();
