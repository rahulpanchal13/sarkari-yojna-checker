import { DocumentItem, Scheme } from "./types";

export const DOCUMENTS_CATALOG: Record<string, DocumentItem> = {
  aadhaar: {
    id: "aadhaar",
    name: {
      gu: "આધાર કાર્ડ (Aadhaar Card)",
      hi: "आधार कार्ड (Aadhaar Card)",
      en: "Aadhaar Card",
    },
    whereToGet: {
      gu: "નજીકનું આધાર સેવા કેન્દ્ર / પોસ્ટ ઓફિસ / બેંક",
      hi: "नज़दीकी आधार सेवा केंद्र / पोस्ट ऑफिस / बैंक",
      en: "Nearest Aadhaar Seva Kendra / Post Office / Bank",
    },
  },
  income_cert: {
    id: "income_cert",
    name: {
      gu: "આવકનો દાખલો (Income Certificate)",
      hi: "आय प्रमाण पत्र (Income Certificate)",
      en: "Income Certificate",
    },
    whereToGet: {
      gu: "Digital Gujarat પોર્ટલ અથવા મામલતદાર / તલાટી કચેરી",
      hi: "ई-डिस्ट्रिक्ट पोर्टल या तहसील / जन सेवा केंद्र (CSC)",
      en: "Digital Gujarat / e-District Portal or Mamlatdar / Tehsil Office",
    },
  },
  caste_cert: {
    id: "caste_cert",
    name: {
      gu: "જાતિનો દાખલો (Caste Certificate)",
      hi: "जाति प्रमाण पत्र (Caste Certificate)",
      en: "Caste Certificate",
    },
    whereToGet: {
      gu: "Digital Gujarat / સમાજ કલ્યાણ કચેરી / મામલતદાર",
      hi: "ई-डिस्ट्रिक्ट पोर्टल / समाज कल्याण विभाग / तहसील",
      en: "Digital Gujarat / Social Welfare Office / Tehsil",
    },
  },
  bank_passbook: {
    id: "bank_passbook",
    name: {
      gu: "બેંક પાસબુક (DBT લિંક ખાતું)",
      hi: "बैंक पासबुक (आधार DBT लिंक खाता)",
      en: "Bank Passbook (Aadhaar DBT Linked)",
    },
    whereToGet: {
      gu: "તમારી બેંક શાખા (IFSC અને ખાતા નંબર સ્પષ્ટ દેખાય)",
      hi: "आपकी बैंक शाखा (IFSC और खाता नंबर स्पष्ट हो)",
      en: "Your Bank Branch (with clear IFSC & Account No.)",
    },
  },
  ration_card: {
    id: "ration_card",
    name: {
      gu: "રેશન કાર્ડ (APL / BPL / અંત્યોદય)",
      hi: "राशन कार्ड (APL / BPL / अंत्योदय)",
      en: "Ration Card",
    },
    whereToGet: {
      gu: "Digital Gujarat / પુરવઠા કચેરી / e-Gram",
      hi: "खाद्य एवं रसद विभाग / जन सेवा केंद्र",
      en: "Food & Civil Supplies Portal / Mamlatdar / CSC",
    },
  },
  land_712: {
    id: "land_712",
    name: {
      gu: "૭/૧૨ અને ૮-અ નો ઉતારો (જમીન રેકોર્ડ)",
      hi: "खसरा / खतौनी / 7-12 और 8-A भूमि रिकॉर्ड",
      en: "7/12 & 8-A Land Extract (Khatauni)",
    },
    whereToGet: {
      gu: "AnyROR ગુજરાત (anyror.gujarat.gov.in) અથવા e-Dhara કેન્દ્ર",
      hi: "भूलेख पोर्टल / पटवारी / ई-धरा केंद्र",
      en: "AnyROR / Bhulekh Portal or e-Dhara / Talati",
    },
  },
  bonafide: {
    id: "bonafide",
    name: {
      gu: "બોનાફાઇડ સર્ટિફિકેટ (શાળા/કોલેજ)",
      hi: "बोनाफाइड प्रमाण पत्र (स्कूल/कॉलेज)",
      en: "Bonafide Student Certificate",
    },
    whereToGet: {
      gu: "તમારી શાળા કે કોલેજની ઓફિસ",
      hi: "आपके स्कूल या कॉलेज के कार्यालय से",
      en: "Your School or College Administration Office",
    },
  },
  marksheet: {
    id: "marksheet",
    name: {
      gu: "છેલ્લા વર્ષની માર્કશીટ અને ફી રસીદ",
      hi: "पिछले वर्ष की मार्कशीट और फीस रसीद",
      en: "Previous Year Marksheet & Fee Receipt",
    },
    whereToGet: {
      gu: "તમારી શાળા/કોલેજ અથવા DigiLocker",
      hi: "स्कूल/कॉलेज या DigiLocker ऐप",
      en: "School/College or DigiLocker",
    },
  },
  udyam_reg: {
    id: "udyam_reg",
    name: {
      gu: "ઉદ્યમ રજીસ્ટ્રેશન / ધંધાનો પુરાવો",
      hi: "उद्यम रजिस्ट्रेशन / व्यवसाय प्रमाण",
      en: "Udyam Registration / Business Proof",
    },
    whereToGet: {
      gu: "udyamregistration.gov.in (મફત ઓનલાઈન)",
      hi: "udyamregistration.gov.in (मुफ़्त ऑनलाइन)",
      en: "udyamregistration.gov.in (Free Online)",
    },
  },
  project_report: {
    id: "project_report",
    name: {
      gu: "પ્રોજેક્ટ રિપોર્ટ / લોન અંદાજપત્ર",
      hi: "प्रोजेक्ट रिपोर्ट / व्यवसाय योजना",
      en: "Business Project Report / Quotation",
    },
    whereToGet: {
      gu: "DIC (જિલ્લા ઉદ્યોગ કેન્દ્ર) અથવા CA / CSC કેન્દ્ર",
      hi: "जिला उद्योग केंद्र (DIC) या CA / CSC",
      en: "District Industries Centre (DIC) or CA / CSC",
    },
  },
  domicile: {
    id: "domicile",
    name: {
      gu: "રહેઠાણનો પુરાવો (લાઈટ બિલ / ડોમિસાઈલ)",
      hi: "निवास प्रमाण पत्र / बिजली बिल",
      en: "Residence / Domicile Proof",
    },
    whereToGet: {
      gu: "મામલતદાર / પોલીસ સ્ટેશન / ગ્રામ પંચાયત",
      hi: "तहसील / ई-डिस्ट्रिक्ट पोर्टल",
      en: "e-District / Mamlatdar / Tehsil Office",
    },
  },
  age_proof: {
    id: "age_proof",
    name: {
      gu: "જન્મ તારીખ / ઉંમરનો પુરાવો (LC / જન્મ દાખલો)",
      hi: "जन्म तिथि / आयु प्रमाण पत्र",
      en: "Age / Birth Proof (Birth Cert / LC)",
    },
    whereToGet: {
      gu: "નગરપાલિકા / ગ્રામ પંચાયત / શાળા છોડ્યાનો દાખલો",
      hi: "नगर निगम / ग्राम पंचायत / स्कूल टीसी",
      en: "Municipality / Gram Panchayat / School LC",
    },
  },
  pan_card: {
    id: "pan_card",
    name: {
      gu: "પાન કાર્ડ (PAN Card)",
      hi: "पैन कार्ड (PAN Card)",
      en: "PAN Card",
    },
    whereToGet: {
      gu: "NSDL / UTIITSL પોર્ટલ અથવા CSC કેન્દ્ર",
      hi: "NSDL / UTIITSL पोर्टल या CSC केंद्र",
      en: "NSDL / UTIITSL Portal or CSC Center",
    },
  },
  photo: {
    id: "photo",
    name: {
      gu: "પાસપોર્ટ સાઇઝ ફોટો (૨-૪ નંગ)",
      hi: "पासपोर्ट साइज़ फोटो (2-4 कॉपी)",
      en: "Passport Size Photographs",
    },
    whereToGet: {
      gu: "નજીકનો ફોટો સ્ટુડિયો",
      hi: "नज़दीकी फोटो स्टूडियो",
      en: "Any Local Photo Studio",
    },
  },
  widow_cert: {
    id: "widow_cert",
    name: {
      gu: "પતિનો મરણ દાખલો અને વિધવા પ્રમાણપત્ર",
      hi: "पति का मृत्यु प्रमाण पत्र और विधवा प्रमाण",
      en: "Husband's Death Certificate & Widow Proof",
    },
    whereToGet: {
      gu: "ગ્રામ પંચાયત / નગરપાલિકા / મામલતદાર કચેરી",
      hi: "ग्राम पंचायत / नगर निगम / तहसील",
      en: "Gram Panchayat / Municipality / Mamlatdar",
    },
  },
};

export const SCHEMES: Scheme[] = [
  {
    id: "pm-kisan",
    slug: "pm-kisan-samman-nidhi",
    title: {
      gu: "પીએમ કિસાન સન્માન નિધિ યોજના (PM-KISAN)",
      hi: "पीएम किसान सम्मान निधि योजना (PM-KISAN)",
      en: "PM-KISAN Samman Nidhi Yojana",
    },
    shortDesc: {
      gu: "નાના અને સીમાંત ખેડૂત પરિવારોને દર વર્ષે ₹6,000 ની સીધી આર્થિક સહાય.",
      hi: "पात्र किसान परिवारों को हर साल ₹6,000 की सीधी आर्थिक सहायता (3 किस्तों में)।",
      en: "Direct income support of ₹6,000 per year in 3 installments to landholding farmer families.",
    },
    benefit: {
      gu: "₹6,000 / વર્ષ (દર 4 મહિને ₹2,000 સીધા બેંક ખાતામાં)",
      hi: "₹6,000 / वर्ष (हर 4 महीने में ₹2,000 सीधे बैंक खाते में)",
      en: "₹6,000 / year (₹2,000 every 4 months via DBT)",
    },
    category: "farmer",
    level: "central",
    states: ["ALL"],
    eligibility: {
      minAge: 18,
      categories: ["all"],
      genders: ["all"],
      occupations: ["farmer"],
      note: {
        gu: "ખેડૂતના નામે ખેતીની જમીન (7/12) હોવી જરૂરી છે. e-KYC ફરજિયાત છે.",
        hi: "किसान के नाम खेती की ज़मीन (खतौनी) होनी चाहिए और e-KYC अनिवार्य है।",
        en: "Applicant must own cultivable land and complete Aadhaar e-KYC.",
      },
    },
    documents: ["aadhaar", "land_712", "bank_passbook", "ration_card"],
    applyPortalName: "pmkisan.gov.in",
    applyUrl: "https://pmkisan.gov.in/",
    offlineCenter: {
      gu: "નજીકનું CSC (જન સેવા કેન્દ્ર) અથવા ગ્રામ પંચાયત VCE",
      hi: "नज़दीकी CSC (जन सेवा केंद्र) या पटवारी / कृषि कार्यालय",
      en: "Nearest CSC Center or Gram Panchayat / Patwari",
    },
    steps: {
      gu: [
        "pmkisan.gov.in પર જઈને 'New Farmer Registration' પર ક્લિક કરો.",
        "આધાર નંબર અને રાજ્ય પસંદ કરીને OTP વેરિફાય કરો.",
        "જમીનની વિગત (૭/૧૨, ખાતા નંબર) અને બેંક વિગતો અપલોડ કરો.",
        "ફોર્મ સબમિટ કરી e-KYC પૂર્ણ કરો.",
      ],
      hi: [
        "pmkisan.gov.in पर जाकर 'New Farmer Registration' चुनें।",
        "आधार नंबर और राज्य डालकर OTP से सत्यापित करें।",
        "ज़मीन का विवरण (खसरा/खतौनी) और बैंक खाता अपलोड करें।",
        "सबमिट करने के बाद e-KYC अवश्य पूरा करें।",
      ],
      en: [
        "Visit pmkisan.gov.in and select 'New Farmer Registration'.",
        "Verify your Aadhaar number and state via OTP.",
        "Enter land record details (7/12 / Khatauni) and bank info.",
        "Submit the form and complete mandatory Aadhaar e-KYC.",
      ],
    },
    deadline: {
      type: "ongoing",
      dateLabel: {
        gu: "આખું વર્ષ અરજી ચાલુ",
        hi: "पूरे वर्ष आवेदन चालू",
        en: "Open Year-Round",
      },
    },
  },
  {
    id: "ikhedut-tractor",
    slug: "ikhedut-tractor-equipment-sahay",
    title: {
      gu: "i-Khedut ટ્રેક્ટર અને ખેતી સાધન સહાય યોજના (ગુજરાત)",
      hi: "i-Khedut ट्रैक्टर और कृषि यंत्र सहायता योजना (गुजरात)",
      en: "i-Khedut Tractor & Farm Equipment Subsidy (Gujarat)",
    },
    shortDesc: {
      gu: "ટ્રેક્ટર, રોટાવેટર, થ્રેસર અને પિયત સાધનોની ખરીદી પર 40% થી 50% સુધી સબસિડી.",
      hi: "ट्रैक्टर, रोटावेटर और कृषि उपकरणों की खरीद पर 40% से 50% तक सरकारी सब्सिडी।",
      en: "40% to 50% subsidy on purchasing tractors, rotavators, and modern farm equipment in Gujarat.",
    },
    benefit: {
      gu: "ટ્રેક્ટર પર ₹45,000 થી ₹60,000+ તથા સાધનો પર 50% સુધી સબસિડી",
      hi: "ट्रैक्टर पर ₹45,000 - ₹60,000+ और कृषि यंत्रों पर 50% तक सब्सिडी",
      en: "Up to ₹60,000+ on Tractors & up to 50% subsidy on farm tools",
    },
    category: "farmer",
    level: "state",
    states: ["GJ"],
    eligibility: {
      minAge: 18,
      categories: ["all"],
      genders: ["all"],
      occupations: ["farmer"],
      note: {
        gu: "ગુજરાતના ખાતેદાર ખેડૂત હોવા જરૂરી છે. SC/ST અને નાના ખેડૂતોને વધુ સબસિડી મળે છે.",
        hi: "गुजरात का खातेदार किसान होना आवश्यक है। SC/ST और छोटे किसानों को अधिक सब्सिडी।",
        en: "Must be a registered landholder farmer in Gujarat. Higher subsidy for SC/ST & small farmers.",
      },
    },
    documents: ["aadhaar", "land_712", "bank_passbook", "caste_cert", "ration_card"],
    applyPortalName: "ikhedut.gujarat.gov.in",
    applyUrl: "https://ikhedut.gujarat.gov.in/",
    offlineCenter: {
      gu: "ગ્રામ પંચાયત (e-Gram VCE) અથવા CSC સેન્ટર",
      hi: "ग्राम पंचायत (e-Gram) या CSC केंद्र",
      en: "Gram Panchayat (e-Gram VCE) or CSC Center",
    },
    steps: {
      gu: [
        "ikhedut.gujarat.gov.in પર 'યોજનાઓ' વિભાગમાં ખેતીવાડી યોજના પસંદ કરો.",
        "ટ્રેક્ટર કે સાધનની પસંદગી કરી ઓનલાઈન અરજી ફોર્મ ભરો.",
        "અરજીની પ્રિન્ટ કાઢી જરૂરી ડોક્યુમેન્ટ સાથે ગ્રામસેવક / તાલુકા કચેરીએ આપો.",
        "મંજૂરી મળ્યા બાદ માન્ય ડીલર પાસેથી ખરીદી કરો.",
      ],
      hi: [
        "ikhedut.gujarat.gov.in पर कृषि योजना सेक्शन खोलें।",
        "ट्रैक्टर या कृषि यंत्र चुनकर ऑनलाइन फॉर्म भरें।",
        "प्रिंटआउट और दस्तावेज़ ग्राम सेवक या तालुका कृषि कार्यालय में जमा करें।",
        "मंजूरी के बाद अधिकृत डीलर से खरीदारी करें।",
      ],
      en: [
        "Open ikhedut.gujarat.gov.in and select Agriculture Schemes.",
        "Choose Tractor or Farm Equipment and submit the online application.",
        "Print the receipt and submit documents to Gram Sevak / Taluka office.",
        "Purchase from an authorized dealer after receiving pre-approval.",
      ],
    },
    deadline: {
      type: "urgent",
      dateLabel: {
        gu: "ટૂંક સમયમાં બંધ (પોર્ટલ સ્લોટ મુજબ)",
        hi: "जल्द समाप्त (पोर्टल स्लॉट अनुसार)",
        en: "Closing Soon (Slot-Based Window)",
      },
    },
  },
  {
    id: "digital-gujarat-scholarship",
    slug: "digital-gujarat-post-matric-scholarship",
    title: {
      gu: "ડિજિટલ ગુજરાત પોસ્ટ-મેટ્રિક શિષ્યવૃત્તિ (SC/ST/SEBC)",
      hi: "डिजिटल गुजरात पोस्ट-मैट्रिक छात्रवृत्ति (SC/ST/SEBC)",
      en: "Digital Gujarat Post-Matric Scholarship (SC / ST / SEBC)",
    },
    shortDesc: {
      gu: "ધોરણ 11 થી કોલેજ, ડિપ્લોમા, એન્જિનિયરિંગ અને મેડિકલના વિદ્યાર્થીઓને ફી અને ભથ્થું.",
      hi: "कक्षा 11 से कॉलेज, डिप्लोमा व उच्च शिक्षा के छात्रों को ट्यूशन फीस और भत्ता।",
      en: "Tuition fee waiver and maintenance allowance for Class 11 to College/Professional students in Gujarat.",
    },
    benefit: {
      gu: "સંપૂર્ણ ટ્યુશન ફી સહાય + ₹2,000 થી ₹12,000+ વાર્ષિક શિષ્યવૃત્તિ",
      hi: "पूरी ट्यूशन फीस सहायता + ₹2,000 से ₹12,000+ वार्षिक छात्रवृत्ति",
      en: "Full tuition fee reimbursement + ₹2,000 to ₹12,000+/yr allowance",
    },
    category: "scholarship",
    level: "state",
    states: ["GJ"],
    eligibility: {
      minAge: 14,
      maxAge: 32,
      maxIncome: 250000,
      categories: ["sc", "st", "obc"],
      genders: ["all"],
      occupations: ["student"],
      note: {
        gu: "SEBC/OBC અને SC/ST માટે વાર્ષિક આવક મર્યાદા ₹2.50 લાખ (અમુક યોજનામાં ₹6 લાખ). 75% હાજરી જરૂરી.",
        hi: "SC/ST/OBC छात्रों के लिए पारिवारिक आय ₹2.50 लाख तक (कुछ योजनाओं में ₹6 लाख)।",
        en: "Family income up to ₹2.50 Lakh (up to ₹6 Lakh in select schemes) for SC/ST/SEBC students.",
      },
    },
    documents: [
      "aadhaar",
      "income_cert",
      "caste_cert",
      "bonafide",
      "marksheet",
      "bank_passbook",
      "photo",
    ],
    applyPortalName: "digitalgujarat.gov.in",
    applyUrl: "https://www.digitalgujarat.gov.in/",
    offlineCenter: {
      gu: "તમારી શાળા/કોલેજની શિષ્યવૃત્તિ શાખા અથવા CSC સેન્ટર",
      hi: "आपके स्कूल/कॉलेज की छात्रवृत्ति शाखा या CSC केंद्र",
      en: "Your School/College Scholarship Desk or CSC Center",
    },
    steps: {
      gu: [
        "digitalgujarat.gov.in પર વિદ્યાર્થી રજીસ્ટ્રેશન અને લોગિન કરો.",
        "Scholarship વિભાગમાં જઈ તમારી કેટેગરી મુજબની યોજના પસંદ કરો.",
        "બધા ડોક્યુમેન્ટ સ્કેન કરી અપલોડ કરો અને ફાઈનલ સબમિટ કરો.",
        "પ્રિન્ટઆઉટ કાઢી તમારી શાળા/કોલેજમાં વેરિફિકેશન માટે જમા કરો.",
      ],
      hi: [
        "digitalgujarat.gov.in पर छात्र पंजीकरण और लॉगिन करें।",
        "Scholarship सेक्शन में अपनी श्रेणी की योजना चुनें।",
        "सभी दस्तावेज़ अपलोड कर फॉर्म सबमिट करें।",
        "प्रिंटआउट अपने स्कूल/कॉलेज में सत्यापन हेतु जमा करें।",
      ],
      en: [
        "Register & log in at digitalgujarat.gov.in.",
        "Select the applicable Post-Matric scheme under Scholarship Services.",
        "Upload scanned documents and lock your application.",
        "Submit the printed form to your school/college for verification.",
      ],
    },
    deadline: {
      type: "urgent",
      dateLabel: {
        gu: "૩૧ ડિસેમ્બર / જાન્યુઆરી (શૈક્ષણિક સત્ર 2026-27)",
        hi: "31 दिसंबर / जनवरी (सत्र 2026-27)",
        en: "31 Dec / Jan Cycle (2026-27 Session)",
      },
    },
  },
  {
    id: "mysy-gujarat",
    slug: "mysy-mukhyamantri-yuva-swavalamban",
    title: {
      gu: "MYSY — મુખ્યમંત્રી યુવા સ્વાવલંબન યોજના (ગુજરાત)",
      hi: "MYSY — मुख्यमंत्री युवा स्वावलंबन योजना (गुजरात)",
      en: "MYSY — Mukhyamantri Yuva Swavalamban Yojana (Gujarat)",
    },
    shortDesc: {
      gu: "ધોરણ 10/12 માં 80%+ પર્સેન્ટાઈલ લાવનાર તમામ કેટેગરીના તેજસ્વી વિદ્યાર્થીઓને ઉચ્ચ શિક્ષણ સહાય.",
      hi: "10वीं/12वीं में 80%+ पर्सेन्टाइल लाने वाले सभी वर्गों के मेधावी छात्रों को उच्च शिक्षा सहायता।",
      en: "Merit-cum-means scholarship for Diploma, Engineering, Medical & Degree students scoring 80%+ percentile.",
    },
    benefit: {
      gu: "ટ્યુશન ફી ના 50% (₹2 લાખ સુધી) + હોસ્ટેલ અને પુસ્તક સહાય",
      hi: "ट्यूशन फीस का 50% (₹2 लाख तक) + हॉस्टल और किताब सहायता",
      en: "50% Tuition Fee (up to ₹2 Lakh/yr) + Hostel & Book Grant",
    },
    category: "scholarship",
    level: "state",
    states: ["GJ"],
    eligibility: {
      minAge: 16,
      maxAge: 26,
      maxIncome: 600000,
      categories: ["all"],
      genders: ["all"],
      occupations: ["student"],
      note: {
        gu: "તમામ કેટેગરી (General સહિત) માટે લાગુ, આવક ₹6 લાખથી ઓછી અને 10/12માં 80+ પર્સેન્ટાઈલ.",
        hi: "सभी वर्गों (General सहित) के लिए लागू, आय ₹6 लाख से कम और 80+ पर्सेन्टाइल।",
        en: "Open to all categories (including General) with family income ≤ ₹6 Lakh & 80+ percentile.",
      },
    },
    documents: [
      "aadhaar",
      "income_cert",
      "marksheet",
      "bonafide",
      "bank_passbook",
      "domicile",
    ],
    applyPortalName: "mysy.guj.nic.in",
    applyUrl: "https://mysy.guj.nic.in/",
    offlineCenter: {
      gu: "કોલેજનું હેલ્પ સેન્ટર (MYSY Help Center)",
      hi: "कॉलेज का MYSY हेल्प सेंटर",
      en: "Designated College MYSY Help Center",
    },
    steps: {
      gu: [
        "mysy.guj.nic.in પર નવું રજીસ્ટ્રેશન કરો.",
        "એડમિશન લેટર, ફી રસીદ અને આવકનો દાખલો અપલોડ કરો.",
        "નજીકના MYSY હેલ્પ સેન્ટર પર જઈ ડોક્યુમેન્ટ વેરિફાય કરાવો.",
      ],
      hi: [
        "mysy.guj.nic.in पर नया पंजीकरण करें।",
        "एडमिशन लेटर, फीस रसीद और आय प्रमाण पत्र अपलोड करें।",
        "नज़दीकी MYSY हेल्प सेंटर पर दस्तावेज़ सत्यापित कराएं।",
      ],
      en: [
        "Register on mysy.guj.nic.in with your board seat number.",
        "Upload admission letter, fee receipt, and income certificate.",
        "Verify original documents at your nearest MYSY Help Center.",
      ],
    },
    deadline: {
      type: "soon",
      dateLabel: {
        gu: "જાન્યુઆરી અંત સુધી (2026-27)",
        hi: "जनवरी अंत तक (2026-27)",
        en: "Late January (2026-27 Cycle)",
      },
    },
  },
  {
    id: "nsp-central-scholarship",
    slug: "national-scholarship-portal-nsp",
    title: {
      gu: "નેશનલ સ્કોલરશિપ પોર્ટલ (NSP) કેન્દ્રીય શિષ્યવૃત્તિ",
      hi: "नेशनल स्कॉलरशिप पोर्टल (NSP) केंद्रीय छात्रवृत्ति",
      en: "National Scholarship Portal (NSP) Central Schemes",
    },
    shortDesc: {
      gu: "આખા ભારતના વિદ્યાર્થીઓ માટે મેરિટ, લઘુમતી, દિવ્યાંગ અને સેન્ટ્રલ સેક્ટર શિષ્યવૃત્તિ.",
      hi: "पूरे भारत के छात्रों के लिए मेरिट, अल्पसंख्यक, दिव्यांग और सेंट्रल सेक्टर छात्रवृत्ति।",
      en: "Pan-India central scholarships for College, Merit-cum-Means, Minority, and Divyang students.",
    },
    benefit: {
      gu: "₹12,000 થી ₹20,000+ પ્રતિ વર્ષ સીધા ખાતામાં",
      hi: "₹12,000 से ₹20,000+ प्रति वर्ष सीधे खाते में",
      en: "₹12,000 to ₹20,000+ per year via DBT",
    },
    category: "scholarship",
    level: "central",
    states: ["ALL"],
    eligibility: {
      minAge: 14,
      maxAge: 30,
      maxIncome: 450000,
      categories: ["all"],
      genders: ["all"],
      occupations: ["student"],
      note: {
        gu: "OTR (One Time Registration) અને Face Authentication ફરજિયાત છે.",
        hi: "NSP पर OTR (One Time Registration) और फेस ऑथेंटिकेशन अनिवार्य है।",
        en: "Requires NSP OTR (One Time Registration) and Aadhaar Face Auth.",
      },
    },
    documents: ["aadhaar", "income_cert", "marksheet", "bonafide", "bank_passbook"],
    applyPortalName: "scholarships.gov.in",
    applyUrl: "https://scholarships.gov.in/",
    offlineCenter: {
      gu: "તમારી સંસ્થાના નોડલ ઓફિસર અથવા CSC કેન્દ્ર",
      hi: "संस्थान के नोडल अधिकारी या CSC केंद्र",
      en: "Institution Nodal Officer or CSC Center",
    },
    steps: {
      gu: [
        "scholarships.gov.in પરથી OTR નંબર જનરેટ કરો.",
        "યોગ્ય સ્કોલરશિપ પસંદ કરી ફોર્મ ભરો અને ડોક્યુમેન્ટ અપલોડ કરો.",
        "સંસ્થા (Institute) દ્વારા ઓનલાઈન વેરિફિકેશન પૂર્ણ કરાવો.",
      ],
      hi: [
        "scholarships.gov.in पर अपना OTR नंबर जनरेट करें।",
        "पात्र छात्रवृत्ति चुनकर फॉर्म भरें और दस्तावेज़ अपलोड करें।",
        "अपने स्कूल/कॉलेज से ऑनलाइन वेरिफिकेशन कराएं।",
      ],
      en: [
        "Generate your OTR number on scholarships.gov.in.",
        "Apply for the matching central scheme and upload documents.",
        "Get your application verified by your Institute Nodal Officer.",
      ],
    },
    deadline: {
      type: "soon",
      dateLabel: {
        gu: "ઓક્ટોબર - ડિસેમ્બર / એક્સટેન્શન મુજબ",
        hi: "अक्टूबर - दिसंबर / विस्तार अनुसार",
        en: "Oct – Dec (Check Portal Extension)",
      },
    },
  },
  {
    id: "pm-awas-yojana",
    slug: "pm-awas-yojana-pmay",
    title: {
      gu: "પ્રધાનમંત્રી આવાસ યોજના (PMAY - શહેરી અને ગ્રામીણ)",
      hi: "प्रधानमंत्री आवास योजना (PMAY - शहरी व ग्रामीण)",
      en: "Pradhan Mantri Awas Yojana (PMAY Urban & Gramin)",
    },
    shortDesc: {
      gu: "પાકું ઘર બનાવવા કે ખરીદવા માટે ગરીબ અને મધ્યમ વર્ગના પરિવારોને સબસિડી.",
      hi: "पक्का घर बनाने या खरीदने के लिए गरीब और मध्यम वर्गीय परिवारों को सरकारी अनुदान।",
      en: "Financial assistance and interest subsidy to build or buy a pucca house for EWS/LIG/MIG families.",
    },
    benefit: {
      gu: "₹1.20 લાખ થી ₹2.50 લાખ+ સુધીની સીધી ઘર સહાય / વ્યાજ સબસિડી",
      hi: "₹1.20 लाख से ₹2.50 लाख+ तक की सीधी आवास सहायता / ब्याज सब्सिडी",
      en: "₹1.20 Lakh to ₹2.50 Lakh+ direct assistance / interest subsidy",
    },
    category: "housing",
    level: "central",
    states: ["ALL"],
    eligibility: {
      minAge: 18,
      maxIncome: 600000,
      categories: ["all"],
      genders: ["all"],
      occupations: ["all"],
      note: {
        gu: "અરજદાર કે પરિવારના નામે ભારતમાં ક્યાંય પાકું મકાન ન હોવું જોઈએ.",
        hi: "आवेदक या परिवार के नाम भारत में कहीं भी पक्का मकान नहीं होना चाहिए।",
        en: "Family must not own any pucca house anywhere in India.",
      },
    },
    documents: ["aadhaar", "income_cert", "bank_passbook", "ration_card", "domicile"],
    applyPortalName: "pmaymis.gov.in / pmayg.nic.in",
    applyUrl: "https://pmaymis.gov.in/",
    offlineCenter: {
      gu: "નગરપાલિકા / મહાનગરપાલિકા અથવા ગ્રામ પંચાયત",
      hi: "नगर निगम / नगर पालिका या ग्राम पंचायत",
      en: "Municipality / Municipal Corporation or Gram Panchayat",
    },
    steps: {
      gu: [
        "શહેરી વિસ્તાર માટે pmaymis.gov.in પર 'Citizen Assessment' પસંદ કરો.",
        "ગ્રામીણ વિસ્તાર માટે ગ્રામ પંચાયત / તલાટી મારફતે આવાસ પ્લસ સર્વેમાં નામ નોંધાવો.",
        "આધાર અને બેંક વિગતો વેરિફાય કરાવો.",
      ],
      hi: [
        "शहरी क्षेत्र के लिए pmaymis.gov.in पर 'Citizen Assessment' चुनें।",
        "ग्रामीण क्षेत्र के लिए ग्राम पंचायत के माध्यम से आवास सूची में नाम जुड़वाएं।",
        "आधार और बैंक खाते का सत्यापन कराएं।",
      ],
      en: [
        "For Urban: Visit pmaymis.gov.in and apply under Citizen Assessment.",
        "For Rural: Contact Gram Panchayat for Awas+ survey registration.",
        "Complete Aadhaar and bank verification for DBT installments.",
      ],
    },
    deadline: {
      type: "ongoing",
      dateLabel: {
        gu: "આખું વર્ષ (PMAY 2.0 ચાલુ)",
        hi: "पूरे वर्ष (PMAY 2.0 चालू)",
        en: "Ongoing (PMAY 2.0 Active)",
      },
    },
  },
  {
    id: "ambedkar-awas-gujarat",
    slug: "dr-ambedkar-pandit-dindayal-awas-gujarat",
    title: {
      gu: "ડૉ. આંબેડકર / પંડિત દીનદયાળ આવાસ યોજના (ગુજરાત)",
      hi: "डॉ. आंबेडकर / पंडित दीनदयाल आवास योजना (गुजरात)",
      en: "Dr. Ambedkar / Pandit Dindayal Awas Yojana (Gujarat)",
    },
    shortDesc: {
      gu: "ગુજરાતના SEBC, SC અને વિચરતી જાતિના પરિવારોને પોતાની જમીન/પ્લોટ પર મકાન બનાવવા ₹1.20 લાખ સહાય.",
      hi: "गुजरात के SC, OBC/SEBC परिवारों को अपने प्लॉट पर घर बनाने हेतु ₹1.20 लाख सहायता।",
      en: "₹1.20 Lakh housing construction grant on own plot for SC, SEBC & nomadic families in Gujarat.",
    },
    benefit: {
      gu: "₹1,20,000 ની સીધી સહાય (૩ હપ્તામાં બેંક ખાતામાં)",
      hi: "₹1,20,000 की सीधी सहायता (3 किस्तों में बैंक खाते में)",
      en: "₹1,20,000 direct grant in 3 installments",
    },
    category: "housing",
    level: "state",
    states: ["GJ"],
    eligibility: {
      minAge: 18,
      maxIncome: 600000,
      categories: ["sc", "obc", "st"],
      genders: ["all"],
      occupations: ["all"],
      note: {
        gu: "ગ્રામીણ વિસ્તાર માટે આવક ₹1.20 લાખ અને શહેરી માટે ₹1.50 લાખ (અમુકમાં ₹6 લાખ સુધી) અને પોતાનો પ્લોટ હોવો જોઈએ.",
        hi: "खुद का प्लॉट/ज़मीन होना आवश्यक है और पहले किसी आवास योजना का लाभ न लिया हो।",
        en: "Applicant must own a residential plot and not have availed housing aid earlier.",
      },
    },
    documents: [
      "aadhaar",
      "caste_cert",
      "income_cert",
      "land_712",
      "bank_passbook",
      "ration_card",
    ],
    applyPortalName: "esamajkalyan.gujarat.gov.in",
    applyUrl: "https://esamajkalyan.gujarat.gov.in/",
    offlineCenter: {
      gu: "જિલ્લા સમાજ કલ્યાણ કચેરી અથવા CSC સેન્ટર",
      hi: "जिला समाज कल्याण कार्यालय या CSC केंद्र",
      en: "District Social Welfare Office or CSC Center",
    },
    steps: {
      gu: [
        "esamajkalyan.gujarat.gov.in પર લોગિન કરો.",
        "તમારી જાતિ મુજબની આવાસ યોજના પસંદ કરી ફોર્મ ભરો.",
        "જમીન/પ્લોટના કાગળ, બાંધકામની રજાચિઠ્ઠી અને આવક-જાતિના દાખલા અપલોડ કરો.",
      ],
      hi: [
        "esamajkalyan.gujarat.gov.in पर लॉगिन करें।",
        "अपनी श्रेणी के अनुसार आवास योजना चुनकर फॉर्म भरें।",
        "प्लॉट के दस्तावेज़, आय और जाति प्रमाण पत्र अपलोड करें।",
      ],
      en: [
        "Log in to esamajkalyan.gujarat.gov.in.",
        "Select the applicable Awas Yojana for your category.",
        "Upload plot ownership proof, income & caste certificates.",
      ],
    },
    deadline: {
      type: "ongoing",
      dateLabel: {
        gu: "આખું વર્ષ ચાલુ",
        hi: "पूरे वर्ष चालू",
        en: "Open Year-Round",
      },
    },
  },
  {
    id: "pm-mudra-yojana",
    slug: "pm-mudra-yojana-loan",
    title: {
      gu: "પ્રધાનમંત્રી મુદ્રા લોન યોજના (PMMY - Shishu/Kishore/Tarun)",
      hi: "प्रधानमंत्री मुद्रा लोन योजना (PMMY - शिशु/किशोर/तरुण)",
      en: "PM Mudra Yojana (Collateral-Free Business Loan)",
    },
    shortDesc: {
      gu: "નાનો ધંધો, દુકાન, વર્કશોપ કે MSME શરૂ કરવા અથવા વધારવા માટે ગેરંટી વગર ₹20 લાખ સુધીની લોન.",
      hi: "नया व्यापार, दुकान या MSME शुरू करने के लिए बिना गारंटी ₹20 लाख तक का बैंक लोन।",
      en: "Collateral-free business loans up to ₹20 Lakh for micro-enterprises, shops, and MSMEs.",
    },
    benefit: {
      gu: "₹50,000 (Shishu) થી ₹20 લાખ (Tarun Plus) સુધી ગેરંટી વગર લોન",
      hi: "₹50,000 (शिशु) से ₹20 लाख (तरुण प्लस) तक बिना गारंटी लोन",
      en: "₹50,000 (Shishu) up to ₹20 Lakh (Tarun Plus) without collateral",
    },
    category: "msme",
    level: "central",
    states: ["ALL"],
    eligibility: {
      minAge: 18,
      maxAge: 65,
      categories: ["all"],
      genders: ["all"],
      occupations: ["business", "unemployed", "homemaker", "worker"],
      note: {
        gu: "અરજદાર કોઈ પણ બેંકમાં ડિફોલ્ટર ન હોવો જોઈએ. મહિલા ઉદ્યોગસાહસિકોને વ્યાજમાં ખાસ છૂટ.",
        hi: "आवेदक किसी बैंक का डिफॉल्टर नहीं होना चाहिए। महिला उद्यमियों को ब्याज में विशेष छूट।",
        en: "No prior bank default. Interest concessions available for women entrepreneurs.",
      },
    },
    documents: ["aadhaar", "pan_card", "udyam_reg", "project_report", "bank_passbook", "photo"],
    applyPortalName: "jansamarth.in / udyaamimitra.in",
    applyUrl: "https://www.jansamarth.in/",
    offlineCenter: {
      gu: "કોઈ પણ રાષ્ટ્રીયકૃત કે ખાનગી બેંક શાખા",
      hi: "कोई भी सरकारी या निजी बैंक शाखा",
      en: "Any Public / Private Sector Bank Branch",
    },
    steps: {
      gu: [
        "jansamarth.in પર 'Business Activity Loan' માં Mudra પસંદ કરો.",
        "તમારો ધંધો, લોનની રકમ અને બેંકની પસંદગી કરો.",
        "પ્રોજેક્ટ રિપોર્ટ અને KYC સાથે નજીકની બેંક શાખામાં મુલાકાત લો.",
      ],
      hi: [
        "jansamarth.in पर 'Business Activity Loan' में Mudra चुनें।",
        "अपने व्यापार और लोन राशि की जानकारी भरें।",
        "प्रोजेक्ट रिपोर्ट और KYC दस्तावेज़ के साथ नज़दीकी बैंक जाएं।",
      ],
      en: [
        "Visit jansamarth.in and select Business Activity -> Mudra Loan.",
        "Check eligibility and choose your preferred bank branch.",
        "Submit KYC, Udyam certificate, and project report at the bank.",
      ],
    },
    deadline: {
      type: "ongoing",
      dateLabel: {
        gu: "આખું વર્ષ ચાલુ",
        hi: "पूरे वर्ष चालू",
        en: "Open Year-Round",
      },
    },
  },
  {
    id: "pmegp-subsidy",
    slug: "pmegp-employment-generation-subsidy",
    title: {
      gu: "PMEGP લોન અને 35% સબસિડી યોજના (નવો ઉદ્યોગ)",
      hi: "PMEGP लोन और 35% सब्सिडी योजना (नया उद्योग)",
      en: "PMEGP Business Loan with 15%–35% Govt Subsidy",
    },
    shortDesc: {
      gu: "નવો ઉત્પાદન કે સર્વિસ બિઝનેસ શરૂ કરવા ₹50 લાખ સુધીની લોન અને 35% સુધી સરકારી સબસિડી.",
      hi: "नया विनिर्माण या सेवा व्यवसाय शुरू करने पर ₹50 लाख तक लोन और 35% तक सब्सिडी।",
      en: "Set up a new manufacturing or service unit with loans up to ₹50 Lakh and up to 35% margin money subsidy.",
    },
    benefit: {
      gu: "ગ્રામીણ/અનામત વર્ગ માટે 25% થી 35% સુધી સબસિડી",
      hi: "ग्रामीण और आरक्षित वर्ग के लिए 25% से 35% तक सब्सिडी",
      en: "15% to 35% Margin Money Subsidy on Project Cost",
    },
    category: "msme",
    level: "central",
    states: ["ALL"],
    eligibility: {
      minAge: 18,
      categories: ["all"],
      genders: ["all"],
      occupations: ["business", "unemployed", "homemaker"],
      note: {
        gu: "₹10 લાખથી વધુના મેન્યુફેક્ચરિંગ પ્રોજેક્ટ માટે ઓછામાં ઓછું ધોરણ 8 પાસ હોવું જરૂરી છે.",
        hi: "₹10 लाख से बड़े मैन्युफैक्चरिंग प्रोजेक्ट के लिए कम से कम 8वीं पास होना ज़रूरी है।",
        en: "Minimum Class 8 pass required for manufacturing projects above ₹10 Lakh.",
      },
    },
    documents: ["aadhaar", "pan_card", "project_report", "caste_cert", "domicile", "photo"],
    applyPortalName: "kviconline.gov.in/pmegpeportal",
    applyUrl: "https://www.kviconline.gov.in/pmegpeportal/",
    offlineCenter: {
      gu: "જિલ્લા ઉદ્યોગ કેન્દ્ર (DIC) અથવા KVIC કચેરી",
      hi: "जिला उद्योग केंद्र (DIC) या KVIC कार्यालय",
      en: "District Industries Centre (DIC) or KVIC Office",
    },
    steps: {
      gu: [
        "kviconline.gov.in પર 'Application for New Unit' ભરો.",
        "પ્રોજેક્ટ રિપોર્ટ, આધાર અને જાતિ/ગ્રામીણ પુરાવા અપલોડ કરો.",
        "DIC ટાસ્ક ફોર્સ દ્વારા મંજૂરી બાદ બેંક લોન અને EDP ટ્રેનિંગ પૂર્ણ કરો.",
      ],
      hi: [
        "kviconline.gov.in पर 'Application for New Unit' भरें।",
        "प्रोजेक्ट रिपोर्ट, आधार और ग्रामीण/जाति प्रमाण पत्र अपलोड करें।",
        "DIC से मंजूरी के बाद बैंक लोन और EDP ट्रेनिंग पूरी करें।",
      ],
      en: [
        "Apply online at kviconline.gov.in/pmegpeportal.",
        "Upload project report, Aadhaar, and category/rural certificates.",
        "Complete DIC/KVIC screening, bank sanction, and EDP training.",
      ],
    },
    deadline: {
      type: "ongoing",
      dateLabel: {
        gu: "આખું વર્ષ ચાલુ",
        hi: "पूरे वर्ष चालू",
        en: "Open Year-Round",
      },
    },
  },
  {
    id: "pm-vishwakarma",
    slug: "pm-vishwakarma-artisan-yojana",
    title: {
      gu: "પીએમ વિશ્વકર્મા યોજના (કારીગરો માટે ₹3 લાખ લોન + ટૂલકીટ)",
      hi: "पीएम विश्वकर्मा योजना (कारीगरों के लिए ₹3 लाख लोन + टूलकिट)",
      en: "PM Vishwakarma Yojana (Artisans & Craftspeople)",
    },
    shortDesc: {
      gu: "દરજી, સુથાર, લુહાર, કુંભાર, સોની, વાળંદ, મોચી, રાજમિસ્ત્રી વગેરે 18 કારીગરોને ₹15,000 ટૂલકીટ અને 5% વ્યાજે લોન.",
      hi: "बढ़ई, लोहार, दर्जी, कुम्हार, सुनार, नाई, मोची आदि 18 पारंपरिक कारीगरों को ₹15,000 टूलकिट व 5% ब्याज पर लोन।",
      en: "₹15,000 toolkit grant, skill training stipend (₹500/day), and ₹3 Lakh loan at 5% interest for 18 artisan trades.",
    },
    benefit: {
      gu: "₹15,000 મફત ટૂલકીટ + ₹500/દિવસ ટ્રેનિંગ ભથ્થું + ₹3 લાખ સુધી 5% વ્યાજે લોન",
      hi: "₹15,000 टूलकिट + ₹500/दिन प्रशिक्षण भत्ता + ₹3 लाख तक 5% ब्याज पर लोन",
      en: "₹15,000 Toolkit + ₹500/day Training + ₹3L Loan @ 5%",
    },
    category: "msme",
    level: "central",
    states: ["ALL"],
    eligibility: {
      minAge: 18,
      categories: ["all"],
      genders: ["all"],
      occupations: ["business", "worker", "unemployed"],
      note: {
        gu: "18 પરંપરાગત વ્યવસાયો પૈકી એક હોવો જોઈએ અને પરિવારમાંથી માત્ર 1 વ્યક્તિને લાભ મળે.",
        hi: "18 पारंपरिक व्यवसायों में से एक होना चाहिए (प्रति परिवार 1 व्यक्ति)।",
        en: "Must belong to one of 18 traditional trades; 1 member per family.",
      },
    },
    documents: ["aadhaar", "bank_passbook", "ration_card", "domicile"],
    applyPortalName: "pmvishwakarma.gov.in",
    applyUrl: "https://pmvishwakarma.gov.in/",
    offlineCenter: {
      gu: "નજીકનું CSC (જન સેવા કેન્દ્ર) — બાયોમેટ્રિક દ્વારા",
      hi: "नज़दीकी CSC (जन सेवा केंद्र) — बायोमेट्रिक द्वारा",
      en: "Nearest CSC Center (Biometric Registration)",
    },
    steps: {
      gu: [
        "નજીકના CSC સેન્ટર પર આધાર અને મોબાઈલ લઈને જાઓ.",
        "બાયોમેટ્રિક વેરિફિકેશન દ્વારા pmvishwakarma.gov.in પર રજીસ્ટ્રેશન કરાવો.",
        "ગ્રામ પંચાયત / નગરપાલિકાની મંજૂરી બાદ ટ્રેનિંગ અને ટૂલકીટ મળશે.",
      ],
      hi: [
        "नज़दीकी CSC केंद्र पर आधार और मोबाइल लेकर जाएं।",
        "बायोमेट्रिक सत्यापन के बाद pmvishwakarma.gov.in पर पंजीकरण कराएं।",
        "पंचायत/नगर निकाय की मंजूरी के बाद ट्रेनिंग और टूलकिट मिलेगा।",
      ],
      en: [
        "Visit your nearest CSC Center with Aadhaar & Ration Card.",
        "Complete biometric registration on pmvishwakarma.gov.in.",
        "After local body verification, attend skill training & receive toolkit.",
      ],
    },
    deadline: {
      type: "ongoing",
      dateLabel: {
        gu: "આખું વર્ષ ચાલુ",
        hi: "पूरे वर्ष चालू",
        en: "Open Year-Round",
      },
    },
  },
  {
    id: "vay-vandana-70",
    slug: "ayushman-vay-vandana-70-plus",
    title: {
      gu: "આયુષ્માન વય વંદના કાર્ડ (70+ વરિષ્ઠ નાગરિકો માટે ₹5 લાખ મફત સારવાર)",
      hi: "आयुष्मान वय वंदना कार्ड (70+ वरिष्ठ नागरिकों को ₹5 लाख मुफ़्त इलाज)",
      en: "Ayushman Vay Vandana Card (70+ Senior Citizens)",
    },
    shortDesc: {
      gu: "70 વર્ષ કે તેથી વધુ ઉંમરના દરેક વરિષ્ઠ નાગરિકને (આવકની કોઈ મર્યાદા વગર) ₹5 લાખ સુધી મફત સારવાર.",
      hi: "70 वर्ष या उससे अधिक उम्र के सभी वरिष्ठ नागरिकों को (बिना किसी आय सीमा के) ₹5 लाख तक मुफ़्त इलाज।",
      en: "Free ₹5 Lakh/year health cover for all senior citizens aged 70+ regardless of income.",
    },
    benefit: {
      gu: "₹5,00,000 / વર્ષ મફત હોસ્પિટલ સારવાર (કોઈ આવક મર્યાદા નહીં)",
      hi: "₹5,00,000 / वर्ष मुफ़्त अस्पताल इलाज (कोई आय सीमा नहीं)",
      en: "₹5,00,000 / year Free Cashless Treatment (No Income Cap)",
    },
    category: "senior",
    level: "central",
    states: ["ALL"],
    eligibility: {
      minAge: 70,
      categories: ["all"],
      genders: ["all"],
      occupations: ["senior", "all"],
      note: {
        gu: "માત્ર આધાર કાર્ડમાં ઉંમર 70+ વર્ષ હોવી જોઈએ. અમીર કે ગરીબ દરેકને લાગુ પડે છે.",
        hi: "केवल आधार कार्ड में आयु 70+ वर्ष होनी चाहिए। किसी आय सीमा की शर्त नहीं।",
        en: "Only requirement is age 70+ on Aadhaar Card. Open to all income groups.",
      },
    },
    documents: ["aadhaar", "age_proof"],
    applyPortalName: "beneficiary.nha.gov.in",
    applyUrl: "https://beneficiary.nha.gov.in/",
    offlineCenter: {
      gu: "સરકારી હોસ્પિટલ (આયુષ્માન મિત્ર) અથવા CSC સેન્ટર",
      hi: "सरकारी अस्पताल (आयुष्मान मित्र) या CSC केंद्र",
      en: "Empanelled Hospital (Ayushman Mitra) or CSC Center",
    },
    steps: {
      gu: [
        "beneficiary.nha.gov.in અથવા Ayushman App ખોલો.",
        "'Enroll for Vay Vandana' પર ક્લિક કરી આધાર e-KYC કરો.",
        "તરત જ તમારું આયુષ્માન વય વંદના કાર્ડ ડાઉનલોડ કરો.",
      ],
      hi: [
        "beneficiary.nha.gov.in या Ayushman ऐप खोलें।",
        "'Enroll for Vay Vandana' चुनकर आधार e-KYC पूरा करें।",
        "तुरंत अपना आयुष्मान कार्ड डाउनलोड करें।",
      ],
      en: [
        "Open beneficiary.nha.gov.in or the Ayushman App.",
        "Select 'Enroll for Vay Vandana (70+)' and complete Aadhaar e-KYC.",
        "Download your digital health card immediately.",
      ],
    },
    deadline: {
      type: "ongoing",
      dateLabel: {
        gu: "આખું વર્ષ ચાલુ",
        hi: "पूरे वर्ष चालू",
        en: "Open Year-Round",
      },
    },
  },
  {
    id: "ignoaps-old-age-pension",
    slug: "indira-gandhi-old-age-pension",
    title: {
      gu: "વૃદ્ધ પેન્શન યોજના (વય વંદના / નિરાધાર વૃદ્ધ સહાય)",
      hi: "इंदिरा गांधी राष्ट्रीय वृद्धावस्था पेंशन योजना (IGNOAPS)",
      en: "National Old Age Pension Scheme (IGNOAPS)",
    },
    shortDesc: {
      gu: "60 વર્ષથી વધુ ઉંમરના BPL/જરૂરિયાતમંદ વૃદ્ધોને દર મહિને સીધું પેન્શન.",
      hi: "60 वर्ष से अधिक उम्र के BPL/जरूरतमंद वरिष्ठ नागरिकों को हर महीने सीधी पेंशन।",
      en: "Monthly pension for senior citizens aged 60+ belonging to BPL / low-income households.",
    },
    benefit: {
      gu: "₹1,000 થી ₹1,250+ પ્રતિ મહિનો (ઉંમર અને રાજ્ય મુજબ)",
      hi: "₹1,000 से ₹1,250+ प्रति माह (उम्र और राज्य अनुसार)",
      en: "₹1,000 to ₹1,250+ per month (varies by age & state)",
    },
    category: "senior",
    level: "central",
    states: ["ALL"],
    eligibility: {
      minAge: 60,
      maxIncome: 150000,
      categories: ["all"],
      genders: ["all"],
      occupations: ["senior", "all"],
      bplOnly: true,
      note: {
        gu: "BPL યાદીમાં નામ અથવા મામલતદારનું આવક પ્રમાણપત્ર જરૂરી છે.",
        hi: "BPL सूची में नाम या निर्धारित कम आय प्रमाण पत्र आवश्यक है।",
        en: "Requires BPL card / low-income eligibility as per state norms.",
      },
    },
    documents: ["aadhaar", "age_proof", "income_cert", "ration_card", "bank_passbook", "photo"],
    applyPortalName: "digitalgujarat.gov.in / nsap.nic.in",
    applyUrl: "https://www.digitalgujarat.gov.in/",
    offlineCenter: {
      gu: "મામલતદાર કચેરી / ગ્રામ પંચાયત / e-Gram",
      hi: "तहसील कार्यालय / ग्राम पंचायत / CSC",
      en: "Mamlatdar / Tehsil Office or Gram Panchayat",
    },
    steps: {
      gu: [
        "Digital Gujarat પોર્ટલ અથવા મામલતદાર કચેરીમાંથી વૃદ્ધ પેન્શન ફોર્મ મેળવો.",
        "ઉંમર, આવક અને BPL રેશન કાર્ડની નકલ જોડો.",
        "મંજૂરી બાદ દર મહિને બેંક ખાતામાં પેન્શન જમા થશે.",
      ],
      hi: [
        "ई-डिस्ट्रिक्ट पोर्टल या तहसील कार्यालय से वृद्धावस्था पेंशन फॉर्म भरें।",
        "आयु, आय और BPL राशन कार्ड की कॉपी संलग्न करें।",
        "स्वीकृति के बाद हर महीने बैंक खाते में पेंशन आएगी।",
      ],
      en: [
        "Apply online via state portal (e.g., Digital Gujarat) or Tehsil office.",
        "Attach age proof, BPL ration card, and bank passbook.",
        "Monthly pension is credited directly via DBT upon approval.",
      ],
    },
    deadline: {
      type: "ongoing",
      dateLabel: {
        gu: "આખું વર્ષ ચાલુ",
        hi: "पूरे वर्ष चालू",
        en: "Open Year-Round",
      },
    },
  },
  {
    id: "vahli-dikri-gujarat",
    slug: "vahli-dikri-yojana-gujarat",
    title: {
      gu: "વ્હાલી દીકરી યોજના (ગુજરાત — ₹1,10,000 સહાય)",
      hi: "वहाली दीकरी योजना (गुजरात — बेटियों को ₹1,10,000 सहायता)",
      en: "Vahli Dikri Yojana (Gujarat Girl Child Support)",
    },
    shortDesc: {
      gu: "ગુજરાતમાં દીકરીના જન્મ, શિક્ષણ અને 18 વર્ષની ઉંમરે કુલ ₹1,10,000 ની સહાય.",
      hi: "गुजरात में बेटी की शिक्षा और उच्च अध्ययन के लिए तीन चरणों में कुल ₹1,10,000 की सहायता।",
      en: "₹1,10,000 total financial assistance in 3 stages for girl child education & empowerment in Gujarat.",
    },
    benefit: {
      gu: "ધો.1 માં ₹4,000 + ધો.9 માં ₹6,000 + 18 વર્ષે ₹1,00,000 (કુલ ₹1.10 લાખ)",
      hi: "कक्षा 1 में ₹4,000 + कक्षा 9 में ₹6,000 + 18 वर्ष पर ₹1,00,000",
      en: "₹4,000 (Std 1) + ₹6,000 (Std 9) + ₹1,00,000 (Age 18)",
    },
    category: "women_health",
    level: "state",
    states: ["GJ"],
    eligibility: {
      minAge: 0,
      maxAge: 18,
      maxIncome: 200000,
      categories: ["all"],
      genders: ["female"],
      occupations: ["all"],
      note: {
        gu: "દંપતીની પ્રથમ ૩ દીકરીઓ સુધી લાભ મળે, કુટુંબની વાર્ષિક આવક ₹2 લાખથી ઓછી હોવી જોઈએ.",
        hi: "परिवार की प्रथम 3 बेटियों तक लागू, वार्षिक आय ₹2 लाख से कम।",
        en: "Applicable for first 3 girl children in family; annual income ≤ ₹2 Lakh.",
      },
    },
    documents: ["aadhaar", "age_proof", "income_cert", "bank_passbook", "domicile", "photo"],
    applyPortalName: "digitalgujarat.gov.in",
    applyUrl: "https://www.digitalgujarat.gov.in/",
    offlineCenter: {
      gu: "આંગણવાડી કેન્દ્ર / મહિલા અને બાળ વિકાસ કચેરી (ICDS)",
      hi: "आंगनवाड़ी केंद्र / महिला एवं बाल विकास कार्यालय",
      en: "Anganwadi Center / ICDS Office / Gram Panchayat",
    },
    steps: {
      gu: [
        "દીકરીના જન્મના ૧ વર્ષની અંદર આંગણવાડી કે ગ્રામ પંચાયતમાંથી ફોર્મ ભરો.",
        "માતા-પિતાનું આધાર, લગ્ન નોંધણી અને આવકનો દાખલો જોડો.",
        "જિલ્લા મહિલા અને બાળ વિકાસ અધિકારી દ્વારા મંજૂરી મળશે.",
      ],
      hi: [
        "बेटी के जन्म के 1 वर्ष के भीतर आंगनवाड़ी या ग्राम पंचायत में आवेदन करें।",
        "माता-पिता का आधार, विवाह प्रमाण और आय प्रमाण पत्र संलग्न करें।",
        "जिला महिला एवं बाल विकास अधिकारी द्वारा स्वीकृति मिलेगी।",
      ],
      en: [
        "Submit form at Anganwadi / ICDS or Digital Gujarat within 1 year of birth.",
        "Attach birth certificate, parents' Aadhaar, and income certificate.",
        "Amount is released at Std 1, Std 9, and age 18.",
      ],
    },
    deadline: {
      type: "ongoing",
      dateLabel: {
        gu: "જન્મના 1 વર્ષની અંદર અરજી",
        hi: "जन्म के 1 वर्ष के भीतर आवेदन",
        en: "Apply within 1 year of birth",
      },
    },
  },
  {
    id: "ganga-swarupa-widow",
    slug: "ganga-swarupa-widow-pension-gujarat",
    title: {
      gu: "ગંગા સ્વરૂપા (વિધવા બહેનો) આર્થિક સહાય યોજના (ગુજરાત)",
      hi: "गंगा स्वरूपा (विधवा महिला) आर्थिक सहायता योजना (गुजरात)",
      en: "Ganga Swarupa Widow Pension Yojana (Gujarat)",
    },
    shortDesc: {
      gu: "ગુજરાતની વિધવા બહેનોને આત્મનિર્ભર બનાવવા દર મહિને ₹1,250 ની સીધી પેન્શન સહાય.",
      hi: "गुजरात की विधवा महिलाओं को आत्मनिर्भर बनाने हेतु हर महीने ₹1,250 की सीधी पेंशन।",
      en: "Monthly financial assistance of ₹1,250 via DBT for widow women in Gujarat.",
    },
    benefit: {
      gu: "₹1,250 / મહિનો સીધા બેંક/પોસ્ટ ખાતામાં",
      hi: "₹1,250 / माह सीधे बैंक या पोस्ट ऑफिस खाते में",
      en: "₹1,250 / month directly via DBT",
    },
    category: "women_health",
    level: "state",
    states: ["GJ"],
    eligibility: {
      minAge: 18,
      maxIncome: 150000,
      categories: ["all"],
      genders: ["female"],
      occupations: ["homemaker", "worker", "senior", "all"],
      note: {
        gu: "ગ્રામીણ વિસ્તારમાં વાર્ષિક આવક ₹1.20 લાખ અને શહેરીમાં ₹1.50 લાખથી ઓછી.",
        hi: "ग्रामीण क्षेत्र में आय ₹1.20 लाख और शहरी क्षेत्र में ₹1.50 लाख से कम।",
        en: "Annual income ≤ ₹1.20 Lakh (Rural) or ₹1.50 Lakh (Urban).",
      },
    },
    documents: [
      "aadhaar",
      "widow_cert",
      "income_cert",
      "bank_passbook",
      "domicile",
      "photo",
    ],
    applyPortalName: "digitalgujarat.gov.in",
    applyUrl: "https://www.digitalgujarat.gov.in/",
    offlineCenter: {
      gu: "મામલતદાર કચેરી / જન સેવા કેન્દ્ર / ગ્રામ પંચાયત",
      hi: "तहसील कार्यालय / जन सेवा केंद्र / ग्राम पंचायत",
      en: "Mamlatdar Office / Jan Seva Kendra / Gram Panchayat",
    },
    steps: {
      gu: [
        "Digital Gujarat અથવા મામલતદાર કચેરીમાં અરજી કરો.",
        "પતિનો મરણ દાખલો, આવકનો દાખલો અને બેંક પાસબુક જોડો.",
        "દર વર્ષે જુલાઈ માસમાં હયાતીની ખરાઈ કરાવવી.",
      ],
      hi: [
        "डिजिटल गुजरात या तहसील कार्यालय में आवेदन करें।",
        "पति का मृत्यु प्रमाण पत्र, आय प्रमाण पत्र और बैंक पासबुक संलग्न करें।",
        "हर वर्ष जीवन प्रमाण सत्यापन कराएं।",
      ],
      en: [
        "Apply via Digital Gujarat or local Mamlatdar office.",
        "Attach husband's death certificate, income proof, and bank passbook.",
        "Complete annual life-certificate verification.",
      ],
    },
    deadline: {
      type: "ongoing",
      dateLabel: {
        gu: "આખું વર્ષ ચાલુ",
        hi: "पूरे वर्ष चालू",
        en: "Open Year-Round",
      },
    },
  },
  {
    id: "ayushman-pmjay",
    slug: "ayushman-bharat-pmjay",
    title: {
      gu: "આયુષ્માન ભારત PM-JAY / મા કાર્ડ (₹10 લાખ સુધી મફત સારવાર)",
      hi: "आयुष्मान भारत PM-JAY कार्ड (₹5 लाख / ₹10 लाख मुफ़्त इलाज)",
      en: "Ayushman Bharat PM-JAY Health Card",
    },
    shortDesc: {
      gu: "સરકારી અને માન્ય ખાનગી હોસ્પિટલોમાં પરિવાર દીઠ ₹5 લાખ (ગુજરાતમાં ₹10 લાખ) સુધી કેશલેસ સારવાર.",
      hi: "सरकारी व सूचीबद्ध निजी अस्पतालों में प्रति परिवार ₹5 लाख (गुजरात में ₹10 लाख) तक मुफ़्त इलाज।",
      en: "Cashless hospitalization up to ₹5 Lakh (₹10 Lakh in Gujarat) at empanelled hospitals.",
    },
    benefit: {
      gu: "₹5 લાખ (ગુજરાતમાં ₹10 લાખ) સુધી મફત ઓપરેશન અને દવા",
      hi: "₹5 लाख (गुजरात में ₹10 लाख) तक मुफ़्त सर्जरी व इलाज",
      en: "Up to ₹5 Lakh (₹10 Lakh in Gujarat) cashless cover",
    },
    category: "women_health",
    level: "central",
    states: ["ALL"],
    eligibility: {
      minAge: 0,
      maxIncome: 400000,
      categories: ["all"],
      genders: ["all"],
      occupations: ["all"],
      note: {
        gu: "ગુજરાતમાં NFSA રેશન કાર્ડ ધરાવતા પરિવારોને પણ ₹10 લાખનો લાભ મળે છે.",
        hi: "SECC/NFSA राशन कार्ड धारक और पात्र कम आय वाले परिवार।",
        en: "Covers SECC-listed & NFSA Ration Card families (up to ₹10L in Gujarat).",
      },
    },
    documents: ["aadhaar", "ration_card", "income_cert"],
    applyPortalName: "beneficiary.nha.gov.in",
    applyUrl: "https://beneficiary.nha.gov.in/",
    offlineCenter: {
      gu: "પ્રાથમિક આરોગ્ય કેન્દ્ર (PHC) / સિવિલ હોસ્પિટલ / CSC",
      hi: "सरकारी अस्पताल (आयुष्मान मित्र) या CSC केंद्र",
      en: "PHC / Civil Hospital (Ayushman Mitra) or CSC",
    },
    steps: {
      gu: [
        "beneficiary.nha.gov.in પર મોબાઈલ નંબરથી લોગિન કરી તમારું નામ ચેક કરો.",
        "રેશન કાર્ડ અને આધાર કાર્ડ દ્વારા e-KYC પૂર્ણ કરો.",
        "વેરિફિકેશન બાદ આયુષ્માન કાર્ડ ડાઉનલોડ કરો.",
      ],
      hi: [
        "beneficiary.nha.gov.in पर मोबाइल नंबर से लॉगिन कर नाम जांचें।",
        "राशन कार्ड और आधार से e-KYC पूरा करें।",
        "मंजूरी के बाद आयुष्मान कार्ड डाउनलोड करें।",
      ],
      en: [
        "Log in at beneficiary.nha.gov.in to check family eligibility.",
        "Complete Aadhaar + Ration Card e-KYC.",
        "Download your Ayushman card after verification.",
      ],
    },
    deadline: {
      type: "ongoing",
      dateLabel: {
        gu: "આખું વર્ષ ચાલુ",
        hi: "पूरे वर्ष चालू",
        en: "Open Year-Round",
      },
    },
  },
  {
    id: "vajpayee-bankable-gujarat",
    slug: "vajpayee-bankable-yojana-gujarat",
    title: {
      gu: "શ્રી વાજપેયી બેંકેબલ યોજના (ગુજરાત — ₹8 લાખ લોન + 40% સબસિડી)",
      hi: "श्री वाजपेयी बैंकेबल योजना (गुजरात — ₹8 लाख लोन + 40% सब्सिडी)",
      en: "Vajpayee Bankable Yojana (Gujarat Self-Employment)",
    },
    shortDesc: {
      gu: "ગુજરાતના યુવાનો અને મહિલાઓને પોતાનો ધંધો/ઉદ્યોગ કે સર્વિસ સેન્ટર શરૂ કરવા ₹8 લાખ સુધીની બેંક લોન અને સબસિડી.",
      hi: "गुजरात के युवाओं को स्वरोजगार (दुकान, सेवा, उद्योग) के लिए ₹8 लाख तक लोन और 40% तक सब्सिडी।",
      en: "Bank loan up to ₹8 Lakh with 20%–40% subsidy for youth & women starting a business in Gujarat.",
    },
    benefit: {
      gu: "₹8 લાખ સુધી લોન + ₹1.25 લાખ સુધી (20%–40%) સબસિડી",
      hi: "₹8 लाख तक लोन + ₹1.25 लाख तक (20%–40%) सब्सिडी",
      en: "Up to ₹8 Lakh Loan + up to ₹1.25 Lakh (20%–40%) Subsidy",
    },
    category: "msme",
    level: "state",
    states: ["GJ"],
    eligibility: {
      minAge: 18,
      maxAge: 65,
      categories: ["all"],
      genders: ["all"],
      occupations: ["business", "unemployed", "homemaker", "worker"],
      note: {
        gu: "ધોરણ 4 પાસ અથવા 1 વર્ષનો ધંધાનો અનુભવ/તાલીમ જરૂરી. આવક મર્યાદા નથી.",
        hi: "न्यूनतम कक्षा 4 पास या 1 वर्ष का कार्य अनुभव/प्रशिक्षण। कोई आय सीमा नहीं।",
        en: "Minimum Std 4 pass or 1-year trade training/experience. No income cap.",
      },
    },
    documents: ["aadhaar", "age_proof", "domicile", "project_report", "photo"],
    applyPortalName: "blp.gujarat.gov.in",
    applyUrl: "https://blp.gujarat.gov.in/",
    offlineCenter: {
      gu: "જિલ્લા ઉદ્યોગ કેન્દ્ર (DIC)",
      hi: "जिला उद्योग केंद्र (DIC)",
      en: "District Industries Centre (DIC)",
    },
    steps: {
      gu: [
        "blp.gujarat.gov.in પર 'Vajpayee Bankable Yojana' માટે ઓનલાઈન અરજી કરો.",
        "અભ્યાસ/અનુભવનું પ્રમાણપત્ર અને પ્રોજેક્ટ રિપોર્ટ અપલોડ કરો.",
        "DIC કમિટી દ્વારા બેંકને ભલામણ મોકલવામાં આવશે.",
      ],
      hi: [
        "blp.gujarat.gov.in पर ऑनलाइन आवेदन करें।",
        "शैक्षणिक योग्यता/अनुभव और प्रोजेक्ट रिपोर्ट अपलोड करें।",
        "DIC समिति द्वारा स्वीकृति के बाद बैंक लोन मिलेगा।",
      ],
      en: [
        "Apply online at blp.gujarat.gov.in.",
        "Upload education/experience proof and business quotation.",
        "DIC forwards approved applications to your chosen bank.",
      ],
    },
    deadline: {
      type: "ongoing",
      dateLabel: {
        gu: "આખું વર્ષ ચાલુ",
        hi: "पूरे वर्ष चालू",
        en: "Open Year-Round",
      },
    },
  },
];
