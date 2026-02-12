// ===============================
// 1. قاموس اللغات
// ===============================
const translations = {
    ku: {
        h_ai: "ئامیرێن زیرەک (AI)",
        btn_auto: "چاککرنا ئۆتۆماتیکی",
        btn_4k: "بکە 4K (Ultra HD)",
        h_color: "رەنگ و رووناهی",
        lbl_bright: "رەوشەناتی (Brightness)",
        lbl_contrast: "جیاوازی (Contrast)",
        lbl_sat: "تێربوونا رەنگان (Saturation)",
        h_transform: "زivirandin (Transform)",
        status_empty: "چ وێنە نەهاتینە بارکرن",
        status_ready: "وێنە ئامادەیە",
        btn_reset: "پاکی بکەوە",
        txt_drop: "وێنەی لێرە دابنێ",
        txt_format: "جۆرێ وێنەی:",
        btn_export: "داگرتن (Export)",
        alert_auto: "✨ وێنە هاتە چاککرن ب سەرکەفتی!",
        alert_4k: "💎 وێنە بوو 4K ب کوالێتییا هەرە بەرز!"
    },
    ar: {
        h_ai: "أدوات الذكاء الاصطناعي",
        btn_auto: "تصحيح تلقائي شامل",
        btn_4k: "تحويل إلى 4K",
        h_color: "الألوان والإضاءة",
        lbl_bright: "السطوع",
        lbl_contrast: "التباين",
        lbl_sat: "التشبع",
        h_transform: "التحريك والتدوير",
        status_empty: "لم يتم اختيار صورة",
        status_ready: "الصورة جاهزة",
        btn_reset: "إعادة تعيين",
        txt_drop: "اضغط أو اسحب الصورة هنا",
        txt_format: "صيغة التصدير:",
        btn_export: "حفظ الصورة",
        alert_auto: "✨ تم تحسين الصورة تلقائياً!",
        alert_4k: "💎 تم رفع الدقة إلى 4K بنجاح!"
    },
    en: {
        h_ai: "Smart AI Tools",
        btn_auto: "Auto Fix Magic",
        btn_4k: "Upscale to 4K",
        h_color: "Color & Light",
        lbl_bright: "Brightness",
        lbl_contrast: "Contrast",
        lbl_sat: "Saturation",
        h_transform: "Transform",
        status_empty: "No Image Loaded",
        status_ready: "Ready to Edit",
        btn_reset: "Reset All",
        txt_drop: "Drop Image Here",
        txt_format: "Export Format:",
        btn_export: "Export Image",
        alert_auto: "✨ Auto Fix Applied Successfully!",
        alert_4k: "💎 Image Upscaled to 4K Ultra HD!"
    }
};

// ===============================
// المتغيرات
// ===============================
let currentLang = "ku";
let imgObj = null;
let rotation = 0;
let flipH = 1;
let flipV = 1;

// ===============================
// 2. تبديل اللغة
// ===============================
function cycleLanguage() {
    if (currentLang === "ku") currentLang = "ar";
    else if (currentLang === "ar") currentLang = "en";
    else currentLang = "ku";

    applyLanguage();
}

function applyLanguage() {
    const t = translations[currentLang];

    document.getElementById("h_ai").innerText = t.h_ai;
    document.getElementById("btn_auto").innerText = t.btn_auto;
    document.getElementById("btn_4k").innerText = t.btn_4k;
    document.getElementById("h_color").innerText = t.h_color;
    document.getElementById("lbl_bright").innerText = t.lbl_bright;
    document.getElementById("lbl_contrast").innerText = t.lbl_contrast;
    document.getElementById("lbl_sat").innerText = t.lbl_sat;
    document.getElementById("h_transform").innerText = t.h_transform;
    document.getElementById("btn_reset").innerText = t.btn_reset;
    document.getElementById("txt_drop").innerText = t.txt_drop;
    document.getElementById("txt_format").innerText = t.txt_format;
    document.getElementById("btn_export").innerText = t.btn_export;

    const status = document.getElementById("statusText");
    status.innerText = imgObj ? t.status_ready : t.status_empty;

    const langBtn = document.getElementById("langDisplay");

    if (currentLang === "ku") {
        langBtn.innerText = "Kurdish";
        document.dir = "rtl";
    } else if (currentLang === "ar") {
        langBtn.innerText = "العربية";
        document.dir = "rtl";
    } else {
        langBtn.innerText = "English";
        document.dir = "ltr";
    }
}

// ===============================
// 3. معالجة الصور
// ===============================
const canvas = document.getElementById("mainCanvas");
const ctx = canvas.getContext("2d");
const fileInput = document.getElementById("fileInput");
const dropZone = document.getElementById("dropZone");

dropZone.onclick = () => fileInput.click();

fileInput.onchange = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();

    reader.onload = (event) => {
        const img = new Image();
        img.onload = () => {
            imgObj = img;
            canvas.width = img.width;
            canvas.height = img.height;

            resetFilters();
            renderImage();

            document.getElementById("placeholder").style.display = "none";
            applyLanguage();
        };

        img.src = event.target.result;
    };

    reader.readAsDataURL(file);
};

function renderImage() {
    if (!imgObj) return;

    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.save();

    ctx.translate(canvas.width / 2, canvas.height / 2);
    ctx.rotate((rotation * Math.PI) / 180);
    ctx.scale(flipH, flipV);
    ctx.translate(-canvas.width / 2, -canvas.height / 2);

    const br = document.getElementById("brightness").value;
    const ct = document.getElementById("contrast").value;
    const st = document.getElementById("saturate").value;

    ctx.filter = `
        brightness(${br}%)
        contrast(${ct}%)
        saturate(${st}%)
    `;

    ctx.drawImage(imgObj, 0, 0, canvas.width, canvas.height);
    ctx.restore();
}

// ===============================
// 4. AI & 4K
// ===============================
function applyAutoFix() {
    if (!imgObj) return;

    document.getElementById("brightness").value = 110;
    document.getElementById("contrast").value = 115;
    document.getElementById("saturate").value = 120;

    renderImage();
    alert(translations[currentLang].alert_auto);
}

function make4K() {
    if (!imgObj) return;

    canvas.width = 3840;
    canvas.height = 2160;

    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = "high";

    renderImage();
    alert(translations[currentLang].alert_4k);
}

// ===============================
// 5. أدوات
// ===============================
function rotateImg(deg) {
    rotation = (rotation + deg) % 360;
    renderImage();
}

function flipImg(axis) {
    if (axis === "H") flipH *= -1;
    else flipV *= -1;

    renderImage();
}

function resetFilters() {
    rotation = 0;
    flipH = 1;
    flipV = 1;

    document.getElementById("brightness").value = 100;
    document.getElementById("contrast").value = 100;
    document.getElementById("saturate").value = 100;
}

function resetAll() {
    location.reload();
}

// ===============================
// 6. التصدير
// ===============================
function downloadResult() {
    if (!imgObj) return;

    const format = document.getElementById("exportFormat").value;

    let ext = "png";
    if (format === "image/jpeg") ext = "jpg";
    if (format === "image/webp") ext = "webp";

    const link = document.createElement("a");
    link.download = `MIS_PRO_${Date.now()}.${ext}`;
    link.href = canvas.toDataURL(format, 1.0);

    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
}

// ===============================
applyLanguage();