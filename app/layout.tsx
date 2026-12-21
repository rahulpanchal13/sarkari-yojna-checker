import type { Metadata } from "next";
import {
  Geist,
  Noto_Sans_Gujarati,
  Noto_Sans_Devanagari,
} from "next/font/google";
import "./globals.css";
import { cn } from "@/lib/utils";
import { ThemeProvider } from "@/components/ThemeProvider";

const geist = Geist({ subsets: ["latin"], variable: "--font-geist" });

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
      suppressHydrationWarning
      className={cn(
        "h-full antialiased",
        geist.variable,
        notoGujarati.variable,
        notoDevanagari.variable,
        "font-sans"
      )}
    >
      <body className="min-h-full flex flex-col bg-background text-foreground text-sm leading-relaxed sm:text-[15px]">
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
