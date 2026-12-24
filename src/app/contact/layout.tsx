import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact | Nicknamegenerator.io",
  description:
    "Contact Nicknamegenerator.io for support, symbol suggestions, bug reports, or partnership inquiries.",
  alternates: {
    canonical: "https://www.nicknamegenerator.io/contact",
  },
};

export default function ContactLayout({ children }: { children: React.ReactNode }) {
  return children;
}
