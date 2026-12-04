import type { Metadata } from "next";
import KnowledgeStreamsPage from "@/components/knowledge-streams/KnowledgeStreamsPage";
import { getLocalizedAlternates, getSiteLocale } from "@/lib/i18n/server";

export async function generateMetadata(): Promise<Metadata> {
  const isHindi = (await getSiteLocale()) === "hi";
  return {
    title: isHindi ? "ज्ञान धाराएँ | ब्रह्मवर्चस शिक्षा" : "Knowledge Streams | Brahm Varchas Shiksha",
    description: isHindi
      ? "भारतीय ज्ञान की छह धाराओं—शिक्षा, आयुर्वेद, शास्त्र, संस्कृति और पारंपरिक कौशल—का अन्वेषण करें।"
      : "Explore the six streams of Indian knowledge, education, Ayurveda, scriptures, culture, and traditional skills.",
    alternates: await getLocalizedAlternates("/knowledge-streams"),
  };
}

export default function Page() {
  return <KnowledgeStreamsPage />;
}