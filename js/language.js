const languageBtn = document.getElementById("language-btn");

// Translations
const translations = {
  en: {
    // Header
    tagline: "Ideas Into Reality",
    home: "Home",
    shop: "Shop",
    categories: "Categories",
    about: "About",
    contact: "Contact",
    logo: "Hetta",

    // Navigation
    openMenu: "Open Menu",
    closeMenu: "Close Menu",

    // Search
    search: "Search",
    searchPlaceholder: "Search products...",
    searchResult: "SEARCH RESULT",

    // Wishlist
    wishlist: "Wishlist",
    exploreProducts: "Explore Products",

    // Cart
    yourCart: "Your Cart",
    subtotal: "Subtotal",
    shipping: "Shipping",
    total: "Total",
    checkout: "Proceed to Checkout",

    // Hero
    heroSubtitle: "Functional • Stylish • Made for You",
    heroTitle: "Custom 3D Printed<br>Products for <span>Your World</span>",
    heroDescription:
      "From home decor to car accessories, we turn your<br>ideas into high-quality 3D printed products.",
    shopNow: "Shop Now",
    learnMore: "Learn More",

    // Products
    products: "Products",
    productsTitle: "Our Products",
    productsDescription:
      "Discover our unique collection of 3D printed products.",
    viewAll: "View All",
    addToCart: "Add to Cart",

    // Footer
    footerDescription:
      "Turning ideas into reality with custom 3D printed products made for your world.",
    quickLinks: "Quick Links",
    aboutUs: "About Us",
    deskAccessories: "Desk Accessories",
    homeDecor: "Home Decor",
    gaming: "Gaming",
    kitchen: "Kitchen",
    customPrints: "Custom Prints",
    getInTouch: "Get In Touch",
    egypt: "Egypt",
    copyright: "© 2026 Hetta. All rights reserved.",

    // Page title
    pageTitle: "Hetta | Ideas Into Reality",

    // Shop Page
    shopLabel: "PRINTLY SHOP",
    shopHeroTitle: "Find Something <span>Worth Printing</span>",
    shopHeroDescription:
      "Explore our collection of creative 3D printed products made to bring your ideas into reality.",

    breadcrumbHome: "Home",
    breadcrumbShop: "Shop",

    collectionLabel: "OUR COLLECTION",
    allProducts: "All Products",
    latestProductsDescription: "Discover our latest 3D printed products.",
    productCountLabel: "Products",

    productsSearchPlaceholder: "Search products...",

    filterAll: "All",
    filterHome: "Home",
    filterDesk: "Desk",
    filterAccessories: "Accessories",

    sortBy: "Sort By",
    sortLow: "Price: Low to High",
    sortHigh: "Price: High to Low",
    sortName: "Name: A-Z",

    // check out
    checkoutPage: "Checkout",
    checkoutLabel: "COMPLETE YOUR ORDER",
    checkoutTitle: "Checkout",
    checkoutDescription:
      "You're one step away from getting your favorite products.",
    customerInfo: "Customer Information",
    customerInfoDescription: "Please enter your contact details.",
    fullName: "Full Name",
    phoneNumber: "Phone Number",
    city: "City / Area",
    address: "Full Address",
    orderNotes: "Additional Notes (Optional)",
    namePlaceholder: "Enter your full name",
    phonePlaceholder: "01XXXXXXXXX",
    cityPlaceholder: "Enter your city",
    addressPlaceholder: "Street, building, apartment...",
    notesPlaceholder: "Any special instructions?",
    whatsappNotice: "Your order will be sent directly to us through WhatsApp.",
    orderSummary: "Order Summary",
    placeOrder: "Place Order",
    checkoutSecure: "Your information is safe with us.",

    // About Page
    aboutLabel: "ABOUT HETTA",

    aboutHeroTitle: "We Turn <span>Ideas</span> Into Reality.",
    aboutHeroDescription:
      "Hetta is a 3D printing store created to make unique, practical, and creative products accessible to everyone.",

    ourStory: "OUR STORY",
    storyTitle: "More Than Just <span>3D Printing.</span>",
    storyDescription1:
      "We believe that great products start with great ideas. Hetta was created to bring those ideas to life through modern 3D printing technology.",
    storyDescription2:
      "From useful desk accessories to creative decorations, we focus on creating products that combine functionality, simplicity, and personality.",

    storyPoint1: "Creative & unique products",
    storyPoint2: "Quality-focused printing",
    storyPoint3: "Designed for everyday life",

    // Stats
    statProducts: "Products",
    statCategories: "Categories",
    statCreative: "Creative",
    statIdeas: "Ideas",

    // Why Hetta
    whyLabel: "WHY HETTA?",
    whyTitle: "Why Choose <span>Hetta?</span>",
    whyDescription:
      "We keep things simple: useful products, thoughtful designs, and a better shopping experience.",

    uniqueDesigns: "Unique Designs",
    uniqueDesignsDescription:
      "Discover products designed to stand out from ordinary mass-produced items.",

    printed3D: "3D Printed",
    printed3DDescription:
      "Modern 3D printing allows us to create detailed and practical products with flexibility.",

    qualityFirst: "Quality First",
    qualityFirstDescription:
      "Every product is selected with attention to its design, functionality, and overall quality.",

    easyShopping: "Easy Shopping",
    easyShoppingDescription:
      "Browse products, save your favorites, and manage your cart with a simple shopping experience.",

    // How It Works
    howItWorks: "HOW IT WORKS",
    howTitle: "From Idea To <span>Product.</span>",

    step1Title: "Choose Your Idea",
    step1Description:
      "Find something that matches your needs, style, or space.",

    step2Title: "We Print It",
    step2Description:
      "Your selected design becomes a real physical product through 3D printing.",

    step3Title: "Enjoy Your Product",
    step3Description:
      "Your product is ready to become part of your everyday life.",

    // CTA
    ctaLabel: "READY TO EXPLORE?",
    ctaTitle: "Find Something <span>Made For You.</span>",
    ctaDescription:
      "Explore our collection of creative and practical 3D printed products.",

    creativeIdeas: "Creative Ideas",
    printing: "Printing",

    addToCart: "Add to Cart",
    addToWishlist: "Add to Wishlist",

    contactPageTitle: "Contact | Hetta",

    contactHeroTag: "GET IN TOUCH",
    contactHeroTitle: "Let's Turn Your <span>Idea Into Reality.</span>",
    contactHeroDescription:
      "Have a question, custom idea, or need help with an order? Send us a message and let's create something amazing together.",

    contactPrintly: "CONTACT HETTA",
    contactHelpTitle: "We're here to <span>help.</span>",
    contactDescription:
      "Whether you're looking for a custom 3D printed product, have a question about your order, or simply want to say hello, we'd love to hear from you.",

    emailLabel: "Email",
    phoneLabel: "Phone",
    locationLabel: "Location",
    contactLocation: "Cairo, Egypt",
    followUs: "FOLLOW US",

    startConversation: "START A CONVERSATION",
    contactFormTitle: "Tell us what you're <strong>thinking.</strong>",

    yourName: "Your Name",
    namePlaceholder: "John Doe",
    emailAddress: "Email Address",
    emailPlaceholder: "john@example.com",

    subject: "Subject",
    subjectPlaceholder: "What can we help you with?",
    orderSupport: "Order Support",
    custom3DPrinting: "Custom 3D Printing",
    productQuestion: "Product Question",
    partnership: "Partnership",
    other: "Other",

    message: "Message",
    messagePlaceholder: "Tell us a little about your idea...",
    sendMessage: "Send Message",

    customIdea: "HAVE A CUSTOM IDEA?",
    contactCtaTitle: "Don't just imagine it. <strong>Print it.</strong>",

    closeSearch: "Close Search",
    closeWishlist: "Close Wishlist",
    closeCart: "Close Cart",
  },

  ar: {
    // Header
    tagline: "أفكار تتحول إلى واقع",
    home: "الرئيسية",
    shop: "المتجر",
    categories: "الأقسام",
    about: "من نحن",
    contact: "تواصل معنا",
    logo: "حِتَّة",

    // Navigation
    openMenu: "فتح القائمة",
    closeMenu: "إغلاق القائمة",

    // Search
    search: "بحث",
    searchPlaceholder: "ابحث عن المنتجات...",
    searchResult: "نتائج البحث",

    // Wishlist
    wishlist: "قائمة المفضلة",
    exploreProducts: "استكشف المنتجات",

    // Cart
    yourCart: "سلة التسوق",
    subtotal: "المجموع الفرعي",
    shipping: "الشحن",
    total: "الإجمالي",
    checkout: "إتمام عملية الشراء",

    // Hero
    heroSubtitle: "عملي • أنيق • صُنع خصيصًا لك",
    heroTitle:
      "منتجات مطبوعة بتقنية<br>الطباعة ثلاثية الأبعاد <span>لعالمك الخاص</span>",
    heroDescription:
      "من ديكورات المنزل إلى إكسسوارات السيارات، نحول<br>أفكارك إلى منتجات عالية الجودة مطبوعة ثلاثية الأبعاد.",
    shopNow: "تسوق الآن",
    learnMore: "اعرف المزيد",

    // Products
    products: "المنتجات",
    productsTitle: "منتجاتنا",
    productsDescription:
      "اكتشف مجموعتنا المميزة من المنتجات المطبوعة بتقنية ثلاثية الأبعاد.",
    viewAll: "عرض الكل",
    addToCart: "أضف إلى السلة",

    // Footer
    footerDescription:
      "نحوّل أفكارك إلى واقع من خلال منتجات مطبوعة بتقنية ثلاثية الأبعاد ومصممة خصيصًا لعالمك.",
    quickLinks: "روابط سريعة",
    aboutUs: "من نحن",
    deskAccessories: "إكسسوارات المكتب",
    homeDecor: "ديكورات المنزل",
    gaming: "الألعاب",
    kitchen: "المطبخ",
    customPrints: "تصميمات مخصصة",
    getInTouch: "تواصل معنا",
    egypt: "مصر",
    copyright: "© 2026 حِتَّة. جميع الحقوق محفوظة.",

    // Page title
    pageTitle: "حِتَّة | أفكار تتحول إلى واقع",

    // Shop Page
    shopLabel: "متجر حِتَّة",
    shopHeroTitle: "اعثر على ما يستحق <span>الطباعة</span>",
    shopHeroDescription:
      "اكتشف مجموعتنا من المنتجات المبتكرة المطبوعة بتقنية ثلاثية الأبعاد، والمصممة لتحويل أفكارك إلى واقع.",

    breadcrumbHome: "الرئيسية",
    breadcrumbShop: "المتجر",

    collectionLabel: "مجموعتنا",
    allProducts: "جميع المنتجات",
    latestProductsDescription:
      "اكتشف أحدث منتجاتنا المطبوعة بتقنية ثلاثية الأبعاد.",
    productCountLabel: "منتج",

    productsSearchPlaceholder: "ابحث عن المنتجات...",

    filterAll: "الكل",
    filterHome: "المنزل",
    filterDesk: "المكتب",
    filterAccessories: "الإكسسوارات",

    sortBy: "ترتيب حسب",
    sortLow: "السعر: من الأقل للأعلى",
    sortHigh: "السعر: من الأعلى للأقل",
    sortName: "الاسم: أ - ي",

    // check out
    checkoutPage: "إتمام الطلب",
    checkoutLabel: "أكمل طلبك الآن",
    checkoutTitle: "إتمام الطلب",
    checkoutDescription:
      "باقي خطوة واحدة وتكون منتجاتك المفضلة في طريقها إليك.",
    customerInfo: "بيانات العميل",
    customerInfoDescription: "من فضلك أدخل بيانات التواصل الخاصة بك.",
    fullName: "الاسم بالكامل",
    phoneNumber: "رقم الهاتف",
    city: "المدينة / المنطقة",
    address: "العنوان بالتفصيل",
    orderNotes: "ملاحظات إضافية (اختياري)",
    namePlaceholder: "أدخل اسمك بالكامل",
    phonePlaceholder: "01XXXXXXXXX",
    cityPlaceholder: "أدخل مدينتك",
    addressPlaceholder: "الشارع، المبنى، الشقة...",
    notesPlaceholder: "هل لديك أي تعليمات إضافية؟",
    whatsappNotice: "سيتم إرسال طلبك إلينا مباشرة عبر واتساب.",
    orderSummary: "ملخص الطلب",
    placeOrder: "تأكيد الطلب",
    checkoutSecure: "بياناتك في أمان معنا.",

    // About Page
    aboutLabel: "عن حِتَّة",

    aboutHeroTitle: "نحوّل <span>أفكارك</span> إلى واقع.",
    aboutHeroDescription:
      "حِتَّة متجر متخصص في الطباعة ثلاثية الأبعاد، بنقدم منتجات مميزة وعملية ومبتكرة تناسب احتياجاتك.",

    ourStory: "قصتنا",
    storyTitle: "أكثر من مجرد <span>طباعة ثلاثية الأبعاد.</span>",
    storyDescription1:
      "نؤمن أن المنتجات المميزة تبدأ بأفكار مميزة. ومن هنا جاءت حِتَّة لتحويل هذه الأفكار إلى واقع باستخدام أحدث تقنيات الطباعة ثلاثية الأبعاد.",
    storyDescription2:
      "من إكسسوارات المكتب العملية إلى ديكورات المنزل المبتكرة، بنهتم بتقديم منتجات تجمع بين العملية والبساطة والتصميم المميز.",

    storyPoint1: "منتجات مبتكرة وفريدة",
    storyPoint2: "اهتمام بجودة الطباعة",
    storyPoint3: "تصميمات تناسب حياتك اليومية",

    // Stats
    statProducts: "منتج",
    statCategories: "قسم",
    statCreative: "إبداع",
    statIdeas: "أفكار",

    // Why Hetta
    whyLabel: "ليه حِتَّة؟",
    whyTitle: "ليه تختار <span>حِتَّة؟</span>",
    whyDescription:
      "بنركز على تقديم منتجات عملية وتصميمات مميزة وتجربة تسوق سهلة ومريحة.",

    uniqueDesigns: "تصميمات فريدة",
    uniqueDesignsDescription:
      "اكتشف منتجات بتصميمات مختلفة ومميزة بعيدًا عن المنتجات التقليدية.",

    printed3D: "طباعة ثلاثية الأبعاد",
    printed3DDescription:
      "بتساعدنا تقنية الطباعة ثلاثية الأبعاد على إنشاء منتجات عملية بتفاصيل دقيقة وتصميمات متنوعة.",

    qualityFirst: "الجودة أولًا",
    qualityFirstDescription:
      "بنختار منتجاتنا بعناية مع الاهتمام بالتصميم والوظيفة والجودة بشكل عام.",

    easyShopping: "تسوق بسهولة",
    easyShoppingDescription:
      "تصفح المنتجات واحفظ المفضلة عندك وتحكم في سلة التسوق من خلال تجربة بسيطة وسهلة.",

    // How It Works
    howItWorks: "إزاي بنشتغل؟",
    howTitle: "من الفكرة إلى <span>المنتج.</span>",

    step1Title: "اختار فكرتك",
    step1Description:
      "اختار المنتج اللي يناسب احتياجاتك وذوقك والمساحة الخاصة بيك.",

    step2Title: "بنطبعه ليك",
    step2Description:
      "بنحوّل التصميم اللي اخترته إلى منتج حقيقي باستخدام تقنية الطباعة ثلاثية الأبعاد.",

    step3Title: "استمتع بمنتجك",
    step3Description: "منتجك بقى جاهز عشان يكون جزء من استخدامك اليومي.",

    // CTA
    ctaLabel: "جاهز تكتشف منتجاتنا؟",
    ctaTitle: "اكتشف منتج <span>متصمم ليك.</span>",
    ctaDescription:
      "اكتشف مجموعتنا من المنتجات المبتكرة والعملية المطبوعة بتقنية ثلاثية الأبعاد.",

    creativeIdeas: "أفكار إبداعية",
    printing: "الطباعة",
    addToCart: "أضف إلى السلة",
    addToWishlist: "أضف إلى المفضلة",

    contactPageTitle: "تواصل معنا | حِتَّة",

    contactHeroTag: "تواصل معنا",
    contactHeroTitle: "خلينا نحول <span>فكرتك لحقيقة.</span>",
    contactHeroDescription:
      "عندك سؤال، فكرة لمنتج مخصص، أو محتاج مساعدة في طلبك؟ ابعتلنا رسالة وخلينا نعمل حاجة مميزة مع بعض.",

    contactPrintly: "تواصل مع حِتَّة",
    contactHelpTitle: "إحنا هنا <span>عشان نساعدك.</span>",
    contactDescription:
      "سواء بتدور على منتج مطبوع بتقنية 3D بتصميم خاص، أو عندك سؤال عن طلبك، أو حتى حابب تسلم علينا، يسعدنا نسمع منك.",

    emailLabel: "البريد الإلكتروني",
    phoneLabel: "رقم الهاتف",
    locationLabel: "الموقع",
    contactLocation: "القاهرة، مصر",
    followUs: "تابعنا",

    startConversation: "ابدأ محادثة",
    contactFormTitle: "قولنا إيه اللي <strong>في بالك.</strong>",

    yourName: "اسمك",
    namePlaceholder: "اكتب اسمك",
    emailAddress: "البريد الإلكتروني",
    emailPlaceholder: "example@email.com",

    subject: "الموضوع",
    subjectPlaceholder: "نقدر نساعدك في إيه؟",
    orderSupport: "مساعدة بخصوص الطلب",
    custom3DPrinting: "طباعة ثلاثية الأبعاد مخصصة",
    productQuestion: "استفسار عن منتج",
    partnership: "شراكة",
    other: "أخرى",

    message: "رسالتك",
    messagePlaceholder: "احكيلنا شوية عن فكرتك...",
    sendMessage: "إرسال الرسالة",

    customIdea: "عندك فكرة مخصصة؟",
    contactCtaTitle: "متكتفيش بتخيلها. <strong>اطبعها.</strong>",

    closeSearch: "إغلاق البحث",
    closeWishlist: "إغلاق المفضلة",
    closeCart: "إغلاق السلة",
  },
};

// Get saved language
let currentLanguage = localStorage.getItem("language") || "ar";

// Apply translations
function applyTranslations() {
  const currentTranslations = translations[currentLanguage];

  // Translate normal text
  document.querySelectorAll("[data-i18n]").forEach((element) => {
    const key = element.dataset.i18n;

    if (currentTranslations[key] !== undefined) {
      element.textContent = currentTranslations[key];
    }
  });

  // Translate HTML content
  document.querySelectorAll("[data-i18n-html]").forEach((element) => {
    const key = element.dataset.i18nHtml;

    if (currentTranslations[key] !== undefined) {
      element.innerHTML = currentTranslations[key];
    }
  });

  // Translate placeholders
  document.querySelectorAll("[data-i18n-placeholder]").forEach((element) => {
    const key = element.dataset.i18nPlaceholder;

    if (currentTranslations[key] !== undefined) {
      element.placeholder = currentTranslations[key];
    }
  });

  // Translate aria-label
  document.querySelectorAll("[data-i18n-aria]").forEach((element) => {
    const key = element.dataset.i18nAria;

    if (currentTranslations[key] !== undefined) {
      element.setAttribute("aria-label", currentTranslations[key]);
    }
  });

  // Change page direction and language
  document.documentElement.lang = currentLanguage;
  document.documentElement.dir = currentLanguage === "ar" ? "rtl" : "ltr";

  // Update page title
  document.title = currentTranslations.pageTitle;

  // Update language button
  if (languageBtn) {
    languageBtn.textContent = currentLanguage === "en" ? "AR" : "EN";
  }

  // Notify other scripts that language has changed
  document.dispatchEvent(
    new CustomEvent("languageChanged", {
      detail: { language: currentLanguage },
    }),
  );
}

// Change language
if (languageBtn) {
  languageBtn.addEventListener("click", () => {
    currentLanguage = currentLanguage === "en" ? "ar" : "en";

    localStorage.setItem("language", currentLanguage);

    applyTranslations();
  });
}

// Initialize language
applyTranslations();

window.getCurrentLanguage = function () {
  return currentLanguage;
};
