import type { Metadata } from "next";
import {
  Plus_Jakarta_Sans,
  Noto_Sans_Gujarati,
  Noto_Sans_Devanagari,
} from "next/font/google";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

const notoGujarati = Noto_Sans_Gujarati({
  variable: "--font-gujarati",
  subsets: ["gujarati"],
  weight: ["400", "500", "600", "700"],
});

const notoDevanagari = Noto_Sans_Devanagari({
  variable: "--font-devanagari",
  subsets: ["devanagari"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title:
    "Sarkari Yojna Checker | સરકારી યોજના પાત્રતા, ડોક્યુમેન્ટ અને છેલ્લી તારીખ",
  description:
    "Check your eligibility for Indian Central & Gujarat Government Schemes (Scholarship, Khedut Sahay, PM Awas, MSME Mudra Loan, Senior Citizen) in Gujarati, Hindi & English with interactive document checklists and last date alerts.",
  keywords: [
    "Sarkari Yojna",
    "Sarkari Yojana Eligibility Checker",
    "Gujarat Government Schemes",
    "iKhedut Yojana",
    "Digital Gujarat Scholarship",
    "PM Kisan",
    "PM Awas Yojana",
    "Mudra Loan",
    "સરકારી યોજના",
    "ખેડૂત સહાય",
    "શિષ્યવૃત્તિ",
    "सरकारी योजना",
  ],
  openGraph: {
    title: "Sarkari Yojna, Documents & Eligibility Checker",
    description:
      "Find eligible Government Schemes, required documents checklist, and application portals in Gujarati, Hindi & English.",
    type: "website",
    locale: "gu_IN",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="gu"
      className={`${plusJakarta.variable} ${notoGujarati.variable} ${notoDevanagari.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#F8FAFC] text-slate-900">
        {children}
      </body>
    </html>
  );
}
