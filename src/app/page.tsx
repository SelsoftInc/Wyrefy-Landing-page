"use client";

import { useEffect } from "react";
import { Navbar } from "@/src/features/landing/components/Navbar";
import { HeroSection } from "@/src/features/landing/components/HeroSection";
import { ThreeWaysSection } from "@/src/features/landing/components/ThreeWaysSection";
import { FeatureStorySection } from "@/src/features/landing/components/FeatureStorySection";
import { PlatformTourSection } from "@/src/features/landing/components/PlatformTourSection";
import { SecuritySection } from "@/src/features/landing/components/SecuritySection";
import { PricingSection } from "@/src/features/landing/components/PricingSection";
import { QuoteWallSection } from "@/src/features/landing/components/QuoteWallSection";
import { FaqSection } from "@/src/features/landing/components/FaqSection";
import { CtaBandSection } from "@/src/features/landing/components/CtaBandSection";
import { Footer } from "@/src/features/landing/components/Footer";
import { ScrollToTop } from "@/src/features/landing/components/ScrollToTop";

const handleAction = () => {
  window.location.href = "https://app.wyrefy.io/signup";
};

function selectPlan(slug: string) {
  if (slug === "enterprise") {
    window.location.href = "/contact";
    return;
  }
  window.location.href = `https://app.wyrefy.io/signup?plan=${slug}`;
}

export default function Home() {
  useEffect(() => {
    let timer: ReturnType<typeof setTimeout>;
    if (window.location.hash) {
      const id = window.location.hash.substring(1);
      const el = document.getElementById(id);
      if (el) {
        timer = setTimeout(() => el.scrollIntoView(), 10);
      }
    }
    return () => {
      if (timer) clearTimeout(timer);
    };
  }, []);

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "SoftwareApplication",
        "@id": "https://wyrefy.io/#software",
        "name": "Wyrefy",
        "url": "https://wyrefy.io",
        "description":
          "Wyrefy is an autonomous AI workspace that turns Figma designs and project context into live, production-grade applications.",
        "applicationCategory": "DeveloperApplication",
        "operatingSystem": "Web",
        "offers": {
          "@type": "Offer",
          "price": "0",
          "priceCurrency": "USD",
          "description": "Contact for enterprise pricing",
        },
        "author": {
          "@type": "Organization",
          "@id": "https://selsoftinc.com/#organization",
          "name": "Selsoft Inc",
          "url": "https://selsoftinc.com",
        },
        "image": "https://wyrefy.io/og-image.png",
        "screenshot": "https://wyrefy.io/og-image.png",
      },
      {
        "@type": "Organization",
        "@id": "https://selsoftinc.com/#organization",
        "name": "Selsoft Inc",
        "url": "https://selsoftinc.com",
        "logo": "https://wyrefy.io/selsoftinc_black.png",
        "sameAs": [
          "https://twitter.com/wyrefy",
          "https://linkedin.com/company/selsoft-inc",
        ],
        "contactPoint": {
          "@type": "ContactPoint",
          "email": "info@selsoftinc.com",
          "contactType": "customer support",
        },
      },
      {
        "@type": "WebSite",
        "@id": "https://wyrefy.io/#website",
        "url": "https://wyrefy.io",
        "name": "Wyrefy",
        "description": "Autonomous AI Frontend Workspace",
        "publisher": {
          "@id": "https://selsoftinc.com/#organization",
        },
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <div className="msp-root min-h-screen relative">
        <Navbar />
        <main className="relative z-10">
          <HeroSection onAction={handleAction} />
          <ThreeWaysSection />
          <FeatureStorySection />
          <PlatformTourSection />
          <SecuritySection />
          <PricingSection onSelectPlan={selectPlan} />
          <QuoteWallSection />
          <FaqSection />
          <CtaBandSection />
          <Footer />
        </main>
        <ScrollToTop />
      </div>
    </>
  );
}
