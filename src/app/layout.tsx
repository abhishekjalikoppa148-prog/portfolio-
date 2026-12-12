import type { Metadata } from "next";
import "@fontsource/cormorant-garamond/500.css";
import "@fontsource/cormorant-garamond/600.css";
import "@fontsource/cormorant-garamond/700.css";
import "@fontsource/plus-jakarta-sans/400.css";
import "@fontsource/plus-jakarta-sans/500.css";
import "@fontsource/plus-jakarta-sans/600.css";
import "@fontsource/plus-jakarta-sans/700.css";
import "@fontsource/jetbrains-mono/400.css";
import "@fontsource/jetbrains-mono/500.css";
import "./globals.css";
import { ThemeProvider } from "@/components/ThemeProvider";

export const metadata: Metadata = {
  metadataBase: new URL("https://abhishekportfolio.vercel.app"),
  title: "Abhishek J. — Computer Science & Engineering Portfolio",
  description:
    "3D developer portfolio of Abhishek J., a 3rd-year B.E. Computer Science & Engineering student at BIET, Davangere. Passionate about Coding, AI, Machine Learning, and Full-Stack Development.",
  keywords: [
    "Abhishek J.",
    "Computer Science and Engineering",
    "BIET Davangere",
    "AI ML Portfolio",
    "Full-Stack Developer",
    "Software Development Intern",
    "NeuroMitra",
    "RoboFiesta",
    "3D Developer Portfolio",
  ],
  authors: [{ name: "Abhishek J." }],
  openGraph: {
    title: "Abhishek J. — Software Developer & AI/ML Portfolio",
    description:
      "Passionate About Coding, AI & Technology. Explore 3D interactive projects, technical skills, and resume of Abhishek J.",
    url: "https://abhishekportfolio.vercel.app",
    siteName: "Abhishek J. Portfolio",
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Abhishek J. — Computer Science & Engineering Portfolio",
    description:
      "Passionate About Coding, AI & Technology. 3D interactive portfolio showcasing NeuroMitra, RoboFiesta, and full-stack skills.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" suppressHydrationWarning className="h-full antialiased">
      <body className="min-h-full flex flex-col selection:bg-[#c9a96e]/30 selection:text-current">
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
