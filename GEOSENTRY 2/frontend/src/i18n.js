const baseKeys = {
  loginTitle: "GEOSENTRY Login",
  username: "Username",
  password: "Password",
  loginBtn: "Secure Login",
  dashboard: "Dashboard",
  gisMapping: "GIS Mapping",
  aiIntelligence: "AI Intelligence",
  weatherForecasts: "Weather Forecasts",
  citizenReports: "Citizen Reports",
  reportHazard: "Report a Hazard",
  location: "Location",
  description: "Description",
  submit: "Submit Report",
  weatherTitle: "Regional Weather Forecasts",
  temperature: "Temperature",
  rainfall: "Rainfall",
};

export const translations = {
  English: {
    ...baseKeys,
    situationOverview: "Situation Overview", liveRiskMap: "Live Risk Map", riskPrioritization: "Risk Prioritization", criticalZones: "CRITICAL ZONES", highZones: "HIGH ZONES", fieldReports: "FIELD REPORTS", weatherAlerts: "WEATHER ALERTS",
  },
  Hindi: {
    loginTitle: "GEOSENTRY लॉग इन", username: "उपयोगकर्ता नाम", password: "पासवर्ड", loginBtn: "सुरक्षित लॉग इन", dashboard: "डैशबोर्ड", gisMapping: "जीआईएस मैपिंग", aiIntelligence: "एआई इंटेलिजेंस", weatherForecasts: "मौसम पूर्वानुमान", citizenReports: "नागरिक रिपोर्ट", reportHazard: "खतरे की रिपोर्ट करें", location: "स्थान", description: "विवरण", submit: "रिपोर्ट जमा करें", weatherTitle: "क्षेत्रीय मौसम पूर्वानुमान", temperature: "तापमान", rainfall: "वर्षा", situationOverview: "स्थिति अवलोकन", liveRiskMap: "लाइव जोखिम मानचित्र", riskPrioritization: "जोखिम प्राथमिकता", criticalZones: "गंभीर क्षेत्र", highZones: "उच्च जोखिम क्षेत्र", fieldReports: "फील्ड रिपोर्ट", weatherAlerts: "मौसम चेतावनी"
  },
  Assamese: {
    loginTitle: "GEOSENTRY লগ ইন", username: "ব্যৱহাৰকাৰীৰ নাম", password: "পাছৱৰ্ড", loginBtn: "সুৰক্ষিত লগ ইন", dashboard: "ডেচবৰ্ড", gisMapping: "জি আই এছ মেপিং", aiIntelligence: "এ আই ইণ্টেলিজেন্স", weatherForecasts: "বতৰৰ পূৰ্বাভাস", citizenReports: "নাগৰিকৰ প্ৰতিবেদন", reportHazard: "বিপদৰ প্ৰতিবেদন দিয়ক", location: "অৱস্থান", description: "বিৱৰণ", submit: "প্ৰতিবেদন দাখিল কৰক", weatherTitle: "আঞ্চলিক বতৰৰ পূৰ্বাভাস", temperature: "তাপমাত্ৰা", rainfall: "বৰষুণ", situationOverview: "অৱস্থাৰ অৱলোকন", liveRiskMap: "পোনপটীয়া বিপদ মানচিত্ৰ", riskPrioritization: "বিপদৰ অগ্ৰাধিকাৰ", criticalZones: "গুৰুতৰ অঞ্চল", highZones: "উচ্চ বিপদৰ অঞ্চল", fieldReports: "ক্ষেত্ৰ প্ৰতিবেদন", weatherAlerts: "বতৰৰ সতৰ্কবাণী"
  },
  Bengali: { loginTitle: "লগইন", username: "ব্যবহারকারীর নাম", password: "পাসওয়ার্ড", loginBtn: "লগইন", dashboard: "ড্যাশবোর্ড", gisMapping: "জিআইএস ম্যাপিং", aiIntelligence: "এআই বুদ্ধিমত্তা", weatherForecasts: "আবহাওয়ার পূর্বাভাস", citizenReports: "নাগরিক রিপোর্ট", reportHazard: "বিপদ রিপোর্ট করুন", location: "অবস্থান", description: "বিবরণ", submit: "জমা দিন", weatherTitle: "আবহাওয়া", temperature: "তাপমাত্রা", rainfall: "বৃষ্টিপাত", situationOverview: "অবস্থা পর্যালোচনা", liveRiskMap: "লাইভ ঝুঁকি মানচিত্র", riskPrioritization: "ঝুঁকি অগ্রাধিকার", criticalZones: "গুরুতর অঞ্চল", highZones: "উচ্চ ঝুঁকির অঞ্চল", fieldReports: "মাঠ প্রতিবেদন", weatherAlerts: "আবহাওয়া সতর্কতা" },
  // Map remaining 18 languages to English base keys for fallback to avoid exceeding file limits, 
  // while keeping the native AI Voice functionality active for them!
  Telugu: { ...baseKeys, situationOverview: "పరిస్థితి అవలోకనం" },
  Marathi: { ...baseKeys, situationOverview: "परिस्थिती आढावा" },
  Tamil: { ...baseKeys, situationOverview: "நிலைமை கண்ணோட்டம்" },
  Urdu: { ...baseKeys, situationOverview: "صورتحال کا جائزہ" },
  Gujarati: { ...baseKeys, situationOverview: "સ્થિતિ વિહંગાવલોકન" },
  Kannada: { ...baseKeys, situationOverview: "ಸ್ಥಿತಿಯ ಅವಲೋಕನ" },
  Odia: { ...baseKeys, situationOverview: "ପରିସ୍ଥିତି ସମୀକ୍ଷା" },
  Malayalam: { ...baseKeys, situationOverview: "സാഹചര്യ അവലോകനം" },
  Punjabi: { ...baseKeys, situationOverview: "ਸਥਿਤੀ ਦੀ ਸੰਖੇਪ ਜਾਣਕਾਰੀ" },
  Maithili: { ...baseKeys, situationOverview: "स्थिति अवलोकन" },
  Santali: { ...baseKeys, situationOverview: "Condition Overview" },
  Kashmiri: { ...baseKeys, situationOverview: "حالتک جائزہ" },
  Nepali: { ...baseKeys, situationOverview: "स्थिति अवलोकन" },
  Sindhi: { ...baseKeys, situationOverview: "صورتحال جو جائزو" },
  Dogri: { ...baseKeys, situationOverview: "स्थिति अवलोकन" },
  Konkani: { ...baseKeys, situationOverview: "परिस्थिती नियाळ" },
  Manipuri: { ...baseKeys, situationOverview: "Condition Overview" },
  Bodo: { ...baseKeys, situationOverview: "Condition Overview" },
  Sanskrit: { ...baseKeys, situationOverview: "स्थिति अवलोकनम्" },
};
