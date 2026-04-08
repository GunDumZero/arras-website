import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "ARRA's Motorcycle & More | E-Bikes, Fietsen & Services in Suriname",
  description:
    "ARRA's Motorcycle & More - Uw specialist in e-bikes, fietsen, bromfietsen, onderdelen, reparatie, onderhoud en road tech assistance in Suriname.",
  keywords:
    "ARRA's, e-bikes, fietsen, bromfietsen, Suriname, reparatie, onderhoud, road assistance",
  openGraph: {
    title: "ARRA's Motorcycle & More",
    description: "E-Bikes, Fietsen & Bromfietsen | Services & Road Assistance in Suriname",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="nl"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
