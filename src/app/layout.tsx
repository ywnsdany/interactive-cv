import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Younis Dany — Web Developer & Designer",
  description:
    "Interactive CV/Resume of Younis Dany — Web Developer & Designer from Sana'a, Yemen. 162+ completed projects, 3+ years of experience.",
  keywords: [
    "Younis Dany",
    "Web Developer",
    "Designer",
    "React",
    "Full-Stack",
    "Yemen",
    "Portfolio",
  ],
  authors: [{ name: "Younis Dany" }],
  openGraph: {
    title: "Younis Dany — Web Developer & Designer",
    description:
      "Interactive CV of Younis Dany. 162+ projects, 3+ years experience.",
    url: "https://iam.younis-dany.com",
    siteName: "Younis Dany CV",
    images: [{ url: "https://iam.younis-dany.com/me.png" }],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} h-full antialiased`} suppressHydrationWarning>
      <body className="min-h-full font-sans">{children}</body>
    </html>
  );
}
