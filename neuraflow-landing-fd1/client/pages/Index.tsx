import { useEffect, useState } from "react";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Features from "@/components/Features";
import TrustedCompanies from "@/components/TrustedCompanies";
import Pricing from "@/components/Pricing";
import Testimonials from "@/components/Testimonials";
import Footer from "@/components/Footer";

export default function Index() {
  const [isDark, setIsDark] = useState(true);

  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [isDark]);

  return (
    <div className="min-h-screen bg-background">
      <Navbar isDark={isDark} setIsDark={setIsDark} />
      <Hero />
      <Features />
      <TrustedCompanies />
      <Pricing />
      <Testimonials />
      <Footer />
    </div>
  );
}
