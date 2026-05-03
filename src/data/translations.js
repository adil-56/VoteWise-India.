/**
 * UI Translations Data
 * Centralized mapping for all static UI strings across supported languages.
 */

export const translations = {
  English: {
    nav_home: "Home",
    nav_chat: "Saathi AI",
    nav_timeline: "Timeline",
    nav_booth: "My Booth",
    hero_title: "Empowering India's Democracy through Education.",
    hero_subtitle: "A nonpartisan, AI-assisted guide to understanding voter registration, polling booths, and your fundamental democratic rights.",
    cta_start: "Start Learning",
    cta_official: "Official Registration Portal ↗",
    onboarding_text: "Are you a first-time voter? We've prepared a specialized guide just for you.",
    onboarding_yes: "Yes, I am",
    onboarding_no: "No, I'm a returning voter",
    footer_mission: "Empowering every Indian citizen with nonpartisan, AI-assisted election education. Built to strengthen democracy through awareness.",
    footer_platform: "Platform",
  },
  Hindi: {
    nav_home: "होम",
    nav_chat: "साथी AI",
    nav_timeline: "टाइमलाइन",
    nav_booth: "मेरा बूथ",
    hero_title: "शिक्षा के माध्यम से भारत के लोकतंत्र को सशक्त बनाना।",
    hero_subtitle: "मतदाता पंजीकरण, मतदान केंद्रों और आपके मौलिक लोकतांत्रिक अधिकारों को समझने के लिए एक निष्पक्ष, AI-सहायता प्राप्त मार्गदर्शिका।",
    cta_start: "सीखना शुरू करें",
    cta_official: "आधिकारिक पंजीकरण पोर्टल ↗",
    onboarding_text: "क्या आप पहली बार मतदाता बने हैं? हमने आपके लिए एक विशेष मार्गदर्शिका तैयार की है।",
    onboarding_yes: "हाँ, मैं हूँ",
    onboarding_no: "नहीं, मैं पुराना मतदाता हूँ",
    footer_mission: "हर भारतीय नागरिक को निष्पक्ष, AI-सहायता प्राप्त चुनाव शिक्षा के साथ सशक्त बनाना। जागरूकता के माध्यम से लोकतंत्र को मजबूत करने के लिए निर्मित।",
    footer_platform: "प्लैटफ़ॉर्म",
  },
  Telugu: {
    nav_home: "హోమ్",
    nav_chat: "సాథీ AI",
    nav_timeline: "టైమ్‌లైన్",
    nav_booth: "నా బూత్",
    hero_title: "విద్య ద్వారా భారతదేశ ప్రజాస్వామ్యాన్ని బలోపేటం చేయడం.",
    hero_subtitle: "ఓటరు నమోదు, పోలింగ్ బూత్‌లు మరియు మీ ప్రాథమిక ప్రజాస్వామ్య హక్కులను అర్థం చేసుకోవడానికి ఒక నిష్పాక్షికమైన, AI-సహాయక గైడ్.",
    cta_start: "నేర్చుకోవడం ప్రారంభించండి",
    cta_official: "అధికారిక రిజిస్ట్రేషన్ పోర్టల్ ↗",
    onboarding_text: "మీరు మొదటిసారి ఓటరా? మేము మీ కోసం ఒక ప్రత్యేక గైడ్‌ను సిద్ధం చేసాము.",
    onboarding_yes: "అవును, నేను",
    onboarding_no: "లేదు, నేను తిరిగి వస్తున్న ఓటరును",
    footer_mission: "ప్రతి భారతీయ పౌరుడికి నిష్పాక్షికమైన, AI-సహాయక ఎన్నికల విద్యతో అధికారం కల్పించడం. అవగాహన ద్వారా ప్రజాస్వామ్యాన్ని బలోపేతం చేయడానికి నిర్మించబడింది.",
    footer_platform: "ప్లాట్‌ఫారమ్",
  },
  Marathi: {
    nav_home: "होम",
    nav_chat: "साथी AI",
    nav_timeline: "टाइमलाइन",
    nav_booth: "माझे बूथ",
    hero_title: "शिक्षणाद्वारे भारताची लोकशाही सक्षम करणे.",
    hero_subtitle: "मतदार नोंदणी, मतदान केंद्रे आणि तुमचे मूलभूत लोकशाही हक्क समजून घेण्यासाठी एक निष्पक्ष, AI-सहाय्यित मार्गदर्शक.",
    cta_start: "शिकण्यास सुरुवात करा",
    cta_official: "अधिकृत नोंदणी पोर्टल ↗",
    onboarding_text: "तुम्ही पहिल्यांदाच मतदार आहात का? आम्ही तुमच्यासाठी एक खास मार्गदर्शक तयार केला आहे.",
    onboarding_yes: "हो, मी आहे",
    onboarding_no: "नाही, मी जुना मतदार आहे",
    footer_mission: "प्रत्येक भारतीय नागरिकाला निष्पक्ष, AI-सहाय्यित निवडणूक शिक्षणासह सक्षम करणे. जागरूकतेद्वारे लोकशाही बळकट करण्यासाठी तयार केलेले.",
    footer_platform: "प्लॅटफॉर्म",
  }
};

/**
 * Get translated text for a key and language.
 * @param {string} key 
 * @param {string} lang 
 * @returns {string}
 */
export function t(key, lang = 'English') {
  return translations[lang]?.[key] || translations['English'][key] || key;
}
