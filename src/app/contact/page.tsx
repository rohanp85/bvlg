"use client";


import type { Metadata } from "next";
import Link from "next/link";
import { ContactForm } from "@/components/contact/ContactForm";
import s from "@/components/contact/Contact.module.css";
import { RpForm } from "@/components/contact/RpForm";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { CONTACT, SOCIAL_CHIPS } from "@/content/site";
import { useSiteLocale } from "@/lib/i18n/use-site-locale";

export const metadata: Metadata = {
  title: "Contact us",
  description:
    "Questions about a course or a payment? Write to Brahm Varchas, message us on WhatsApp, or send an RP workshop query for your institution.",
  alternates: { canonical: "/contact" },
};

const ANSWERS = [
  { label: "FAQs", href: "/faqs" },
  { label: "Refund Policy", href: "/refund-policy" },
  { label: "Terms of use", href: "/terms-of-use" },
  { label: "Privacy Policy", href: "/privacy-policy" },
  { label: "International payments", href: "/faqs#payments" },
];

const OFFICES = [
  {
    name: "Brahm Varchas Shiksha Private Limited",
    address: [
      "Gangapuram, Viman Nagar, Pune,",
      "Maharashtra 411014, India",
    ],
  },
  {
    name: "Brahm Varchas Education Society",
    address: [
      "Prasun Dham, Thergaon, Pune,",
      "Maharashtra 411033, India",
    ],
  },
];

/** Contact Us (Figma 124:5037). */
export default function ContactPage() {\n  const { isHindi, href } = useSiteLocale();
  const socials = SOCIAL_CHIPS.filter((x) => Boolean(x.href));

  const quick = [
    {
      label: isHindi ? "ईमेल करें" : "Email us",
      value: CONTACT.email,
      cta: isHindi ? "हमें लिखें →" : "Write to us →",
      href: `mailto:${CONTACT.email}`,
      icon: "/figma/icon-mail.svg",
    },
    {
      label: isHindi ? "व्हाट्सऐप करें" : "WhatsApp us",
      value: CONTACT.whatsappDisplay,
      cta: isHindi ? "व्हाट्सऐप पर चैट करें →" : "Chat on WhatsApp →",
      href: CONTACT.whatsappUrl,
      icon: "/figma/icon-whatsapp.svg",
      external: true,
    },
    {
      label: isHindi ? "संस्थानों के लिए RP कार्यशालाएँ" : "RP workshops for institutions",
      value: CONTACT.rpEmail,
      cta: isHindi ? "कार्यशाला के लिए पूछताछ भेजें ↓" : "Send a workshop query ↓",
      href: "#rp-workshop",
      icon: "/figma/icon-institution.svg",
    },
  ];

  return (
    <>
      <section className={s.hero} aria-labelledby="contact-title">
        <div className={`wrap ${s.heroInner}`}>
          <div className={s.heroHead}>
            <Breadcrumb
              items={[
                { label: isHindi ? "मुख्य पृष्ठ" : "Home", href: href("/") },
                { label: isHindi ? "संपर्क करें" : "Contact us", href: href("/contact") },
              ]}
            />

            <p className={s.eyebrow}>{isHindi ? "संपर्क करें" : "Contact us"}</p>

            <h1 id="contact-title" className={s.h1}>
              {isHindi ? "हम आपसे सुनना चाहेंगे।" : "We’d love to hear from you."}
            </h1>

            <p className={s.lead}>
              {isHindi ? "पाठ्यक्रम या भुगतान से जुड़ा कोई प्रश्न है? हमें लिखें या व्हाट्सऐप पर संदेश भेजें।" : "Questions about a course or a payment? Write to us, or message us on WhatsApp."}
            </p>
          </div>

          <ul className={s.quick}>
            {quick.map((q) => (
              <li key={q.label}>
                <a
                  href={q.href}
                  className={s.quickCard}
                  {...(q.external
                    ? {
                        target: "_blank",
                        rel: "noopener noreferrer",
                      }
                    : {})}
                >
                  <span className={s.quickIcon} aria-hidden="true">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={q.icon} alt="" width={24} height={24} />
                  </span>

                  <span className={s.quickText}>
                    <span className={s.quickLabel}>{q.label}</span>
                    <span className={s.quickValue}>{q.value}</span>
                    <span className={s.quickCta}>
                      {q.cta}
                      {q.external && (
                        <span className="sr-only">
                          {" "}
                          (opens in a new tab)
                        </span>
                      )}
                    </span>
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className={s.main} aria-label={isHindi ? "हमें संदेश भेजें" : "Send us a message"}>
        <div className={`wrap ${s.mainInner}`}>
          <ContactForm />

          <aside className={s.side}>
            <nav className={s.answers} aria-labelledby="answers-title">
              <p className={s.answersEyebrow}>{isHindi ? "लिखने से पहले" : "Before you write"}</p>

              <h2 id="answers-title" className={s.answersTitle}>
                {isHindi ? "त्वरित उत्तर" : "Quick answers"}
              </h2>

              {ANSWERS.map((a) => (
                <Link key={a.label} href={a.href}>
                  {a.label}
                  <span aria-hidden="true">→</span>
                </Link>
              ))}
            </nav>

            <section
              className={s.office}
              aria-labelledby="office-title"
            >
              <p className={s.answersEyebrow}>{isHindi ? "हमारे कार्यालय" : "Our offices"}</p>

              {OFFICES.map((office, index) => (
                <div
                  className={s.officeItem}
                  key={office.name}
                >
                  {index === 0 ? (
                    <h2
                      id="office-title"
                      className={s.officeHeading}
                    >
                      {office.name}
                    </h2>
                  ) : (
                    <h3 className={s.officeHeading}>
                      {office.name}
                    </h3>
                  )}

                  <address className={s.officeAddress}>
                    {office.address.map((line, lineIndex) => (
                      <span key={line}>
                        {line}
                        {lineIndex < office.address.length - 1 && <br />}
                      </span>
                    ))}
                  </address>
                </div>
              ))}
            </section>

            {socials.length > 0 && (
              <div className={s.follow}>
                <p className={s.answersEyebrow}>
                  {isHindi ? "ब्रह्मवर्चस से जुड़ें" : "Follow Brahm Varchas"}
                </p>

                <ul className={s.socials}>
                  {socials.map((x) => (
                    <li key={x.name}>
                      <a
                        href={x.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${x.name} (opens in a new tab)`}
                      >
                        {x.mark}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </aside>
        </div>
      </section>

      <section
        id="rp-workshop"
        className={s.rp}
        aria-labelledby="rp-title"
      >
        <div className={`wrap ${s.rpInner}`}>
          <div className={s.rpCopy}>
            <p className={s.eyebrow}>
              {isHindi ? "विद्यालयों, महाविद्यालयों और संस्थानों के लिए" : "For schools, colleges & organisations"}
            </p>

            <h2 id="rp-title" className={s.rpTitle}>
              Bring a Rajaswala Paricharya (RP) workshop to your institution
            </h2>

            <p className={s.lead}>
              We conduct RP workshops for corporates, colleges, universities
              and schools. Share a few details and our team will write back.
            </p>

            <p className={s.rpEmail}>
              Or email{" "}
              <a href={`mailto:${CONTACT.rpEmail}`}>
                {CONTACT.rpEmail}
              </a>
            </p>
          </div>

          <RpForm to={CONTACT.rpEmail} />
        </div>
      </section>
    </>
  );
}
