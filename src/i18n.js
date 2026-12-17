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
      title: 'ليه لام؟', parents: 'للأهل', kids: 'للأطفال',
      ai: 'الطلاب بيستخدموا أدوات الذكاء الاصطناعي جوه الجلسات في كل مجموعاتنا.',
      parentCards: [
        { t: 'منهج موحّد بجودة عالية', d: 'نفس المادة العلمية لكل المدربين وكل المجموعات، ومتجددة باستمرار عشان تواكب الترند.' },
        { t: 'ولي الأمر في الصورة', d: 'مواعيد جلسات واضحة ومتابعة للحضور.' },
        { t: 'مدربين متخصصين', d: 'كل مجموعة ليها مدرب يتابعها بنفسه.' },
        { t: 'أونلاين أو في المركز', d: 'اختار الطريقة اللي تناسب أسرتك.' },
      ],
      kidCards: [
        { t: 'الذكاء الاصطناعي في كل مجموعة', d: 'بنستخدم أدوات الذكاء الاصطناعي جوه الجلسات في كل مجموعاتنا.' },
        { t: 'تعلّم بالتجربة', d: 'ألعاب ومشاريع صغيرة بدل المحاضرات الطويلة.' },
        { t: 'حكايات وأنشطة', d: 'كل جلسة فيها أنشطة متنوعة عشان ما نزهقش.' },
        { t: 'منصة لام', d: 'الدروس والمواد في مكان واحد وسهل.' },
      ],
    },
    gains: {
      title: 'هيستفيد إيه طفلك مع لام؟', sub: 'نبني عقل مبدع النهاردة، ونجهّزه لبكرة.',
      items: [
        { t: 'تفكير يساعده في المدرسة', d: 'بنحبّب الطفل في المنطق والرياضيات والعلوم، ونخليه يشوف المواد الدراسية بعين جديدة.' },
        { t: 'جاهز لمهن المستقبل', d: 'بننمّي التفكير البرمجي ونجرّب أحدث مجالات التكنولوجيا والذكاء الاصطناعي.' },
        { t: 'مهارات للحياة', d: 'تفكير نقدي، شغل جماعي، وإن الطفل ما يخافش يغلط ويحاول تاني.' },
      ],
    },
    teach: {
      title: 'إزاي بنعلّم؟', sub: 'مبادئ بسيطة بتخلّي الطفل يحب يتعلم.',
      items: [
        { t: 'مواضيع مشوّقة', d: 'كل دورة حكاية: لعبة، مغامرة، أو فكرة تطبيق. الطفل بيتعلم وهو جوه القصة.' },
        { t: 'مشاكل حقيقية', d: 'بنبدأ من سؤال حقيقي زي «إزاي نحرّك شخصية في لعبة؟» والمفاهيم بتيجي من الإجابة.' },
        { t: 'من غير ضغط', d: 'الجلسة فيها أنشطة متنوعة وبنغيّر النشاط كل شوية عشان الطفل ما يزهقش.' },
      ],
    },
    platform: {
      title: 'منصة لام: كل حاجة في مكان واحد', sub: 'جلسات مباشرة مع المدرب، ومنصتنا بتجمع الدروس والمواد.',
      items: [
        { t: 'منصة لام', d: 'منصتنا الخاصة بتجمع الدروس والمواد والتمارين في مكان واحد.' },
        { t: 'جلسات مباشرة ومواد مشتركة', d: 'الطفل بيتعلم مع مدربه في جلسة مباشرة، والمدرب بيشارك المواد والمشاريع.' },
        { t: 'منهج موحّد ومتجدد', d: 'مادة علمية عالية الجودة لكل المدربين وكل المجموعات، بنحدّثها باستمرار عشان تواكب الترند.' },
      ],
    },
    gallery: { title: 'بصّ على حصصنا', sub: 'لمحة من اللي بيحصل جوه حصص لام.', tiles: ['ألعاب ومشاريع', 'اختراعات وأفكار', 'فرحة الإنجاز', 'شغل جماعي', 'مغامرات برمجة', 'أول مشروع'] },
    reviews: { title: 'آراء أولياء الأمور', sub: 'كلام حقيقي من أسرنا.' },
    consult: { title: 'مش متأكد أنهي دورة تناسب طفلك؟', text: 'اطلب استشارة مجانية وهنساعدك تختار.', cta: 'اطلب استشارة مجانية', chat: 'كلمنا على واتساب', hint: 'اختار أقرب دورة وهنساعدك نغيّرها في المكالمة.', note: 'طلب استشارة مجانية' },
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
      title: 'Why LAM?', parents: 'For parents', kids: 'For kids',
      ai: 'Students use AI tools inside the sessions of all our groups.',
      parentCards: [
        { t: 'One high-quality curriculum', d: 'The same material for every instructor and every group, continuously updated to follow the trends.' },
        { t: 'Parents in the loop', d: 'Clear session times and attendance follow-up.' },
        { t: 'Dedicated instructors', d: 'Every group has an instructor who follows it closely.' },
        { t: 'Online or at the center', d: 'Choose what suits your family.' },
      ],
      kidCards: [
        { t: 'AI in every group', d: 'We use AI tools inside the sessions of all our groups.' },
        { t: 'Learn by doing', d: 'Games and small projects instead of long lectures.' },
        { t: 'Stories and activities', d: 'Every session mixes activities so nobody gets bored.' },
        { t: 'The LAM platform', d: 'Lessons and materials in one easy place.' },
      ],
    },
    gains: {
      title: 'What your child gains with LAM', sub: 'We build a creative mind today and get it ready for tomorrow.',
      items: [
        { t: 'Thinking that helps at school', d: 'We build a love of logic, math and science, and a fresh look at school subjects.' },
        { t: 'Ready for future careers', d: 'We grow computational thinking and try the most promising tech fields, including AI.' },
        { t: 'Skills for life', d: 'Critical thinking, teamwork, and not being afraid to make mistakes and try again.' },
      ],
    },
    teach: {
      title: 'How we teach', sub: 'Simple principles that make kids want to learn.',
      items: [
        { t: 'Exciting topics', d: 'Every course is a story: a game, an adventure or an app idea. Kids learn while inside the story.' },
        { t: 'Real problems', d: 'We start from a real question like "how do we make a game character move?" and the concepts come from the answer.' },
        { t: 'No overloading', d: 'Sessions mix different activities and switch often so children stay engaged.' },
      ],
    },
    platform: {
      title: 'The LAM platform: everything in one place', sub: 'Live sessions with the instructor, and our platform that keeps lessons and materials together.',
      items: [
        { t: 'The LAM platform', d: 'Our own platform brings lessons, materials and exercises into one place.' },
        { t: 'Live sessions + shared materials', d: 'Your child learns with the instructor in a live session, and the instructor shares materials and projects.' },
        { t: 'One curriculum, always fresh', d: 'High-quality material, the same for every instructor and group, updated continuously to keep up with trends.' },
      ],
    },
    gallery: { title: 'Take a look inside our classes', sub: 'A glimpse of what happens in a LAM class.', tiles: ['Games and projects', 'Ideas and inventions', 'The joy of finishing', 'Teamwork', 'Coding adventures', 'First project'] },
    reviews: { title: 'What parents say', sub: 'Real words from our families.' },
    consult: { title: 'Not sure which course fits your child?', text: 'Request a free consultation and we will help you choose.', cta: 'Request a free consultation', chat: 'Chat on WhatsApp', hint: 'Pick the closest course; we can change it on the call.', note: 'Free consultation request' },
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
