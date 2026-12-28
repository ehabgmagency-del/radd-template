/* ------------------------------------------------------------------
   radd-config.js — الملف الوحيد اللي بتعدّله.
   The only file you edit.

   1) غيّر الاسم والإيميل والدومين والرقم.
   2) اختار اللغة والعملة والسيناريو الافتراضي.
   3) حط رابط الـwebhook لو عايز الطلبات تروح على Make / Zapier / n8n / WhatsApp Cloud API.
   4) الأسعار لكل عملة: عدّل الرقم جوه plans.
   بعد أي تعديل: احفظ الملف وارفع الموقع تاني. مفيش build مطلوب لو بتعدّل على النسخة المبنية.
------------------------------------------------------------------- */
window.RADD_CONFIG = {
  brand: {
    name: "رَدّ",
    latin: "RADD.AI",
    domain: "ehab.shop",          /* الدومين الرسمي */
    email: "",                    /* PLACEHOLDER: حط إيميل الدعم بعد ما تعمل بريد على الدومين */
    whatsapp: "201000000000",     /* PLACEHOLDER: رقم الواتساب الحقيقي بصيغة دولية بدون + */
    portal: "",                   /* اختياري: رابط بوابة العملاء */
  },

  /* اللغة والعملة والسيناريو الافتراضيين */
  locale: "ar",                   /* "ar" أو "en" */
  currency: "EGP",                /* EGP | USD | SAR | AED | EUR */
  scenario: "ecommerce",          /* ecommerce | clinic | realestate | agency */
  currencies: ["EGP", "USD", "SAR", "AED", "EUR"],

  /* الأسعار لكل خطة ولكل عملة — رقم صريح، مفيش تحويل تلقائي */
  plans: {
    starter: { EGP: 399,  USD: 19, SAR: 79,  AED: 79,  EUR: 19 },
    growth:  { EGP: 899,  USD: 39, SAR: 169, AED: 169, EUR: 39 },
    pro:     { EGP: 1899, USD: 79, SAR: 349, AED: 349, EUR: 79 },
  },

  /* روابط الدفع والقانون */
  links: {
    stripe: "",                   /* PLACEHOLDER: رابط Stripe Payment Link */
    paypal: "",                   /* PLACEHOLDER: رابط PayPal */
    privacy: "",                  /* PLACEHOLDER: رابط سياسة الخصوصية */
    terms: "",                    /* PLACEHOLDER: رابط الشروط */
    guideAr: "docs/GUIDE-AR.md",
    guideEn: "docs/GUIDE-EN.md",
  },

  /* webhook — نفس الشكل لأي خدمة. مفيش أي توكن في الواجهة. */
  webhook: {
    url: "",                      /* PLACEHOLDER: https://hook.example/radd */
    enabled: false,
    method: "POST",
  },
};
