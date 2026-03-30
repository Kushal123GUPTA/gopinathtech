import { Inter, Outfit } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800", "900"],
});

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800", "900"],
});

export const metadata = {
  title: "Gopinath.tech - Digital Marketing, AI Solutions & Web Development",
  description:
    "Transform your business with Gopinath.tech. We offer cutting-edge digital marketing, AI-powered solutions, and custom web development services to help your brand grow.",
  keywords:
    "digital marketing, AI services, web development, SEO, social media marketing, Gopinath.tech",
  openGraph: {
    title: "Gopinath.tech - Digital Marketing & AI Solutions",
    description:
      "Transform your business with cutting-edge digital marketing, AI-powered solutions, and custom web development.",
    type: "website",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${inter.variable} ${outfit.variable}`}>
      <body>
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
