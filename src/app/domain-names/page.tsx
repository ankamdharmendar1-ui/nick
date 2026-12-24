import type { Metadata } from "next";
import { ToolPage } from "@/components/ToolPage";

export const metadata: Metadata = {
  title: "Nickname Domain Generator — Gaming Clan & Website Name Ideas",
  description:
    "Generate catchy nickname domain ideas and brandable gaming clan names. Find short, memorable domain names and copy stylish gamer variants in 1 click.",
  keywords: [
    "nickname domain",
    "nicknames for domain",
    "domain nicknames",
    "domain name generator",
    "gaming clan domain names",
    "username generator for domain",
  ],
  alternates: { canonical: "https://www.nicknamegenerator.io/domain-names" },
  openGraph: {
    title: "Nickname Domain Generator — Gaming Clan & Website Name Ideas",
    description:
      "Generate catchy nickname domain ideas and brandable gaming clan names. Find short, memorable domain names and copy stylish gamer variants in 1 click.",
    url: "https://www.nicknamegenerator.io/domain-names",
    siteName: "Nicknamegenerator.io",
    type: "website",
  },
};
export default function DomainNamesPage() {
  return <ToolPage tool="domain-names" />;
}
