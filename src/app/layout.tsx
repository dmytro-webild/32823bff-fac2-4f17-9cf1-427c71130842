import type { Metadata } from "next";
import { Halant } from "next/font/google";
import { Inter } from "next/font/google";
import "./globals.css";
import "@/lib/gsap-setup";
import { ServiceWrapper } from "@/components/ServiceWrapper";
import Tag from "@/tag/Tag";
import { getVisualEditScript } from "@/utils/visual-edit-script";
import { Public_Sans } from "next/font/google";



export const metadata: Metadata = {
  title: 'BJ Saloon Lahore | Eid Special Makeup & Styling',
  description: 'Celebrate Eid in style with BJ Saloon Lahore\'s luxurious bridal makeup, party makeup, hair styling, facials, and mehndi services. Book your festive transformation today!',
  keywords: ["BJ Saloon Lahore, Eid special, bridal makeup Lahore, party makeup Lahore, hair styling, facial, mehndi, luxury saloon, beauty services Lahore, Eid transformation"],
  openGraph: {
    "title": "BJ Saloon Lahore | Eid Special Makeup & Styling",
    "description": "Celebrate Eid in style with BJ Saloon Lahore's luxurious bridal makeup, party makeup, hair styling, facials, and mehndi services. Book your festive transformation today!",
    "url": "https://www.bjsaloon.com",
    "siteName": "BJ Saloon",
    "images": [
      {
        "url": "http://img.b2bpic.net/free-photo/natural-woman-studio-medium-shot_23-2148398576.jpg",
        "alt": "Glamorous bridal makeup session at BJ Saloon Lahore"
      }
    ],
    "type": "website"
  },
  twitter: {
    "card": "summary_large_image",
    "title": "BJ Saloon Lahore | Eid Special Makeup & Styling",
    "description": "Celebrate Eid in style with BJ Saloon Lahore's luxurious bridal makeup, party makeup, hair styling, facials, and mehndi services. Book your festive transformation today!",
    "images": [
      "http://img.b2bpic.net/free-photo/natural-woman-studio-medium-shot_23-2148398576.jpg"
    ]
  },
  robots: {
    "index": true,
    "follow": true
  },
};

const publicSans = Public_Sans({
  variable: "--font-public-sans",
  subsets: ["latin"],
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <ServiceWrapper>
        <body className={`${publicSans.variable} antialiased`}>
          <Tag />
          {children}
          <script
              dangerouslySetInnerHTML={{
                  __html: `${getVisualEditScript()}`
              }}
          />
        </body>
      </ServiceWrapper>
    </html>
  );
}
