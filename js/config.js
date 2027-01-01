export const config = {
  levels: [
    {
      id: 'A1', german: 'Anfänger', title: 'المستوى المبتدئ', duration: '8 أسابيع', price: null,
      description: 'ابدأ تعلّم الألمانية من الأساسيات واكتسب القدرة على التواصل في المواقف اليومية البسيطة.',
      topics: ['الأبجدية والنطق', 'الأرقام والتحيات', 'التعريف بالنفس والمعلومات الشخصية', 'الأفعال الأساسية وزمن الحاضر', 'أدوات التعريف وجنس الأسماء', 'تركيب الجمل والأسئلة البسيطة', 'مفردات الحياة اليومية'],
      outcome: 'تستطيع فهم واستعمال عبارات يومية بسيطة والتواصل في مواقف مألوفة.',
      prerequisite: 'لا تحتاج إلى معرفة سابقة بالألمانية.'
    },
    {
      id: 'A2', german: 'Grundlegende Kenntnisse', title: 'المبتدئ المتقدم', duration: '8 أسابيع', price: null,
      description: 'طوّر قدرتك على التواصل في الحياة اليومية واكتسب مفردات وتراكيب لغوية جديدة.',
      topics: ['الروتين اليومي والأسرة', 'العمل والتعليم', 'التسوق والطعام والسفر', 'الماضي Perfekt', 'الأفعال المنفصلة والأفعال الناقصة', 'حروف الجر وترتيب الجمل', 'الرسائل والبريد الإلكتروني القصير'],
      outcome: 'تستطيع التواصل في مواقف يومية مألوفة وفهم نصوص قصيرة وبسيطة.',
      prerequisite: 'إتمام A1 أو امتلاك معرفة مكافئة.'
    },
    {
      id: 'B1', german: 'Fortgeschrittene Sprachverwendung', title: 'المستوى المتوسط', duration: '10 أسابيع', price: null,
      description: 'انتقل إلى استخدام اللغة الألمانية باستقلالية أكبر.',
      topics: ['التعبير عن الرأي وتبريره', 'وصف التجارب', 'الجمل المركبة والفرعية', 'أدوات الربط', 'الرسائل الرسمية وغير الرسمية', 'النقاش وفهم المقروء والمسموع', 'تمارين على نمط الامتحان'],
      outcome: 'تستطيع التعامل مع أغلب المواقف اليومية والتعبير عن آرائك وتجاربك.',
      prerequisite: 'إتمام A2 أو امتلاك معرفة مكافئة.'
    },
    {
      id: 'B2', german: 'Selbstständige Sprachverwendung', title: 'فوق المتوسط', duration: '12 أسبوعاً', price: null,
      description: 'عزّز قدرتك على استخدام الألمانية في الدراسة والعمل والحياة اليومية.',
      topics: ['المفردات والقواعد المتقدمة', 'النقاش والحجج والتعبير عن الرأي', 'الكتابة الأكاديمية', 'التواصل المهني', 'قراءة النصوص الطويلة', 'فهم المحادثات المعقدة', 'الطلاقة وتمارين التحضير للامتحان'],
      outcome: 'تستطيع فهم الأفكار الرئيسية للنصوص المعقدة والتواصل بطلاقة واستقلالية أكبر.',
      prerequisite: 'إتمام B1 أو امتلاك معرفة مكافئة.'
    }
  ],
  sessionsPerWeek: 2,
  hoursPerSession: 2,
  story: [
    { german: 'Hallo!', title: 'تبدأ الرحلة بكلمة', text: 'قد تكون أول كلمة ألمانية تتعلّمها هي بداية طريقك للدراسة أو العمل أو التواصل بثقة.' },
    { german: 'Ich lerne Deutsch.', title: 'نتعلّم ونطبّق', text: 'في TaleeQ تنتقل من شرح القواعد والمفردات إلى الحوار والتمارين العملية.' },
    { german: 'Schritt für Schritt', title: 'نتقدّم مستوى بعد مستوى', text: 'ابدأ من مستواك المناسب، وطوّر الاستماع والمحادثة والقراءة والكتابة من A1 إلى B2.' },
    { german: 'Dein nächster Schritt', title: 'خطوتك التالية', text: 'اختر المستوى والوقت المناسبين، ثم أرسل طلب التسجيل ليتواصل معك فريق TaleeQ.' }
  ],
  features: [
    { title: 'مدرّسون ذوو خبرة', text: 'استفد من مرافقة المدرّسين وتوجيههم حسب مستواك.', icon: 'teacher' },
    { title: 'برنامج تعليمي منظّم', text: 'محتوى متدرّج وأهداف واضحة تساعدك على الانتقال بين المستويات.', icon: 'layers' },
    { title: 'المهارات الأربع', text: 'طوّر مهارات الاستماع والتحدث والقراءة والكتابة.', icon: 'skills' },
    { title: 'التطبيق والممارسة', text: 'تعلّم من خلال التمارين والحوارات والأنشطة اللغوية.', icon: 'practice' },
    { title: 'التحضير للامتحانات', text: 'تدرّب على المهارات وأنواع التمارين المطلوبة في الاختبارات.', icon: 'award' },
    { title: 'تنظيم الوقت', text: 'مواعيد حصص واضحة تساعدك على تنظيم التزاماتك.', icon: 'clock' }
  ],
  methodology: [
    { german: 'Lernen', title: 'التعلّم', text: 'شرح القواعد والمفردات بطريقة واضحة ومنظّمة.' },
    { german: 'Üben', title: 'التدريب', text: 'تطبيق المعلومات من خلال التمارين والأنشطة.' },
    { german: 'Sprechen', title: 'المحادثة', text: 'تطوير التواصل واستعمال اللغة في مواقف حقيقية.' },
    { german: 'Wiederholen', title: 'المراجعة', text: 'مراجعة الدروس وتثبيت المعلومات ومعالجة الأخطاء.' },
    { german: 'Fortschritt', title: 'التقدم', text: 'متابعة تطور المتعلم والاستعداد للمرحلة التالية.' }
  ],
  skills: [
    { german: 'Hören', title: 'الاستماع', text: 'افهم المحادثات والحوارات والتسجيلات بالألمانية.', icon: 'audio' },
    { german: 'Sprechen', title: 'المحادثة', text: 'تدرّب على التواصل بثقة في مواقف مختلفة.', icon: 'speech' },
    { german: 'Lesen', title: 'القراءة', text: 'افهم النصوص والإعلانات والرسائل والمقالات.', icon: 'book' },
    { german: 'Schreiben', title: 'الكتابة', text: 'اكتب الجمل والرسائل والنصوص المنظمة بصورة صحيحة.', icon: 'write' }
  ],
  cinemaWords: [
    { german: 'Hallo', arabic: 'مرحباً' },
    { german: 'Danke', arabic: 'شكراً' },
    { german: 'Bitte', arabic: 'من فضلك / عفواً' },
    { german: 'Willkommen', arabic: 'أهلاً وسهلاً' },
    { german: 'Guten Morgen', arabic: 'صباح الخير' }
  ],
  words: [
    { german: 'der Anfang', arabic: 'البداية', pronunciation: 'ˈanfaŋ', example: 'Jeder Anfang ist wichtig.' },
    { german: 'die Sprache', arabic: 'اللغة', pronunciation: 'ˈʃpʁaːxə', example: 'Deutsch ist eine Sprache.' },
    { german: 'das Buch', arabic: 'الكتاب', pronunciation: 'buːx', example: 'Ich lese ein Buch.' },
    { german: 'lernen', arabic: 'يتعلّم', pronunciation: 'ˈlɛʁnən', example: 'Wir lernen Deutsch.' },
    { german: 'die Frage', arabic: 'السؤال', pronunciation: 'ˈfʁaːɡə', example: 'Ich habe eine Frage.' }
  ],
  slots: [
    { id: 'morning', label: 'الفترة الصباحية', time: '09:00 – 11:00', levelIds: [], days: null, startDate: null, format: null, availability: null },
    { id: 'late', label: 'الفترة المسائية', time: '20:30 – 22:30', levelIds: [], days: null, startDate: null, format: null, availability: null }
  ],
  teachers: [
    // TODO: Add verified qualifications, experience and an introVideo URL when supplied.
    { name: 'Mohamed Baibeche', role: 'مدرّس اللغة الألمانية', image: 'assets/teachers/mohamed.png',
      qualifications: null, experience: null, introVideo: null }
  ],
  // TODO: Set each level's price, payment methods and confirmed contact details.
  paymentMethods: [],
  responseHours: null,
  exams: [
    { name: 'Goethe', logo: 'assets/exams/goethe.png', url: 'https://www.goethe.de/en/spr/prf.html' },
    { name: 'telc', logo: 'assets/exams/telc.svg', url: 'https://www.telc.net/sprachpruefungen/zertifikatspruefung/deutsch/' },
    { name: 'ÖSD', logo: 'assets/exams/osd.jpg', url: 'https://osd.at/en/' }
  ],
  contacts: {
    phone: '',
    whatsapp: '+213541865107',
    whatsappMessage: 'مرحباً TaleeQ، أود الاستفسار عن التسجيل في دورة اللغة الألمانية.',
    address: 'أضف عنوان المدرسة هنا',
    instagram: '',
    facebook: ''
  },
  baserowFormUrl: 'https://baserow.io/form/IWimpRlsKQD5NpRDMs3MlPYL6oawjM7tBIq6os7l1Vo', // Public Baserow form view URL, when available.
  scriptUrl: 'https://script.google.com/macros/s/AKfycbzWXL4njTBAjmIcdDZcmjJWD1nh8VuiqmWUC70rfQfqQhGzYOz7t837logSnD7bz7TBbQ/exec'
};
