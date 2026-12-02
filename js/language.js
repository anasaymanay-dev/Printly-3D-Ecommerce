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
  },
};

// Get saved language
let currentLanguage = localStorage.getItem("language") || "en";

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
