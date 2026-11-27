export const SUPPORTED_LANGUAGES = [
  { code: "en", label: "English", nativeLabel: "English" },
  { code: "hi", label: "Hindi", nativeLabel: "हिन्दी" },
  { code: "mr", label: "Marathi", nativeLabel: "मराठी" },
];

export const TRANSLATIONS = {
  en: {
    brandName: "JanSahayak",
    brandTagline: "Voice-First Citizen Services Assistant",
    nav: {
      dashboard: "Dashboard",
      services: "Services",
      privacy: "Privacy & Consent",
      languageLabel: "Language",
    },
    status: {
      backendChecking: "Checking API status…",
      backendConnected: "Platform Ready",
      backendOffline: "Backend Unreachable",
    },
    hero: {
      badge: "Foundation Phase • Multilingual Citizen Assistant",
      title: "Public services, guided simply by voice in your language.",
      description:
        "JanSahayak is a personal, voice-first government services assistant designed for Indian citizens. Ask questions, prepare applications, track benefits, and verify records clearly without navigating complex portals.",
      voiceTitle: "Voice Interaction Console",
      voiceStatusBadge: "Voice services are being configured",
      voiceButtonLabel: "Voice Services Configuring",
      voiceHint:
        "Automatic Speech Recognition (ASR), Text-to-Speech (TTS), and conversational AI workflows are currently being provisioned for English, Hindi, and Marathi.",
      voiceNote:
        "No audio is recorded or transmitted in this foundation release.",
    },
    services: {
      sectionTitle: "Planned Citizen Service Modules",
      sectionSubtitle:
        "Select any module below to preview its planned scope. Interactive workflows are being built in upcoming phases.",
      placeholderBadge: "Planned Module",
      openPlaceholder: "View module scope",
      loading: "Loading service modules from the JanSahayak API…",
      errorTitle: "Unable to load service modules from the backend API",
      retry: "Retry connection",
      items: {},
    },
    activity: {
      sectionTitle: "Recent Activity",
      sectionSubtitle: "Your guided workflow sessions and reminders will appear here.",
      emptyTitle: "No recent sessions yet",
      emptyDescription:
        "Once voice-guided workflows are enabled, your non-sensitive session progress and service checklists will be listed here for quick continuation.",
    },
    privacy: {
      sectionTitle: "Privacy & Citizen Consent",
      sectionSubtitle:
        "Built on data minimization, explicit consent, and transparent citizen control.",
      readMore: "Read full privacy principles",
      points: [
        {
          title: "No sensitive identity storage",
          description:
            "This foundation platform does not collect or store Aadhaar numbers, PAN, bank details, or personal identity records.",
        },
        {
          title: "Consent-first workflows",
          description:
            "Every future document check or service workflow will ask for clear citizen consent before accessing or sharing any record.",
        },
        {
          title: "Transparent session records",
          description:
            "Only non-sensitive language preferences and workflow states are modeled to support resumable assistance.",
        },
      ],
    },
    detail: {
      backToDashboard: "Back to Dashboard",
      foundationNoticeTitle: "Foundation Placeholder Module",
      foundationNoticeBody:
        "This module is currently a navigation placeholder. Government integrations, form submissions, and voice dialogues are not active yet.",
      plannedCapabilities: "Planned Capabilities",
      supportedLanguages: "Supported Languages",
      category: "Domain",
      status: "Phase Status",
      notFoundTitle: "Service module not found",
      notFoundBody:
        "The requested JanSahayak service module could not be found.",
    },
    footer: {
      note: "JanSahayak Foundation • Open, accessible, citizen-centric architecture",
      privacyLink: "Privacy & Consent",
    },
  },
  hi: {
    brandName: "जनसहायक",
    brandTagline: "आवाज़-आधारित नागरिक सेवा सहायक",
    nav: {
      dashboard: "डैशबोर्ड",
      services: "सेवाएँ",
      privacy: "गोपनीयता और सहमति",
      languageLabel: "भाषा",
    },
    status: {
      backendChecking: "एपीआई स्थिति की जाँच हो रही है…",
      backendConnected: "प्लेटफ़ॉर्म तैयार",
      backendOffline: "बैकएंड अनुपलब्ध",
    },
    hero: {
      badge: "फ़ाउंडेशन चरण • बहुभाषी नागरिक सहायक",
      title: "आपकी अपनी भाषा में, आवाज़ के माध्यम से सरल सरकारी सेवा मार्गदर्शन।",
      description:
        "जनसहायक भारतीय नागरिकों के लिए बनाया गया एक व्यक्तिगत, आवाज़-आधारित सरकारी सेवा सहायक है। जटिल पोर्टल के बिना आवेदन तैयार करें, लाभ ट्रैक करें और रिकॉर्ड सत्यापित करें।",
      voiceTitle: "वॉइस इंटरैक्शन कंसोल",
      voiceStatusBadge: "वॉइस सेवाएँ कॉन्फ़िगर की जा रही हैं",
      voiceButtonLabel: "वॉइस सेवाएँ कॉन्फ़िगर हो रही हैं",
      voiceHint:
        "अंग्रेज़ी, हिन्दी और मराठी के लिए स्पीच रिकग्निशन (ASR), टेक्स्ट-टू-स्पीच (TTS) और संवादात्मक AI सेवाएँ अभी सेट की जा रही हैं।",
      voiceNote:
        "इस फ़ाउंडेशन संस्करण में कोई भी ऑडियो रिकॉर्ड या प्रेषित नहीं किया जाता है।",
    },
    services: {
      sectionTitle: "नियोजित नागरिक सेवा मॉड्यूल",
      sectionSubtitle:
        "किसी भी मॉड्यूल की नियोजित रूपरेखा देखने के लिए उसे चुनें। इंटरैक्टिव कार्यप्रवाह आगामी चरणों में जोड़े जाएंगे।",
      placeholderBadge: "नियोजित मॉड्यूल",
      openPlaceholder: "मॉड्यूल विवरण देखें",
      loading: "जनसहायक API से सेवा मॉड्यूल लोड हो रहे हैं…",
      errorTitle: "बैकएंड API से सेवा मॉड्यूल लोड नहीं हो सके",
      retry: "पुनः प्रयास करें",
      items: {
        "government-application-assistant": {
          name: "सरकारी आवेदन सहायक",
          category: "आवेदन और फ़ॉर्म",
          summary:
            "सरल भाषा में नागरिक सरकारी आवेदन तैयार करने और जाँचने के लिए आवाज़-आधारित मार्गदर्शन।",
        },
        "civic-grievance-assistant": {
          name: "नागरिक शिकायत सहायक",
          category: "शिकायत निवारण",
          summary:
            "नगरपालिका, उपयोगिता और जन सेवाओं से जुड़ी शिकायतों को लिखने और सही विभाग तक पहुँचाने में सहायता।",
        },
        "record-and-transaction-verification": {
          name: "रिकॉर्ड और लेन-देन सत्यापन",
          category: "सत्यापन और रसीदें",
          summary:
            "आधिकारिक स्थिति, रसीदों और सार्वजनिक रिकॉर्ड की पावती को स्पष्ट रूप से सत्यापित करें।",
        },
        "scheme-discovery-and-registration": {
          name: "योजना खोज और पंजीकरण",
          category: "कल्याण एवं योजनाएँ",
          summary:
            "अपने परिवार के लिए उपयुक्त केंद्र और राज्य कल्याणकारी योजनाएँ खोजें और पंजीकरण की तैयारी करें।",
        },
        "identity-and-document-manager": {
          name: "पहचान और दस्तावेज़ प्रबंधक",
          category: "दस्तावेज़ और सहमति",
          summary:
            "दस्तावेज़ चेकलिस्ट व्यवस्थित करें और सहमति-आधारित दस्तावेज़ साझाकरण प्रक्रिया सुरक्षित रूप से प्रबंधित करें।",
        },
        "government-obligations-and-benefits-tracker": {
          name: "सरकारी दायित्व और लाभ ट्रैकर",
          category: "समय-सीमा और लाभ",
          summary:
            "आगामी नवीनीकरण, वैधानिक तिथियाँ और नियमित सरकारी लाभ भुगतान एक ही स्थान पर ट्रैक करें।",
        },
      },
    },
    activity: {
      sectionTitle: "हाल की गतिविधि",
      sectionSubtitle: "आपके मार्गदर्शित कार्यप्रवाह सत्र और अनुस्मारक यहाँ दिखाई देंगे।",
      emptyTitle: "अभी तक कोई हालिया सत्र नहीं है",
      emptyDescription:
        "वॉइस-आधारित कार्यप्रवाह सक्रिय होने के बाद, आपकी गैर-संवेदनशील सत्र प्रगति और सेवा चेकलिस्ट यहाँ दिखाई देंगी।",
    },
    privacy: {
      sectionTitle: "गोपनीयता और नागरिक सहमति",
      sectionSubtitle:
        "न्यूनतम डेटा संग्रह, स्पष्ट सहमति और पारदर्शी नागरिक नियंत्रण पर आधारित।",
      readMore: "गोपनीयता सिद्धांत पढ़ें",
      points: [
        {
          title: "संवेदनशील पहचान जानकारी का संग्रह नहीं",
          description:
            "यह फ़ाउंडेशन प्लेटफ़ॉर्म आधार नंबर, पैन, बैंक विवरण या व्यक्तिगत पहचान रिकॉर्ड संग्रहीत नहीं करता है।",
        },
        {
          title: "सहमति-प्रथम कार्यप्रवाह",
          description:
            "भविष्य में हर दस्तावेज़ जाँच या सेवा प्रक्रिया से पहले स्पष्ट नागरिक सहमति ली जाएगी।",
        },
        {
          title: "पारदर्शी सत्र रिकॉर्ड",
          description:
            "सहायता को जारी रखने के लिए केवल गैर-संवेदनशील भाषा प्राथमिकता और सत्र स्थिति सहेजी जाती है।",
        },
      ],
    },
    detail: {
      backToDashboard: "डैशबोर्ड पर वापस जाएँ",
      foundationNoticeTitle: "फ़ाउंडेशन प्लेसहोल्डर मॉड्यूल",
      foundationNoticeBody:
        "यह मॉड्यूल वर्तमान में केवल नेविगेशन प्लेसहोल्डर है। सरकारी एकीकरण, फ़ॉर्म जमा करना और वॉइस संवाद अभी सक्रिय नहीं हैं।",
      plannedCapabilities: "नियोजित क्षमताएँ",
      supportedLanguages: "समर्थित भाषाएँ",
      category: "श्रेणी",
      status: "चरण स्थिति",
      notFoundTitle: "सेवा मॉड्यूल नहीं मिला",
      notFoundBody: "अनुरोधित जनसहायक सेवा मॉड्यूल उपलब्ध नहीं है।",
    },
    footer: {
      note: "जनसहायक फ़ाउंडेशन • सुलभ, पारदर्शी और नागरिक-केंद्रित वास्तुकला",
      privacyLink: "गोपनीयता और सहमति",
    },
  },
  mr: {
    brandName: "जनसहायक",
    brandTagline: "आवाज-आधारित नागरिक सेवा सहाय्यक",
    nav: {
      dashboard: "डॅशबोर्ड",
      services: "सेवा",
      privacy: "गोपनीयता आणि संमती",
      languageLabel: "भाषा",
    },
    status: {
      backendChecking: "API स्थिती तपासत आहे…",
      backendConnected: "प्लॅटफॉर्म सज्ज",
      backendOffline: "बॅकएंड उपलब्ध नाही",
    },
    hero: {
      badge: "फाउंडेशन टप्पा • बहुभाषिक नागरिक सहाय्यक",
      title: "तुमच्या भाषेत, आवाजाद्वारे सोपे सरकारी सेवा मार्गदर्शन.",
      description:
        "जनसहायक हा भारतीय नागरिकांसाठी तयार केलेला वैयक्तिक, आवाज-आधारित सरकारी सेवा सहाय्यक आहे. गुंतागुंतीच्या पोर्टलशिवाय अर्ज तयार करा, लाभ तपासा आणि नोंदी पडताळा.",
      voiceTitle: "व्हॉइस संवाद कन्सोल",
      voiceStatusBadge: "व्हॉइस सेवा कॉन्फिगर केल्या जात आहेत",
      voiceButtonLabel: "व्हॉइस सेवा कॉन्फिगर होत आहेत",
      voiceHint:
        "इंग्रजी, हिंदी आणि मराठीसाठी स्पीच रिकग्निशन (ASR), टेक्स्ट-टू-स्पीच (TTS) आणि संवादात्मक AI सेवा सध्या सज्ज केल्या जात आहेत.",
      voiceNote:
        "या फाउंडेशन आवृत्तीत कोणताही ऑडिओ रेकॉर्ड किंवा पाठवला जात नाही.",
    },
    services: {
      sectionTitle: "नियोजित नागरिक सेवा विभाग",
      sectionSubtitle:
        "नियोजित व्याप्ती पाहण्यासाठी खालीलपैकी कोणताही विभाग निवडा. संवादात्मक कार्यप्रवाह पुढील टप्प्यांत कार्यान्वित केले जातील.",
      placeholderBadge: "नियोजित विभाग",
      openPlaceholder: "विभाग माहिती पहा",
      loading: "जनसहायक API मधून सेवा विभाग लोड होत आहेत…",
      errorTitle: "बॅकएंड API मधून सेवा विभाग लोड करता आले नाहीत",
      retry: "पुन्हा प्रयत्न करा",
      items: {
        "government-application-assistant": {
          name: "सरकारी अर्ज सहाय्यक",
          category: "अर्ज आणि फॉर्म",
          summary:
            "सोप्या भाषेत सरकारी अर्ज तयार करण्यासाठी आणि तपासण्यासाठी आवाज-आधारित मार्गदर्शन.",
        },
        "civic-grievance-assistant": {
          name: "नागरी तक्रार सहाय्यक",
          category: "तक्रार निवारण",
          summary:
            "महापालिका, उपयुक्तता आणि सार्वजनिक सेवांशी संबंधित तक्रारी मांडण्यासाठी व विभागापर्यंत पोहोचवण्यासाठी सहाय्य.",
        },
        "record-and-transaction-verification": {
          name: "नोंद आणि व्यवहार पडताळणी",
          category: "पडताळणी आणि पावत्या",
          summary:
            "अधिकृत स्थिती, पावत्या आणि सार्वजनिक नोंदींची पोचपावती स्पष्टपणे पडताळून पहा.",
        },
        "scheme-discovery-and-registration": {
          name: "योजना शोध आणि नोंदणी",
          category: "कल्याणकारी योजना",
          summary:
            "तुमच्या कुटुंबासाठी योग्य केंद्र व राज्य कल्याणकारी योजना शोधा आणि नोंदणीची तयारी करा.",
        },
        "identity-and-document-manager": {
          name: "ओळख आणि दस्तऐवज व्यवस्थापक",
          category: "दस्तऐवज आणि संमती",
          summary:
            "सेवानिहाय कागदपत्रांची यादी व्यवस्थित ठेवा आणि संमती-आधारित पडताळणी सुरक्षितपणे व्यवस्थापित करा.",
        },
        "government-obligations-and-benefits-tracker": {
          name: "सरकारी दायित्व आणि लाभ ट्रॅकर",
          category: "मुदत आणि लाभ",
          summary:
            "आगामी नूतनीकरणे, वैधानिक मुदती आणि नियमित सरकारी लाभ वितरण एकाच ठिकाणी ट्रॅक करा.",
        },
      },
    },
    activity: {
      sectionTitle: "अलीकडील घडामोडी",
      sectionSubtitle: "तुमचे मार्गदर्शित कार्यप्रवाह सत्रे आणि स्मरणपत्रे येथे दिसतील.",
      emptyTitle: "अद्याप कोणतेही अलीकडील सत्र नाही",
      emptyDescription:
        "व्हॉइस कार्यप्रवाह सुरू झाल्यानंतर, तुमची असंवेदनशील सत्र प्रगती आणि सेवा चेकलिस्ट येथे दिसतील.",
    },
    privacy: {
      sectionTitle: "गोपनीयता आणि नागरिक संमती",
      sectionSubtitle:
        "किमान डेटा संकलन, स्पष्ट संमती आणि पारदर्शक नागरिक नियंत्रणावर आधारित.",
      readMore: "संपूर्ण गोपनीयता तत्त्वे पहा",
      points: [
        {
          title: "संवेदनशील ओळख माहितीचा साठा नाही",
          description:
            "हा फाउंडेशन प्लॅटफॉर्म आधार क्रमांक, पॅन, बँक तपशील किंवा वैयक्तिक ओळख नोंदी संकलित करत नाही.",
        },
        {
          title: "संमती-प्रथम कार्यप्रवाह",
          description:
            "भविष्यातील प्रत्येक कागदपत्र तपासणी किंवा सेवा प्रक्रियेपूर्वी नागरिकाची स्पष्ट संमती घेतली जाईल.",
        },
        {
          title: "पारदर्शक सत्र नोंदी",
          description:
            "मदत पुढे सुरू ठेवण्यासाठी केवळ असंवेदनशील भाषा प्राधान्ये आणि कार्यप्रवाह स्थिती नोंदवली जाते.",
        },
      ],
    },
    detail: {
      backToDashboard: "डॅशबोर्डवर परत जा",
      foundationNoticeTitle: "फाउंडेशन प्लेसहोल्डर विभाग",
      foundationNoticeBody:
        "हा विभाग सध्या केवळ नेव्हिगेशन प्लेसहोल्डर आहे. सरकारी एकत्रीकरण, अर्ज सादरीकरण आणि व्हॉइस संवाद अद्याप सक्रिय नाहीत.",
      plannedCapabilities: "नियोजित क्षमता",
      supportedLanguages: "समर्थित भाषा",
      category: "विभाग क्षेत्र",
      status: "टप्पा स्थिती",
      notFoundTitle: "सेवा विभाग सापडला नाही",
      notFoundBody: "विनंती केलेला जनसहायक सेवा विभाग उपलब्ध नाही.",
    },
    footer: {
      note: "जनसहायक फाउंडेशन • सुलभ, पारदर्शक आणि नागरिक-केंद्रित रचना",
      privacyLink: "गोपनीयता आणि संमती",
    },
  },
};
