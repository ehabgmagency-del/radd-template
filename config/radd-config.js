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
    whatsapp: "201022679250",     /* رقم واتساب النشاط بصيغة دولية بدون + */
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

  /* الدفع: تحويل محلي ثم تأكيد + كارت دولي عبر Gumroad */
  payments: {
    vodafone: "",                 /* PLACEHOLDER: رقم محفظة فودافون كاش */
    instapay: "",                 /* PLACEHOLDER: رقم/عنوان إنستاباي */
    cryptoSoon: true,             /* كريبتو: مش متاح على المنتج ده دلوقتي — بيظهر «قريبًا» */
  },

  /* الروابط */
  links: {
    gumroad: "",                  /* PLACEHOLDER: رابط منتج Gumroad للدفع بالكارت الدولي */
    privacy: "",                  /* اختياري: لو عندك صفحة سياسة منشورة، حط رابطها */
    terms: "",                    /* اختياري: لو عندك صفحة شروط منشورة، حط رابطها */
    guideAr: "docs/GUIDE-AR.md",
    guideEn: "docs/GUIDE-EN.md",
  },


  /* نصوص سياسة الخصوصية والشروط — كل سطر = فقرة. عدّلها من هنا. */
  legal: {
    privacyAr: "الصفحة دي تعريفية بقالب موقع اسمه «رَدّ» بيتباع كملف جاهز على ehab.shop. مفيش حساب مستخدم على الصفحة، ومفيش إعلانات ولا تتبّع تسويقي.\nالمحادثة اللي بتشوفها في الديمو بتشتغل جوه متصفحك بس. أي رسالة بتكتبها في الديمو مش بتتبعت لأي سيرفر ومش بتتخزن، وبتختفي أول ما تعمل تحديث للصفحة. الصفحة بتحفظ في المتصفح حاجة واحدة بس: اختيارك للوضع الداكن أو الفاتح.\nفورم «جرّب مجانًا» مش بيسجّل حاجة عندنا: بيفتح واتساب برسالة مكتوبة فيها اللي كتبته، والرسالة بتوصلنا بس لو انت بعتها بنفسك من واتساب.\nلو المشتري فعّل الـwebhook في القالب، ساعتها الطلبات بتتبعت للسيرفر اللي هو حدده، وهو المسؤول عن بيانات عملائه وسياسة الخصوصية بتاعتهم.\nالمتجر (ehab.shop) هو اللي بياخد بيانات الشراء زي الاسم والإيميل وبيانات الدفع، حسب سياسته. القالب نفسه مابياخدش أي بيانات دفع.\nمفيش بيع أو مشاركة لأي بيانات مع طرف تالت من ناحية الصفحة.\nلأي سؤال عن الخصوصية أو طلب حذف بيانات، كلّمنا على واتساب أو على إيميل الدعم المذكور في الفوتر.\nآخر تحديث: ديسمبر ٢٠٢٦.",
    privacyEn: "This page presents a website template called Radd, sold as a downloadable file on ehab.shop. There is no user account on the page and there is no advertising or marketing tracking.\nThe conversation you see in the demo runs in your browser only. Anything you type in the demo is not sent to a server and is not stored; it disappears when you reload. The page keeps one thing in your browser: whether you chose dark or light mode.\nThe trial form does not record anything on our side. It opens WhatsApp with a written message containing what you typed, and that message reaches us only if you send it yourself.\nIf a buyer enables the webhook in the template, orders are posted to the server they choose, and that buyer is responsible for their customers' data and their own privacy policy.\nThe store (ehab.shop) handles purchase data such as name, email and payment details under its own policy. The template itself never touches payment data.\nNothing on this page sells or shares data with a third party.\nFor any privacy question or a deletion request, message us on WhatsApp or use the support email in the footer.\nLast updated: December 2026.",
    termsAr: "المنتج قالب موقع بيتباع كتنزيل رقمي (ملف مضغوط فيه الصفحة المبنية وملف الإعداد والدليل). مش اشتراك، ومش خدمة تشغيل بوت واتساب، ومفيش أي التزام بتشغيل أرقام أو إدارة محادثات.\nاللي بتشتريه بيتحدد بالطبقة: موقع واحد، أو وكالة (مواقع عملاء غير محدودة)، أو موسّعة (تضمين داخل منتج تبيعه). التفاصيل الكاملة في ملف LICENSE داخل الملف.\nالدفع المحلي: فودافون كاش أو إنستاباي — بتحوّل المبلغ وتدوس «تم التحويل»، والطلب بيتأكد بعد المراجعة. الدفع بالكارت الدولي عبر رابط Gumroad لما يتضاف.\nالتسليم: رابط تنزيل بيتسلّم بعد تأكيد الدفع. لو الرابط مشتغلش أو الملف ناقص، كلّمنا خلال ٧ أيام وبنبعته تاني.\nالاسترجاع: الملفات الرقمية مش بترجع بعد التنزيل، إلا لو الملف تالف أو مختلف عن الوصف. لو ده حصل، اطلب الاسترجاع من المتجر وبيتراجع الطلب خلال ٣ أيام عمل.\nالقالب مش بيعمل حاجة لوحده: لازم تستضيفه، وتحط نصوصك وأسعارك، ولو عايز ربط خارجي تظبط الـwebhook على سيرفرك. إحنا مش مسؤولين عن محتوى المشتري، ولا عن تشغيل واتساب أو سياساته، ولا عن نتائج البيع.\nالدعم: ٣٠ يوم على التركيب من تاريخ الشراء، عن طريق إيميل الدعم أو واتساب. التعديلات والمميزات الجديدة بتتسعّر لوحدها.\nممنوع إعادة توزيع القالب أو بيعه كقالب أو كود مفتوح. الترخيص لمشتري واحد وغير قابل للتحويل.\nالأسماء والأرقام والتقييمات ولوحة التحكم في الصفحة محتوى توضيحي (ديمو) وليست بيانات حقيقية، ولازم تتبدل قبل النشر.\nالقانون المطبّق: قوانين جمهورية مصر العربية.\nآخر تحديث: ديسمبر ٢٠٢٦.",
    termsEn: "The product is a website template sold as a digital download: an archive containing the built page, the config file and the guide. It is not a subscription, not a WhatsApp bot service, and carries no commitment to run numbers or manage conversations.\nWhat you may do is set by the tier: Single Site, Agency (unlimited client sites), or Extended (bundling inside a product you sell). The full text is in the LICENSE file inside the archive.\nLocal payment: Vodafone Cash or InstaPay — you transfer, press \"I have transferred\", and the order is confirmed after review. International card payment runs through the Gumroad link once it is added.\nDelivery: a download link is issued after the payment is confirmed. If the link fails or the archive is incomplete, contact us within 7 days and we send it again.\nRefunds: digital files are not refundable once downloaded, unless the file is corrupt or materially different from the description. In that case request a refund from the store and it is reviewed within 3 business days.\nThe template does not run itself: you host it, add your copy and prices, and connect the webhook to your own server if you need one. We are not responsible for the buyer's content, for WhatsApp's operation or policies, or for sales results.\nSupport: 30 days of installation support from purchase, by support email or WhatsApp. Customisation and new features are quoted separately.\nRedistributing the template, or reselling it as a template or open code, is not permitted. The licence is for one buyer and is not transferable.\nThe names, numbers, testimonials and dashboard shown on the page are illustrative demo content, not real data, and must be replaced before going live.\nGoverning law: the laws of the Arab Republic of Egypt.\nLast updated: December 2026.",
  },

  /* webhook — نفس الشكل لأي خدمة. مفيش أي توكن في الواجهة. */
  webhook: {
    url: "",                      /* PLACEHOLDER: https://hook.example/radd */
    enabled: false,
    method: "POST",
  },
};
