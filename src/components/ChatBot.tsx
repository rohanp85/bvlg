"use client";

import Script from "next/script";

export default function ChatBot() {
  return (
    <Script
      src="https://learning.brahmvarchas.org/site-assistant.js"
      data-key="vak_pub_2a384342ba042a72864f83f227f4501dca4737fe505751e1"
      data-site="store"
      strategy="afterInteractive"
    />
  );
}