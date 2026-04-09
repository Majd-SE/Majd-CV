const menuToggle = document.getElementById("menuToggle");
const navMenu = document.getElementById("navMenu");
const navLinks = document.querySelectorAll(".nav a");
const revealItems = document.querySelectorAll(".reveal");
const themeToggle = document.getElementById("themeToggle");
const langToggle = document.getElementById("langToggle");
const counters = document.querySelectorAll(".counter");
const sections = document.querySelectorAll("section[id]");

const translations = {
  en: {
    brand: "Web Developer",
    "nav.home": "Home",
    "nav.about": "About",
    "nav.services": "Services",
    "nav.skills": "Skills",
    "nav.workflow": "Workflow",
    "nav.contact": "Contact",

    "hero.eyebrow": "Modern Tech Portfolio",
    "hero.title": "Web Developer & Digital Solutions",
    "hero.text": "I create fast, modern, and professional websites with strong UI/UX, backend functionality, SEO structure, and performance optimization for companies and clients.",
    "hero.btnServices": "View Services",
    "hero.btnContact": "Contact Me",
    "hero.btnCv": "Download CV",
    "hero.stat1": "Projects Completed",
    "hero.stat2": "Core Service Areas",
    "hero.stat3": "Performance Focus",
    "hero.badge": "Developer Stack",
    "hero.stack1": "Semantic Structure",
    "hero.stack2": "Responsive UI / Glassmorphism",
    "hero.stack3": "Interactive Experience",
    "hero.stack4": "Contact Form Processing",
    "hero.stack5": "Backend Data Solutions",
    "hero.tag2": "Speed",
    "hero.tag3": "Responsive",
    "hero.tag4": "Clean Code",

    "about.eyebrow": "About Me",
    "about.title": "Professional web solutions with technical depth",
    "about.p1": "I am a web developer specialized in designing and developing websites and building digital systems that help businesses manage their operations online.",
    "about.p2": "I have experience in creating modern, responsive websites, as well as developing backend systems, managing databases, and improving website visibility in search engines.",
    "about.p3": "I focus on building professional, fast, and secure websites with a smooth user experience that helps businesses reach their customers and strengthen their online presence.",

    "services.eyebrow": "Services",
    "services.title": "Complete digital services for business growth",
    "services.intro": "I provide a complete range of digital services that help businesses build and improve their online presence.",
    "services.webdev.title": "Website Development",
    "services.webdev.text": "Designing and developing professional business websites, service-based websites, landing pages, and responsive websites for all devices.",
    "services.custom.title": "Custom Website Systems",
    "services.custom.text": "Appointment booking systems, admin dashboards, user login systems, service or product management systems, and database-driven websites.",
    "services.seo.title": "SEO Optimization",
    "services.seo.text": "Optimizing websites for Google search results, improving speed and structure, and enhancing titles, descriptions, and keywords.",
    "services.performance.title": "Website Performance Optimization",
    "services.performance.text": "Reducing load times, optimizing images and code, and improving mobile user experience.",
    "services.maintenance.title": "Website Maintenance",
    "services.maintenance.text": "Regular updates, fixing technical issues, performance monitoring, backups, and security improvements.",
    "services.setup.title": "Website Setup & Management",
    "services.setup.text": "Domain and hosting setup, deployment, migration between hosting providers, and professional email setup.",

    "skills.eyebrow": "Technical Skills",
    "skills.title": "Technologies, systems, and digital capabilities",
    "skills.front.title": "Front-End Development",
    "skills.front.text": "I design and develop modern, responsive website interfaces that work efficiently across all devices.",
    "skills.front.li1": "Responsive Web Design",
    "skills.backend.title": "Back-End Development",
    "skills.backend.text": "I develop backend systems that manage data and handle user interactions within websites.",
    "skills.backend.li1": "Appointment booking systems",
    "skills.backend.li2": "Admin dashboards",
    "skills.backend.li3": "User login and authentication systems",
    "skills.features.title": "Website Features Development",
    "skills.features.li1": "Appointment booking systems",
    "skills.features.li2": "Service or product management systems",
    "skills.features.li3": "Custom admin dashboards",
    "skills.features.li4": "Advanced contact forms",
    "skills.features.li5": "Data and database management systems",
    "skills.features.li6": "Automatic hiding of booked time slots in booking systems",
    "skills.seo.title": "Search Engine Optimization (SEO)",
    "skills.seo.text": "I optimize websites to improve their visibility in search engines like Google and increase traffic and potential customers.",
    "skills.seo.li1": "On-page SEO optimization",
    "skills.seo.li2": "Meta tags optimization",
    "skills.seo.li3": "Website speed optimization",
    "skills.seo.li4": "SEO-friendly website structure",
    "skills.seo.li5": "Image and content optimization",
    "skills.seo.li6": "Sitemap creation and search engine indexing",
    "skills.performance.title": "Website Performance Optimization",
    "skills.performance.li1": "Page load speed optimization",
    "skills.performance.li2": "Image compression and optimization",
    "skills.performance.li3": "Code optimization",
    "skills.performance.li4": "Mobile performance improvements",
    "skills.performance.li5": "Server performance optimization",
    "skills.maintenance.title": "Website Management & Maintenance",
    "skills.maintenance.li1": "Website updates",
    "skills.maintenance.li2": "Bug fixes",
    "skills.maintenance.li3": "Performance monitoring",
    "skills.maintenance.li4": "Security improvements",
    "skills.maintenance.li5": "Website and database backups",
    "skills.marketing.title": "Digital Marketing Support",
    "skills.marketing.li1": "Website SEO optimization",
    "skills.marketing.li2": "Creating landing pages for marketing campaigns",
    "skills.marketing.li3": "Designing pages that improve conversion rates",
    "skills.marketing.li4": "Analyzing website visitor behavior and data",
    "skills.additional.title": "Additional Skills",
    "skills.additional.li1": "Domain and hosting setup",
    "skills.additional.li2": "Website migration between hosting providers",
    "skills.additional.li3": "Website deployment to servers",
    "skills.additional.li4": "Database management",
    "skills.additional.li5": "Website backups and restoration",
    "skills.additional.li6": "Basic website security implementation",

    "stack.title": "Tech Stack",
    "stack.text": "I use modern technologies to build fast, scalable, and efficient websites.",
    "stack.front": "Front-End",
    "stack.back": "Back-End",
    "stack.db": "Database",
    "stack.tools": "Tools",
    "stack.toolsHost": "Hosting & Server Management",

    "types.title": "Types of Websites I Can Develop",
    "types.li1": "Company websites",
    "types.li2": "Service-based websites",
    "types.li3": "Appointment booking websites",
    "types.li4": "Marketing landing pages",
    "types.li5": "Service management systems",
    "types.li6": "Database-driven websites",
    "types.li7": "Admin dashboard systems",

    "why.title": "Why Choose Me",
    "why.li1": "Ability to develop a complete website from design to deployment",
    "why.li2": "Building fast and fully responsive websites",
    "why.li3": "Strong focus on SEO optimization",
    "why.li4": "Emphasis on user experience and performance",
    "why.li5": "Providing practical solutions that help businesses grow online",

    "goal.title": "Goal",
    "goal.text": "My goal is to develop professional, fast, and secure websites that help businesses improve their digital presence and reach more customers effectively.",

    "workflow.eyebrow": "Project Workflow",
    "workflow.title": "A structured process for professional delivery",
    "workflow.text": "I follow a structured workflow to ensure delivering professional and efficient websites.",
    "workflow.step1": "Project Analysis",
    "workflow.step2": "Website Planning",
    "workflow.step3": "UI Design",
    "workflow.step4": "Development",
    "workflow.step5": "Testing",
    "workflow.step6": "SEO Optimization",
    "workflow.step7": "Launch",
    "workflow.step8": "Maintenance",

    "contact.eyebrow": "Contact",
    "contact.title": "Let's work together",
    "contact.text": "If you need a business website, backend solution, SEO support, or maintenance, send me a message.",
    "contact.infoTitle": "Contact Information",
    "contact.location": "Jordan",
    "contact.whatsapp": "Chat on WhatsApp",
    "contact.name": "Your Name",
    "contact.email": "Your Email",
    "contact.message": "Your Message",
    "contact.send": "Send Message",
    "contact.success": "Your message was sent successfully.",
    "contact.error": "There was a problem sending your message.",

    "footer.title": "Web Developer",
    "footer.text": "Modern websites, backend systems, SEO optimization, and ongoing support."
  },
  ar: {
    brand: "مطور ويب",
    "nav.home": "الرئيسية",
    "nav.about": "من أنا",
    "nav.services": "الخدمات",
    "nav.skills": "المهارات",
    "nav.workflow": "آلية العمل",
    "nav.contact": "تواصل",

    "hero.eyebrow": "بورتفوليو تقني حديث",
    "hero.title": "تطوير مواقع وحلول رقمية",
    "hero.text": "أقوم ببناء مواقع احترافية سريعة وعصرية مع واجهات مستخدم قوية، وأنظمة خلفية فعالة، وبنية SEO محسنة، وتحسينات أداء مناسبة للشركات والعملاء.",
    "hero.btnServices": "عرض الخدمات",
    "hero.btnContact": "تواصل معي",
    "hero.btnCv": "تحميل السيرة الذاتية",
    "hero.stat1": "مشروع مكتمل",
    "hero.stat2": "مجالات خدمة أساسية",
    "hero.stat3": "تركيز على الأداء",
    "hero.badge": "تقنيات التطوير",
    "hero.stack1": "هيكلة دلالية",
    "hero.stack2": "واجهات متجاوبة / جلاسمورفزم",
    "hero.stack3": "تجربة تفاعلية",
    "hero.stack4": "معالجة نموذج التواصل",
    "hero.stack5": "حلول بيانات خلفية",
    "hero.tag2": "السرعة",
    "hero.tag3": "متجاوب",
    "hero.tag4": "كود نظيف",

    "about.eyebrow": "من أنا",
    "about.title": "حلول ويب احترافية بعمق تقني",
    "about.p1": "أنا مطور ويب متخصص في تصميم وتطوير المواقع وبناء الأنظمة الرقمية التي تساعد الشركات على إدارة أعمالها عبر الإنترنت.",
    "about.p2": "لدي خبرة في إنشاء مواقع حديثة ومتجاوبة، بالإضافة إلى تطوير الأنظمة الخلفية، وإدارة قواعد البيانات، وتحسين ظهور المواقع في محركات البحث.",
    "about.p3": "أركز على بناء مواقع احترافية وسريعة وآمنة مع تجربة مستخدم سلسة تساعد الشركات على الوصول إلى عملائها وتعزيز حضورها الرقمي.",

    "services.eyebrow": "الخدمات",
    "services.title": "خدمات رقمية متكاملة لنمو الأعمال",
    "services.intro": "أقدم مجموعة متكاملة من الخدمات الرقمية التي تساعد الشركات على بناء وتحسين حضورها عبر الإنترنت.",
    "services.webdev.title": "تطوير المواقع",
    "services.webdev.text": "تصميم وتطوير مواقع أعمال احترافية، ومواقع خدمية، وصفحات هبوط، ومواقع متجاوبة لجميع الأجهزة.",
    "services.custom.title": "أنظمة مواقع مخصصة",
    "services.custom.text": "أنظمة حجز المواعيد، ولوحات التحكم، وأنظمة تسجيل الدخول، وأنظمة إدارة الخدمات أو المنتجات، والمواقع المعتمدة على قواعد البيانات.",
    "services.seo.title": "تحسين محركات البحث",
    "services.seo.text": "تهيئة المواقع لنتائج بحث جوجل، وتحسين السرعة والبنية، وتحسين العناوين والوصف والكلمات المفتاحية.",
    "services.performance.title": "تحسين أداء الموقع",
    "services.performance.text": "تقليل وقت تحميل الصفحات، وتحسين الصور والكود، وتطوير تجربة المستخدم على الجوال.",
    "services.maintenance.title": "إدارة وصيانة المواقع",
    "services.maintenance.text": "تحديثات دورية، وحل المشاكل التقنية، ومراقبة الأداء، والنسخ الاحتياطي، والتحسينات الأمنية.",
    "services.setup.title": "إعداد وإدارة الموقع",
    "services.setup.text": "إعداد الدومين والاستضافة، ورفع الموقع، ونقل الموقع بين شركات الاستضافة، وإعداد البريد المهني.",

    "skills.eyebrow": "المهارات التقنية",
    "skills.title": "التقنيات والأنظمة والقدرات الرقمية",
    "skills.front.title": "تطوير الواجهات الأمامية",
    "skills.front.text": "أقوم بتصميم وتطوير واجهات مواقع حديثة ومتجاوبة تعمل بكفاءة على جميع الأجهزة.",
    "skills.front.li1": "تصميم ويب متجاوب",
    "skills.backend.title": "تطوير الأنظمة الخلفية",
    "skills.backend.text": "أطور الأنظمة الخلفية التي تدير البيانات وتعالج تفاعل المستخدم داخل المواقع.",
    "skills.backend.li1": "أنظمة حجز المواعيد",
    "skills.backend.li2": "لوحات تحكم إدارية",
    "skills.backend.li3": "أنظمة تسجيل دخول ومصادقة المستخدمين",
    "skills.features.title": "تطوير خصائص المواقع",
    "skills.features.li1": "أنظمة حجز المواعيد",
    "skills.features.li2": "أنظمة إدارة الخدمات أو المنتجات",
    "skills.features.li3": "لوحات تحكم مخصصة",
    "skills.features.li4": "نماذج تواصل متقدمة",
    "skills.features.li5": "أنظمة إدارة البيانات وقواعد البيانات",
    "skills.features.li6": "إخفاء المواعيد المحجوزة تلقائيًا في أنظمة الحجز",
    "skills.seo.title": "تحسين محركات البحث SEO",
    "skills.seo.text": "أقوم بتهيئة المواقع لتحسين ظهورها في محركات البحث مثل جوجل وزيادة الزيارات والعملاء المحتملين.",
    "skills.seo.li1": "تهيئة داخلية On-page SEO",
    "skills.seo.li2": "تحسين الميتا تاج",
    "skills.seo.li3": "تحسين سرعة الموقع",
    "skills.seo.li4": "بنية موقع صديقة لمحركات البحث",
    "skills.seo.li5": "تحسين الصور والمحتوى",
    "skills.seo.li6": "إنشاء Sitemap وأرشفة الموقع",
    "skills.performance.title": "تحسين أداء الموقع",
    "skills.performance.li1": "تحسين سرعة تحميل الصفحات",
    "skills.performance.li2": "ضغط وتحسين الصور",
    "skills.performance.li3": "تحسين الكود",
    "skills.performance.li4": "تحسين الأداء على الجوال",
    "skills.performance.li5": "تحسين أداء الخادم",
    "skills.maintenance.title": "إدارة وصيانة المواقع",
    "skills.maintenance.li1": "تحديثات الموقع",
    "skills.maintenance.li2": "إصلاح الأخطاء",
    "skills.maintenance.li3": "مراقبة الأداء",
    "skills.maintenance.li4": "تحسينات الأمان",
    "skills.maintenance.li5": "نسخ احتياطي للموقع وقاعدة البيانات",
    "skills.marketing.title": "دعم التسويق الرقمي",
    "skills.marketing.li1": "تهيئة الموقع لمحركات البحث",
    "skills.marketing.li2": "إنشاء صفحات هبوط للحملات التسويقية",
    "skills.marketing.li3": "تصميم صفحات تحسن معدل التحويل",
    "skills.marketing.li4": "تحليل سلوك الزوار والبيانات",
    "skills.additional.title": "مهارات إضافية",
    "skills.additional.li1": "إعداد الدومين والاستضافة",
    "skills.additional.li2": "نقل المواقع بين شركات الاستضافة",
    "skills.additional.li3": "رفع الموقع على السيرفر",
    "skills.additional.li4": "إدارة قواعد البيانات",
    "skills.additional.li5": "النسخ الاحتياطي والاستعادة",
    "skills.additional.li6": "تطبيق أساسيات أمان المواقع",

    "stack.title": "التقنيات المستخدمة",
    "stack.text": "أستخدم تقنيات حديثة لبناء مواقع سريعة وقابلة للتوسع وفعالة.",
    "stack.front": "الواجهة الأمامية",
    "stack.back": "الواجهة الخلفية",
    "stack.db": "قاعدة البيانات",
    "stack.tools": "الأدوات",
    "stack.toolsHost": "إدارة الاستضافة والخوادم",

    "types.title": "أنواع المواقع التي أستطيع تطويرها",
    "types.li1": "مواقع الشركات",
    "types.li2": "المواقع الخدمية",
    "types.li3": "مواقع حجز المواعيد",
    "types.li4": "صفحات هبوط تسويقية",
    "types.li5": "أنظمة إدارة الخدمات",
    "types.li6": "مواقع مبنية على قواعد البيانات",
    "types.li7": "أنظمة لوحات تحكم",

    "why.title": "لماذا تختارني",
    "why.li1": "القدرة على تطوير موقع كامل من التصميم حتى الإطلاق",
    "why.li2": "بناء مواقع سريعة ومتجاوبة بالكامل",
    "why.li3": "تركيز قوي على تحسين محركات البحث",
    "why.li4": "اهتمام كبير بتجربة المستخدم والأداء",
    "why.li5": "تقديم حلول عملية تساعد الشركات على النمو رقميًا",

    "goal.title": "الهدف",
    "goal.text": "هدفي هو تطوير مواقع احترافية وسريعة وآمنة تساعد الشركات على تحسين حضورها الرقمي والوصول إلى عدد أكبر من العملاء بفعالية.",

    "workflow.eyebrow": "آلية العمل",
    "workflow.title": "خطوات منظمة لتسليم احترافي",
    "workflow.text": "أتبع آلية عمل منظمة لضمان تسليم مواقع احترافية وفعالة.",
    "workflow.step1": "تحليل المشروع",
    "workflow.step2": "تخطيط الموقع",
    "workflow.step3": "تصميم الواجهة",
    "workflow.step4": "التطوير",
    "workflow.step5": "الاختبار",
    "workflow.step6": "تحسين SEO",
    "workflow.step7": "الإطلاق",
    "workflow.step8": "الصيانة",

    "contact.eyebrow": "تواصل",
    "contact.title": "لنبدأ العمل معًا",
    "contact.text": "إذا كنت بحاجة إلى موقع أعمال، أو نظام خلفي، أو دعم SEO، أو صيانة، أرسل لي رسالة.",
    "contact.infoTitle": "معلومات التواصل",
    "contact.location": "الأردن",
    "contact.whatsapp": "تواصل عبر واتساب",
    "contact.name": "الاسم",
    "contact.email": "البريد الإلكتروني",
    "contact.message": "رسالتك",
    "contact.send": "إرسال الرسالة",
    "contact.success": "تم إرسال رسالتك بنجاح.",
    "contact.error": "حدثت مشكلة أثناء إرسال الرسالة.",

    "footer.title": "مطور ويب",
    "footer.text": "مواقع حديثة، أنظمة خلفية، تحسين SEO، ودعم مستمر."
  }
};

if (menuToggle) {
  menuToggle.addEventListener("click", () => {
    navMenu.classList.toggle("open");
  });
}

navLinks.forEach((link) => {
  link.addEventListener("click", () => {
    navMenu.classList.remove("open");
  });
});

function revealOnScroll() {
  revealItems.forEach((item) => {
    const top = item.getBoundingClientRect().top;
    if (top < window.innerHeight - 80) {
      item.classList.add("visible");
    }
  });
}

function updateActiveLink() {
  let current = "";
  sections.forEach((section) => {
    const sectionTop = section.offsetTop - 140;
    const sectionHeight = section.offsetHeight;

    if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
      current = section.getAttribute("id");
    }
  });

  navLinks.forEach((link) => {
    link.classList.remove("active");
    if (link.getAttribute("href") === `#${current}`) {
      link.classList.add("active");
    }
  });
}

let countersStarted = false;

function runCounters() {
  const statsSection = document.querySelector(".hero-stats");
  if (!statsSection || countersStarted) return;

  const rect = statsSection.getBoundingClientRect();
  if (rect.top < window.innerHeight - 50) {
    counters.forEach((counter) => {
      const target = Number(counter.dataset.target);
      let current = 0;
      const step = Math.max(1, Math.ceil(target / 60));

      const timer = setInterval(() => {
        current += step;
        if (current >= target) {
          current = target;
          clearInterval(timer);
        }

        if (target === 100) {
          counter.textContent = current + "%";
        } else {
          counter.textContent = current + "+";
        }
      }, 25);
    });

    countersStarted = true;
  }
}

function loadTheme() {
  const savedTheme = localStorage.getItem("theme");
  if (savedTheme === "dark") {
    document.body.classList.add("dark");
    themeToggle.innerHTML = '<i class="fa-solid fa-sun"></i>';
  }
}

if (themeToggle) {
  themeToggle.addEventListener("click", () => {
    document.body.classList.toggle("dark");

    if (document.body.classList.contains("dark")) {
      localStorage.setItem("theme", "dark");
      themeToggle.innerHTML = '<i class="fa-solid fa-sun"></i>';
    } else {
      localStorage.setItem("theme", "light");
      themeToggle.innerHTML = '<i class="fa-solid fa-moon"></i>';
    }
  });
}

function applyLanguage(lang) {
  const data = translations[lang];
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
  document.body.classList.toggle("rtl", lang === "ar");

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (data[key]) {
      el.textContent = data[key];
    }
  });

  document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
    const key = el.getAttribute("data-i18n-placeholder");
    if (data[key]) {
      el.setAttribute("placeholder", data[key]);
    }
  });

  if (langToggle) {
    langToggle.textContent = lang === "ar" ? "English" : "العربية";
  }

  localStorage.setItem("lang", lang);
}

if (langToggle) {
  langToggle.addEventListener("click", () => {
    const currentLang = localStorage.getItem("lang") || "en";
    const nextLang = currentLang === "en" ? "ar" : "en";
    applyLanguage(nextLang);
  });
}

window.addEventListener("scroll", () => {
  revealOnScroll();
  updateActiveLink();
  runCounters();
});

window.addEventListener("load", () => {
  loadTheme();
  const savedLang = localStorage.getItem("lang") || "en";
  applyLanguage(savedLang);
  revealOnScroll();
  updateActiveLink();
  runCounters();
});
