import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Contact Brahm Varchas for course enquiries, payment support and institutional workshops.",
  alternates: {
    languages: {
      en: "/contact",
      hi: "/hi/contact",
      "x-default": "/contact",
    },
  },
};

export default function ContactLayout({
  children,
}: LayoutProps<"/contact">) {
  return children;
}
