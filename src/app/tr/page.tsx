import React from "react";
import type { Metadata } from "next";
import HomePage from "@/app/page";

export const metadata: Metadata = {
  title: "Nulls Brawl Şekilli Nick & PUBG İsimleri (1 Tıkla Kopyala)",
  description:
    "En havalı Nulls Brawl şekilli nick, Brawl Stars isim önerileri ve PUBG isimleri. Özel semboller ve şekilli harflerle takma adını hemen oluştur ve kopyala.",
  keywords: [
    "pubg isimleri",
    "nulls brawl şekilli nick",
    "pubg havalı isimler",
    "brawl stars isim önerileri",
    "nulls brawl isimleri",
    "şekilli nick",
    "şekilli takma ad",
    "free fire isimleri",
    "şekilli harfler",
  ],
  alternates: {
    canonical: "https://www.nicknamegenerator.io/tr",
    languages: {
      en: "https://www.nicknamegenerator.io",
      tr: "https://www.nicknamegenerator.io/tr",
    },
  },
  openGraph: {
    title: "Nulls Brawl Şekilli Nick & PUBG İsimleri (1 Tıkla Kopyala)",
    description:
      "En havalı Nulls Brawl şekilli nick, Brawl Stars isim önerileri ve PUBG isimleri. Özel semboller ve şekilli harflerle takma adını hemen oluştur ve kopyala.",
    url: "https://www.nicknamegenerator.io/tr",
    siteName: "Nicknamegenerator.io",
    locale: "tr_TR",
    type: "website",
  },
};

export default function TurkishPage() {
  return <HomePage initialLang="TR" />;
}
