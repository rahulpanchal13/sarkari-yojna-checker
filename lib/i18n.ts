import {
  Lang,
  Occupation,
  SchemeCategory,
  SocialCategory,
  StateCode,
  Gender,
} from "./types";

export const UI_TEXT: Record<
  Lang,
  {
    brandName: string;
    brandTagline: string;
    heroBadge: string;
    heroTitle: string;
    heroSubtitle: string;
    statSchemes: string;
    statLanguages: string;
    statFree: string;
    calculatorTitle: string;
    calculatorSubtitle: string;
    ageLabel: string;
    ageUnit: string;
    incomeLabel: string;
    incomeHelper: string;
    categoryLabel: string;
    genderLabel: string;
    stateLabel: string;
    occupationLabel: string;
    bplLabel: string;
    divyangLabel: string;
    checkBtn: string;
    resetBtn: string;
    resultsTitle: string;
    allSchemesTitle: string;
    eligibleCount: string;
    savedTab: string;
    closingSoonTab: string;
    allTab: string;
    docGuideTab: string;
    eligibleBadge: string;
    partialBadge: string;
    centralGovt: string;
    stateGovt: string;
    benefitLabel: string;
    lastDateLabel: string;
    docsRequiredLabel: string;
    docsReadyProgress: string;
    whereToApplyLabel: string;
    offlineCenterLabel: string;
    howToApplyLabel: string;
    eligibilityNoteLabel: string;
    applyOnlineBtn: string;
    saveScheme: string;
    savedScheme: string;
    showDetails: string;
    hideDetails: string;
    whereToGetDoc: string;
    urgentAlertTitle: string;
    urgentAlertSubtitle: string;
    masterDocsTitle: string;
    masterDocsSubtitle: string;
    noResultsTitle: string;
    noResultsDesc: string;
    searchPlaceholder: string;
    faqTitle: string;
    faqs: { q: string; a: string }[];
    disclaimer: string;
    madeForIndia: string;
    certGuideTitle: string;
    certGuideSubtitle: string;
    certGuideSearchPlaceholder: string;
    certGuideOfficeLabel: string;
    certGuideCategories: {
      all: string;
      certificates: string;
      ration_id: string;
      welfare_cards: string;
    };
    incomePresets: { label: string; value: number }[];
    categories: Record<SchemeCategory | "all", string>;
    socialCategories: Record<SocialCategory, string>;
    genders: Record<Gender, string>;
    states: Record<StateCode, string>;
    occupations: Record<Occupation, string>;
    deadlineTypes: Record<"urgent" | "soon" | "ongoing", string>;
  }
> = {
  gu: {
    brandName: "સરકારી યોજના ચેકર",
    brandTagline: "પાત્રતા, ડોક્યુમેન્ટ લિસ્ટ અને છેલ્લી તારીખ એક જ જગ્યાએ",
    heroBadge: "ગુજરાત અને ભારત સરકારની યોજનાઓ • 2026-27",
    heroTitle: "તમને કઈ સરકારી યોજનાનો લાભ મળશે? ૧ મિનિટમાં ચેક કરો",
    heroSubtitle:
      "તમારી ઉંમર, આવક, કેટેગરી અને વ્યવસાય નાખો — તરત જાણો તમને લાગુ પડતી યોજનાઓ, જરૂરી ડોક્યુમેન્ટનું ચેકલિસ્ટ અને ફોર્મ ક્યાં ભરાય તેની સંપૂર્ણ માહિતી.",
    statSchemes: "૧૬+ મુખ્ય યોજનાઓ",
    statLanguages: "ગુજરાતી • हिन्दी • English",
    statFree: "૧૦૦% મફત અને સરળ",
    calculatorTitle: "પાત્રતા કેલ્ક્યુલેટર (Eligibility Checker)",
    calculatorSubtitle: "તમારી માહિતી ભરો એટલે લાગુ પડતી યોજનાઓ તરત દેખાશે",
    ageLabel: "તમારી ઉંમર (Age)",
    ageUnit: "વર્ષ",
    incomeLabel: "કુટુંબની વાર્ષિક આવક (Annual Income)",
    incomeHelper: "આવકના દાખલા મુજબ વાર્ષિક આવક પસંદ કરો",
    categoryLabel: "કેટેગરી (Category)",
    genderLabel: "લિંગ (Gender)",
    stateLabel: "રાજ્ય (State)",
    occupationLabel: "વ્યવસાય / સ્થિતિ (Occupation)",
    bplLabel: "BPL / અંત્યોદય રેશન કાર્ડ ધરાવો છો?",
    divyangLabel: "દિવ્યાંગ (40%+ અપંગતા) પ્રમાણપત્ર છે?",
    checkBtn: "મારી યોજનાઓ બતાવો",
    resetBtn: "રીસેટ કરો",
    resultsTitle: "તમને લાગુ પડતી યોજનાઓ",
    allSchemesTitle: "બધી સરકારી યોજનાઓ",
    eligibleCount: "યોજનાઓમાં તમે પાત્ર છો",
    savedTab: "સેવ કરેલી",
    closingSoonTab: "છેલ્લી તારીખ નજીક",
    allTab: "બધી યોજનાઓ",
    docGuideTab: "દાખલા અને ડોક્યુમેન્ટ",
    eligibleBadge: "તમે પાત્ર છો",
    partialBadge: "શરતો લાગુ",
    centralGovt: "કેન્દ્ર સરકાર",
    stateGovt: "રાજ્ય સરકાર",
    benefitLabel: "મળતો લાભ / સહાય",
    lastDateLabel: "છેલ્લી તારીખ",
    docsRequiredLabel: "જરૂરી ડોક્યુમેન્ટ્સ (ટિક કરો)",
    docsReadyProgress: "ડોક્યુમેન્ટ તૈયાર",
    whereToApplyLabel: "ફોર્મ ક્યાં ભરાય? (ઓનલાઈન પોર્ટલ)",
    offlineCenterLabel: "ઓફલાઈન સહાય કેન્દ્ર",
    howToApplyLabel: "અરજી કરવાની રીત (Steps)",
    eligibilityNoteLabel: "ખાસ શરતો",
    applyOnlineBtn: "સત્તાવાર પોર્ટલ ખોલો",
    saveScheme: "સેવ કરો",
    savedScheme: "સેવ થયેલ",
    showDetails: "ડોક્યુમેન્ટ અને ફોર્મની રીત જુઓ",
    hideDetails: "વિગત બંધ કરો",
    whereToGetDoc: "ક્યાંથી મળશે:",
    urgentAlertTitle: "અરજીની છેલ્લી તારીખ નજીક છે!",
    urgentAlertSubtitle:
      "આ યોજનાઓના ફોર્મ ભરવાની સમયમર્યાદા પૂરી થવા આવી છે — સમયસર અરજી કરો.",
    masterDocsTitle: "માસ્ટર ડોક્યુમેન્ટ ચેકલિસ્ટ",
    masterDocsSubtitle:
      "તમારી પાસે કયા ડોક્યુમેન્ટ તૈયાર છે તે અહીં ટિક કરો — બધી યોજનાઓમાં આપમેળે અપડેટ થશે.",
    noResultsTitle: "તમારી પસંદ મુજબ કોઈ યોજના મળી નથી",
    noResultsDesc:
      "ફિલ્ટર બદલીને ફરી પ્રયાસ કરો અથવા 'બધી યોજનાઓ' ટેબ પર ક્લિક કરો.",
    searchPlaceholder: "યોજના શોધો (દા.ત. Khedut, Scholarship, Awas, Mudra)...",
    faqTitle: "વારંવાર પૂછાતા પ્રશ્નો (FAQ)",
    faqs: [
      {
        q: "સરકારી યોજનાનું ફોર્મ ક્યાં અને કેવી રીતે ભરવું?",
        a: "દરેક યોજનાના કાર્ડમાં 'સત્તાવાર પોર્ટલ' ની લિંક અને ઓફલાઈન કેન્દ્ર (જેમ કે CSC, જન સેવા કેન્દ્ર, ગ્રામ પંચાયત કે બેંક) આપેલું છે. તમે જાતે ઓનલાઈન અથવા નજીકના VCE/CSC સેન્ટર પરથી ફોર્મ ભરાવી શકો છો.",
      },
      {
        q: "આવકનો દાખલો અને જાતિનો દાખલો ક્યાંથી કઢાવવો?",
        a: "ગુજરાતમાં તમે Digital Gujarat પોર્ટલ (digitalgujarat.gov.in) પરથી અથવા નજીકના મામલતદાર કચેરી / તાલુકા પંચાયત / જન સેવા કેન્દ્ર (e-Dhara / e-Gram) પરથી આવક અને જાતિનો દાખલો કઢાવી શકો છો.",
      },
      {
        q: "શું અહીં બતાવેલ ડોક્યુમેન્ટ ટિક લિસ્ટ સેવ રહે છે?",
        a: "હા, તમે જે ડોક્યુમેન્ટ ટિક કરશો તે તમારા ફોન/બ્રાઉઝરમાં સુરક્ષિત રીતે સેવ રહેશે, જેથી ફરી મુલાકાત લો ત્યારે તમારે ફરીથી ટિક ન કરવું પડે.",
      },
    ],
    disclaimer:
      "નોંધ: આ પોર્ટલ નાગરિકોની સરળતા અને માર્ગદર્શન માટે બનાવવામાં આવ્યું છે. અરજી કરતા પહેલાં હંમેશા સત્તાવાર સરકારી પોર્ટલ પર અદ્યતન નિયમો અને છેલ્લી તારીખની ખાતરી અવશ્ય કરવી.",
    madeForIndia: "ભારતના નાગરિકો માટે સરળ અને મફત યોજના માર્ગદર્શિકા",
    certGuideTitle: "વિવિધ સરકારી યોજનાઓ અને દાખલાઓ માટે જરૂરી આધાર-પુરાવાની યાદી",
    certGuideSubtitle:
      "નોન-ક્રીમીલેયર, જાતિ, આવક, ડોમિસાઈલ, રેશનકાર્ડ, આધારકાર્ડ, માં અમૃતમ્, વયવંદના અને અન્નપૂર્ણા યોજના માટે કયા ડોક્યુમેન્ટ જોઈએ તે અહીં જુઓ.",
    certGuideSearchPlaceholder: "દાખલો કે યોજના શોધો (દા.ત. આવક, જાતિ, રેશનકાર્ડ)...",
    certGuideOfficeLabel: "ક્યાં જવાનું રહેશે:",
    certGuideCategories: {
      all: "બધા (૧૬)",
      certificates: "દાખલાઓ (૭)",
      ration_id: "રેશનકાર્ડ / આધાર (૪)",
      welfare_cards: "સહાય અને કાર્ડ (૫)",
    },
    incomePresets: [
      { label: "₹1.5 લાખથી ઓછી", value: 120000 },
      { label: "₹2.5 લાખથી ઓછી", value: 240000 },
      { label: "₹5 લાખથી ઓછી", value: 450000 },
      { label: "₹8 લાખથી ઓછી", value: 750000 },
      { label: "₹8 લાખથી વધુ", value: 1000000 },
    ],
    categories: {
      all: "બધી શ્રેણી",
      scholarship: "શિષ્યવૃત્તિ (Scholarship)",
      farmer: "ખેડૂત સહાય (Khedut)",
      housing: "આવાસ યોજના (Awas)",
      msme: "ધંધો / MSME લોન",
      senior: "વરિષ્ઠ નાગરિક",
      women_health: "મહિલા અને આરોગ્ય",
    },
    socialCategories: {
      all: "કોઈ પણ",
      general: "General (સામાન્ય)",
      obc: "OBC / SEBC (બક્ષીપંચ)",
      sc: "SC (અનુસૂચિત જાતિ)",
      st: "ST (અનુસૂચિત જનજાતિ)",
      ews: "EWS (આર્થિક પછાત)",
    },
    genders: {
      all: "બધા",
      male: "પુરુષ (Male)",
      female: "મહિલા (Female)",
      other: "અન્ય (Other)",
    },
    states: {
      ALL: "આખું ભારત (Central Only)",
      GJ: "ગુજરાત (Gujarat)",
      MH: "મહારાષ્ટ્ર (Maharashtra)",
      RJ: "રાજસ્થાન (Rajasthan)",
      UP: "ઉત્તર પ્રદેશ (Uttar Pradesh)",
      MP: "મધ્ય પ્રદેશ (Madhya Pradesh)",
    },
    occupations: {
      all: "બધા વ્યવસાય",
      student: "વિદ્યાર્થી (Student)",
      farmer: "ખેડૂત (Farmer / Khedut)",
      business: "વેપાર / MSME / કારીગર",
      senior: "વરિષ્ઠ નાગરિક (Senior Citizen)",
      unemployed: "બેરોજગાર / યુવા",
      worker: "મજૂર / શ્રમિક",
      homemaker: "ગૃહિણી / મહિલા",
    },
    deadlineTypes: {
      urgent: "છેલ્લા દિવસો!",
      soon: "આ મહિને અંતિમ તારીખ",
      ongoing: "આખું વર્ષ ચાલુ",
    },
  },
  hi: {
    brandName: "सरकारी योजना चेकर",
    brandTagline: "पात्रता, दस्तावेज़ सूची और अंतिम तिथि एक ही जगह",
    heroBadge: "केंद्र और राज्य सरकारी योजनाएं • 2026-27",
    heroTitle: "आप किस सरकारी योजना के पात्र हैं? 1 मिनट में जानें",
    heroSubtitle:
      "अपनी उम्र, आय, वर्ग और व्यवसाय चुनें — तुरंत देखें कि आपको कौन-सी योजनाएं मिलेंगी, कौन-से दस्तावेज़ लगेंगे और फॉर्म कहां भरा जाएगा।",
    statSchemes: "16+ प्रमुख योजनाएं",
    statLanguages: "ગુજરાતી • हिन्दी • English",
    statFree: "100% मुफ़्त और आसान",
    calculatorTitle: "पात्रता कैलकुलेटर (Eligibility Checker)",
    calculatorSubtitle: "अपनी जानकारी भरें और लागू योजनाएं तुरंत देखें",
    ageLabel: "आपकी उम्र (Age)",
    ageUnit: "वर्ष",
    incomeLabel: "परिवार की वार्षिक आय (Annual Income)",
    incomeHelper: "आय प्रमाण पत्र के अनुसार वार्षिक आय चुनें",
    categoryLabel: "वर्ग (Category)",
    genderLabel: "लिंग (Gender)",
    stateLabel: "राज्य (State)",
    occupationLabel: "व्यवसाय / स्थिति (Occupation)",
    bplLabel: "क्या आपके पास BPL / अंत्योदय राशन कार्ड है?",
    divyangLabel: "क्या दिव्यांग (40%+) प्रमाण पत्र है?",
    checkBtn: "मेरी योजनाएं देखें",
    resetBtn: "रीसेट करें",
    resultsTitle: "आपके लिए पात्र योजनाएं",
    allSchemesTitle: "सभी सरकारी योजनाएं",
    eligibleCount: "योजनाओं में आप पात्र हैं",
    savedTab: "सेव की गई",
    closingSoonTab: "अंतिम तिथि नज़दीक",
    allTab: "सभी योजनाएं",
    docGuideTab: "प्रमाण-पत्र व दस्तावेज़",
    eligibleBadge: "आप पात्र हैं",
    partialBadge: "शर्तें लागू",
    centralGovt: "केंद्र सरकार",
    stateGovt: "राज्य सरकार",
    benefitLabel: "मिलने वाला लाभ",
    lastDateLabel: "अंतिम तिथि",
    docsRequiredLabel: "ज़रूरी दस्तावेज़ (टिक करें)",
    docsReadyProgress: "दस्तावेज़ तैयार",
    whereToApplyLabel: "फॉर्म कहां भरें? (ऑनलाइन पोर्टल)",
    offlineCenterLabel: "ऑफ़लाइन सहायता केंद्र",
    howToApplyLabel: "आवेदन करने के चरण (Steps)",
    eligibilityNoteLabel: "मुख्य शर्तें",
    applyOnlineBtn: "आधिकारिक पोर्टल खोलें",
    saveScheme: "सेव करें",
    savedScheme: "सेव्ड",
    showDetails: "दस्तावेज़ और आवेदन प्रक्रिया देखें",
    hideDetails: "विवरण बंद करें",
    whereToGetDoc: "कहां से बनवाएं:",
    urgentAlertTitle: "आवेदन की अंतिम तिथि नज़दीक है!",
    urgentAlertSubtitle:
      "इन योजनाओं की समय-सीमा जल्द समाप्त हो रही है — समय पर आवेदन करें।",
    masterDocsTitle: "मास्टर दस्तावेज़ चेकलिस्ट",
    masterDocsSubtitle:
      "आपके पास जो दस्तावेज़ तैयार हैं उन्हें यहां टिक करें — सभी योजनाओं में अपने-आप अपडेट हो जाएगा।",
    noResultsTitle: "आपके चयन के अनुसार कोई योजना नहीं मिली",
    noResultsDesc:
      "फ़िल्टर बदलकर पुनः प्रयास करें या 'सभी योजनाएं' टैब पर क्लिक करें।",
    searchPlaceholder: "योजना खोजें (जैसे Kisan, Scholarship, Awas, Mudra)...",
    faqTitle: "अक्सर पूछे जाने वाले प्रश्न (FAQ)",
    faqs: [
      {
        q: "सरकारी योजना का फॉर्म कहां और कैसे भरें?",
        a: "हर योजना के कार्ड में आधिकारिक वेबसाइट का लिंक और ऑफ़लाइन केंद्र (CSC, जन सेवा केंद्र, ग्राम पंचायत या बैंक) दिया गया है। आप स्वयं ऑनलाइन या नज़दीकी CSC सेंटर से फॉर्म भर सकते हैं।",
      },
      {
        q: "आय प्रमाण पत्र और जाति प्रमाण पत्र कहां से बनवाएं?",
        a: "आप अपने राज्य के ई-डिस्ट्रिक्ट / डिजिटल पोर्टल या नज़दीकी तहसील / जन सेवा केंद्र (CSC) से आय और जाति प्रमाण पत्र बनवा सकते हैं।",
      },
      {
        q: "क्या मेरी दस्तावेज़ चेकलिस्ट सेव रहती है?",
        a: "हाँ, आप जो भी दस्तावेज़ टिक करते हैं वह आपके ब्राउज़र में सुरक्षित रहता है।",
      },
    ],
    disclaimer:
      "नोट: यह पोर्टल नागरिकों की सुविधा और जानकारी के लिए बनाया गया है। आवेदन करने से पहले कृपया संबंधित आधिकारिक सरकारी वेबसाइट पर नवीनतम नियम और अंतिम तिथि अवश्य जांच लें।",
    madeForIndia: "भारत के नागरिकों के लिए सरल और मुफ़्त योजना गाइड",
    certGuideTitle: "विभिन्न सरकारी योजनाओं और प्रमाण-पत्रों हेतु आवश्यक दस्तावेज़ सूची",
    certGuideSubtitle:
      "नॉन-क्रीमी लेयर, जाति, आय, निवास, राशन कार्ड, आधार कार्ड, माँ अमृतम और वृद्ध सहायता के लिए कौन-से कागज़ात चाहिए — यहाँ देखें।",
    certGuideSearchPlaceholder: "प्रमाण-पत्र या योजना खोजें (जैसे आय, जाति, राशन)...",
    certGuideOfficeLabel: "कहाँ आवेदन करें:",
    certGuideCategories: {
      all: "सभी (16)",
      certificates: "प्रमाण-पत्र (7)",
      ration_id: "राशन / आधार (4)",
      welfare_cards: "सहायता व कार्ड (5)",
    },
    incomePresets: [
      { label: "₹1.5 लाख से कम", value: 120000 },
      { label: "₹2.5 लाख से कम", value: 240000 },
      { label: "₹5 लाख से कम", value: 450000 },
      { label: "₹8 लाख से कम", value: 750000 },
      { label: "₹8 लाख से अधिक", value: 1000000 },
    ],
    categories: {
      all: "सभी श्रेणियां",
      scholarship: "छात्रवृत्ति (Scholarship)",
      farmer: "किसान सहायता",
      housing: "आवास योजना",
      msme: "व्यापार / MSME ऋण",
      senior: "वरिष्ठ नागरिक",
      women_health: "महिला और स्वास्थ्य",
    },
    socialCategories: {
      all: "कोई भी",
      general: "General (सामान्य)",
      obc: "OBC / SEBC",
      sc: "SC (अनुसूचित जाति)",
      st: "ST (अनुसूचित जनजाति)",
      ews: "EWS (आर्थिक रूप से कमजोर)",
    },
    genders: {
      all: "सभी",
      male: "पुरुष (Male)",
      female: "महिला (Female)",
      other: "अन्य (Other)",
    },
    states: {
      ALL: "संपूर्ण भारत (Central Only)",
      GJ: "गुजरात (Gujarat)",
      MH: "महाराष्ट्र (Maharashtra)",
      RJ: "राजस्थान (Rajasthan)",
      UP: "उत्तर प्रदेश (Uttar Pradesh)",
      MP: "मध्य प्रदेश (Madhya Pradesh)",
    },
    occupations: {
      all: "सभी व्यवसाय",
      student: "छात्र / विद्यार्थी",
      farmer: "किसान (Farmer)",
      business: "व्यापार / MSME / कारीगर",
      senior: "वरिष्ठ नागरिक (Senior Citizen)",
      unemployed: "बेरोज़गार / युवा",
      worker: "श्रमिक / मज़दूर",
      homemaker: "गृहिणी / महिला",
    },
    deadlineTypes: {
      urgent: "अंतिम दिन!",
      soon: "इस महीने अंतिम तिथि",
      ongoing: "पूरे वर्ष चालू",
    },
  },
  en: {
    brandName: "Sarkari Yojna Checker",
    brandTagline: "Eligibility, Document Checklist & Last Date Alerts in One Place",
    heroBadge: "Central & State Government Schemes • 2026-27",
    heroTitle: "Check Which Government Schemes You Are Eligible For in 1 Minute",
    heroSubtitle:
      "Enter your age, annual income, category, and occupation to instantly discover matching schemes, interactive document checklists, deadlines, and exact application portals.",
    statSchemes: "16+ Major Schemes",
    statLanguages: "ગુજરાતી • हिन्दी • English",
    statFree: "100% Free & Simple",
    calculatorTitle: "Eligibility Calculator",
    calculatorSubtitle: "Fill in your profile to see schemes tailored to you",
    ageLabel: "Your Age",
    ageUnit: "Years",
    incomeLabel: "Annual Family Income",
    incomeHelper: "Select approximate income as per your Income Certificate",
    categoryLabel: "Social Category",
    genderLabel: "Gender",
    stateLabel: "State",
    occupationLabel: "Occupation / Profile",
    bplLabel: "Hold a BPL / Antyodaya Ration Card?",
    divyangLabel: "Have a Differently Abled (40%+) Certificate?",
    checkBtn: "Find My Schemes",
    resetBtn: "Reset",
    resultsTitle: "Schemes Matching Your Profile",
    allSchemesTitle: "All Government Schemes",
    eligibleCount: "schemes you may qualify for",
    savedTab: "Saved",
    closingSoonTab: "Closing Soon",
    allTab: "All Schemes",
    docGuideTab: "Document Guide",
    eligibleBadge: "Eligible",
    partialBadge: "Check Conditions",
    centralGovt: "Central Govt",
    stateGovt: "State Govt",
    benefitLabel: "Benefit / Subsidy",
    lastDateLabel: "Last Date",
    docsRequiredLabel: "Required Documents (Check off)",
    docsReadyProgress: "Documents Ready",
    whereToApplyLabel: "Where to Apply? (Official Portal)",
    offlineCenterLabel: "Offline Help Center",
    howToApplyLabel: "How to Apply (Steps)",
    eligibilityNoteLabel: "Key Conditions",
    applyOnlineBtn: "Open Official Portal",
    saveScheme: "Save",
    savedScheme: "Saved",
    showDetails: "View Documents & How to Apply",
    hideDetails: "Hide Details",
    whereToGetDoc: "Where to get:",
    urgentAlertTitle: "Upcoming Deadlines & Last Date Alerts!",
    urgentAlertSubtitle:
      "These schemes have approaching deadlines — prepare your documents and apply in time.",
    masterDocsTitle: "Master Document Readiness",
    masterDocsSubtitle:
      "Tick the documents you already have — progress updates automatically across every scheme.",
    noResultsTitle: "No schemes matched your exact filters",
    noResultsDesc:
      "Try adjusting your age, income, or occupation, or switch to 'All Schemes'.",
    searchPlaceholder: "Search schemes (e.g., Khedut, Scholarship, Awas, Mudra)...",
    faqTitle: "Frequently Asked Questions (FAQ)",
    faqs: [
      {
        q: "Where and how do I submit the application form?",
        a: "Every scheme card lists the official online portal URL as well as the offline center (CSC / Jan Seva Kendra / Gram Panchayat / Bank). You can apply directly online or visit your nearest CSC center.",
      },
      {
        q: "Where can I get an Income or Caste Certificate?",
        a: "In Gujarat, you can apply via Digital Gujarat (digitalgujarat.gov.in) or visit your nearest Mamlatdar office, Taluka Panchayat, or Jan Seva Kendra. Other states offer similar e-District portals.",
      },
      {
        q: "Is my document checklist saved?",
        a: "Yes! Your ticked documents and saved schemes are stored locally in your browser so you can return anytime without losing progress.",
      },
    ],
    disclaimer:
      "Disclaimer: This portal is built for citizen guidance and awareness. Always verify the latest guidelines, eligibility rules, and deadlines on the official government portal before applying.",
    madeForIndia: "Simple, free scheme guidance built for Indian citizens",
    certGuideTitle: "Required Documents Guide for Certificates, Ration Card & Welfare Schemes",
    certGuideSubtitle:
      "Quick checklist of exact documents needed for Non-Creamy Layer, Caste, Income, Domicile, Ration Card, Aadhaar, Maa Amrutam, Vay Vandana & Annapurna Yojana.",
    certGuideSearchPlaceholder: "Search certificate or service (e.g. Income, Caste, Ration)...",
    certGuideOfficeLabel: "Where to Apply:",
    certGuideCategories: {
      all: "All (16)",
      certificates: "Certificates (7)",
      ration_id: "Ration & Aadhaar (4)",
      welfare_cards: "Welfare & Cards (5)",
    },
    incomePresets: [
      { label: "Under ₹1.5 Lakh", value: 120000 },
      { label: "Under ₹2.5 Lakh", value: 240000 },
      { label: "Under ₹5 Lakh", value: 450000 },
      { label: "Under ₹8 Lakh", value: 750000 },
      { label: "Above ₹8 Lakh", value: 1000000 },
    ],
    categories: {
      all: "All Categories",
      scholarship: "Scholarships",
      farmer: "Farmer / Khedut",
      housing: "Housing (Awas)",
      msme: "Business / MSME Loans",
      senior: "Senior Citizen",
      women_health: "Women & Health",
    },
    socialCategories: {
      all: "Any",
      general: "General",
      obc: "OBC / SEBC",
      sc: "SC",
      st: "ST",
      ews: "EWS",
    },
    genders: {
      all: "All",
      male: "Male",
      female: "Female",
      other: "Other",
    },
    states: {
      ALL: "All India (Central Only)",
      GJ: "Gujarat",
      MH: "Maharashtra",
      RJ: "Rajasthan",
      UP: "Uttar Pradesh",
      MP: "Madhya Pradesh",
    },
    occupations: {
      all: "Any Occupation",
      student: "Student",
      farmer: "Farmer / Khedut",
      business: "Business / MSME / Artisan",
      senior: "Senior Citizen",
      unemployed: "Unemployed / Youth",
      worker: "Worker / Labourer",
      homemaker: "Homemaker / Women",
    },
    deadlineTypes: {
      urgent: "Closing Soon!",
      soon: "This Month",
      ongoing: "Open Year-Round",
    },
  },
};
