import type { Metadata } from "next";
import KnowledgeStreamsPage from "@/components/knowledge-streams/KnowledgeStreamsPage";

export const metadata: Metadata = {
  title: "Knowledge Streams | Brahm Varchas Shiksha",
  description:
    "Explore the six streams of Indian knowledge, education, Ayurveda, scriptures, culture, and traditional skills.",
};

export default function Page() {
  return <KnowledgeStreamsPage />;
}