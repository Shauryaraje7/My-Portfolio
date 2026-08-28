import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Shauryaraje Yadav — Full-Stack Developer",
  description:
    "Full-Stack Developer building web, mobile, AI and business applications for startups, businesses and clients.",
  keywords: [
    "Full-Stack Developer",
    "React",
    "Next.js",
    "React Native",
    "TypeScript",
    "Node.js",
    "PHP",
    "AWS",
    "Shauryaraje Yadav",
    "Liomonk",
  ],
  authors: [{ name: "Shauryaraje Yadav" }],
  creator: "Shauryaraje Yadav",
  openGraph: {
    title: "Shauryaraje Yadav — Full-Stack Developer",
    description:
      "Full-Stack Developer building web, mobile, AI and business applications.",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Shauryaraje Yadav — Full-Stack Developer",
    description:
      "Full-Stack Developer building web, mobile, AI and business applications.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="antialiased">{children}</body>
    </html>
  );
}
