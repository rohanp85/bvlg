import type { Metadata } from "next";
import { getLocalizedAlternates, getSiteLocale } from "@/lib/i18n/server";

export async function generateMetadata(): Promise<Metadata> {
  const isHindi = (await getSiteLocale()) === "hi";
  return {
    title: isHindi ? "संपर्क करें" : "Contact Us",
    description: isHindi
      ? "पाठ्यक्रम, भुगतान सहायता और संस्थागत कार्यशालाओं के लिए ब्रह्मवर्चस से संपर्क करें।"
      : "Contact Brahm Varchas for course enquiries, payment support and institutional workshops.",
    alternates: await getLocalizedAlternates("/contact"),
  };
}

export default function ContactLayout({
  children,
}: LayoutProps<"/contact">) {
  return children;
}
