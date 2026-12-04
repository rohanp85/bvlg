export type SiteLocale = "en" | "hi";

const messages = {
  en: {
    "Knowledge Streams": "Knowledge Streams",
    Courses: "Courses",
    "Learning Paths": "Learning Paths",
    Resources: "Resources",
    Blogs: "Blogs",
    "About Us": "About Us",
    Login: "Login",
    "Become a member": "Become a member",
    "Stay connected": "Stay connected",
    "Join us for new courses, knowledge resources, live sessions and occasional updates.": "Join us for new courses, knowledge resources, live sessions and occasional updates.",
    "No clutter. Just thoughtful updates from Brahm Varchas.": "No clutter. Just thoughtful updates from Brahm Varchas.",
    Explore: "Explore",
    Learn: "Learn",
    About: "About",
    Support: "Support",
    "E-books": "E-books",
    "Live sessions": "Live sessions",
    "Articles-essays": "Articles-essays",
    "Short film / Animation": "Short film / Animation",
    Team: "Team",
    Testimonials: "Testimonials",
    "Contact Us": "Contact Us",
    FAQ: "FAQ",
    "Privacy Policy": "Privacy Policy",
    "Terms of Use": "Terms of Use",
    "Refund Policy": "Refund Policy",
    "Skip to content": "Skip to content",
    "Open search": "Open search",
    "Open menu": "Open menu",
    "Close menu": "Close menu",
    "Find your path": "Find your path",
    "Not sure where to begin?": "Not sure where to begin?",
    "Explore all knowledge streams": "Explore all knowledge streams",
  },
  hi: {
    "Knowledge Streams": "ज्ञान धाराएँ",
    Courses: "पाठ्यक्रम",
    "Learning Paths": "अध्ययन यात्राएँ",
    Resources: "संसाधन",
    Blogs: "लेख",
    "About Us": "हमारे बारे में",
    Login: "लॉग इन",
    "Become a member": "सदस्य बनें",
    "Stay connected": "हमसे जुड़े रहें",
    "Join us for new courses, knowledge resources, live sessions and occasional updates.": "नए पाठ्यक्रमों, ज्ञान संसाधनों, लाइव सत्रों और महत्वपूर्ण सूचनाओं के लिए हमसे जुड़ें।",
    "No clutter. Just thoughtful updates from Brahm Varchas.": "केवल ब्रह्मवर्चस की उपयोगी और विचारपूर्ण सूचनाएँ।",
    Explore: "अन्वेषण",
    Learn: "सीखें",
    About: "परिचय",
    Support: "सहायता",
    "E-books": "ई-पुस्तकें",
    "Live sessions": "लाइव सत्र",
    "Articles-essays": "लेख और निबंध",
    "Short film / Animation": "लघु फिल्म / एनिमेशन",
    Team: "हमारी टीम",
    Testimonials: "प्रतिक्रियाएँ",
    "Contact Us": "संपर्क करें",
    FAQ: "अक्सर पूछे जाने वाले प्रश्न",
    "Privacy Policy": "गोपनीयता नीति",
    "Terms of Use": "उपयोग की शर्तें",
    "Refund Policy": "धनवापसी नीति",
    "Skip to content": "मुख्य सामग्री पर जाएँ",
    "Open search": "खोजें",
    "Open menu": "मेन्यू खोलें",
    "Close menu": "मेन्यू बंद करें",
    "Find your path": "अपनी अध्ययन यात्रा चुनें",
    "Not sure where to begin?": "शुरुआत कहाँ से करें, यह तय नहीं है?",
    "Explore all knowledge streams": "सभी ज्ञान धाराओं को देखें",
  },
} as const;

export function translateLabel(label: string, locale: SiteLocale): string {
  return messages[locale][label as keyof (typeof messages)["en"]] ?? label;
}

export function localizeHref(href: string, locale: SiteLocale): string {
  if (locale !== "hi" || !href.startsWith("/") || href.startsWith("//")) return href;
  if (href === "/hi" || href.startsWith("/hi/")) return href;
  return href === "/" ? "/hi" : `/hi${href}`;
}

export function stripLocalePrefix(pathname: string): string {
  return pathname.replace(/^\/hi(?=\/|$)/, "") || "/";
}
