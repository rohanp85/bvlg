"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  ArrowDown,
  Check,
  ChevronDown,
  ChevronUp,
  BookOpen,
  Building2,
  Video,
  Heart,
  ExternalLink,
} from "lucide-react";

import styles from "./RajaswalaParicharya.module.css";
import Image from "next/image";
import { useSiteLocale } from "@/lib/i18n/use-site-locale";

/* -------------------------------------------------------
   LINKS
   Replace TBC links with confirmed client URLs.
------------------------------------------------------- */

const LINKS = {
  course: "/courses/rajaswala-paricharya",
  comics: "https://learning.brahmvarchas.org/rp-comic-book/home", // Confirm final URL
  workshop: "/contact", // Existing workshop request form
  consultation: "/contact", // Confirm consultation form
  mailingList: "/contact", // Confirm mailing-list form
  carePath: "/learning-paths/womans-life-stages",
  youtube:
    "https://www.youtube.com/playlist?list=PLdEHcxSIF_h9yMDas7CX2ELgO5RCmoeEg",
};

/* -------------------------------------------------------
   ROUTES
------------------------------------------------------- */

type RouteKey = "individual" | "institutions" | "parents";

const ROUTES: {
  id: RouteKey;
  label: string;
  description: string;
  target: string;
}[] = [
  {
    id: "individual",
    label: "Individual learners",
    description:
      "Women seeking to understand not just period care but lifelong wellness, through the online course.",
    target: "offering-course",
  },
  {
    id: "institutions",
    label: "Institutions and decision-makers",
    description:
      "Institutions, schools, colleges, universities, corporations and other organisations considering workshops or longer-term integration.",
    target: "offering-workshops",
  },
  {
    id: "parents",
    label: "Parents and educators",
    description:
      "Parents and educators: a suitable resource to help girls aged 10 to 16 understand period care and emotional well-being, including the RP comics.",
    target: "offering-comics",
  },
];

/* -------------------------------------------------------
   OFFERINGS
------------------------------------------------------- */

const OFFERINGS = [
  {
    id: "course",
    number: "01",
    title: "Online course",
    badge: "START HERE",
    audience: "For individual learners",
    description:
      "For women seeking to understand holistic wellness.",
    details:
      "A structured online learning experience introducing Rajaswala Paricharya and its application in everyday life.",
    icon: BookOpen,
    button: "{t("Explore the online course")}",
    href: LINKS.course,
    featured: true,
  },
  {
    id: "comics",
    number: "02",
    title: "RP Comics",
    badge: "For girls aged 10 to 16",
    audience: "Age-appropriate learning",
    description:
      "Age-appropriate learning, as individual copies or bulk orders.",
    details:
      "A resource designed to help girls understand menstrual health through age-appropriate educational storytelling.",
    icon: BookOpen,
    button: "See RP Comics",
    href: LINKS.comics,
    featured: false,
  },
  {
    id: "workshops",
    number: "03",
    title: "Institutional workshops",
    badge: "For institutions",
    audience: "For schools, colleges and organisations",
    description:
      "For schools, colleges, universities, corporates and other organisations.",
    details:
      "Institutional workshops and learning engagements can be explored for schools, colleges, universities, corporates and organisations.",
    icon: Building2,
    button: "View workshop brochures",
    href: LINKS.workshop,
    featured: false,
  },
  {
    id: "webinars",
    number: "04",
    title: "Webinars / live Q&A",
    badge: "Open to all",
    audience: "Live learning",
    description:
      "RP public webinars and live question-and-answer sessions.",
    details:
      "Join public webinars and live Q&A sessions to learn, listen and explore questions related to Rajaswala Paricharya.",
    icon: Video,
    button: "Watch on YouTube",
    href: LINKS.youtube,
    featured: false,
    external: true,
  },
];

const HINDI_COPY: Record<string, string> = {
  "Home": "मुख्य पृष्ठ",
  "Learning Paths": "अध्ययन यात्राएँ",
  "Rajaswala Paricharya": "रजस्वला परिचर्या",
  "LEARNING PATH · RAJASWALA PARICHARYA (RP)": "अध्ययन यात्रा · रजस्वला परिचर्या (RP)",
  "{t("Holistic health for women")}": "महिलाओं का समग्र स्वास्थ्य",
  "{t("with Ayurveda")}": "आयुर्वेद के साथ",
  "Individual course": "व्यक्तिगत पाठ्यक्रम",
  "for all women": "सभी महिलाओं के लिए",
  "Institutional workshops": "संस्थागत कार्यशालाएँ",
  "for organisations": "संस्थाओं के लिए",
  "RP Comics": "RP कॉमिक्स",
  "for girls aged 10 to 16": "10 से 16 वर्ष की बालिकाओं के लिए",
  "Explore the online course": "ऑनलाइन पाठ्यक्रम देखें",
  "{t("Choose your route")}": "अपना मार्ग चुनें",
  "Follow Rajaswala Paricharya": "रजस्वला परिचर्या के साथ आगे बढ़ें",
  "{t("Honour your cycle. Empower your journey.")}": "अपने चक्र का सम्मान करें। अपनी यात्रा को सशक्त बनाएँ।",
  "Choose your learning route": "अपनी अध्ययन यात्रा चुनें",
  "Individual learners": "व्यक्तिगत शिक्षार्थी",
  "Women seeking to understand not just period care but lifelong wellness, through the online course.": "ऑनलाइन पाठ्यक्रम के माध्यम से मासिक धर्म की देखभाल के साथ आजीवन स्वास्थ्य को समझने की इच्छुक महिलाएँ।",
  "Institutions and decision-makers": "संस्थाएँ और निर्णयकर्ता",
  "Institutions, schools, colleges, universities, corporations and other organisations considering workshops or longer-term integration.": "कार्यशालाओं या दीर्घकालिक एकीकरण पर विचार कर रहे संस्थान, स्कूल, कॉलेज, विश्वविद्यालय, कॉर्पोरेट और अन्य संगठन।",
  "Parents and educators": "अभिभावक और शिक्षक",
  "Parents and educators: a suitable resource to help girls aged 10 to 16 understand period care and emotional well-being, including the RP comics.": "अभिभावकों और शिक्षकों के लिए 10 से 16 वर्ष की बालिकाओं को मासिक धर्म की देखभाल और भावनात्मक स्वास्थ्य समझाने हेतु उपयुक्त संसाधन, जिसमें RP कॉमिक्स भी शामिल हैं।",
  "RP IN PRACTICE": "व्यवहार में RP",
  "Rajaswala Paricharya in practice": "व्यवहार में रजस्वला परिचर्या",
  "Why the RP program matters for companies, universities and schools.": "कंपनियों, विश्वविद्यालयों और स्कूलों के लिए RP कार्यक्रम क्यों महत्वपूर्ण है।",
  "Corporate": "कॉर्पोरेट",
  "College / University": "कॉलेज / विश्वविद्यालय",
  "School": "विद्यालय",
  "UNDERSTANDING RP": "RP को समझें",
  "Did you know that Ayurveda has a dedicated shastric text for maintaining health for a woman?": "क्या आप जानते हैं कि आयुर्वेद में महिलाओं के स्वास्थ्य-संरक्षण के लिए विशेष शास्त्रीय निर्देश उपलब्ध हैं?",
  "1 · THE SHASTRA": "1 · शास्त्र",
  "Three source texts, from RP course Unit 1, LM1": "RP पाठ्यक्रम की इकाई 1, LM1 के तीन मूल ग्रंथ",
  "2 · PAINFUL PERIODS": "2 · पीड़ादायक मासिक धर्म",
  "Understanding menstrual cramps": "मासिक धर्म के दर्द को समझें",
  "3 · THE COURSE": "3 · पाठ्यक्रम",
  "online course": "ऑनलाइन पाठ्यक्रम",
  "4 · A HEALTHY PERIOD": "4 · स्वस्थ मासिक धर्म",
  "Three signs of a healthy period": "स्वस्थ मासिक धर्म के तीन संकेत",
  "Healthy menstrual blood is like lac dye or rabbit blood": "स्वस्थ मासिक रक्त का वर्णन लाख के रंग या खरगोश के रक्त जैसा किया गया है।",
  "No cramps or discomfort in the body during periods": "मासिक धर्म के दौरान शरीर में ऐंठन या असुविधा न होना।",
  "The body feels light and energetic when periods end": "मासिक धर्म समाप्त होने पर शरीर हल्का और ऊर्जावान महसूस होना।",
  "THE RP PROGRAM": "RP कार्यक्रम",
  "One program, multiple ways to engage": "एक कार्यक्रम, जुड़ने के अनेक तरीके",
  "Four offerings to learn and apply Rajaswala Paricharya: online course, RP Comics, institutional workshops and webinars and live Q&A.": "रजस्वला परिचर्या को सीखने और जीवन में अपनाने के चार माध्यम: ऑनलाइन पाठ्यक्रम, RP कॉमिक्स, संस्थागत कार्यशालाएँ और वेबिनार एवं लाइव प्रश्नोत्तर।",
  "Online course": "ऑनलाइन पाठ्यक्रम",
  "START HERE": "यहाँ से शुरू करें",
  "For individual learners": "व्यक्तिगत शिक्षार्थियों के लिए",
  "For women seeking to understand holistic wellness.": "समग्र स्वास्थ्य को समझने की इच्छुक महिलाओं के लिए।",
  "A structured online learning experience introducing Rajaswala Paricharya and its application in everyday life.": "रजस्वला परिचर्या और दैनिक जीवन में उसके अनुप्रयोग से परिचित कराने वाला सुव्यवस्थित ऑनलाइन शिक्षण अनुभव।",
  "See RP Comics": "RP कॉमिक्स देखें",
  "For girls aged 10 to 16": "10 से 16 वर्ष की बालिकाओं के लिए",
  "Age-appropriate learning": "आयु-अनुकूल शिक्षण",
  "Age-appropriate learning, as individual copies or bulk orders.": "व्यक्तिगत प्रतियों या थोक ऑर्डर के रूप में आयु-अनुकूल शिक्षण सामग्री।",
  "A resource designed to help girls understand menstrual health through age-appropriate educational storytelling.": "आयु-अनुकूल शैक्षिक कहानियों के माध्यम से बालिकाओं को मासिक धर्म स्वास्थ्य समझाने के लिए तैयार संसाधन।",
  "For institutions": "संस्थाओं के लिए",
  "For schools, colleges and organisations": "स्कूलों, कॉलेजों और संगठनों के लिए",
  "For schools, colleges, universities, corporates and other organisations.": "स्कूलों, कॉलेजों, विश्वविद्यालयों, कॉर्पोरेट और अन्य संगठनों के लिए।",
  "Institutional workshops and learning engagements can be explored for schools, colleges, universities, corporates and organisations.": "स्कूलों, कॉलेजों, विश्वविद्यालयों, कॉर्पोरेट और संगठनों के लिए संस्थागत कार्यशालाओं और शिक्षण कार्यक्रमों पर चर्चा की जा सकती है।",
  "View workshop brochures": "कार्यशाला विवरणिका देखें",
  "Webinars / live Q&A": "वेबिनार / लाइव प्रश्नोत्तर",
  "Open to all": "सभी के लिए खुला",
  "Live learning": "लाइव शिक्षण",
  "RP public webinars and live question-and-answer sessions.": "RP के सार्वजनिक वेबिनार और लाइव प्रश्नोत्तर सत्र।",
  "Join public webinars and live Q&A sessions to learn, listen and explore questions related to Rajaswala Paricharya.": "रजस्वला परिचर्या से जुड़े विषयों को सीखने, सुनने और समझने के लिए सार्वजनिक वेबिनार और लाइव प्रश्नोत्तर सत्रों से जुड़ें।",
  "Watch on YouTube": "YouTube पर देखें",
  "View details": "विवरण देखें",
  "ADDITIONAL OPTIONS": "अतिरिक्त विकल्प",
  "For deeper, longer-term engagement": "अधिक गहन और दीर्घकालिक सहभागिता के लिए",
  "Institutional curriculum / ERP integration": "संस्थागत पाठ्यक्रम / ERP एकीकरण",
  "Integration requirements to be provided": "एकीकरण संबंधी आवश्यकताएँ साझा की जानी हैं।",
  "Enquire": "पूछताछ करें",
  "Expert consultation": "विशेषज्ञ परामर्श",
  "Request a consultation": "परामर्श का अनुरोध करें",
  "RP COMICS · FOR GIRLS AGED 10 TO 16": "RP कॉमिक्स · 10 से 16 वर्ष की बालिकाओं के लिए",
  "One product for individual copies, for parents and families.": "अभिभावकों और परिवारों के लिए व्यक्तिगत प्रतियाँ।",
  "Bulk orders for schools and institutions.": "स्कूलों और संस्थानों के लिए थोक ऑर्डर।",
  "Preview the comic, then pre-order through the digital flipbook.": "कॉमिक का पूर्वावलोकन देखें और डिजिटल फ्लिपबुक के माध्यम से प्री-ऑर्डर करें।",
  "Visit the RP Comics page": "RP कॉमिक्स पृष्ठ देखें",
  "Ready to take the next step?": "क्या आप अगला कदम उठाने के लिए तैयार हैं?",
  "Choose your next step.": "अपना अगला कदम चुनें।",
  "Request an institutional workshop": "संस्थागत कार्यशाला का अनुरोध करें",
  "Join the RP mailing list": "RP मेलिंग सूची से जुड़ें",
  "Parents and educators: explore RP Comics": "अभिभावक और शिक्षक: RP कॉमिक्स देखें",
  "Care for yourself": "अपना ध्यान रखें",
  "Care for my health": "अपने स्वास्थ्य की देखभाल",
  "Care for your body and your child through each stage: menstruation, pregnancy and early motherhood.": "मासिक धर्म, गर्भावस्था और शुरुआती मातृत्व के प्रत्येक चरण में अपने शरीर और बच्चे की देखभाल करें।",
  "E-Learning · ₹251": "ई-लर्निंग · ₹251",
  "E-book · ₹251": "ई-पुस्तक · ₹251",
  "E-Learning · ₹551": "ई-लर्निंग · ₹551",
  "Total of all three steps": "तीनों चरणों का कुल मूल्य",
  "View path": "अध्ययन यात्रा देखें",
  "Preview the RP Comics flipbook": "RP कॉमिक्स का पूर्वावलोकन देखें",
  "Explore the digital comic preview.": "डिजिटल कॉमिक का पूर्वावलोकन देखें।",
  "One product for individual copies, for parents and families.": "अभिभावकों और परिवारों के लिए व्यक्तिगत प्रतियाँ।",
  "Bulk orders for schools and institutions.": "स्कूलों और संस्थानों के लिए थोक ऑर्डर।",
  "Preview the comic, then pre-order through the digital flipbook.": "कॉमिक का पूर्वावलोकन देखें और डिजिटल फ्लिपबुक के माध्यम से प्री-ऑर्डर करें।",
  "Visit the RP Comics page": "RP कॉमिक्स पृष्ठ देखें",
  "Request an institutional workshop": "संस्थागत कार्यशाला का अनुरोध करें",
  "Join the RP mailing list": "RP मेलिंग सूची से जुड़ें",
  "Parents and educators: explore RP Comics": "अभिभावक और शिक्षक: RP कॉमिक्स देखें",
  "Care for your body and your child through each stage: menstruation, pregnancy and early motherhood.": "मासिक धर्म, गर्भावस्था और शुरुआती मातृत्व के प्रत्येक चरण में अपने शरीर और बच्चे की देखभाल करें।",
  "of women in India experience severe menopausal and transitional symptoms. Around 66.7% report moderate symptoms and 13.3% report mild symptoms.": "भारत में महिलाओं को रजोनिवृत्ति और संक्रमण काल के गंभीर लक्षण अनुभव होते हैं। लगभग 66.7% महिलाएँ मध्यम और 13.3% हल्के लक्षण बताती हैं।",
  "of university students miss at least one class per menstrual cycle due to pain.": "विश्वविद्यालय की छात्राओं में से कुछ मासिक चक्र के दौरान दर्द के कारण कम-से-कम एक कक्षा छोड़ती हैं।",
  "of school-going and adolescent girls in India suffer from menstrual cramps (dysmenorrhea).": "भारत में स्कूल जाने वाली और किशोरियों में मासिक धर्म के दौरान ऐंठन (डिसमेनोरिया) की समस्या देखी जाती है।",
  "HEALTH | AYURVEDA + VIRTUE | CIVILISATION · 3 STEPS · ENGLISH & HINDI": "स्वास्थ्य | आयुर्वेद + सद्गुण | सभ्यता · 3 चरण · हिंदी और अंग्रेज़ी",
  "Care for my health learning path": "अपने स्वास्थ्य की देखभाल की अध्ययन यात्रा",
  "Health": "स्वास्थ्य",
  "Ayurveda": "आयुर्वेद",
  "Holistic Parenting – 0 to 5 years": "समग्र पालन-पोषण – 0 से 5 वर्ष",
  "Vedic Garbha Vigyan [Encyclopedia]": "वैदिक गर्भ विज्ञान [विश्वकोश]",
};

/* -------------------------------------------------------
   COMPONENT
------------------------------------------------------- */

export function RajaswalaParicharya() {
  const [selectedRoute, setSelectedRoute] =
    useState<RouteKey>("individual");

  const [openOffering, setOpenOffering] = useState<string | null>(
    null,
  );

  const { isHindi, href } = useSiteLocale();
  const t = (copy: string) => (isHindi ? HINDI_COPY[copy] ?? copy : copy);
  const routes = ROUTES.map((item) => ({
    ...item,
    label: t(item.label),
    description: t(item.description),
  }));
  const offerings = OFFERINGS.map((item) => ({
    ...item,
    title: t(item.title),
    badge: t(item.badge),
    audience: t(item.audience),
    description: t(item.description),
    details: t(item.details),
    button: t(item.button),
  }));

  const route = routes.find((item) => item.id === selectedRoute)!;

  const handleRouteChange = (routeId: RouteKey) => {
    setSelectedRoute(routeId);

    const routeItem = routes.find((item) => item.id === routeId);

    if (!routeItem) return;

    window.setTimeout(() => {
      document
        .getElementById(routeItem.target)
        ?.scrollIntoView({
          behavior: "smooth",
          block: "center",
        });
    }, 100);
  };

  const toggleOffering = (id: string) => {
    setOpenOffering((current) => (current === id ? null : id));
  };

  return (
    <main className={styles.rpPage}>
      {/* =================================================
          HERO
      ================================================= */}

      <section className={styles.hero}>
        <div className={styles.container}>
          <div className={styles.heroGrid}>
            <div className={styles.heroContent}>
              <div className={styles.breadcrumb}>
                <Link href={href("/")}>{t("Home")}</Link>
                <span>/</span>
                <Link href={href("/learning-paths")}>{t("Learning Paths")}</Link>
                <span>/</span>
                <span>{t("Rajaswala Paricharya")}</span>
              </div>

              <div className={styles.eyebrow}>
  <Image
    src="/figma/stream-art-swasthya.png"
    alt="Swasthya"
    width={30}
    height={30}
    className={styles.eyebrowImage}
  />

  <span>
    {t("LEARNING PATH · RAJASWALA PARICHARYA (RP)")}
  </span>
</div>

              <h1>
                {t("Holistic health for women")}
                <br />
                {t("with Ayurveda")}
              </h1>

              <p className={styles.heroLead}>
                {isHindi
                  ? "रजस्वला परिचर्या एक सुव्यवस्थित शिक्षण एवं अनुप्रयोग कार्यक्रम है, जो मासिक धर्म की आयुर्वेदिक समझ को आधुनिक जीवन से जोड़कर महिलाओं के आजीवन समग्र स्वास्थ्य में सहायता करता है। इसमें व्यक्तिगत अध्ययन, संस्थागत कार्यशालाएँ, विशेषज्ञ मार्गदर्शन और आयु-अनुकूल शैक्षिक संसाधन शामिल हैं।"
                  : "Rajaswala Paricharya is a structured learning and application program that brings the key to a woman’s lifelong holistic health, the Ayurvedic understanding of period care, into contemporary life: through individual learning, institutional workshops, expert guidance and age-appropriate educational resources."}
              </p>

              <div className={styles.heroHighlights}>
                <a
                  href="#offering-course"
                  className={styles.heroHighlight}
                >
                  <strong>{t("Individual course")}</strong>
                  <small>{t("for all women")}</small>
                </a>

                <a
                  href="#offering-workshops"
                  className={styles.heroHighlight}
                >
                  <strong>{t("Institutional workshops")}</strong>
                  <small>{t("for organisations")}</small>
                </a>

                <a
                  href="#offering-comics"
                  className={styles.heroHighlight}
                >
                  <strong>{t("RP Comics")}</strong>
                  <small>{t("for girls aged 10 to 16")}</small>
                </a>
              </div>

              <div className={styles.heroActions}>
                <Link
                  href={href(LINKS.course)}
                  className={styles.primaryButton}
                >
                  {t("Explore the online course")}
                  <ArrowRight size={16} />
                </Link>

                <button
                  type="button"
                  className={styles.secondaryButton}
                  onClick={() =>
                    document
                      .getElementById("route-selector")
                      ?.scrollIntoView({
                        behavior: "smooth",
                      })
                  }
                >
                  Choose your route
                  <ArrowDown size={16} />
                </button>
              </div>
            </div>

            <div className={styles.heroVisual}>
              <div className={styles.heroImageFrame}>
                <Image
  src="/figma/rp-hero.png"
  alt={t("Rajaswala Paricharya learning program")}
  width={700}
  height={700}
  priority
  className={styles.heroImage}
/>

                <div className={styles.heroImageFallback}>
                  <Heart size={42} strokeWidth={1.2} />
                  <span>{t("Rajaswala Paricharya")}</span>
                </div>
              </div>

              <div className={styles.heroFloatingNote}>
                <strong>{t("Follow Rajaswala Paricharya")}</strong>
                <span>
                  Honour your cycle. Empower your journey.
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =================================================
          ROUTE SELECTOR
      ================================================= */}

      <section
        className={styles.routeSection}
        id="route-selector"
      >
        <div className={styles.container}>
          <div className={styles.routeTop}>
            <h2>{t("Choose your route")}</h2>

            <div
              className={styles.routeChips}
              role="group"
              aria-label={t("Choose your learning route")}
            >
              {routes.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  className={`${styles.routeChip} ${
                    selectedRoute === item.id
                      ? styles.routeChipActive
                      : ""
                  }`}
                  onClick={() => handleRouteChange(item.id)}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>

          <div className={styles.routeMessage}>
            <Check size={16} />
            <span>{route.description}</span>
          </div>

          <p className={styles.routeNote}>
            {isHindi
              ? "संस्थाओं के लिए: कार्यशालाओं या दीर्घकालिक एकीकरण पर विचार कर रहे स्कूल, कॉलेज, विश्वविद्यालय, कॉर्पोरेट और अन्य संगठन। अभिभावकों एवं शिक्षकों के लिए: 10 से 16 वर्ष की बालिकाओं को मासिक धर्म की देखभाल और भावनात्मक स्वास्थ्य समझाने हेतु RP कॉमिक्स सहित उपयुक्त संसाधन।"
              : "Institutions: schools, colleges, universities, corporations and other organisations considering workshops or longer-term integration. Parents and educators: a suitable resource to help girls aged 10 to 16 understand period care and emotional well-being, including the RP comics."}
          </p>
        </div>
      </section>

      {/* =================================================
          {t("RP IN PRACTICE")}
      ================================================= */}

      <section className={styles.practiceSection}>
        <div className={styles.container}>
          <div className={styles.practiceHeader}>
            <div>
              <span className={`${styles.eyebrow} ${styles.practiceEyebrow}`}>
  RP IN PRACTICE
</span>

              <h2>{t("Rajaswala Paricharya in practice")}</h2>
            </div>

            <p>
{t("Why the RP program matters for companies, universities and schools.")}
            </p>
          </div>

          <div className={styles.practiceGrid}>
            <div className={styles.practiceStat}>
              <strong>~20%</strong>
              <h3>{t("Corporate")}</h3>
              <p>
                {isHindi ? "भारत में महिलाओं को रजोनिवृत्ति और संक्रमण काल के गंभीर लक्षण अनुभव होते हैं। लगभग 66.7% महिलाएँ मध्यम और 13.3% हल्के लक्षण बताती हैं।" : "of women in India experience severe menopausal and transitional symptoms. Around 66.7% report moderate symptoms and 13.3% report mild symptoms."}
              </p>
            </div>

            <div className={styles.practiceStat}>
              <strong>Up to 54.6%</strong>
              <h3>{t("College / University")}</h3>
              <p>
                {isHindi ? "विश्वविद्यालय की छात्राओं में से कुछ मासिक चक्र के दौरान दर्द के कारण कम-से-कम एक कक्षा छोड़ती हैं।" : "of university students miss at least one class per menstrual cycle due to pain."}
              </p>
            </div>

            <div className={styles.practiceStat}>
              <strong>70.2 to 80%</strong>
              <h3>{t("School")}</h3>
              <p>
                {isHindi ? "भारत में स्कूल जाने वाली और किशोरियों में मासिक धर्म के दौरान ऐंठन (डिसमेनोरिया) की समस्या देखी जाती है।" : "of school-going and adolescent girls in India suffer from menstrual cramps (dysmenorrhea)."
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* =================================================
          UNDERSTANDING RP
      ================================================= */}

      <section className={styles.understandingSection}>
        <div className={styles.container}>
          <div className={styles.understandingHeader}>
            <span className={styles.eyebrow}>
              {t("UNDERSTANDING RP")}
            </span>

            <div>
              <h2>
{t("Did you know that Ayurveda has a dedicated shastric text for maintaining health for a woman?")}
              </h2>

              <p>
{isHindi
                  ? "रजस्वला परिचर्या मासिक धर्म के दौरान महिलाओं के स्वास्थ्य की देखभाल के लिए आयुर्वेदिक मार्गदर्शन है। इन सिद्धांतों को समझकर और अपनाकर आप मासिक धर्म की देखभाल के बारे में सोच-समझकर निर्णय ले सकती हैं और अपने दीर्घकालिक स्वास्थ्य का समर्थन कर सकती हैं।"
                  : "Rajaswala Paricharya is Ayurveda’s guidance for caring for a woman’s health during her period. Understanding and applying these principles can help you make informed choices about period care, support your lifelong well-being, and avoid unnecessary treatments and expenses where possible."}
              </p>
            </div>
          </div>

          <div className={styles.understandingFlow}>
            {/* CARD 1 */}

            <article className={styles.shastraCard}>
              <div className={styles.cardEyebrow}>
                {t("1 · THE SHASTRA")}
              </div>

              <div className={styles.shastraBooks}>
                <div className={styles.book}>
                  <span>Charak</span>
                  <span>Samhita</span>
                  <small>चरक संहिता</small>
                </div>

                <div className={styles.book}>
                  <span>Bhav</span>
                  <span>Prakash</span>
                  <small>भाव प्रकाश</small>
                </div>

                <div className={styles.book}>
                  <span>Sushrut</span>
                  <span>Samhita</span>
                  <small>सुश्रुत संहिता</small>
                </div>
              </div>

              <p className={styles.shastraFootnote}>
                Three source texts, from RP course Unit 1, LM1
              </p>
            </article>

            {/* CARD 2 */}

            <article className={styles.crampsCard}>
              <div className={styles.cardEyebrow}>
                {t("2 · PAINFUL PERIODS")}
              </div>

              

              <div className={styles.crampsGif}>
                <img
                  src="/figma/rp-cramps-01.gif"
                  alt="Understanding menstrual cramps"
                />
              </div>
            </article>

            {/* CARD 3 */}

            <article className={styles.courseCard}>
              <a href={href(LINKS.course)}>
                <div className={styles.courseCardImage}>
                  <img
                    src="/figma/rp-cou.png"
                    alt="Rajaswala Paricharya online course"
                  />
                </div>

                <div className={styles.courseCardContent}>
                  <div className={styles.cardEyebrow}>
                    {t("3 · THE COURSE")}
                  </div>

                  <h3>Rajaswala Paricharya</h3>

                  <p>online course</p>

                
                </div>
              </a>
            </article>

            {/* CARD 4 */}

            <article className={styles.healthyCard}>
              <div className={styles.cardEyebrow}>
                {t("4 · A HEALTHY PERIOD")}
              </div>

              <h3>{t("Three signs of a healthy period")}</h3>

              <ul>
                <li>
                  <Check size={14} />
                  <span>
{t("Healthy menstrual blood is like lac dye or rabbit blood")}
                  </span>
                </li>

                <li>
                  <Check size={14} />
                  <span>
{t("No cramps or discomfort in the body during periods")}
                  </span>
                </li>

                <li>
                  <Check size={14} />
                  <span>
{t("The body feels light and energetic when periods end")}
                  </span>
                </li>
              </ul>
            </article>
          </div>

          <div className={styles.understandingCTA}>
            <Link
              href={href(LINKS.course)}
              className={styles.primaryButton}
            >
              Explore the online course
              <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* =================================================
          PROGRAM OFFERINGS
      ================================================= */}

      <section className={styles.programSection}>
        <div className={styles.container}>
          <div className={styles.programHeader}>
            <span className={styles.eyebrow}>
              {t("THE RP PROGRAM")}
            </span>

            <h2>{t("One program, multiple ways to engage")}</h2>

            <p>
              {isHindi
                ? "रजस्वला परिचर्या को सीखने और जीवन में अपनाने के चार माध्यम: ऑनलाइन पाठ्यक्रम, RP कॉमिक्स, संस्थागत कार्यशालाएँ और वेबिनार एवं लाइव प्रश्नोत्तर।"
                : "Four offerings to learn and apply Rajaswala Paricharya: online course, RP Comics, institutional workshops and webinars and live Q&A."}
            </p>
          </div>

          <div className={styles.offeringsGrid}>
            {offerings.map((item) => {
              const Icon = item.icon;
              const isOpen = openOffering === item.id;

              const offeringId = `offering-${item.id}`;

              return (
                <article
                  key={item.id}
                  id={offeringId}
                  className={`${styles.offeringCard} ${
                    item.featured
                      ? styles.offeringFeatured
                      : ""
                  } ${
                    isOpen ? styles.offeringOpen : ""
                  }`}
                >
                  <div className={styles.offeringTop}>
                    <div className={styles.offeringIcon}>
                      <Icon size={18} />
                    </div>

                    <span className={styles.offeringNumber}>
                      {item.number}
                    </span>
                  </div>

                  <span className={styles.offeringBadge}>
                    {item.badge}
                  </span>

                  <h3>{item.title}</h3>

                  <span className={styles.offeringAudience}>
                    {item.audience}
                  </span>

                  <p className={styles.offeringDescription}>
                    {item.description}
                  </p>

                  <button
                    type="button"
                    className={styles.detailsToggle}
                    onClick={() => toggleOffering(item.id)}
                    aria-expanded={isOpen}
                  >
                    <span>{t("View details")}</span>

                    {isOpen ? (
                      <ChevronUp size={15} />
                    ) : (
                      <ChevronDown size={15} />
                    )}
                  </button>

                  {isOpen && (
                    <div className={styles.offeringDetails}>
                      <p>{item.details}</p>
                    </div>
                  )}

                  {item.external ? (
                    <a
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={styles.offeringButton}
                    >
                      {item.button}
                      <ExternalLink size={13} />
                    </a>
                  ) : (
                    <Link
                      href={href(item.href)}
                      className={styles.offeringButton}
                    >
                      {item.button}
                      <ArrowRight size={13} />
                    </Link>
                  )}
                </article>
              );
            })}
          </div>

          {/* ADDITIONAL OPTIONS */}

          <div className={styles.additionalOptions}>
            <div className={styles.additionalIntro}>
              <span className={styles.eyebrow}>
                {t("ADDITIONAL OPTIONS")}
              </span>

              <h3>{t("For deeper, longer-term engagement")}</h3>
            </div>

            <div className={styles.additionalCard}>
              <h4>
                {t("Institutional curriculum / ERP integration")}
              </h4>

              <p>
                {isHindi ? "एकीकरण संबंधी आवश्यकताएँ साझा की जानी हैं।" : "Integration requirements to be provided"}
              </p>

              <Link href={href(LINKS.workshop)}>
                {t("Enquire")}
                <ArrowRight size={13} />
              </Link>
            </div>

            <div className={styles.additionalCard}>
              <h4>{t("Expert consultation")}</h4>

              <p>
                {isHindi ? "डॉ. पूजा मकाडिया / संस्कृतिआर्य गुरुकुलम के साथ।" : "With Dr Pooja Makadia / Sanskruti Arya Gurukulam."}
              </p>

              <Link href={href(LINKS.consultation)}>
                {t("Request a consultation")}
                <ArrowRight size={13} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* =================================================
          RP COMICS
      ================================================= */}

      <section className={styles.comicsSection}>
        <div className={styles.container}>
          <div className={styles.comicsGrid}>
            <div className={styles.comicsPreview}>
  <iframe
    src="/scorm/rp-comics-preview/res/index.html"
    title={t("Rajaswala Paricharya")}
    className={styles.flipbookFrame}
    allowFullScreen
    loading="lazy"
  />

  {/* <div className={styles.comicsFloatingNote}>
    <strong>{t("Preview the RP Comics flipbook")}</strong>
    <span>
      {t("Explore the digital comic preview.")}
    </span>
  </div> */}
</div>

            <div className={styles.comicsContent}>
              <span className={styles.eyebrow}>
                {t("RP COMICS · FOR GIRLS AGED 10 TO 16")}
              </span>

              <h2>{t("Age-appropriate learning")}</h2>

              <ul className={styles.comicsBenefits}>
                <li>
                  <Check size={16} />
                  <span>
                    {t("One product for individual copies, for parents and families.")}
                  </span>
                </li>

                <li>
                  <Check size={16} />
                  <span>
                    {t("Bulk orders for schools and institutions.")}
                  </span>
                </li>

                <li>
                  <Check size={16} />
                  <span>
                    {t("Preview the comic, then pre-order through the digital flipbook.")}
                  </span>
                </li>
              </ul>

              <Link
                href={href(LINKS.comics)}
                className={styles.primaryButton}
              >
                {t("Visit the RP Comics page")}
                <ArrowRight size={16} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* =================================================
          FINAL CTA
      ================================================= */}

      <section className={styles.finalCTA}>
        <div className={styles.container}>
          <h2>{t("Ready to take the next step?")}</h2>

          <p>{t("Choose your next step.")}</p>

          <div className={styles.finalCTAButtons}>
            <Link
              href={href(LINKS.workshop)}
              className={styles.finalPrimary}
            >
              {t("Request an institutional workshop")}
            </Link>

            <Link
              href={href(LINKS.course)}
              className={styles.finalSecondary}
            >
              Explore the online course
            </Link>

            <Link
              href={href(LINKS.mailingList)}
              className={styles.finalSecondary}
            >
              {t("Join the RP mailing list")}
            </Link>
          </div>

          <Link
            href={href(LINKS.comics)}
            className={styles.parentsLink}
          >
            {t("Parents and educators: explore RP Comics")}
            <ArrowRight size={14} />
          </Link>
        </div>
      </section>

      {/* =================================================
          CARE FOR YOURSELF
      ================================================= */}

      <section className={styles.careSection}>
        <div className={styles.container}>
          <h2>{t("Care for yourself")}</h2>

          <div className={styles.carePathCard}>
            <Link
              href={href(LINKS.carePath)}
              className={styles.carePathImage}
            >
              <img
                src="/figma/about-collage-2.png"
                alt="Care for my health learning path"
              />
            </Link>

            <div className={styles.carePathContent}>
              <div className={styles.carePathMeta}>
                <span className={styles.carePathIcons}>
  <img
    src="/figma/stream-art-swasthya.png"
    alt={t("Health")}
  />
  <img
    src="/figma/stream-art-dharma.png"
    alt={t("Ayurveda")}
  />
</span>

                <span>
                  {t("HEALTH | AYURVEDA + VIRTUE | CIVILISATION · 3 STEPS · ENGLISH & HINDI")}
                </span>
              </div>

              <h3>{t("Care for my health")}</h3>

              <p>
                {t("Care for your body and your child through each stage: menstruation, pregnancy and early motherhood.")}
              </p>

              <div className={styles.careSteps}>
                <div className={styles.careStep}>
                  <span className={styles.stepNumber}>1</span>

                  <span>Rajaswala Paricharya</span>

                  <small>{isHindi ? "ई-लर्निंग · ₹251" : "E-Learning · ₹251"}</small>
                </div>

                <div className={styles.careStep}>
                  <span className={styles.stepNumber}>2</span>

                  <span>
                    {t("Vedic Garbha Vigyan [Encyclopedia]")}
                  </span>

                  <small>{isHindi ? "ई-पुस्तक · ₹251" : "E-book · ₹251"}</small>
                </div>

                <div className={styles.careStep}>
                  <span className={styles.stepNumber}>3</span>

                  <span>
                    {t("Holistic Parenting – 0 to 5 years")}
                  </span>

                  <small>{isHindi ? "ई-लर्निंग · ₹551" : "E-Learning · ₹551"}</small>
                </div>
              </div>

              <div className={styles.carePathFooter}>
                <div>
                  <strong>₹1,053</strong>
                  <small>{t("Total of all three steps")}</small>
                </div>

                <Link
                  href={href(LINKS.carePath)}
                  className={styles.carePathButton}
                >
                  {t("View path")}
                  <ArrowRight size={15} />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}