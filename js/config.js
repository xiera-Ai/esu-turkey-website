/* ===== إعدادات الموقع =====
   كل البيانات اللي لسه مستنيينها بتتحط هنا بس.
   أي قيمة فاضية ("") الموقع بيعرضها "تُضاف قريبًا" لوحده.
   ممنوع تحط هنا أي باسورد أو مفتاح سري: الملف ده بيوصل لأي زائر. */
window.SITE = {
  contact: {
    instagram: "https://www.instagram.com/mobt.turkiye/",
    whatsapp: "",   // مثال: "905xxxxxxxxx" (أرقام بس، من غير + ولا مسافات)
    email: "",      // مثال: "info@mobt-turkiye.com"
    facebook: ""    // لينك صفحة الفيسبوك
  },
  /* منسقي المناطق: رقم واتساب كل منسق (أرقام بس). لو فاضي، زرار "تواصل مع منسق المنطقة" بيودّي لقسم الفريق */
  regionOfficers: {
    ist:    { whatsapp: "" },
    west:   { whatsapp: "" },
    center: { whatsapp: "" },
    east:   { whatsapp: "" }
  },
  features: {
    abboud: false   // عبود مؤجل لمرحلة الإطلاق التانية. خليها true علشان يظهر.
  },
  data: {
    complaintsEndpoint: "", // لينك Apps Script بتاع نظام الشكاوى ولوحة المسؤولين (فاضي = نسخة تجريبية)
    googleClientId: "",     // Google Client ID لدخول المسؤولين بحساب جوجل
    publicSheetCsv: ""      // لينك CSV للبيانات العامة بس (المرحلة الرابعة)
  }
};
