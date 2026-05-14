export type Language = 'en' | 'ar';

export interface TranslationSchema {
  nav: {
    home: string;
    about: string;
    menu: string;
    privateRooms: string;
    features: string;
    contact: string;
  };
  hero: {
    title: string;
    subtitle: string;
    tagline: string;
    btnMenu: string;
    btnBook: string;
  };
  about: {
    title: string;
    heading: string;
    desc1: string;
    desc2: string;
    studyTitle: string;
    studyDesc: string;
    businessTitle: string;
    businessDesc: string;
    vibesTitle: string;
    vibesDesc: string;
  };
  features: {
    wifi: string;
    outlets: string;
    parking: string;
    accessibility: string;
    indoorOutdoor: string;
    shisha: string;
    sports: string;
    title: string;
    subtitle: string;
  };
  menu: {
    title: string;
    subtitle: string;
    badgeText: string;
    categoryCoffee: string;
    categoryDrinks: string;
    categoryDesserts: string;
    categoryFood: string;
    currency: string;
    items: {
      coffee: Array<{ name: string; desc: string; price: string; bogo?: boolean }>;
      drinks: Array<{ name: string; desc: string; price: string; bogo?: boolean }>;
      desserts: Array<{ name: string; desc: string; price: string; bogo?: boolean }>;
      food: Array<{ name: string; desc: string; price: string; bogo?: boolean }>;
    }
  };
  booking: {
    title: string;
    subtitle: string;
    step1: string;
    step2: string;
    guests: string;
    date: string;
    time: string;
    fullName: string;
    phone: string;
    notes: string;
    notesPlaceholder: string;
    btnNext: string;
    btnBack: string;
    btnSubmit: string;
    previewTitle: string;
    previewEmpty: string;
    loadingText: string;
    successTitle: string;
    successSubtitle: string;
    resId: string;
    branch: string;
    branchVal: string;
    btnClose: string;
  };
  contact: {
    title: string;
    subtitle: string;
    addressTitle: string;
    addressVal: string;
    coverageTitle: string;
    coverageVal: string;
    phoneTitle: string;
    emailTitle: string;
    hoursTitle: string;
    hoursVal: string;
  };
  footer: {
    followUs: string;
    appsTitle: string;
    appsDesc: string;
    talabat: string;
    mobileApp: string;
    rights: string;
  }
}

export const translations: Record<Language, TranslationSchema> = {
  en: {
    nav: {
      home: "Home",
      about: "Our Story",
      menu: "Lux Menu",
      privateRooms: "Private Rooms",
      features: "Amenities",
      contact: "Contact",
    },
    hero: {
      title: "Jabal",
      subtitle: "Premium Coffee & Dining",
      tagline: "Luxury in every sip.",
      btnMenu: "Explore Menu",
      btnBook: "Reserve Private Room",
    },
    about: {
      title: "LUXURY & COMFORT",
      heading: "An Elevated Sanctuary for Modern Minds",
      desc1: "Jabal is more than just a café; it is a carefully curated destination that harmonizes premium, third-wave coffee with modern luxury architecture. Located elegantly in Ein Al-Basha, we offer the ultimate premium Jordanian lounge experience.",
      desc2: "Whether you're concluding an important business negotiation, seeking a focused haven for intense study sessions, or celebrating warm social moments, our spaces are precision-engineered for excellence.",
      studyTitle: "Focus-Oriented Design",
      studyDesc: "Quiet acoustics, dedicated work zones, and pristine library-level atmosphere for intellectual endeavors.",
      businessTitle: "Business Prestige",
      businessDesc: "Inspiring backdrops, fully private glass boardrooms, and executive setups that demand respect.",
      vibesTitle: "Elevated Hospitality",
      vibesDesc: "Gourmet dining experiences served under perfectly tuned golden lighting and premium interior spaces.",
    },
    features: {
      title: "Premium Amenities",
      subtitle: "Engineered for Uncompromised Comfort",
      wifi: "Ultra High-Speed Fiber WiFi",
      outlets: "Universal Fast-Charging Outlets",
      parking: "Complimentary VIP Parking",
      accessibility: "Complete Wheelchair Accessibility",
      indoorOutdoor: "Luxurious Indoor & Outdoor Lounges",
      shisha: "Premium Shisha Selections",
      sports: "Cinema-Grade Sports Screens",
    },
    menu: {
      title: "The Culinary Library",
      subtitle: "Gourmet treats crafted with rare, premium ingredients",
      badgeText: "🔥 Buy 1 Get 1 Free on Selected Drinks",
      categoryCoffee: "☕ Special Coffee",
      categoryDrinks: "🍹 Signature Mocktails",
      categoryDesserts: "🍰 Premium Desserts",
      categoryFood: "🥪 Artisan Bites",
      currency: "JOD",
      items: {
        coffee: [
          { name: "Iced Spanish Latte", desc: "Slow-drip espresso married with dense gold sweet cream over hand-carved ice.", price: "4.50", bogo: true },
          { name: "Dates Latte", desc: "A tribute to Jordan. Premium espresso, organic dates syrup, dusted with gold flakes.", price: "5.25" },
          { name: "Japanese Matcha Latte", desc: "Ceremonial Uji matcha whisked traditional way with cold, silk milk.", price: "4.75" },
          { name: "Traditional Turkish Coffee", desc: "Double roasted premium beans brewed on traditional hot desert sand.", price: "2.50" },
          { name: "Gourmet French Coffee", desc: "Rich, aromatic filter coffee infused with dark hazelnut and smooth cream.", price: "3.00" },
        ],
        drinks: [
          { name: "Passion Fruit Mojito", desc: "Freshly scooped Ecuadorian passionfruit, smashed mint leaves, premium sparkling soda.", price: "5.00", bogo: true },
          { name: "Wild Strawberry Mojito", desc: "Hand-picked local berries, premium mint, freshly squeezed Tahitian lime.", price: "4.75", bogo: true },
          { name: "Blue Curacao Premium", desc: "Electric ocean elixir featuring crisp citrus infusion, orange blossoms, and icy finish.", price: "4.50", bogo: true },
          { name: "Mango & Peach Velvet Smoothie", desc: "Velvety smooth puree of ripe Indian Alphonso mangoes and sweet Georgian peaches.", price: "5.50" },
        ],
        desserts: [
          { name: "Royal Blueberry Cheesecake", desc: "Baked New York style cheesecake adorned with glazed organic wild blueberries.", price: "6.00" },
          { name: "Artisanal Dark Chocolate Brownie", desc: "Warm 70% Belgian cocoa brownie, topped with Madagascar vanilla bean gelato.", price: "5.50" },
          { name: "Gold-Dusted Tiramisu Cake", desc: "Jabal espresso-soaked savoiardi, layered with cloud-light imported mascarpone.", price: "6.50" },
          { name: "Caramel Pecan Crunch Pie", desc: "Crispy butter pastry loaded with slow-roasted pecans, finished with rich sea salt caramel.", price: "5.75" },
          { name: "Signature Dates Cake", desc: "Warm Medjool date pudding cake drizzled extensively with warm, thick butterscotch.", price: "6.25" },
        ],
        food: [
          { name: "Imperial Chicken Caesar Salad", desc: "Chargrilled chicken breast, crisp Romaine, Parmigiano-Reggiano shavings, golden brioche croûtons.", price: "7.50" },
          { name: "Premium Turkey & Swiss Cheese", desc: "Oak-smoked turkey breast, aged Swiss cheese, Dijon aioli on toasted artisan sourdough.", price: "6.25" },
          { name: "Jabal Signature Club Sandwich", desc: "Triple-decker layers of slow-roasted chicken, smoked veal bacon, egg, butter lettuce and vine tomatoes.", price: "8.50" },
          { name: "Grilled Halloumi & Wild Arugula", desc: "Pan-seared Cypriot halloumi, fresh garden arugula, sun-dried cherry tomatoes, basil pesto drizzle.", price: "6.00" },
        ]
      }
    },
    booking: {
      title: "Reserve A Boardroom",
      subtitle: "Architectural glass meeting sanctuaries equipped for privacy and inspiration",
      step1: "Schedule & Duration",
      step2: "Contact Profile",
      guests: "Attendees",
      date: "Select Date",
      time: "Arrival Time",
      fullName: "Your Name",
      phone: "Contact Phone Number",
      notes: "Special Requests",
      notesPlaceholder: "Tell us about your technical or beverage requirements...",
      btnNext: "Continue to Profile",
      btnBack: "Modify Details",
      btnSubmit: "Confirm Secure Booking",
      previewTitle: "Live Reservation Card",
      previewEmpty: "Incomplete reservation",
      loadingText: "Validating dynamic floor availability...",
      successTitle: "Sanctuary Secured",
      successSubtitle: "Your private boardroom reservation is officially locked in.",
      resId: "Booking Pass Code",
      branch: "Designated Estate",
      branchVal: "Jabal Street, Ein Al-Basha, Jordan",
      btnClose: "Dismiss",
    },
    contact: {
      title: "Find Jabal",
      subtitle: "An escape located in the golden hubs of Jordan",
      addressTitle: "Flagship Estate",
      addressVal: "Jabal Street, Ein Al-Basha, Jordan",
      coverageTitle: "Exclusive Concierge Delivery",
      coverageVal: "Dabouq • Khalda • Sweileh",
      phoneTitle: "Priority Hotline",
      emailTitle: "Corporate Concierge",
      hoursTitle: "Operating Hours",
      hoursVal: "9:00 AM – 2:00 AM Everyday",
    },
    footer: {
      followUs: "Experience Digitally",
      appsTitle: "Order From Anywhere",
      appsDesc: "Have Jabal brought directly to your doorstep, or pre-order seamlessly via our ecosystem integrations.",
      talabat: "Order on Talabat",
      mobileApp: "Google Play App",
      rights: "© 2026 JABAL Café. All Rights Reserved. A Monument of Taste.",
    }
  },
  ar: {
    nav: {
      home: "الرئيسية",
      about: "قصتنا",
      menu: "قائمة النخبة",
      privateRooms: "الغرف الخاصة",
      features: "المميزات",
      contact: "اتصل بنا",
    },
    hero: {
      title: "جبل",
      subtitle: "قهوة فاخرة وتجربة طعام استثنائية",
      tagline: "الفخامة في كل رشفة.",
      btnMenu: "استكشاف القائمة",
      btnBook: "حجز غرفة خاصة",
    },
    about: {
      title: "الفخامة والراحة",
      heading: "صرح ملهم للعقول المعاصرة",
      desc1: "جبل ليس مجرد مقهى؛ بل هو وجهة تم تنسيقها بعناية تجمع بين القهوة الفاخرة المختصة وفخامة الهندسة المعمارية الحديثة. يقع جبل بجماله الأخاذ في عين الباشا، لنقدم لكم أبهى تجربة صالة أردنية راقية.",
      desc2: "سواء كنت تبرم صفقة عمل هامة، أو تبحث عن ملاذ هادئ للتركيز في الدراسة، أو تحتفل بلحظات اجتماعية دافئة، فإن مساحاتنا صُممت بدقة لترتقي لتطلعاتكم.",
      studyTitle: "تصميم مخصص للتركيز",
      studyDesc: "صوتيات هادئة، مناطق مخصصة للعمل، وأجواء علمية تشبه المكتبات الفخمة للإنجاز الفكري.",
      businessTitle: "هيبة ووقار الأعمال",
      businessDesc: "خلفيات ملهمة، قاعات اجتماعات زجاجية خاصة بالكامل، وتجهيزات تنفيذية تعكس الاحترام.",
      vibesTitle: "ضيافة راقية وتجربة مميزة",
      vibesDesc: "وجبات طعام استثنائية تقدم تحت إضاءة ذهبية تم ضبطها بدقة في ديكورات داخلية باذخة الجمال.",
    },
    features: {
      title: "مميزات استثنائية",
      subtitle: "مُهيئة لتوفير أقصى درجات الرفاهية بلا تنازلات",
      wifi: "إنترنت ألياف ضوئية فائق السرعة",
      outlets: "نقاط شحن عالمية سريعة",
      parking: "مواقف مجانية مخصصة للعملاء",
      accessibility: "مُهيأ بالكامل لذوي الهمم والكراسي المتحركة",
      indoorOutdoor: "جلسات داخلية وخارجية فاخرة",
      shisha: "أجود أنواع الأراجيل الفاخرة",
      sports: "شاشات عرض رياضية سينمائية",
    },
    menu: {
      title: "مكتبة المذاق",
      subtitle: "أطباق ومرطبات فاخرة أُعدت بعناية من أجود المكونات النادرة",
      badgeText: "🔥 اشترِ ١ واحصل على ١ مجاناً على مشروبات مختارة",
      categoryCoffee: "☕ قهوة مختصة",
      categoryDrinks: "🍹 مشروبات باردة ومنعشة",
      categoryDesserts: "🍰 حلويات فاخرة",
      categoryFood: "🥪 مأكولات خفيفة",
      currency: "دينار",
      items: {
        coffee: [
          { name: "سبانيش لاتيه مثلج", desc: "إسبريسو مستخلص ببطء يمتزج مع كريمة ذهبية غنية وحلوة فوق مكعبات ثلج منحوتة يدوياً.", price: "4.50", bogo: true },
          { name: "تمر لاتيه", desc: "تحية لتراث الأردن العريق. إسبريسو فاخر، شراب التمر العضوي، ومزين بلمسات من رقائق الذهب.", price: "5.25" },
          { name: "ماتشا لاتيه يابانية", desc: "ماتشا يوجي الاحتفالية مخفوقة بالطريقة التقليدية مع حليب حريري بارد.", price: "4.75" },
          { name: "قهوة تركية تقليدية", desc: "حبوب بن فاخرة محمصة مرتين ومحضرة على الرمل الصحراوي الساخن.", price: "2.50" },
          { name: "قهوة فرنسية فاخرة", desc: "قهوة غنية عطرية مشبعة بنكهة البندق الداكن والكريمة الناعمة.", price: "3.00" },
        ],
        drinks: [
          { name: "موهيتو باشن فروت", desc: "لب ثمرة الباشن فروت الإكوادورية الطازجة، أوراق النعناع المسحوقة، وصودا فوارة فاخرة.", price: "5.00", bogo: true },
          { name: "موهيتو الفراولة البرية", desc: "حبات الفراولة المحلية المنتقاة يدوياً، نعناع طازج، وعصير ليمون تاهيتي طازج.", price: "4.75", bogo: true },
          { name: "بلو كوراساو بريميوم", desc: "إكسير المحيط المنعش يتميز بلمسات حمضية ونكهة زهر البرتقال ونهاية مثلجة ممتازة.", price: "4.50", bogo: true },
          { name: "سموذي المانجو والخوخ المخملي", desc: "مزيج مخملي ناعم من مانجو ألفونسو الهندية الناضجة وخوخ جورجيا الحلو.", price: "5.50" },
        ],
        desserts: [
          { name: "تشيز كيك التوت الملكي", desc: "تشيز كيك مخبوز على طريقة نيويورك ومزين بتوت بري عضوي ولامع.", price: "6.00" },
          { name: "براوني الشوكولاتة الداكنة", desc: "براوني دافئ محضر من كاكاو بلجيكي فاخر ٧٠٪ مع جيلاتو فانيليا مدغشقر.", price: "5.50" },
          { name: "كعكة التيراميسو الذهبية", desc: "بسكويت سافوياردي مغمس بإسبريسو جبل، طبقات من جبن الماسكاربوني الإيطالي الخفيف كالغيم.", price: "6.50" },
          { name: "فطيرة البيكان المقرمشة بالكراميل", desc: "عجينة زبدة مقرمشة محشوة بجوز البيكان المحمص ببطء، ومغطاة بكراميل مملح.", price: "5.75" },
          { name: "كعكة التمر الخاصة بنا", desc: "بودينج كعكة تمر المجهول الدافئة مغطاة بكثافة بصلصة التوفي والزبدة الدافئة.", price: "6.25" },
        ],
        food: [
          { name: "سلطة سيزر الدجاج الإمبراطورية", desc: "صدر دجاج مشوي على اللهب، خس روماني طازج، شرائح جبنة بارميجيانو ريجيانو، قطع خبز بريوش ذهبية محمصة.", price: "7.50" },
          { name: "ساندويش الحبش والجبن السويسري الفاخر", desc: "صدر حبش مدخن بخشب البلوط، جبن سويسري معتق، ومايونيز ديجون على خبز الساوردو المحمص.", price: "6.25" },
          { name: "كلوب ساندويش جبل المميز", desc: "ثلاث طبقات من الدجاج المشوي ببطء، لحم العجل البقري المدخن، بيض، خس بالزبدة وطماطم طازجة.", price: "8.50" },
          { name: "حلوم مشوي وجرجير بري", desc: "جبن حلوم قبرصي مشوي بالمقلاة، جرجير طازج، طماطم مجففة، ولمسات من صلصة الريحان.", price: "6.00" },
        ]
      }
    },
    booking: {
      title: "حجز قاعة اجتماعات",
      subtitle: "ملاذات اجتماعات زجاجية بتصميم هندسي مجهزة للخصوصية والإلهام والإنتاجية",
      step1: "الجدول الزمني والوقت",
      step2: "معلومات الاتصال",
      guests: "عدد الحضور",
      date: "اختر التاريخ",
      time: "وقت الوصول",
      fullName: "الاسم الكامل",
      phone: "رقم الهاتف للتواصل",
      notes: "طلبات خاصة",
      notesPlaceholder: "أخبرنا عن متطلباتك التقنية أو رغبات الضيافة من المشروبات...",
      btnNext: "الانتقال لملف الاتصال",
      btnBack: "تعديل التفاصيل",
      btnSubmit: "تأكيد الحجز الآمن",
      previewTitle: "بطاقة الحجز المباشر",
      previewEmpty: "تفاصيل الحجز غير مكتملة",
      loadingText: "جاري التحقق من توفر القاعات ديناميكياً...",
      successTitle: "تم تأمين الحجز بنجاح",
      successSubtitle: "تم قفل حجز قاعة الاجتماعات الخاصة بك بنجاح في نظامنا.",
      resId: "رمز المرور للحجز",
      branch: "الفرع المخصص",
      branchVal: "شارع جبل، عين الباشا، الأردن",
      btnClose: "إغلاق",
    },
    contact: {
      title: "أين تجد جبل",
      subtitle: "هروب فاخر يقع في قلب المراكز الذهبية في الأردن",
      addressTitle: "الفرع الرئيسي",
      addressVal: "شارع جبل، عين الباشا، الأردن",
      coverageTitle: "مناطق التوصيل الحصري",
      coverageVal: "دابوق • خلدا • صويلح",
      phoneTitle: "الخط الساخن ذو الأولوية",
      emailTitle: "قسم خدمة كبار العملاء",
      hoursTitle: "ساعات العمل الرسمية",
      hoursVal: "٩:٠٠ صباحاً – ٢:٠٠ بعد منتصف الليل يومياً",
    },
    footer: {
      followUs: "تواصل معنا رقمياً",
      appsTitle: "اطلب من أي مكان",
      appsDesc: "احصل على قهوة ومأكولات جبل مباشرة إلى باب منزلك، أو اطلب مسبقاً عبر تطبيقاتنا وتكاملاتنا الشريكة.",
      talabat: "اطلب عبر طلبات",
      mobileApp: "تطبيق Google Play",
      rights: "© ٢٠٢٦ مقهى جبل. جميع الحقوق محفوظة. رمز للفخامة والمذاق.",
    }
  }
};
