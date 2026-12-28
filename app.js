/* ==========================================================================
   Nancy Muqatash Portfolio — Bilingual Data & Interactive Career Lens
   ========================================================================== */

const UI_STRINGS = {
  en: {
    pageTitle: 'Nancy Muqatash — Behavioral Therapy, Healthcare & Client Services Portfolio',
    skipToContent: 'Skip to main content',
    brandName: 'Nancy Muqatash',
    navAbout: 'About',
    navExperience: 'Experience',
    navCredentials: 'Credentials',
    navEducation: 'Education',
    navResumes: 'Resumes',
    navContact: 'Contact',
    navDownloadCv: 'Download CV',
    heroStatus: 'U.S. Citizen • Open to Remote, Hybrid & International Roles',
    heroName: 'Nancy Adel Muqatash',
    lensPrompt: 'Tailor this portfolio by role:',
    trackAll: 'Complete Profile',
    trackAba: 'Behavioral Therapy (ABA)',
    trackHealthcare: 'Healthcare & Patient Support',
    trackCs: 'Customer Success',
    ctaEmail: 'Email Nancy',
    badgeTitle: 'Certified & Multilingual',
    badgeSub: 'RBT • HIPAA • Red Cross CPR • EN / AR / ASL',
    factYearsUnit: 'Years',
    factYearsLabel: 'Documented Behavioral & Clinical Care',
    factLangUnit: 'Languages',
    factLangLabel: 'Native English & Arabic • Advanced ASL',
    factDegreeLabel: 'B.S. in Education, Speech-Language Pathology',
    factHoursUnit: 'Hrs',
    factHoursLabel: 'Speech Clinical & MCN Guided Observation',
    aboutEyebrow: 'Philosophy & Values',
    aboutTitle: 'Why Healthcare & Client Care',
    whyHealthcareQuote:
      '"I\'m passionate about healthcare because it allows me to make a meaningful difference in people\'s lives while combining my interests in patient care, communication, and professional development. With my educational and clinical background, I see healthcare as a field where I can contribute, continue learning, and build a fulfilling long-term career."',
    quoteAuthor: 'Nancy Adel Muqatash',
    quoteLocation: 'Rancho Cucamonga, CA',
    val1Title: 'Adaptability',
    val1Desc:
      'Able to adjust quickly to new environments, challenges, and responsibilities — stepping in proactively on high-volume clinical days.',
    val2Title: 'Integrity',
    val2Desc:
      'Committed to honesty, professionalism, HIPAA confidentiality, and maintaining lasting trust with patients, families, and teams.',
    val3Title: 'Ambition',
    val3Desc:
      'Motivated by continuous growth, learning, and solution-oriented communication that moves every challenge constructively forward.',
    readyCaseloadLabel: 'ABA Caseload',
    readyCaseloadValue: 'Up to 6 individual clients (1:1 sessions)',
    readySystemsLabel: 'Clinical Systems',
    readySystemsValue: 'CarePOV • EMR & Clinical Documentation',
    readyAvailLabel: 'Shift Flexibility',
    readyAvailValue: 'Any shift, including weekends & holidays',
    readyRemoteLabel: 'Remote Setup',
    readyRemoteValue: 'Rancho Cucamonga, CA • 100/10 Mbps Internet',
    skillsEyebrow: 'Capabilities & Communication',
    skillsTitle: 'Core Competencies',
    languagesHeading: 'Inclusive & Multilingual Communication',
    languagesIntro:
      'Communicating with empathy and clarity across spoken and signed languages for diverse patients, families, and global teams.',
    langEnglish: 'English',
    langArabic: 'Arabic',
    langAsl: 'American Sign Language (ASL)',
    levelNative: 'Native',
    levelAdvanced: 'Advanced',
    expEyebrow: 'Career Timeline',
    expTitle: 'Professional Experience',
    credEyebrow: 'Official Documentation',
    credTitle: 'Verified Credentials & Certificates',
    credSubtitle:
      'Original electronic credentials and clinical observation records with official third-party verification codes.',
    certRbtTitle: 'Registered Behavior Technician (RBT)',
    certRbtOrg: 'Autism Partnership Foundation • Available on request',
    certHipaaTitle: 'HIPAA Certified',
    certHipaaOrg: 'Patient Privacy & Confidentiality • Available on request',
    certCprTitle: 'Adult & Pediatric CPR',
    certCprOrg: 'American Red Cross • Valid through Apr 2027',
    eduEyebrow: 'Academic Foundation',
    eduTitle: 'Education & Honors',
    honorsHeading: 'Selected Achievements & Research',
    resumesEyebrow: 'Role-Specific Resumes',
    resumesTitle: 'Download Tailored CVs',
    resumesSubtitle:
      "Choose the version aligned with your team's hiring needs. All PDFs are formatted for quick review and ATS compatibility.",
    contactEyebrow: 'Get in Touch',
    contactTitle: "Let's work together to support your clients and patients.",
    contactText:
      'Available for remote, hybrid, or on-site roles in behavioral therapy, healthcare patient support, care coordination, and customer success. Email is preferred for initial inquiries.',
    contactEmailLabel: 'Email (Preferred)',
    copyEmail: 'Copy email',
    copiedEmail: 'Email copied',
    contactPhoneLabel: 'Phone',
    contactCitizenNote: 'Rancho Cucamonga, CA • U.S. Citizen • References available on request',
    contactLinkedinCta: 'View LinkedIn Profile',
    contactLinkedinNote: 'Professional network & background',
    footerName: 'Nancy Adel Muqatash',
    footerLocation: 'Remote & International',
    backToTop: 'Back to top',
    viewPdf: 'View PDF',
    verifyOfficial: 'Verify Official Record',
    downloadPdf: 'Download PDF',
    showingRoles: (count, label) => `Showing ${count} roles — ${label}`,
  },
  ar: {
    pageTitle: 'نانسي مقطش — بورتفوليو العلاج السلوكي، الرعاية الصحية وخدمة العملاء',
    skipToContent: 'الانتقال إلى المحتوى الرئيسي',
    brandName: 'نانسي مقطش',
    navAbout: 'عني',
    navExperience: 'الخبرات',
    navCredentials: 'الشهادات الموثقة',
    navEducation: 'التعليم',
    navResumes: 'السير الذاتية',
    navContact: 'التواصل',
    navDownloadCv: 'تحميل السيرة الذاتية',
    heroStatus: 'مواطنة أمريكية • متاحة للعمل عن بُعد، الهجين، والدولي',
    heroName: 'نانسي عادل مقطش',
    lensPrompt: 'خصّص عرض البورتفوليو حسب المجال الوظيفي:',
    trackAll: 'الملف الشامل',
    trackAba: 'العلاج السلوكي (ABA)',
    trackHealthcare: 'الرعاية الصحية ودعم المرضى',
    trackCs: 'نجاح وخدمة العملاء',
    ctaEmail: 'راسل نانسي',
    badgeTitle: 'معتمدة ومتعددة اللغات',
    badgeSub: 'RBT • HIPAA • إنعاش قلبي CPR • عربي / إنجليزي / ASL',
    factYearsUnit: 'سنوات',
    factYearsLabel: 'خبرة موثقة في العلاج السلوكي والرعاية الإكلينيكية',
    factLangUnit: 'لغات',
    factLangLabel: 'إنجليزية وعربية بطلاقة (لغة أم) • لغة إشارة متقدمة ASL',
    factDegreeLabel: 'بكالوريوس التربية — تخصص أمراض النطق واللغة (UVA)',
    factHoursUnit: 'ساعة',
    factHoursLabel: 'تدريب إكلينيكي وساعات ملاحظة معتمدة (MCN)',
    aboutEyebrow: 'الرؤية والقيم المهنية',
    aboutTitle: 'لماذا الرعاية الصحية وخدمة العملاء',
    whyHealthcareQuote:
      '«شغفي بالرعاية الصحية نابع من أنها تتيح لي إحداث فرق حقيقي في حياة الناس، مع الجمع بين اهتمامي برعاية المرضى والتواصل والتطور المهني. ومن خلال خلفيتي الأكاديمية والإكلينيكية، أرى في هذا المجال فرصة للعطاء، والتعلم المستمر، وبناء مسيرة مهنية مثمرة طويلة الأمد.»',
    quoteAuthor: 'نانسي عادل مقطش',
    quoteLocation: 'رانشو كوكامونغا، كاليفورنيا',
    val1Title: 'المرونة والتكيّف (Adaptability)',
    val1Desc:
      'القدرة على التكيّف السريع مع بيئات العمل والتحديات الجديدة، والمبادرة بدعم الفريق في أيام العمل الإكلينيكي المزدحمة.',
    val2Title: 'النزاهة (Integrity)',
    val2Desc:
      'الالتزام التام بالصدق والمهنية وسرية البيانات وفق HIPAA، وبناء ثقة مستدامة مع المرضى والعائلات وفرق العمل.',
    val3Title: 'الطموح (Ambition)',
    val3Desc:
      'شغف دائم بالتطور والتعلم المستمر، والاعتماد على التواصل البنّاء الموجه نحو إيجاد الحلول.',
    readyCaseloadLabel: 'حجم حالات ABA',
    readyCaseloadValue: 'حتى 6 عملاء فردياً (جلسات 1:1 منفصلة)',
    readySystemsLabel: 'الأنظمة الإكلينيكية',
    readySystemsValue: 'CarePOV • أنظمة السجلات الطبية EMR',
    readyAvailLabel: 'مرونة المناوبات',
    readyAvailValue: 'متاحة لجميع الورديات بما في ذلك العطلات ونهاية الأسبوع',
    readyRemoteLabel: 'جاهزية العمل عن بُعد',
    readyRemoteValue: 'كاليفورنيا • إنترنت 100/10 ميجابت/ثانية',
    skillsEyebrow: 'الكفاءات والتواصل',
    skillsTitle: 'المهارات الأساسية',
    languagesHeading: 'تواصل شامل ومتعدد اللغات',
    languagesIntro:
      'تواصل فعّال يتسم بالتعاطف والوضوح عبر اللغات المنطوقة ولغة الإشارة لدعم المرضى والعائلات والفرق الدولية.',
    langEnglish: 'اللغة الإنجليزية',
    langArabic: 'اللغة العربية',
    langAsl: 'لغة الإشارة الأمريكية (ASL)',
    levelNative: 'لغة أم',
    levelAdvanced: 'متقدم',
    expEyebrow: 'المسيرة المهنية',
    expTitle: 'الخبرات العملية',
    credEyebrow: 'الوثائق الرسمية',
    credTitle: 'الشهادات والاعتمادات الموثقة',
    credSubtitle:
      'شهادات إلكترونية أصلية وسجلات ملاحظة إكلينيكية مع أكواد تحقق رسمية مباشرة من الجهات المانحة.',
    certRbtTitle: 'فنية سلوك معتمدة (RBT)',
    certRbtOrg: 'Autism Partnership Foundation • متوفرة عند الطلب',
    certHipaaTitle: 'معتمدة في معايير HIPAA',
    certHipaaOrg: 'خصوصية وسرية المرضى • متوفرة عند الطلب',
    certCprTitle: 'الإنعاش القلبي الرئوي للبالغين والأطفال (CPR)',
    certCprOrg: 'الصليب الأحمر الأمريكي • سارية حتى أبريل 2027',
    eduEyebrow: 'الأساس الأكاديمي',
    eduTitle: 'التعليم والتكريمات',
    honorsHeading: 'أبرز الإنجازات والأبحاث',
    resumesEyebrow: 'سير ذاتية مخصصة لكل مجال',
    resumesTitle: 'تحميل السيرة الذاتية (PDF)',
    resumesSubtitle:
      'اختر النسخة الأنسب لطبيعة الوظيفة في فريقك. جميع الملفات منسقة للمراجعة السريعة ومتوافقة مع أنظمة التوظيف.',
    contactEyebrow: 'تواصل معي',
    contactTitle: 'لنتعاون معاً في دعم مرضاك وعملائك بأعلى جودة.',
    contactText:
      'متاحة لأدوار عن بُعد (Remote) أو هجين أو حضورية في مجالات العلاج السلوكي، دعم المرضى وتنسيق الرعاية الصحية، ونجاح العملاء. يُفضّل التواصل عبر البريد الإلكتروني.',
    contactEmailLabel: 'البريد الإلكتروني (المفضل للتواصل)',
    copyEmail: 'نسخ البريد الإلكتروني',
    copiedEmail: 'تم نسخ البريد',
    contactPhoneLabel: 'الهاتف',
    contactCitizenNote: 'رانشو كوكامونغا، كاليفورنيا • مواطنة أمريكية • المراجع المهنية متاحة عند الطلب',
    contactLinkedinCta: 'زيارة حساب LinkedIn',
    contactLinkedinNote: 'الشبكة المهنية والخبرات الموثقة',
    footerName: 'نانسي عادل مقطش',
    footerLocation: 'عمل عن بُعد ودولي',
    backToTop: 'العودة للأعلى',
    viewPdf: 'عرض الشهادة (PDF)',
    verifyOfficial: 'التحقق الرسمي',
    downloadPdf: 'تحميل السيرة (PDF)',
    showingRoles: (count, label) => `عرض ${count} خبرات — ${label}`,
  },
};

const TRACK_PROFILES = {
  all: {
    cvFile: 'assets/Nancy_Muqatash_CV_Healthcare_Patient_Support_Remote.pdf',
    en: {
      label: 'Complete Profile',
      role: 'Behavior Therapist (RBT) • Healthcare & Patient Support • Customer Success',
      summary:
        'Multidisciplinary specialist combining 3+ years of documented ABA behavioral therapy, audiology & speech-language pathology training, and high-touch client services. Brings HIPAA-compliant documentation, empathetic problem resolution, and native English & Arabic fluency alongside advanced ASL.',
      cvButton: 'Download Healthcare & Support CV',
      skillsSubtitle: 'Full cross-functional skill set across clinical care, patient coordination, and remote client services.',
      skillsHeading: 'Clinical, Coordination & Client Services Skills',
    },
    ar: {
      label: 'الملف الشامل',
      role: 'أخصائية علاج سلوكي (RBT) • دعم المرضى والرعاية الصحية • نجاح العملاء',
      summary:
        'أخصائية متعددة التخصصات تجمع بين أكثر من 3 سنوات من الخبرة الموثقة في العلاج السلوكي التطبيقي (ABA)، والتدريب الإكلينيكي في السمعيات وأمراض النطق واللغة، وخدمة العملاء عالية الجودة. متقنة للتوثيق المتوافق مع HIPAA وحل المشكلات بتعاطف، مع إجادة العربية والإنجليزية كلغة أم ولغة الإشارة الأمريكية بمستوى متقدم.',
      cvButton: 'تحميل سيرة الرعاية الصحية والدعم',
      skillsSubtitle: 'مجموعة مهارات متكاملة تجمع بين الرعاية الإكلينيكية وتنسيق شؤون المرضى وخدمة العملاء عن بُعد.',
      skillsHeading: 'مهارات الرعاية الإكلينيكية والتنسيق وخدمة العملاء',
    },
    skills: {
      en: [
        'Applied Behavior Analysis (ABA)',
        'Patient Support & Care Coordination',
        'CarePOV & EMR Documentation',
        'HIPAA & Confidentiality',
        'Behavioral Data Collection',
        'Clinical & Case Documentation',
        'Customer Relationship Management',
        'Audiology & Hearing-Aid Orientation',
        'Complaint Resolution & De-escalation',
        'Family & Multidisciplinary Collaboration',
        'Patient Intake & History',
        'Multichannel Customer Support',
        'Crisis Management',
      ],
      ar: [
        'تحليل السلوك التطبيقي (ABA)',
        'دعم المرضى وتنسيق الرعاية',
        'التوثيق عبر أنظمة CarePOV و EMR',
        'الامتثال لمعايير HIPAA والسرية',
        'جمع وتحليل البيانات السلوكية',
        'التوثيق الإكلينيكي وإدارة الحالات',
        'إدارة علاقات العملاء (CRM)',
        'دعم السمعيات وتوجيه استخدام السماعات',
        'معالجة الشكاوى وتهدئة النزاعات',
        'التعاون مع العائلات والفرق متعددة التخصصات',
        'استقبال المرضى وتسجيل التاريخ الطبي',
        'دعم العملاء متعدد القنوات',
        'إدارة الأزمات السلوكية',
      ],
    },
  },
  aba: {
    cvFile: 'assets/Nancy_Muqatash_CV_Behavioral_Therapy_ABA.pdf',
    en: {
      label: 'Behavioral Therapy (ABA)',
      role: 'Behavior Therapist | Registered Behavior Technician (RBT)',
      summary:
        'Registered Behavior Technician and Behavior Therapist with 3+ years of documented behavioral therapy experience supporting individuals with Autism Spectrum Disorder and developmental or behavioral needs through one-on-one ABA intervention, behavioral data collection, skill acquisition, and family collaboration.',
      cvButton: 'Download ABA Therapy CV',
      skillsSubtitle: 'Focused on evidence-based ABA delivery, skill acquisition, behavior reduction, and ethical clinical documentation.',
      skillsHeading: 'Behavioral Therapy & ABA Competencies',
    },
    ar: {
      label: 'العلاج السلوكي (ABA)',
      role: 'أخصائية علاج سلوكي | فنية سلوك معتمدة (RBT)',
      summary:
        'فنية سلوك معتمدة (RBT) وأخصائية علاج سلوكي بخبرة موثقة تتجاوز 3 سنوات في دعم الأفراد ذوي اضطراب طيف التوحد والاحتياجات النمائية والسلوكية عبر جلسات ABA الفردية، وجمع البيانات السلوكية، واكتساب المهارات، وخفض السلوكيات التحدية، والتعاون الوثيق مع العائلات والفرق الإكلينيكية.',
      cvButton: 'تحميل سيرة العلاج السلوكي (ABA)',
      skillsSubtitle: 'تركيز على تطبيق تدخلات ABA المبنية على الأدلة، وتطوير المهارات، والتوثيق الإكلينيكي الأخلاقي.',
      skillsHeading: 'كفاءات العلاج السلوكي و ABA',
    },
    skills: {
      en: [
        'Applied Behavior Analysis (ABA)',
        'Behavioral Data Collection',
        'Skill Acquisition',
        'Behavior Reduction',
        'Client-Centered Care',
        'Crisis Management',
        'Clinical Documentation',
        'Treatment Plan Implementation',
        'Family Collaboration',
        'Multidisciplinary Teamwork',
        'CarePOV & EMR Documentation',
        'HIPAA & Confidentiality',
        'Autism & Developmental Disabilities',
      ],
      ar: [
        'تحليل السلوك التطبيقي (ABA)',
        'جمع وتلخيص البيانات السلوكية',
        'برامج اكتساب المهارات',
        'استراتيجيات خفض السلوك',
        'الرعاية المتمحورة حول العميل',
        'إدارة الأزمات',
        'التوثيق الإكلينيكي الدقيق',
        'تنفيذ الخطط العلاجية',
        'التعاون مع الأسر',
        'العمل ضمن فرق متعددة التخصصات',
        'السرية ومعايير HIPAA',
        'اضطراب طيف التوحد والإعاقات النمائية',
      ],
    },
  },
  healthcare: {
    cvFile: 'assets/Nancy_Muqatash_CV_Healthcare_Patient_Support_Remote.pdf',
    en: {
      label: 'Healthcare & Patient Support',
      role: 'Healthcare & Patient Support Specialist',
      summary:
        'Healthcare and behavioral-health specialist supporting patients, families, and clinical teams across audiology, behavioral therapy, and education. Experienced in patient intake, hearing-aid orientation, clinical documentation, and culturally responsive multilingual care.',
      cvButton: 'Download Healthcare Support CV',
      skillsSubtitle: 'Tailored for remote/hybrid patient support, healthcare coordination, intake, and healthcare operations roles.',
      skillsHeading: 'Healthcare & Patient Operations Skills',
    },
    ar: {
      label: 'الرعاية الصحية ودعم المرضى',
      role: 'أخصائية الرعاية الصحية ودعم المرضى',
      summary:
        'أخصائية رعاية صحية وسلوكية بخبرة عملية في دعم المرضى والأسر والفرق الطبية في مجالات السمعيات والعلاج السلوكي والتعليم. متمكنة من استقبال المرضى، وتوجيه استخدام السماعات الطبية، والتوثيق الإكلينيكي، وتنسيق الرعاية الصحية بلغات متعددة.',
      cvButton: 'تحميل سيرة دعم المرضى والرعاية الصحية',
      skillsSubtitle: 'مخصصة لأدوار دعم المرضى وتنسيق الرعاية واستقبال الحالات وعمليات الرعاية الصحية عن بُعد أو هجين.',
      skillsHeading: 'مهارات الرعاية الصحية وعمليات المرضى',
    },
    skills: {
      en: [
        'Patient Support & Care Coordination',
        'Healthcare Documentation',
        'CarePOV & EMR Documentation',
        'HIPAA & Confidentiality',
        'Patient Intake & History',
        'Audiology Clinical Support',
        'Hearing-Aid Fittings & Orientation',
        'Client & Family Communication',
        'Case Documentation',
        'Multidisciplinary Collaboration',
        'Behavioral Health',
        'Scheduling & Follow-Through',
        'English / Arabic / ASL Care',
      ],
      ar: [
        'دعم المرضى وتنسيق الرعاية',
        'التوثيق الطبي والإكلينيكي',
        'الالتزام بـ HIPAA والسرية',
        'استقبال المرضى وأخذ التاريخ المرضي',
        'الدعم الإكلينيكي في السمعيات',
        'تركيب وتوجيه السماعات الطبية',
        'التواصل مع المرضى والأسر',
        'توثيق ومتابعة الحالات',
        'التنسيق مع الفرق الطبية',
        'الصحة السلوكية',
        'الجدولة والمتابعة الدقيقة',
        'تواصل شامل (إنجليزي / عربي / ASL)',
      ],
    },
  },
  'customer-success': {
    cvFile: 'assets/Nancy_Muqatash_CV_Customer_Success_Remote.pdf',
    en: {
      label: 'Customer Success',
      role: 'Customer Success | Customer Support | Client Services Specialist',
      summary:
        'Client-focused support and operations specialist experienced in multichannel customer service, online orders and reservations, payment processing, complaint de-escalation, team supervision, and accurate case documentation for remote and international organizations.',
      cvButton: 'Download Customer Success CV',
      skillsSubtitle: 'Designed for remote Customer Success, Customer Support, Client Services, and Operations roles.',
      skillsHeading: 'Customer Success & Operations Competencies',
    },
    ar: {
      label: 'نجاح وخدمة العملاء',
      role: 'أخصائية نجاح العملاء | دعم العملاء | خدمات العملاء',
      summary:
        'أخصائية دعم وخدمة عملاء بخبرة عملية في مساعدة العملاء عبر القنوات الإلكترونية والمباشرة، وإدارة الطلبات والحجوزات، ومعالجة المدفوعات، وحل الشكاوى وتهدئة المواقف الصعبة، والإشراف على فرق العمل والتوثيق الدقيق للبيانات.',
      cvButton: 'تحميل سيرة نجاح وخدمة العملاء',
      skillsSubtitle: 'مخصصة لأدوار نجاح العملاء، الدعم الفني والخدمي، وعمليات خدمة العملاء عن بُعد.',
      skillsHeading: 'كفاءات نجاح العملاء والعمليات',
    },
    skills: {
      en: [
        'Customer Support & Client Services',
        'Customer Relationship Management',
        'Complaint Resolution & De-escalation',
        'Online Orders & Reservation Management',
        'Payment Processing & Transactions',
        'Cross-Functional Team Collaboration',
        'Service Coordination & Follow-Up',
        'Data Entry & Case Documentation',
        'Records Management & Privacy',
        'Multichannel Customer Support',
        'Accessibility & Inclusive Communication',
        'Microsoft Office & Digital Tools',
      ],
      ar: [
        'دعم العملاء وخدمات العملاء',
        'إدارة وبناء علاقات العملاء',
        'معالجة الشكاوى وتهدئة النزاعات',
        'إدارة الطلبات الإلكترونية والحجوزات',
        'معالجة المدفوعات والمعاملات بدقة',
        'التعاون بين الفرق الوظيفية',
        'تنسيق الخدمات والمتابعة المستمرة',
        'إدخال البيانات وتوثيق الحالات',
        'إدارة السجلات وحماية الخصوصية',
        'دعم العملاء عبر قنوات متعددة',
        'التواصل الشامل والميسّر',
        'برامج Microsoft Office والأدوات الرقمية',
      ],
    },
  },
};

const EXPERIENCES = [
  {
    id: 'easterseals',
    tracks: ['aba', 'healthcare', 'customer-success'],
    en: {
      role: 'Behavior Therapist',
      org: 'Easterseals Southern California',
      location: 'Ontario, CA',
      dates: 'Dec 2024 – Jul 2025',
      tags: ['ABA Therapy', 'Healthcare Support', 'Client Care'],
      bullets: [
        'Delivered individualized 1:1 behavioral therapy across a caseload of up to 6 clients, aligned with treatment goals and clinical plans.',
        'Collected and documented structured behavioral data in CarePOV to monitor progress and support ongoing clinical decisions.',
        'Collaborated with multidisciplinary teams and families to maintain continuity and consistent implementation of care.',
        'Maintained accurate, confidential client records strictly in accordance with HIPAA and professional standards.',
      ],
    },
    ar: {
      role: 'أخصائية علاج سلوكي (Behavior Therapist)',
      org: 'Easterseals Southern California',
      location: 'أونتاريو، كاليفورنيا',
      dates: 'ديسمبر 2024 – يوليو 2025',
      tags: ['علاج سلوكي ABA', 'دعم صحي', 'رعاية العملاء'],
      bullets: [
        'تقديم جلسات علاج سلوكي فردية (1:1) لما يصل إلى 6 عملاء وفق أهداف الخطط العلاجية المعتمدة.',
        'جمع وتوثيق البيانات السلوكية بشكل منهجي عبر نظام CarePOV لمتابعة التقدم ودعم القرارات الإكلينيكية.',
        'التعاون مع الفرق متعددة التخصصات والأسر لضمان استمرارية واتساق تطبيق الاستراتيجيات العلاجية.',
        'الحفاظ على سجلات عملاء دقيقة وسرية وفقاً لمعايير HIPAA والمعايير المهنية.',
      ],
    },
  },
  {
    id: 'alp',
    tracks: ['aba', 'healthcare', 'customer-success'],
    en: {
      role: 'Behavior Therapist',
      org: 'Autism Learning Partners',
      location: 'Ontario, CA',
      dates: 'Aug 2023 – Sep 2024',
      tags: ['ABA Therapy', 'Clinical Data', 'HIPAA'],
      bullets: [
        'Provided one-on-one behavioral support to clients diagnosed with Autism Spectrum Disorder and developmental or behavioral needs.',
        'Collected, recorded, and summarized session data on target behaviors and skill acquisition using digital and manual tracking systems.',
        'Applied evidence-based ABA interventions to teach communication, social, academic, adaptive, and daily living skills.',
        'Followed HIPAA requirements, confidentiality standards, and the BACB Code of Ethics while completing ongoing crisis-management training.',
      ],
    },
    ar: {
      role: 'أخصائية علاج سلوكي (Behavior Therapist)',
      org: 'Autism Learning Partners',
      location: 'أونتاريو، كاليفورنيا',
      dates: 'أغسطس 2023 – سبتمبر 2024',
      tags: ['علاج سلوكي ABA', 'بيانات إكلينيكية', 'HIPAA'],
      bullets: [
        'تقديم دعم سلوكي فردي مباشر لعملاء مشخصين باضطراب طيف التوحد وتحديات نمائية أو سلوكية.',
        'تسجيل وتلخيص بيانات الجلسات حول السلوكيات المستهدفة واكتساب المهارات عبر أنظمة رقمية ويدوية.',
        'تطبيق تدخلات ABA المبنية على الأدلة لتعليم مهارات التواصل والمهارات الاجتماعية والأكاديمية والحياتية.',
        'الالتزام الكامل بمتطلبات HIPAA ومدونة أخلاقيات BACB مع تدريب مستمر في إدارة الأزمات.',
      ],
    },
  },
  {
    id: 'gallaudet',
    tracks: ['aba', 'healthcare', 'customer-success'],
    en: {
      role: 'Student Clinician (Audiology)',
      org: 'Gallaudet University',
      location: 'Washington, DC',
      dates: 'Jan 2022 – Dec 2022',
      tags: ['Audiology', 'Patient Orientation', 'ASL'],
      bullets: [
        'Supported licensed audiologists in patient-facing clinical care, therapeutic techniques, and audiological evaluations.',
        'Assisted with hearing-aid fittings, device orientation, and accessible patient education on care and daily use.',
        'Participated in patient history intake using EMR and clinical documentation systems while maintaining patient confidentiality.',
      ],
    },
    ar: {
      role: 'متدربة إكلينيكية في السمعيات (Student Clinician)',
      org: 'جامعة جالوديت — Gallaudet University',
      location: 'واشنطن العاصمة، الولايات المتحدة',
      dates: 'يناير 2022 – ديسمبر 2022',
      tags: ['السمعيات', 'توجيه المرضى', 'لغة الإشارة ASL'],
      bullets: [
        'مساندة أخصائيي السمعيات المرخصين في الرعاية الإكلينيكية والتقييمات السمعية المباشرة للمرضى.',
        'المساعدة في تركيب وضبط السماعات الطبية وتوعية المرضى بكيفية الاستخدام والعناية بطريقة ميسّرة.',
        'المشاركة في أخذ التاريخ المرضي للمراجعين باستخدام أنظمة السجلات الطبية الإلكترونية (EMR) مع الحفاظ التام على سرية البيانات.',
      ],
    },
  },
  {
    id: 'simply-dimply',
    tracks: ['customer-success'],
    en: {
      role: 'Toy Store Manager (Part-Time, 30 hrs/wk)',
      org: 'Simply Dimply — Fair Oaks Mall',
      location: 'Fairfax, VA',
      dates: 'Feb 2021 – Dec 2022',
      tags: ['Operations', 'Team Supervision', 'Client Resolution'],
      bullets: [
        'Managed daily store operations, customer service standards, sales activities, and employee shift coverage in a fast-paced retail setting.',
        'Supervised, trained, and coached team members on customer service procedures and daily operational responsibilities.',
        'Resolved customer questions, exchanges, and complaints using active listening, problem-solving, and calm de-escalation.',
        'Processed customer transactions and payments accurately while monitoring inventory and merchandise organization.',
      ],
    },
    ar: {
      role: 'مديرة متجر (دوام جزئي 30 ساعة/أسبوع)',
      org: 'Simply Dimply — Fair Oaks Mall',
      location: 'فيرفاكس، فيرجينيا',
      dates: 'فبراير 2021 – ديسمبر 2022',
      tags: ['إدارة العمليات', 'الإشراف على الفريق', 'خدمة العملاء'],
      bullets: [
        'إدارة العمليات اليومية للمتجر ومستوى خدمة العملاء والمبيعات وتغطية مناوبات الموظفين في بيئة سريعة الوتيرة.',
        'تدريب وتوجيه أعضاء الفريق وتوزيع المهام اليومية للحفاظ على جودة الخدمة.',
        'مساعدة العملاء في اختيار المنتجات ومعالجة الاستبدالات والشكاوى بأسلوب هادئ وفعّال لحل المشكلات.',
        'معالجة المدفوعات والمعاملات المالية بدقة مع متابعة المخزون وتنظيم المعروضات.',
      ],
    },
  },
  {
    id: 'uva-ta',
    tracks: ['aba', 'healthcare', 'customer-success'],
    en: {
      role: 'Teacher Assistant',
      org: 'University of Virginia',
      location: 'Charlottesville, VA',
      dates: 'May 2020 – Dec 2021',
      tags: ['Education', 'Individualized Support', '50+ Students'],
      bullets: [
        'Facilitated academic support sessions and provided individualized assistance tailored to diverse student learning needs.',
        'Collaborated with instructors to prepare lesson materials and coordinate classrooms of 50+ students.',
        'Monitored student progress and adapted explanations to strengthen comprehension and engagement.',
      ],
    },
    ar: {
      role: 'مساعدة تدريس (Teacher Assistant)',
      org: 'جامعة فيرجينيا — University of Virginia',
      location: 'شارلوتسفيل، فيرجينيا',
      dates: 'مايو 2020 – ديسمبر 2021',
      tags: ['التعليم', 'دعم فردي', 'أكثر من 50 طالباً'],
      bullets: [
        'تقديم جلسات دعم أكاديمي ومساعدة فردية مخصصة لتلبية احتياجات التعلم المختلفة للطلاب.',
        'التعاون مع المحاضرين في إعداد المواد الدراسية وتنظيم فصول تضم أكثر من 50 طالباً.',
        'متابعة تقدم الطلاب وتكييف أسلوب الشرح لتعزيز الفهم والتفاعل.',
      ],
    },
  },
  {
    id: 'pf-changs',
    tracks: ['customer-success'],
    en: {
      role: 'Customer Support Specialist',
      org: "P.F. Chang's",
      location: 'Fairfax, VA',
      dates: 'Oct 2017 – Oct 2019',
      tags: ['Multichannel Support', 'Online Orders', 'Payments'],
      bullets: [
        'Delivered responsive customer support across online and in-person channels, addressing inquiries and service requests.',
        'Managed reservations and online orders, coordinating closely with kitchen staff and managers for accuracy and safety.',
        'Resolved online customer complaints with empathy and professionalism while accurately processing online payments.',
      ],
    },
    ar: {
      role: 'أخصائية دعم العملاء (Customer Support Specialist)',
      org: "P.F. Chang's",
      location: 'فيرفاكس، فيرجينيا',
      dates: 'أكتوبر 2017 – أكتوبر 2019',
      tags: ['دعم متعدد القنوات', 'طلبات إلكترونية', 'المدفوعات'],
      bullets: [
        'تقديم دعم متكامل للعملاء عبر القنوات الإلكترونية والمباشرة والرد على الاستفسارات وطلبات الخدمة.',
        'إدارة الحجوزات والطلبات الإلكترونية والتنسيق الدقيق مع الإدارة وفريق المطبخ لضمان الجودة والسلامة.',
        'الرد الاحترافي على شكاوى العملاء عبر الإنترنت ومعالجة المدفوعات الإلكترونية بدقة عالية.',
      ],
    },
  },
];

const CREDENTIALS = [
  {
    pdf: 'assets/UVA_Bachelor_of_Science_in_Education.pdf',
    verifyUrl: 'https://registrar.virginia.edu/cecredential/validation',
    code: '22UF-WGMR-NSHX',
    en: {
      issuer: 'University of Virginia • CeDiploma',
      title: 'Bachelor of Science in Education',
      desc: 'Major in Speech-Language Pathology. Conferred December 17, 2021. Digitally certified via CeCredential Trust (Hague Apostille equivalent).',
      codeLabel: 'CeDiD Verification Code',
    },
    ar: {
      issuer: 'جامعة فيرجينيا (UVA) • شهادة إلكترونية موثقة',
      title: 'بكالوريوس العلوم في التربية',
      desc: 'تخصص أمراض النطق واللغة (Speech-Language Pathology). صادرة في 17 ديسمبر 2021 ومعتمدة رقمياً عبر CeCredential Trust.',
      codeLabel: 'كود التحقق الإلكتروني (CeDiD)',
    },
  },
  {
    pdf: 'assets/Red_Cross_Adult_and_Child_CPR_Certificate.pdf',
    verifyUrl: 'https://www.redcross.org/digitalcertificate',
    code: '01TEMIH',
    en: {
      issuer: 'American Red Cross Training Services',
      title: 'Adult and Child CPR Certificate',
      desc: 'Completed April 16, 2025 through Easterseals Southern California. Active and valid through April 16, 2027.',
      codeLabel: 'Red Cross Digital Certificate ID',
    },
    ar: {
      issuer: 'الصليب الأحمر الأمريكي (American Red Cross)',
      title: 'شهادة الإنعاش القلبي الرئوي للبالغين والأطفال',
      desc: 'أُنجزت في 16 أبريل 2025 عبر Easterseals Southern California، وسارية المفعول حتى 16 أبريل 2027.',
      codeLabel: 'رقم التحقق الرقمي للشهادة',
    },
  },
  {
    pdf: 'assets/MCN_Guided_Clinical_Observation_Hours.pdf',
    verifyUrl: null,
    code: '08:23:43 Hrs • ASHA #01107186',
    en: {
      issuer: 'Master Clinician Network (MCN)',
      title: 'Guided Clinical Observation Hours',
      desc: 'Approved guided observations across Speech (06:45:33), Language (00:50:02), and Swallowing (00:48:08) covering ASD, Voice, Cleft, and Adult Language disorders. Approved by Jane Hilton.',
      codeLabel: 'Approved Total & Supervisor ASHA #',
    },
    ar: {
      issuer: 'شبكة الأخصائيين الإكلينيكيين (Master Clinician Network)',
      title: 'ساعات الملاحظة الإكلينيكية الموجّهة',
      desc: 'ساعات معتمدة تشمل النطق (06:45:33)، واللغة (00:50:02)، والبلع (00:48:08) لحالات التوحد واضطرابات الصوت واللغة. معتمدة من Jane Hilton.',
      codeLabel: 'إجمالي الساعات المعتمدة ورقم ASHA',
    },
  },
];

const EDUCATION = [
  {
    en: {
      dates: 'Aug 2019 – Dec 2021',
      degree: 'Bachelor of Science in Education — Speech-Language Pathology',
      school: 'University of Virginia (UVA) — Charlottesville, VA',
      note: 'Completed 20 clinical hours in evaluation & treatment of speech disorders, guided MCN observations, and led an undergraduate research project in Acoustics.',
    },
    ar: {
      dates: 'أغسطس 2019 – ديسمبر 2021',
      degree: 'بكالوريوس العلوم في التربية — تخصص أمراض النطق واللغة',
      school: 'جامعة فيرجينيا (University of Virginia) — شارلوتسفيل، فيرجينيا',
      note: 'أتمت 20 ساعة إكلينيكية في تقييم وعلاج اضطرابات النطق، وساعات ملاحظة MCN، وقادت فريق مشروع بحثي في علم الصوتيات (Acoustics).',
    },
  },
  {
    en: {
      dates: 'May 2017 – May 2019',
      degree: 'Associate Degree in Psychology',
      school: 'Northern Virginia Community College (NOVA) — Virginia',
      note: "Graduated with Dean's List honors and received the Presidential Award for academic excellence.",
    },
    ar: {
      dates: 'مايو 2017 – مايو 2019',
      degree: 'درجة الدبلوم الجامعي (Associate Degree) في علم النفس',
      school: 'كلية مجتمع شمال فيرجينيا (NOVA) — فيرجينيا',
      note: 'تخرجت ضمن قائمة الشرف (Dean’s List) وحصلت على الجائزة الرئاسية للتفوق الأكاديمي.',
    },
  },
  {
    en: {
      dates: 'High School Diploma',
      degree: 'Secondary Education',
      school: 'Terra Sancta College — Amman, Jordan',
      note: 'Bilingual academic foundation in English and Arabic.',
    },
    ar: {
      dates: 'شهادة الثانوية العامة',
      degree: 'التعليم الثانوي',
      school: 'كلية تراسنطة (Terra Sancta College) — عمّان، الأردن',
      note: 'تأسيس أكاديمي ثنائي اللغة بالعربية والإنجليزية.',
    },
  },
];

const HONORS = {
  en: [
    '20 Clinical Hours in Evaluation & Treatment of Speech Disorders (2019)',
    "Dean's List — University of Virginia & Northern Virginia Community College",
    'Team Lead, Research Project in Acoustics — University of Virginia',
    'Michael White Scholarship Recipient',
    'Presidential Award — Northern Virginia Community College',
  ],
  ar: [
    'إتمام 20 ساعة إكلينيكية في تقييم وعلاج اضطرابات النطق (2019)',
    'قائمة العميد للشرف (Dean’s List) — جامعة فيرجينيا وكلية NOVA',
    'قائدة فريق المشروع البحثي في علم الصوتيات (Acoustics) — جامعة فيرجينيا',
    'الحصول على منحة Michael White الدراسية',
    'الجائزة الرئاسية للتفوق — كلية مجتمع شمال فيرجينيا (NOVA)',
  ],
};

const RESUME_CARDS = [
  {
    track: 'aba',
    file: 'assets/Nancy_Muqatash_CV_Behavioral_Therapy_ABA.pdf',
    en: {
      tag: 'Clinical & ABA',
      title: 'Behavioral Therapy & ABA CV',
      desc: 'Highlights RBT credentials, 1:1 ABA interventions at Easterseals & Autism Learning Partners, data collection, and crisis management.',
    },
    ar: {
      tag: 'إكلينيكي و ABA',
      title: 'سيرة العلاج السلوكي (ABA)',
      desc: 'تركز على اعتماد RBT، وجلسات ABA الفردية في Easterseals و Autism Learning Partners، وجمع البيانات السلوكية.',
    },
  },
  {
    track: 'healthcare',
    file: 'assets/Nancy_Muqatash_CV_Healthcare_Patient_Support_Remote.pdf',
    en: {
      tag: 'Remote / Hybrid Healthcare',
      title: 'Healthcare & Patient Support CV',
      desc: 'Tailored for patient support, care coordination, intake, audiology orientation, and HIPAA-compliant healthcare operations.',
    },
    ar: {
      tag: 'رعاية صحية عن بُعد / هجين',
      title: 'سيرة الرعاية الصحية ودعم المرضى',
      desc: 'مخصصة لأدوار دعم المرضى، وتنسيق الرعاية، واستقبال الحالات، وعمليات الرعاية الصحية المتوافقة مع HIPAA.',
    },
  },
  {
    track: 'customer-success',
    file: 'assets/Nancy_Muqatash_CV_Customer_Success_Remote.pdf',
    en: {
      tag: 'Remote Client Services',
      title: 'Customer Success & Support CV',
      desc: 'Showcases multichannel customer support, store management, complaint de-escalation, online order/payment handling, and client retention.',
    },
    ar: {
      tag: 'خدمات العملاء عن بُعد',
      title: 'سيرة نجاح ودعم العملاء',
      desc: 'تبرز الخبرة في دعم العملاء متعدد القنوات، وإدارة المتجر، ومعالجة الشكاوى والطلبات الإلكترونية والمدفوعات.',
    },
  },
];

/* ==========================================================================
   State & DOM Rendering
   ========================================================================== */
const state = {
  lang: localStorage.getItem('nancy_portfolio_lang') === 'ar' ? 'ar' : 'en',
  track: 'all',
};

function renderStaticTranslations() {
  const dict = UI_STRINGS[state.lang];
  document.documentElement.lang = state.lang;
  document.documentElement.dir = state.lang === 'ar' ? 'rtl' : 'ltr';
  document.title = dict.pageTitle;

  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const key = el.getAttribute('data-i18n');
    if (typeof dict[key] === 'string') {
      el.textContent = dict[key];
    }
  });

  const langBtn = document.getElementById('lang-toggle');
  const langLabel = document.getElementById('lang-toggle-label');
  if (langLabel && langBtn) {
    langLabel.textContent = state.lang === 'en' ? 'العربية' : 'English';
    langBtn.setAttribute(
      'aria-label',
      state.lang === 'en' ? 'Switch language to Arabic' : 'التبديل إلى اللغة الإنجليزية'
    );
  }
}

function renderActiveTrack() {
  const dict = UI_STRINGS[state.lang];
  const profile = TRACK_PROFILES[state.track];
  const localized = profile[state.lang];

  // Hero dynamic role, summary, and tailored CV button
  document.getElementById('dynamic-role').textContent = localized.role;
  document.getElementById('dynamic-summary').textContent = localized.summary;

  const heroCvBtn = document.getElementById('hero-cv-btn');
  const heroCvLabel = document.getElementById('hero-cv-label');
  heroCvBtn.setAttribute('href', profile.cvFile);
  heroCvLabel.textContent = localized.cvButton;

  // Update lens tab states
  document.querySelectorAll('.lens-tab').forEach((tab) => {
    const isActive = tab.dataset.track === state.track;
    tab.classList.toggle('is-active', isActive);
    tab.setAttribute('aria-selected', isActive ? 'true' : 'false');
  });

  // Skills section
  document.getElementById('skills-subtitle').textContent = localized.skillsSubtitle;
  document.getElementById('skills-group-heading').textContent = localized.skillsHeading;
  const skillsList = document.getElementById('skills-list');
  skillsList.innerHTML = profile.skills[state.lang]
    .map(
      (skill, idx) =>
        `<li class="skill-chip${idx < 4 ? ' is-highlighted' : ''}">${skill}</li>`
    )
    .join('');

  // Experience list filtered by track
  const filtered =
    state.track === 'all'
      ? EXPERIENCES
      : EXPERIENCES.filter((exp) => exp.tracks.includes(state.track));

  document.getElementById('exp-filter-indicator').textContent = dict.showingRoles(
    filtered.length,
    localized.label
  );

  const expContainer = document.getElementById('experience-list');
  expContainer.innerHTML = filtered
    .map((exp) => {
      const item = exp[state.lang];
      const tagsHtml = item.tags
        .map((tag) => `<span class="track-tag">${tag}</span>`)
        .join('');
      const bulletsHtml = item.bullets.map((b) => `<li>${b}</li>`).join('');
      return `
        <article class="exp-card">
          <div class="exp-top">
            <div>
              <h3 class="exp-role">${item.role}</h3>
              <p class="exp-org">${item.org}</p>
            </div>
            <div class="exp-meta">
              <span class="exp-dates">${item.dates}</span>
              <span class="exp-location">${item.location}</span>
            </div>
          </div>
          <div class="exp-tags">${tagsHtml}</div>
          <ul class="exp-bullets">${bulletsHtml}</ul>
        </article>
      `;
    })
    .join('');

  // Highlight matching CV card in resumes hub
  renderResumes();
}

function renderCredentials() {
  const dict = UI_STRINGS[state.lang];
  const grid = document.getElementById('credentials-grid');
  grid.innerHTML = CREDENTIALS.map((cred) => {
    const item = cred[state.lang];
    const verifyBtn = cred.verifyUrl
      ? `<a href="${cred.verifyUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-secondary btn-sm">${dict.verifyOfficial}</a>`
      : '';
    return `
      <article class="cred-card">
        <div>
          <div class="cred-issuer">${item.issuer}</div>
          <h3 class="cred-title">${item.title}</h3>
          <p class="cred-desc">${item.desc}</p>
          <div class="cred-code-box">
            <strong>${item.codeLabel}</strong>
            <span dir="ltr">${cred.code}</span>
          </div>
        </div>
        <div class="cred-actions">
          <a href="${cred.pdf}" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-sm">
            ${dict.viewPdf}
          </a>
          ${verifyBtn}
        </div>
      </article>
    `;
  }).join('');
}

function renderEducationAndHonors() {
  const eduContainer = document.getElementById('education-list');
  eduContainer.innerHTML = EDUCATION.map((edu) => {
    const item = edu[state.lang];
    return `
      <article class="edu-card">
        <span class="edu-dates">${item.dates}</span>
        <h3 class="edu-degree">${item.degree}</h3>
        <p class="edu-school">${item.school}</p>
        <p class="edu-note">${item.note}</p>
      </article>
    `;
  }).join('');

  const honorsList = document.getElementById('honors-list');
  honorsList.innerHTML = HONORS[state.lang]
    .map(
      (honor) => `
        <li class="honor-item">
          <span class="honor-dot" aria-hidden="true"></span>
          <span>${honor}</span>
        </li>
      `
    )
    .join('');
}

function renderResumes() {
  const dict = UI_STRINGS[state.lang];
  const grid = document.getElementById('resumes-grid');
  grid.innerHTML = RESUME_CARDS.map((card) => {
    const item = card[state.lang];
    const isRecommended = state.track === card.track;
    return `
      <article class="resume-card${isRecommended ? ' is-recommended' : ''}">
        <div>
          <span class="resume-tag">${item.tag}</span>
          <h3 class="resume-title">${item.title}</h3>
          <p class="resume-desc">${item.desc}</p>
        </div>
        <div>
          <a href="${card.file}" target="_blank" rel="noopener noreferrer" class="btn ${
      isRecommended ? 'btn-primary' : 'btn-secondary'
    } btn-sm">
            <svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true">
              <path d="M12 3v12m0 0l-4-4m4 4l4-4M4 17v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2" stroke-linecap="round" stroke-linejoin="round" />
            </svg>
            <span>${dict.downloadPdf}</span>
          </a>
        </div>
      </article>
    `;
  }).join('');
}

function renderAll() {
  renderStaticTranslations();
  renderActiveTrack();
  renderCredentials();
  renderEducationAndHonors();
}

/* ==========================================================================
   Event Listeners
   ========================================================================== */
document.addEventListener('DOMContentLoaded', () => {
  renderAll();

  // Language switcher
  const langToggle = document.getElementById('lang-toggle');
  langToggle.addEventListener('click', () => {
    state.lang = state.lang === 'en' ? 'ar' : 'en';
    localStorage.setItem('nancy_portfolio_lang', state.lang);
    renderAll();
  });

  // Career lens tabs
  document.querySelectorAll('.lens-tab').forEach((tab) => {
    tab.addEventListener('click', () => {
      state.track = tab.dataset.track;
      renderActiveTrack();
    });
  });

  // Mobile menu drawer
  const menuToggle = document.getElementById('menu-toggle');
  const mobileDrawer = document.getElementById('mobile-drawer');
  menuToggle.addEventListener('click', () => {
    const isOpen = !mobileDrawer.hidden;
    mobileDrawer.hidden = isOpen;
    menuToggle.setAttribute('aria-expanded', String(!isOpen));
  });

  mobileDrawer.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      mobileDrawer.hidden = true;
      menuToggle.setAttribute('aria-expanded', 'false');
    });
  });

  // Copy email button
  const copyBtn = document.getElementById('copy-email-btn');
  const copyLabel = document.getElementById('copy-email-label');
  let copyTimer = null;

  copyBtn.addEventListener('click', async () => {
    const email = copyBtn.dataset.email;
    try {
      await navigator.clipboard.writeText(email);
    } catch {
      const input = document.createElement('input');
      input.value = email;
      document.body.appendChild(input);
      input.select();
      document.execCommand('copy');
      document.body.removeChild(input);
    }

    copyLabel.textContent = UI_STRINGS[state.lang].copiedEmail;
    clearTimeout(copyTimer);
    copyTimer = setTimeout(() => {
      copyLabel.textContent = UI_STRINGS[state.lang].copyEmail;
    }, 2200);
  });
});
