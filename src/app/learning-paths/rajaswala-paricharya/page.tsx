import type { Metadata } from "next";
import { RajaswalaParicharya } from "@/components/rajaswala-paricharya/RajaswalaParicharya";
import { getLocalizedAlternates, getSiteLocale } from "@/lib/i18n/server";

export async function generateMetadata(): Promise<Metadata> {
  const isHindi = (await getSiteLocale()) === "hi";
  return {
    title: isHindi
      ? "रजस्वला परिचर्या | महिलाओं का समग्र स्वास्थ्य"
      : "Rajaswala Paricharya | Holistic Health for Women",
    description: isHindi
      ? "महिलाओं के समग्र स्वास्थ्य, आयुर्वेदिक मासिक धर्म देखभाल, व्यक्तिगत अध्ययन, कार्यशालाओं और आयु-अनुकूल संसाधनों पर आधारित शिक्षण कार्यक्रम।"
      : "Explore Rajaswala Paricharya, an Ayurvedic learning and application program for women's holistic health, individual learning, workshops and age-appropriate resources.",
    alternates: await getLocalizedAlternates("/learning-paths/rajaswala-paricharya"),
  };
}

export default function RajaswalaParicharyaPage() {
  return <RajaswalaParicharya />;
}
