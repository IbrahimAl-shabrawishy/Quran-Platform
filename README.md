# 🕌 منصة القرآن الكريم

منصة متكاملة للقرآن الكريم مبنية بـ React.js

## المميزات

- 📖 **القرآن الكريم** — جميع السور الـ١١٤ مع البحث والتصفية
- 🎙️ **الاستماع للقراء** — العفاسي، السديس، الحصري، المنشاوي، الشريم، وغيرهم
- 📿 **الأذكار والتسبيح** — عداد تفاعلي مع شريط تقدم
- 🕌 **مواقيت الصلاة** — مباشر من API حسب موقعك
- 🌙 **Dark Mode** — يُحفظ تلقائياً

## تشغيل المشروع

```bash
# تثبيت المكتبات
npm install

# تشغيل التطوير
npm start

# بناء للنشر
npm run build
```

## هيكل الملفات

```
src/
├── App.jsx                  # المكوّن الرئيسي
├── theme.js                 # ألوان الثيم
├── components/
│   ├── Header.jsx
│   ├── Nav.jsx
│   ├── SurahCard.jsx
│   └── NowPlaying.jsx
├── pages/
│   ├── QuranPage.jsx
│   ├── AdhkarPage.jsx
│   └── PrayerPage.jsx
├── hooks/
│   ├── useDarkMode.js
│   ├── useAudio.js
│   └── usePrayerTimes.js
└── data/
    ├── surahs.js            # ١١٤ سورة
    ├── reciters.js          # القراء
    └── adhkar.js            # الأذكار
```

## APIs المستخدمة

- **الصوت**: `cdn.islamic.network` — مجاني بدون مفتاح
- **مواقيت الصلاة**: `api.aladhan.com` — مجاني بدون مفتاح

## المتطلبات

- Node.js 16+
- npm أو yarn
"# Quran-Platform" 
