import type { Metadata } from "next";
import { RajaswalaParicharya } from "@/components/rajaswala-paricharya/RajaswalaParicharya";

export const metadata: Metadata = {
  title: "Rajaswala Paricharya | Holistic Health for Women",
  description:
    "Explore Rajaswala Paricharya, an Ayurvedic learning and application program for women's holistic health, individual learning, workshops and age-appropriate resources.",
  alternates: {
    canonical: "/learning-paths/rajaswala-paricharya",
  },
};

export default function RajaswalaParicharyaPage() {
  return <RajaswalaParicharya />;
}