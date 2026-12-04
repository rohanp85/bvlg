import type { Metadata } from "next";
import KnowledgeStreamsPage from "@/components/knowledge-streams/KnowledgeStreamsPage";

export const metadata: Metadata = {
  title: "Knowledge Streams | Brahm Varchas Shiksha",
  description:
    "Explore the six streams of Indian knowledge, education, Ayurveda, scriptures, culture, and traditional skills.",
  alternates: {
    languages: { en: "/knowledge-streams", hi: "/hi/knowledge-streams", "x-default": "/knowledge-streams" },
  },
};

export default function Page() {
  return <KnowledgeStreamsPage />;
}