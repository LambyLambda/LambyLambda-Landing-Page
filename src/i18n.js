// All visible text lives here. Edit freely: ar = Arabic (default), en = English.
export const T = {
  ar: {
    dir: 'rtl', switchTo: 'English', brandSub: 'by Lambda',
    nav: { programs: 'الدورات', how: 'إزاي تبدأ', why: 'ليه لام', faq: 'أسئلة شائعة', apply: 'قدّم الآن' },
    hero: {
      kicker: 'أهلاً بيكم في لام',
      title: 'برمجة للجيل الجديد',
      text: 'دورات برمجة ممتعة للأطفال والمراهقين مع مدربين متخصصين — أونلاين أو في المركز.',
      cta: 'قدّم الآن', more: 'شوف الدورات',
    },
    programs: {
      title: 'الدورات', sub: 'اختار الدورة المناسبة وقدّم في دقيقة.',
      loading: 'بنحمّل الدورات…', empty: 'الدورات الجديدة قريباً. تقدر تقدّم دلوقتي وهنتواصل معاك.',
      error: 'مش قادرين نحمّل الدورات دلوقتي. جرّب تاني بعد شوية.',
      ages: (a, b) => (a && b ? `من ${a} إلى ${b} سنة` : a ? `من ${a} سنة` : b ? `حتى ${b} سنة` : 'كل الأعمار'),
      // The website offers every course both ways, whatever delivery mode the course has in the Academy system.
      modeAll: 'أونلاين وفي المركز',
      apply: 'قدّم في الدورة', details: 'شوف التفاصيل',
    },
    modal: {
      learn: 'هتتعلم إيه؟', curriculum: 'المنهج', levels: 'مستويات', sessions: 'جلسة', weeks: 'أسبوع', perWeek: 'جلسة في الأسبوع', hours: 'ساعة للجلسة',
      loading: 'بنحمّل المنهج…', error: 'مش قادرين نحمّل المنهج دلوقتي.', soon: 'تفاصيل المنهج قريباً.', close: 'إغلاق',
    },
    how: {
      title: 'إزاي تبدأ؟',
      steps: [
        { t: 'قدّم', d: 'املا الاستمارة القصيرة — أقل من دقيقة.' },
        { t: 'هنكلمك', d: 'فريقنا يتواصل معاك ويحدد المجموعة والمواعيد المناسبة.' },
        { t: 'ابدأ التعلّم', d: 'تبدأ الجلسات مع المدرب وتتابع تقدّمك.' },
      ],
    },
    why: {
      title: 'ليه لام؟',
      items: [
        { t: 'الذكاء الاصطناعي في كل مجموعة', d: 'الطلاب بيستخدموا أدوات الذكاء الاصطناعي جوه الجلسات في كل مجموعاتنا.' },
        { t: 'تعلّم بالتجربة', d: 'مشاريع صغيرة وأنشطة بدل المحاضرات الطويلة.' },
        { t: 'مدربين متخصصين', d: 'كل مجموعة ليها مدرب يتابعها بنفسه.' },
        { t: 'أونلاين أو في المركز', d: 'اختار الطريقة اللي تناسبك.' },
        { t: 'ولي الأمر في الصورة', d: 'متابعة واضحة لمواعيد الجلسات والحضور.' },
      ],
    },
    faq: {
      title: 'أسئلة شائعة',
      items: [
        { q: 'مين يقدر يشترك؟', a: 'الأطفال والمراهقين. كل دورة مكتوب جنبها الفئة العمرية المناسبة.' },
        { q: 'إزاي أقدّم؟', a: 'من الاستمارة في آخر الصفحة. بنتواصل معاك بالتليفون أو واتساب.' },
        { q: 'أونلاين ولا في المركز؟', a: 'حسب الدورة. اختار تفضيلك في الاستمارة وهنأكد معاك.' },
        { q: 'التقديم بيلزمني بحاجة؟', a: 'لأ. إرسال الاستمارة مش التزام — هنأكد معاك المجموعة والمواعيد والتكلفة في المكالمة.' },
      ],
    },
    apply: {
      title: 'قدّم الآن', sub: 'استمارة قصيرة، وهنتواصل معاك.',
      who: 'مين بيقدّم؟', student: 'أنا الطالب', parent: 'أنا ولي الأمر',
      yourName: 'اسمك', studentName: 'اسم الطالب', phone: 'رقم الموبايل / واتساب', age: 'سن الطالب',
      course: 'الدورة', choose: 'اختار الدورة', mode: 'تفضّل إزاي؟',
      modes: { NO_PREFERENCE: 'مش فارق', ONLINE: 'أونلاين', OFFLINE: 'في المركز' },
      note: 'ملاحظات (اختياري)', submit: 'إرسال', sending: 'بنرسل…',
      errors: { required: 'من فضلك املا كل الحقول المطلوبة.', phone: 'اكتب رقم موبايل صحيح.', age: 'اكتب السن بين 3 و 100.', generic: 'ماقدرناش نرسل الاستمارة. جرّب تاني.', limit: 'محاولات كتير. جرّب بعد شوية.' },
      thanks: 'شكراً!', received: 'استلمنا طلبك. رقم الطلب:', next: 'هنتواصل معاك قريباً.', another: 'تقديم طلب تاني',
    },
    footer: { chat: 'كلمنا على واتساب', rights: 'جميع الحقوق محفوظة', adults: 'لامدا — مركز برمجة للكبار', contact: 'تواصل معنا' },
  },
  en: {
    dir: 'ltr', switchTo: 'العربية', brandSub: 'by Lambda',
    nav: { programs: 'Courses', how: 'How it works', why: 'Why LAM', faq: 'FAQ', apply: 'Apply now' },
    hero: {
      kicker: 'Welcome to LAM',
      title: 'Programming for the new generation',
      text: 'Fun programming courses for kids and teens with dedicated instructors — online or at the center.',
      cta: 'Apply now', more: 'See courses',
    },
    programs: {
      title: 'Courses', sub: 'Pick a course and apply in a minute.',
      loading: 'Loading courses…', empty: 'New courses are coming soon. You can still apply and we will get back to you.',
      error: 'We could not load the courses right now. Please try again shortly.',
      ages: (a, b) => (a && b ? `Ages ${a}–${b}` : a ? `Ages ${a}+` : b ? `Up to ${b} years` : 'All ages'),
      modeAll: 'Online and at the center',
      apply: 'Apply for this course', details: 'View details',
    },
    modal: {
      learn: "What you'll learn", curriculum: 'Curriculum', levels: 'levels', sessions: 'sessions', weeks: 'weeks', perWeek: 'sessions a week', hours: 'hours per session',
      loading: 'Loading the curriculum…', error: 'We could not load the curriculum right now.', soon: 'Curriculum details are coming soon.', close: 'Close',
    },
    how: {
      title: 'How it works',
      steps: [
        { t: 'Apply', d: 'Fill in the short form — under a minute.' },
        { t: 'We call you', d: 'Our team contacts you and picks the right group and schedule.' },
        { t: 'Start learning', d: 'Sessions begin with your instructor and you follow your progress.' },
      ],
    },
    why: {
      title: 'Why LAM?',
      items: [
        { t: 'AI in every group', d: 'Students use AI tools inside the sessions of all our groups.' },
        { t: 'Learn by doing', d: 'Small projects and activities instead of long lectures.' },
        { t: 'Dedicated instructors', d: 'Every group has an instructor who follows it closely.' },
        { t: 'Online or at the center', d: 'Choose the way that suits you.' },
        { t: 'Parents in the loop', d: 'Clear session times and attendance.' },
      ],
    },
    faq: {
      title: 'FAQ',
      items: [
        { q: 'Who can join?', a: 'Kids and teens. Each course lists its suitable age range.' },
        { q: 'How do I apply?', a: 'Use the form at the bottom of the page. We contact you by phone or WhatsApp.' },
        { q: 'Online or at the center?', a: 'It depends on the course. Tell us your preference in the form and we will confirm.' },
        { q: 'Does applying commit me?', a: 'No. Sending the form is not a commitment — we confirm the group, schedule and fees on the call.' },
      ],
    },
    apply: {
      title: 'Apply now', sub: 'A short form, then we get in touch.',
      who: 'Who is applying?', student: "I'm the student", parent: "I'm the parent",
      yourName: 'Your name', studentName: "Student's name", phone: 'Mobile / WhatsApp number', age: "Student's age",
      course: 'Course', choose: 'Choose a course', mode: 'Preferred way',
      modes: { NO_PREFERENCE: 'No preference', ONLINE: 'Online', OFFLINE: 'At the center' },
      note: 'Notes (optional)', submit: 'Send', sending: 'Sending…',
      errors: { required: 'Please fill in all required fields.', phone: 'Enter a valid mobile number.', age: 'Enter an age between 3 and 100.', generic: 'We could not send the form. Please try again.', limit: 'Too many attempts. Please try again later.' },
      thanks: 'Thank you!', received: 'We received your application. Reference number:', next: 'We will contact you soon.', another: 'Send another application',
    },
    footer: { chat: 'Chat on WhatsApp', rights: 'All rights reserved', adults: 'Lambda — Programming Center for adults', contact: 'Contact us' },
  },
};
