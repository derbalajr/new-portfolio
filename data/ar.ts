// النص العربي. يطابق كل تصدير في data/en.ts؛ ويتحقق data/index.ts من تطابق
// الشكل.

import { SITE_URL } from "./site";
import type {
  CaseStudy,
  DiagramId,
  NavItem,
  ProofItem,
  Project,
  SkillGroup,
  Role,
  Status,
  Testimonial,
} from "./types";

const navItems: NavItem[] = [
  { name: "الأنظمة", link: "#systems" },
  { name: "طريقة عملي", link: "#how-i-work" },
  { name: "اعمل معي", link: "#work-with-me" },
  { name: "التوصيات", link: "#references" },
];

export const nav = {
  items: navItems,
  cta: { text: "لنتحدث", link: "#work-with-me" },
};

export const hero = {
  headline: "أنظمة لا يُسمح لها بالفشل.",
  proofLine:
    "مدفوعات لا تُخصم مرتين. دفاتر تتوازن حتى آخر قرش. طوابير تواصل العمل حين تنقطع الشبكة.",
  cta: {
    primary: { text: "توظّف؟ السيرة الذاتية ودراسات الحالة", link: "#work-with-me-role" },
    secondary: { text: "لديك مشروع؟ لنبدأ", link: "#work-with-me-project" },
  },
  portrait: {
    src: "/omar-derbala-headshot.webp",
    width: 1200,
    height: 1607,
    alt: "عمر دربالة",
  },
};

export const proof: ProofItem[] = [
  { value: "6,000+", label: "مستخدم لنظام ERP في The Address" },
  { value: "2,828", label: "اختبارًا على مسار الأموال في Akaza" },
  { value: "EGP 2M+", label: "قيمة طلبات وُصّلت عبر Rahwan" },
  { value: "Top Rated", label: "نسبة نجاح 100% على Upwork" },
];

export const systems = {
  kicker: "الأنظمة",
  heading: "أنظمة بنيتها، وهل ما زالت صامدة اليوم",
  leadHeading: "دراسات الحالة",
  supportingHeading: "صامدة أيضًا",
  craftHeading: "الحرفة",
};

/** دراسة حالة مؤقتة؛ تستبدلها Task 7 بنص موثّق. */
function draftCaseStudy(diagram: DiagramId, name: string): CaseStudy {
  return {
    failure: `[DRAFT] الفشل الذي يمنعه ${name}.`,
    constraints: ["[DRAFT] قيد."],
    howItHolds: {
      body: ["[DRAFT] كيف يصمد."],
      diagram,
      diagramCaption: `[DRAFT] مخطط ${name}.`,
    },
    hardParts: [{ problem: "[DRAFT] المشكلة.", fix: "[DRAFT] الحل." }],
    results: [],
  };
}

// الترتيب مهم ويطابق data/en.ts: الرئيسية، ثم الداعمة، ثم الحرفة.
export const projects: Project[] = [
  {
    slug: "akaza-travel",
    tier: "lead",
    status: "holding",
    name: "Akaza Travel",
    oneLine: "حجز الفنادق والجولات والتنقلات في سلة واحدة.",
    role: "المدير التقني والمهندس الرئيسي · Giantrex",
    period: "فبراير 2026 — حتى الآن",
    stack: ["Laravel 12", "PostgreSQL", "Redis", "Octane", "Next.js 16", "React 19", "Stripe", "Hotelbeds"],
    link: { href: "https://akazatravel.com/", label: "akazatravel.com" },
    image: { src: "/akaza.webp", alt: "موقع الحجز Akaza Travel", fit: "center top" },
    venture: "Giantrex",
    caseStudy: {
      failure:
        "يجب ألا يُخصم من العميل ثمن حجز لم يؤكده المورّد، وألا يُحجز له مرتين أبدًا. استدعاء الحجز لدى المورّد لا تجوز إعادته بأمان، وقد تبقى نتيجته مجهولة بعد انتهاء المهلة. إن أعدتُه فقد أحجز مرتين، وإن حصّلتُ المبلغ مبكرًا فقد أتقاضى ثمن غرفة غير موجودة.",
      constraints: [
        "استدعاء الحجز لدى المورّد لا يُعاد أبدًا، والوسيلة الوحيدة للعثور على الحجز مجددًا هي المرجع الذي نرسله معه.",
        "مفاتيح الأسعار تنتهي صلاحيتها، فيُعاد التحقق من كل سعر قبل الدفع، وقد يسقط رغم ذلك قبل إتمام الحجز.",
        "يسمح Stripe بتحصيل واحد لكل عملية دفع، فلا يمكن تحصيل سلة مختلطة بندًا بندًا.",
        "كل نص يراه العميل، بما فيه الرسائل والقسائم، متاح بالإنجليزية والألمانية والفرنسية.",
      ],
      howItHolds: {
        body: [
          "الدفع على مرحلتين. يُفوِّض Stripe المبلغ أولًا دون تحصيله، ثم يُجرى الحجز لدى المورّد، وبعدها فقط يُحصَّل التفويض، أو يُلغى إن فشل الحجز. مفاتيح منع التكرار محددة سلفًا وتُحفظ قبل إرسال طلب الدفع.",
          "إن بقي ردّ المورّد مجهولًا فلا أستدعي الحجز مرة أخرى. تبحث مهمة تسوية عن الحجز بمرجعه وتحسم الأمر بناءً على ما لدى المورّد فعلًا. ويعمل منظِّف كل دقيقة يُنهي أي طلب لم يُدفع خلال 15 دقيقة، فيلغي التفويض ويحرر مقاعد الجولات.",
          "تجمع السلة الفندق والتنقل والجولة وخدمات VIP في طلب واحد ودفعة واحدة. تُنفَّذ البنود واحدًا تلو الآخر، ولا تتم التسوية حتى يُحسم كل بند، ثم يُجرى تحصيل واحد للبنود المؤكدة وحدها. البند الذي يفشل يُستبعد من التحصيل، فلا يُخصم ثمنه من العميل ولا حاجة إلى استرداد.",
          "ولتوزيع مخاطر المورّدين بنيتُ مديرًا لتعدد المورّدين: سجلّ ببيانات اعتماد مشفّرة، وبحث متوازٍ لدى المورّدين، ومقارنة النتائج وإزالة المكرر منها، وقاطع دائرة بفترة تهدئة واختبار نصف مفتوح. المدير مكتمل وجاهز خلف مفتاح تشغيل، ولم يُفعَّل التحويل بعد، فما زال العملاء يُخدمون عبر مسار Hotelbeds الأصلي. والمسار الجديد مصمم لخوادم TLS المتبادل لدى Hotelbeds، بشهادة عميل مستقلة لكل بيئة.",
        ],
        diagram: "akaza-saga",
        diagramCaption:
          "تفويض، ثم حجز لدى المورّد، ثم تحصيل أو إلغاء. النتائج المجهولة تُسوّى بمرجع الحجز، والطلبات غير المدفوعة تُنهى بعد 15 دقيقة.",
      },
      hardParts: [
        {
          problem:
            "كان تفعيل مسار المورّدين الجديد سيبيع بعض الأسعار بأقل من الحد الأدنى التعاقدي لسعر البيع لدى Hotelbeds. المسار القديم كان يطبّق هذا الحد، والجديد لم يكن يطبّقه.",
          fix: "اكتشفتُ ذلك بقراءة مساري التسعير جنبًا إلى جنب قبل تفعيل المفتاح، فأضفتُ الحد إلى المسار الجديد وغطّيته بالاختبارات.",
        },
        {
          problem:
            "كان بحث الفنادق العام سيعرض على العملاء أخطاء كل مورّد وأزمنة استجابته، لأنه أعاد استخدام صيغة الاستجابة الخاصة بفريق التشغيل.",
          fix: "فصلتُ الاستجابة بحسب الجمهور: يحصل العملاء على عدد النتائج وعلامة تفيد بأنها جزئية، ويحتفظ فريق التشغيل بالتفاصيل كاملة.",
        },
        {
          problem: "المورّد الذي يُفعِّل قاطع الدائرة كان يبقى معطّلًا حتى يعيد أحدٌ ضبطه يدويًا.",
          fix: "أضفتُ فترة تهدئة واختبارًا نصف مفتوح، فيعيد القاطع اختبار المورّد ويتعافى النظام من الانقطاع القصير وحده.",
        },
      ],
      results: [
        { value: "1,894 → 2,828", label: "اختبارًا ناجحًا في الواجهة الخلفية عبر عمل تعدد المورّدين، دون أي فشل" },
        { value: "4", label: "أنواع خدمات في دفعة واحدة: فندق، تنقل، جولة، VIP" },
        { value: "15 دقيقة", label: "قبل أن ينتهي الطلب غير المدفوع ويُلغى تفويضه" },
        { value: "3", label: "لغات: الإنجليزية والألمانية والفرنسية" },
      ],
    },
  },
  {
    slug: "the-address-erp",
    tier: "lead",
    status: "holding",
    name: "نظام ERP/CRM متعدد المستأجرين في The Address Investments",
    oneLine: "قاعدة شيفرة واحدة تدير الموارد البشرية والمبيعات ومخزون الوحدات لثلاث شركات عقارية.",
    role: "مهندس برمجيات أول",
    period: "يناير 2025 — حتى الآن",
    stack: ["Laravel 12", "PHP 8.4", "PostgreSQL", "Redis", "Octane", "Reverb", "Next.js 16", "React 19", "Odoo"],
    link: { href: "/ar/work/the-address-erp", label: "دراسة الحالة" },
    caseStudy: {
      failure:
        "أن تُباع الوحدة نفسها مرتين، أو أن تتغير درجة تقييم موظف حين ينتقل التقييم من الطريقة القديمة إلى الجديدة. كلاهما سجلّ يتصرف الناس بناءً عليه: حالة الوحدة تحدد من يحق له توقيع العقد، والدرجة تحدد الراتب والترقية. وعلى النظام أن يبقى صحيحًا بينما تكتب فيه ثلاث شركات وآلاف الموظفين ونظام ERP خارجي.",
      constraints: [
        "ثلاث شركات تتشارك قاعدة شيفرة واحدة، ولكل منها قواعدها وبياناتها وإعداداتها.",
        "الوحدات وحالاتها وعقودها موجودة أيضًا في Odoo، فنظامان يعدّلان السجلات نفسها.",
        "يجب ألا تتغير نتائج التقييم السابقة حين ينتقل حساب الدرجات إلى محرك قابل للضبط.",
        "مستندات العقود تصل صورًا ممسوحة، فلا يُوثق بحقل قرأه مزوّد OCR واحد وحده.",
      ],
      howItHolds: {
        body: [
          "الواجهة الخلفية مقسّمة إلى 132 سياقًا محددًا: الوحدات والصفقات والعملاء المحتملون والموارد البشرية والتقييم وغيرها. الفروق بين الشركات تقع خلف إعداد واحد للشركة، فالقاعدة المكتوبة لشركة واحدة تُضبط في موضع واحد بدل أن تُنسخ. أضفتُ معظم عملي سياقاتٍ جديدة أو توسعةً لسياقات قائمة، وكل تغيير يصحبه اختباراته.",
          "يقرأ حساب درجات التقييم إعدادًا بدل قواعد مكتوبة في الشيفرة: المقياس، ووزن كل قسم، وهل تُجمع الأسئلة معًا أم تُحسب لكل قسم. وقبل أن تنتقل أي شركة إليه كتبتُ اختبارات تطابق تُثبت أن إعدادًا على هيئة القواعد القديمة يعطي الدرجات نفسها التي كانت تعطيها الحاسبة القديمة. وإن لم يوجد إعداد يعمل المسار القديم دون تغيير. تجري الدورات على نصفين في السنة، وتنبّه تنبيهات التوزيع لكل قطاع إلى أي انحراف في توزيع الدرجات قبل أن تعتمد الموارد البشرية الدورة.",
          "تتزامن الوحدات وحالاتها وعقودها في الاتجاهين مع Odoo وفق قواعد دفع وسحب صريحة لكل حقل. وتُبثّ تغيّرات الحالة عبر Reverb فتتحدّث كل شاشة مفتوحة فورًا. وتمرّ العقود الممسوحة على مزوّدَي OCR، ويختار فحص توافق كل قيمة بالتحقق من صحتها، ويحسم أمرٌ برمجي الحالات العالقة.",
        ],
        diagram: "address-sync",
        diagramCaption: "واجهة برمجية واحدة تخدم ثلاث شركات، ويتفرع منها التزامن مع Odoo والـ OCR والتحديثات الحية.",
      },
      hardParts: [
        {
          problem: "استبدال حاسبة التقييم دون أن تتحرك درجة أحد.",
          fix: "يقرأ حساب الدرجات كائن إعدادات، وتُثبت الاختبارات أن إعدادًا على هيئة القواعد القديمة يعطي نتيجة الحاسبة القديمة نفسها، ويبقى المسار القديم عاملًا حين لا يوجد إعداد.",
        },
        {
          problem: "يعدّل كل من Odoo ونظام CRM بيانات الوحدات والعقود.",
          fix: "قواعد دفع وسحب صريحة لكل حقل، وقيم افتراضية للحقول الفارغة، وتجاهل الوحدات المؤرشفة عند السحب، مع اختبار لكل قاعدة.",
        },
        {
          problem: "قد تخطئ قراءة OCR واحدة لعقد ممسوح.",
          fix: "يحمّل وضع التوافق نتائج المزوّدَين كليهما ويختار كل قيمة بالتحقق من صحتها، مع أمر برمجي للحالات العالقة.",
        },
      ],
      results: [
        { value: "132", label: "سياقًا محددًا في واجهة خلفية واحدة" },
        { value: "3", label: "شركات على قاعدة شيفرة واحدة" },
        { value: "2", label: "مزوّدا OCR يُقارَن أحدهما بالآخر في كل عقد ممسوح" },
      ],
    },
  },
  {
    slug: "rahwan",
    tier: "lead",
    status: "offline",
    name: "Rahwan",
    oneLine: "توصيل الميل الأخير مع تسوية الدفع عند الاستلام في دفتر حسابات.",
    role: "المدير التقني والمهندس الوحيد للواجهة الخلفية · Giantrex",
    period: "نوفمبر 2025 — 2026",
    stack: ["Laravel 12", "PostgreSQL", "Octane", "Next.js 15", "React 19", "Flutter", "Shopify"],
    image: { src: "/rahwan.webp", alt: "لوحة تحكم Rahwan للتوصيل", fit: "center top" },
    venture: "Giantrex",
    article: {
      title: "Cash on delivery is a ledger problem",
      url: "https://dev.to/derbalajr/cash-on-delivery-is-a-ledger-problem-3oec",
    },
    caseStudy: {
      failure:
        "أن يُسجَّل طرد على أنه سُلِّم وهو لم يصل إلى العميل، أو أن يختفي المال الذي حصّله المندوب في مكان ما بين يد العميل ومستحقات التاجر. في لوجستيات الدفع عند الاستلام المال هو المنتج، فالجنيه المفقود أو التسليم الذي لا يستطيع أحد إثباته هو الفشل بعينه.",
      constraints: [
        "معظم العملاء يدفعون عند الاستلام، فكل جنيه يحصّله المندوب يجب أن يُسجَّل دَينًا عليه، ثم يُسلَّم، ثم يُصرف للتاجر.",
        "يجب أن يكون التسليم قابلًا للإثبات: أن يستطيع شخص غير المندوب أن يشهد بأن الطرد وصل إلى الشخص الصحيح.",
        "تصل الطلبات من لوحة التحكم أو من ملف جدول بيانات أو من متجر Shopify، ويجب أن تنتهي الثلاثة في نظام واحد.",
        "يعمل الموظفون والمندوبون والتجار بالعربية والإنجليزية، بما في ذلك الواجهات من اليمين إلى اليسار.",
        "يضع Shopify متطلبات لحماية البيانات قبل أن يُسمح لأي تطبيق بالتعامل مع أسماء العملاء وأرقام هواتفهم وعناوينهم.",
      ],
      howItHolds: {
        body: [
          "أربعة منتجات تتشارك نواة واحدة مبنية بـ Laravel: لوحة التاجر والعمليات، وتطبيق المندوبين والمستودع لنظامي iOS وAndroid، وتطبيق Shopify، وصفحة تتبّع عامة. يحمل كل طرد ملصق QR يُمسح عند أربع عمليات تسليم: الاستلام من التاجر، والوصول إلى المستودع، والخروج من المستودع، والتسليم إلى العميل. وتتطلب الخطوة الأخيرة أيضًا رمزًا لمرة واحدة يصل إلى العميل. كل مسح ينقل الطلب إلى حالته التالية، ويحتفظ كل طلب بسجل زمني لعمليات تسليمه.",
          "يمرّ المال عبر محافظ: للتاجر محفظة، وللمندوب محفظة، ولـ Rahwan نفسها محفظة. عند التسليم يُقيَّد للتاجر ثمن المنتج، ويُقيَّد على المندوب المبلغ الذي حصّله، وتُسجَّل رسوم الشحن إيرادًا لـ Rahwan. يسلّم المندوبون النقد مقابل عمليات تحصيل، ويُصرف للتجار عبر تسويات، فكل جنيه قيدٌ في دفتر لا رقمٌ يتذكره أحد.",
          "تُحمى بيانات العملاء في طبقة البيانات. عناوين التسليم مشفّرة وهي مخزّنة. وكل استجابة تحتوي بيانات عميل تكتب سطرًا في سجل تدقيق للقراءة من النقطة التي تُبنى فيها الاستجابة، فأي واجهة جديدة تُدقَّق دون أن يتذكر أحد إضافة ذلك. وتُمحى البيانات الشخصية بعد 180 يومًا من وصول الطلب إلى حالته النهائية، بينما تبقى السجلات المالية للتسوية.",
          "تطبيق Shopify، واسمه Rahwan Shipping، يمرّر الطلبات الجديدة إلى الواجهة الخلفية، ويعرض أسعار الشحن الفعلية عند الدفع حيث تسمح خطة التاجر، ويستعلم عن حالة التسليم كل 60 ثانية ليكتب عمليات التنفيذ في Shopify.",
        ],
        diagram: "rahwan-custody",
        diagramCaption:
          "مسار طلب واحد من التاجر إلى الدفتر: أربع عمليات تسليم بـ QR ورمز للعميل، ثم المحافظ والتحصيلات والتسويات.",
      },
      hardParts: [
        {
          problem:
            "يُبحث في اسم العميل وهاتفه وبريده بمطابقة جزئية: عند البحث عن عميل، وعند البحث في الطلبات، وعند مطابقة رسالة WhatsApp واردة مع عميل. والتشفير على مستوى التطبيق غير حتمي، فتشفير هذه الحقول كان سيعطّل البحث.",
          fix: "شفّرتُ عنوان التسليم لأنه لا يُبحث فيه، وتركتُ الاسم والهاتف والبريد دون تشفير، وصرّحتُ بذلك في وثيقة حماية البيانات بدل ادعاء تغطية كاملة.",
        },
        {
          problem:
            "اختبارات تطبيق Shopify تحاكي واجهة الإدارة، فكان استعلام GraphQL يرفضه Shopify يجتازها رغم ذلك، ووصلت أخطاء إلى بيئة الإنتاج بهذه الطريقة.",
          fix: "صارت خطوة في CI تتحقق من كل مستند GraphQL مقابل مخطط Shopify الحقيقي مع كل دفع للشيفرة. وجد تشغيلها الأول خطأين، منهما نوع إدخال خاطئ عند إنشاء عملية التنفيذ، فأصلحتُهما.",
        },
        {
          problem:
            "تشغيل خادم التطوير الخاص بـ Shopify على متجر يخدمه الإنتاج أيضًا يُبطل رمز الإنتاج. ظلت الإشعارات تصل فبدا التطبيق سليمًا، بينما كان كل استدعاء صادر يفشل.",
          fix: "إعادة تثبيت التطبيق تُصدر رمزًا جديدًا. دوّنتُ هذا الفخ في دليل التشغيل ونقلتُ التطوير إلى متجر منفصل.",
        },
      ],
      results: [
        { value: "EGP 2M+", label: "قيمة طلبات وُصّلت عبر المنصة" },
        { value: "4", label: "منتجات على نواة واحدة: لوحة التحكم، وتطبيق المندوبين، وتطبيق Shopify، وصفحة التتبّع" },
        { value: "4", label: "نقاط مسح QR لكل طرد، إضافة إلى رمز لمرة واحدة للعميل" },
        { value: "180 يومًا", label: "قبل محو البيانات الشخصية للعميل، مع الاحتفاظ بالسجلات المالية" },
      ],
    },
  },
  {
    slug: "delecato",
    tier: "lead",
    status: "holding",
    name: "الأنظمة الخلفية لـ Delecato",
    oneLine: "الهندسة خلف متجر أغذية ألماني: المدفوعات وقانون الأسعار والمخزون.",
    role: "المهندس الوحيد · عمل حر",
    period: "2025 — حتى الآن",
    stack: ["Shopify", "Liquid", "JavaScript", "Stripe", "DHL"],
    link: { href: "https://delecato.de/", label: "delecato.de" },
    image: { src: "/delecato.webp", alt: "متجر Delecato", fit: "center top" },
    caseStudy: draftCaseStudy("delecato-payout", "Delecato"),
  },
  {
    slug: "hush",
    tier: "supporting",
    status: "holding",
    name: "نظام خلفي للمبيعات الميدانية",
    oneLine: "يرسل كل طلب إلى نظام ERP غير مستقر مرة واحدة فقط، مع سياج جغرافي بنظام GPS لمندوبي المبيعات.",
    role: "مهندس واجهة خلفية",
    period: "يونيو 2026 — حتى الآن",
    stack: ["Laravel", "PostgreSQL", "Odoo"],
    private: true,
  },
  {
    slug: "giantrex-erp",
    tier: "supporting",
    status: "holding",
    name: "Giantrex ERP",
    oneLine: "محاسبة بالقيد المزدوج متعددة العملات، مع الفاتورة الإلكترونية المصرية.",
    role: "المدير التقني · Giantrex، مع مهندس شريك",
    period: "يناير 2026 — حتى الآن",
    stack: ["Laravel", "PostgreSQL", "Next.js"],
    link: { href: "https://erp.giantrex.net/", label: "erp.giantrex.net" },
    venture: "Giantrex",
  },
  {
    slug: "akaza-education",
    tier: "supporting",
    status: "holding",
    name: "AKAZA Education",
    oneLine: "حجز لمدرسة لغات يُبقي المقعد محجوزًا ريثما يُتمّ المتعلّم الدفع.",
    role: "المدير التقني · Giantrex",
    period: "2026",
    stack: ["Laravel", "PostgreSQL", "Next.js", "Stripe"],
    private: true,
    venture: "Giantrex",
  },
  {
    slug: "blue-banana",
    tier: "supporting",
    status: "in-progress",
    name: "Blue Banana Media Network",
    oneLine: "ثلاث علامات إخبارية خليجية على قاعدة شيفرة واحدة، بالعربية والإنجليزية.",
    role: "المهندس الوحيد · Giantrex",
    period: "نوفمبر 2026 — حتى الآن",
    stack: ["Laravel", "Filament"],
    venture: "Giantrex",
  },
  {
    slug: "gas-station",
    tier: "supporting",
    status: "in-progress",
    name: "الإقفال الشهري لمحطة وقود",
    oneLine: "قراءات تُسجَّل دون اتصال، ومجاميع آخر الشهر دقيقة حتى القرش.",
    role: "المهندس الوحيد",
    period: "نوفمبر 2026",
    stack: ["Next.js", "PostgreSQL", "Drizzle", "decimal.js"],
  },
  {
    slug: "be-queuing",
    tier: "supporting",
    status: "holding",
    name: "be-queuing",
    oneLine: "نظام طوابير يُبقي 30 شاشة تعمل رغم انقطاع الشبكة.",
    role: "المهندس الوحيد",
    period: "نوفمبر 2026",
    stack: ["Laravel", "PostgreSQL", "Reverb"],
    private: true,
  },
  {
    slug: "tiba",
    tier: "craft",
    status: "in-progress",
    name: "Tiba International Trading",
    oneLine: "رحلة حاوية تُروى بالتمرير، بالألمانية والإنجليزية والعربية.",
    role: "المهندس الوحيد",
    period: "أكتوبر 2026 — حتى الآن",
    stack: ["Next.js", "Cloudflare"],
  },
  {
    slug: "giantrex-website",
    tier: "craft",
    status: "holding",
    name: "موقع Giantrex",
    oneLine: "Next.js على Cloudflare Workers، ويصل كل استفسار مباشرة إلى نظام ERP.",
    role: "المدير التقني · Giantrex، مع مهندس شريك",
    period: "2026",
    stack: ["Next.js", "Cloudflare Workers"],
    link: { href: "https://giantrex.net/", label: "giantrex.net" },
    venture: "Giantrex",
  },
  {
    slug: "refaq",
    tier: "craft",
    status: "holding",
    name: "REFAQ",
    oneLine: "متجر ثنائي اللغة لدار تصميم رخام في القاهرة.",
    role: "المهندس الوحيد",
    period: "أكتوبر 2026 — حتى الآن",
    stack: ["React Router 8", "TypeScript", "Cloudflare Workers", "D1", "Drizzle", "R2"],
    link: { href: "https://refaqeg.com/ar", label: "refaqeg.com" },
    image: { src: "/refaq.webp", alt: "متجر REFAQ", fit: "center top" },
  },
  {
    slug: "klangwelt",
    tier: "craft",
    status: "in-progress",
    name: "Klangwelt Taş",
    oneLine: "قالب Shopify يتبدّل موسمه بحسب التقويم.",
    role: "المهندس الوحيد · Giantrex",
    period: "نوفمبر 2026 — حتى الآن",
    stack: ["Shopify", "Liquid"],
    venture: "Giantrex",
  },
  {
    slug: "welhof",
    tier: "craft",
    status: "handed-over",
    name: "Welhof",
    oneLine: "الواجهة الخلفية لمتجر هولندي للأجهزة المجدَّدة.",
    role: "مهندس واجهة خلفية · TSR Ventures",
    period: "سبتمبر 2024 — مارس 2025",
    stack: ["PHP", "Yii", "MySQL", "Linux"],
    image: { src: "/welhof.webp", alt: "متجر Welhof", fit: "center top" },
  },
  {
    slug: "egyptian-customs",
    tier: "craft",
    status: "handed-over",
    name: "مصلحة الجمارك المصرية",
    oneLine: "واجهات تسجيل برمجية لتحديث منظومة الجمارك الوطنية.",
    role: "مهندس Full Stack · ACME IES",
    period: "2024 — 2025",
    stack: ["Laravel", "PHP", "MySQL", "Next.js", "GitLab CI"],
    link: { href: "https://customs.gov.eg/", label: "customs.gov.eg" },
    image: { src: "/customs.webp", alt: "موقع مصلحة الجمارك المصرية", fit: "center top" },
  },
];

export const howIWork = {
  kicker: "طريقة عملي",
  heading: "المواصفة، ثم الخطة، ثم الاختبار أولًا، ثم المراجعة",
  body: [
    "أكتب المواصفة قبل أي شيفرة: ما الذي يجب ألا يفعله النظام أبدًا، وما الذي يعتمد عليه، وكيف يبدو حين يكتمل. ثم أقسّمها إلى خطة من مهام صغيرة، لكل مهمة الاختبار الذي سيثبتها.",
    "mo3gza إضافة كتبتها لـ Claude Code لتدير هذه الحلقة. تذهب كل مهمة إلى وكيل جديد يكتب الاختبار الفاشل أولًا ثم الشيفرة. ويجب أن يُجيز العملَ مراجعٌ يُختار من بين 21 مراجعًا بحسب ما يمسّه التغيير، قبل أن تبدأ المهمة التالية.",
    "الوكلاء يكتبون الشيفرة، وأنا أملك المواصفة والخطة وبوابة المراجعة، ولا يُدمج شيء حتى تنجح الاختبارات وأقرأ المراجعة بنفسي.",
  ],
  link: { href: "https://github.com/derbalajr/mo3gza", label: "github.com/derbalajr/mo3gza" },
};

export const workWithMe = {
  kicker: "اعمل معي",
  heading: "طريقتان للعمل معي",
  role: {
    heading: "لوظيفة",
    body: "أنا متاح لأدوار هندسية عليا: بدوام كامل أو بعقد، عن بُعد أو مع الانتقال.",
    cv: { text: "تنزيل السيرة الذاتية", link: "/Omar_Derbala_CV.pdf", hrefLang: "en" },
    linkedin: { text: "LinkedIn", link: "https://www.linkedin.com/in/derbalajr/" },
    pathHeading: "المسيرة",
    skillsHeading: "الأدوات",
  },
  project: {
    heading: "لمشروع",
    body: "لمنتج يُبنى من أوله إلى آخره، تعاقد مع Giantrex، الاستوديو الذي أعمل فيه مديرًا تقنيًا. ولعمل محدد النطاق يُدفع على مراحل، تعاقد معي على Upwork.",
    giantrex: {
      href: "https://giantrex.net/",
      label: "giantrex.net",
      tagline: "برمجيات وذكاء اصطناعي ومحاكاة الواقع الممتد.",
      practices: [
        { name: "البرمجيات والذكاء الاصطناعي والأتمتة", detail: "منصات وتطبيقات ووكلاء ذكاء اصطناعي وأتمتة" },
        { name: "الواقع الممتد والمحاكاة والتدريب", detail: "برامج تدريب ومحاكاة وبيئات غامرة" },
      ],
    },
    upwork: { href: "https://www.upwork.com/freelancers/derbalajr", label: "Upwork — Top Rated، نسبة نجاح 100%" },
  },
};

export const roles: Role[] = [
  {
    period: "نوفمبر 2025 — حتى الآن",
    type: "شريك · عن بُعد",
    title: "المدير التقني والشريك",
    company: "Giantrex",
    url: "https://giantrex.net/",
    description:
      "شريك ومدير تقني في Giantrex، استوديو يبني البرمجيات وأنظمة الذكاء الاصطناعي ومحاكاة الواقع الممتد. وبصفتي المدير التقني أحدد التوجه التقني وأصمم معمارية كل منتج برمجي تطلقه الشركة — Akaza Travel وRahwan وتطبيق Rahwan Shipping على Shopify App Store.",
    stack: [
      "Laravel",
      "PostgreSQL",
      "Octane",
      "Next.js",
      "React Router",
      "Flutter",
      "Shopify",
    ],
  },
  {
    period: "يناير 2025 — حتى الآن",
    type: "دوام كامل · حضوري",
    title: "مهندس برمجيات أول",
    company: "The Address Investments",
    description:
      "مهندس أساسي في نظام ERP/CRM متعدد المستأجرين يستخدمه أكثر من 6,000 موظف. أتولى نطاقات العملاء المحتملين والصفقات والوحدات والموارد البشرية والتعلّم وسلاسل الإمداد والحجوزات، على الواجهة الخلفية بـ Laravel والواجهة الأمامية بـ Next.js.",
    stack: [
      "Laravel",
      "PHP",
      "PostgreSQL",
      "Redis",
      "Octane",
      "Next.js",
      "React",
    ],
  },
  {
    period: "2022 — حتى الآن",
    type: "عمل حر · عن بُعد",
    title: "مهندس برمجيات مستقل",
    company: "Upwork — Top Rated، نسبة نجاح 100%",
    description:
      "عقود مختارة في أنظمة ERP وSaaS والتجارة الإلكترونية: AuraKore (فبراير 2026 – حتى الآن)، وTSR Ventures / Welhof (سبتمبر 2024 – مارس 2025)، وLeadmedia (2022 – 2024).",
    stack: ["Laravel", "PHP", "Yii", "PostgreSQL", "MySQL", "GCP"],
  },
  {
    period: "يونيو 2022 — يناير 2025",
    type: "دوام كامل · حضوري",
    title: "مطوّر PHP Full Stack",
    company: "ACME IES",
    description:
      "الواجهة الخلفية لمشروعات التحول الرقمي الحكومي في مصر — مصلحة الجمارك، والأرشيف الوطني، ومنصة الصوامع الوطنية — إضافة إلى سوق Exponile الإلكتروني.",
    stack: ["Laravel", "PHP", "MySQL", "Node.js", "Next.js"],
  },
  {
    period: "2018 — 2022",
    type: "التعليم",
    title: "بكالوريوس علوم الحاسب — شهادة مزدوجة",
    company: "الجامعة العربية المفتوحة · The Open University (المملكة المتحدة)",
    description: "تخرجت بمرتبة الشرف الثانية.",
    stack: [],
  },
];

export const skills: SkillGroup[] = [
  {
    title: "الواجهة الخلفية",
    items: [
      "PHP",
      "Laravel",
      "Node.js",
      "Yii",
      "REST APIs",
      "GraphQL",
      "Octane",
    ],
  },
  {
    title: "الواجهة الأمامية",
    items: ["React", "Next.js", "TypeScript", "Tailwind CSS", "Flutter"],
  },
  {
    title: "البيانات",
    items: ["PostgreSQL", "MySQL", "Redis", "Typesense", "Laravel Scout"],
  },
  {
    title: "المعمارية",
    items: [
      "التصميم الموجّه بالمجال",
      "المعمارية النظيفة",
      "تعدد المستأجرين",
      "الخدمات المصغّرة",
      "التصميم القائم على الأحداث",
    ],
  },
  {
    title: "DevOps",
    items: [
      "Docker",
      "GitHub Actions",
      "Nginx",
      "Linux",
      "GCP Cloud Build",
      "Laravel Forge",
    ],
  },
  {
    title: "التكاملات",
    items: [
      "Shopify",
      "Stripe",
      "PayPal",
      "Hotelbeds",
      "Odoo",
      "Meta Ads",
      "Firebase",
      "Twilio",
    ],
  },
];

export const testimonialsSection = {
  kicker: "التوصيات",
  heading: "عملاء عملت معهم",
  note: "الاقتباسات مترجمة عن الإنجليزية.",
};

export const testimonials: Testimonial[] = [
  {
    quote:
      "عمر مطوّر PHP محترف ويتمتع بمهارات برمجية جيدة، ويعرف طريقه في المهام المعقدة. نأمل في تعاون طويل الأمد معه.",
    initials: "JO",
    name: "Jalal Oussail",
    title: "المدير التقني في Welhof",
  },
  {
    quote:
      "بنى عمر منصة التجارة الإلكترونية الخاصة بنا بالكامل من الصفر. فهم احتياجات عملنا تمامًا، وسلّم متجرًا متقنًا وعالي الأداء فاق توقعاتنا.",
    initials: "BH",
    name: "Bilal Hassan",
    title: "الرئيس التنفيذي لـ Delecato",
  },
  {
    quote:
      "كانت إسهامات عمر في فريقنا استثنائية. خبرته العميقة وقدرته على التعامل مع التحديات المعقدة دفعتا مشاريعنا إلى الأمام بشكل ملحوظ.",
    initials: "JP",
    name: "Jean Pierre",
    title: "المدير التقني في Leadmedia",
  },
  {
    quote:
      "ممتاز ومحترف. تواصله على أعلى مستوى، والتزم بكل المواعيد، ويمتلك معرفة واسعة.",
    initials: "CO",
    name: "Cheick Ouedraogo",
    title: "الرئيس التنفيذي لـ AuraKore",
  },
];

export const contact = {
  kicker: "تواصل",
  heading: "البريد الإلكتروني أسرع طريقة للوصول إليّ",
  email: "derbalajr@gmail.com",
  emailLabel: "البريد",
  whatsapp: "https://wa.me/201111293179",
  whatsappLabel: "WhatsApp",
  // أسماء الحسابات تبقى بالإنجليزية في اللغتين.
  socials: [
    { name: "Email", url: "mailto:derbalajr@gmail.com" },
    { name: "WhatsApp", url: "https://wa.me/201111293179" },
    { name: "GitHub", url: "https://github.com/derbalajr" },
    { name: "LinkedIn", url: "https://www.linkedin.com/in/derbalajr/" },
    { name: "Upwork", url: "https://www.upwork.com/freelancers/derbalajr" },
    { name: "dev.to", url: "https://dev.to/derbalajr" },
    { name: "Giantrex", url: "https://giantrex.net/" },
  ],
};

export const footer = {
  left: "© 2026 عمر دربالة — derbalajr.com",
  right: "القاهرة، مصر · GMT+3",
};

// تسميات الحالة تبقى بالإنجليزية في اللغتين.
const status: Record<Status, string> = {
  holding: "HOLDING",
  "in-progress": "IN PROGRESS",
  "handed-over": "HANDED OVER",
  offline: "OFFLINE",
};

export const ui = {
  nav: {
    brand: "عمر دربالة",
    openMenu: "فتح القائمة",
    closeMenu: "إغلاق القائمة",
    siteMenu: "قائمة الموقع",
    switchLabel: "English",
    switchLang: "en",
    switchHref: "/",
  },
  status,
  caseStudy: {
    failure: "الفشل الذي يمنعه",
    constraints: "القيود",
    howItHolds: "كيف يصمد",
    hardParts: "الأجزاء الصعبة",
    results: "النتائج",
    stack: "الأدوات",
    next: "دراسة الحالة التالية",
  },
  readArticle: "اقرأ المقال (بالإنجليزية)",
  newTab: "(يفتح في علامة تبويب جديدة)",
  notFound: {
    title: "هذه الصفحة غير موجودة",
    body: "ربما كُتب العنوان بشكل خاطئ، أو نُقلت الصفحة.",
    cta: "العودة إلى الصفحة الرئيسية",
  },
};

export const meta = {
  url: `${SITE_URL}/ar`,
  ogLocale: "ar_EG",
  title: "عمر دربالة — المدير التقني وشريك في Giantrex | مهندس برمجيات أول",
  description:
    "المدير التقني وشريك في Giantrex. مهندس برمجيات أول يبني منصات ERP وCRM والحجز والتجارة الإلكترونية للمؤسسات. Top Rated على Upwork.",
  ogTitle: "عمر دربالة — المدير التقني وشريك في Giantrex",
  ogDescription:
    "المدير التقني وشريك في Giantrex، ومهندس برمجيات أول. منصات ERP وCRM والحجز والتجارة الإلكترونية للمؤسسات.",
  ogImage: "/og-ar.jpg",
  ogAlt: "عمر دربالة — المدير التقني وشريك في Giantrex · مهندس برمجيات",
  twitterDescription:
    "أبني الأنظمة التي تُدار بها الشركات، من نموذج البيانات حتى الواجهة.",
  siteName: "عمر دربالة — معرض الأعمال",
  personDescription:
    "المدير التقني وشريك في Giantrex. مهندس برمجيات أول بخبرة أربع سنوات في بناء أنظمة ERP/CRM للمؤسسات ومنصات الحجز ومشروعات التحول الرقمي الوطنية.",
  websiteName: "عمر دربالة — المدير التقني وشريك في Giantrex",
  websiteDescription:
    "معرض أعمال عمر دربالة، المدير التقني وشريك في Giantrex ومهندس برمجيات أول.",
  profileName: "معرض أعمال عمر دربالة",
};
