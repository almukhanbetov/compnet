import type { Metadata } from "next";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import Hero from "@/components/home/Hero";
import PromoSection from "@/components/home/PromoSection";
import WhatWeCreateSection from "@/components/home/WhatWeCreateSection";
import ServicesOverviewSection from "@/components/home/ServicesOverviewSection";
import PricingSection from "@/components/home/PricingSection";
import TechStackSection from "@/components/home/TechStackSection";
import HowItWorksSection from "@/components/home/HowItWorksSection";
import PortfolioSection from "@/components/home/PortfolioSection";
import FeaturesSection from "@/components/home/FeaturesSection";
import TestimonialsSection from "@/components/home/TestimonialsSection";
import FaqSection from "@/components/home/FaqSection";
import CtaSection from "@/components/home/CtaSection";
import ContactSection from "@/components/home/ContactSection";
import {
  fetchServicesOverview,
  fetchPricingCards,
  fetchTestimonials,
  fetchPortfolioCases,
} from "@/lib/api/content";
import { getRequestLocale, getServerTranslations } from "@/lib/i18n.server";
import { withCanonical } from "@/lib/seo";

export async function generateMetadata(): Promise<Metadata> {
  return withCanonical("/", (await getServerTranslations()).common.seo.home);
}

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const locale = await getRequestLocale();
  const [servicesOverview, pricingCards, testimonials, portfolioCases] = await Promise.all([
    fetchServicesOverview(locale),
    fetchPricingCards(locale),
    fetchTestimonials(locale),
    fetchPortfolioCases(locale),
  ]);

  return (
    <>
      <Header />
      <main>
        <Hero />
        <PromoSection />
        <WhatWeCreateSection />
        <ServicesOverviewSection items={servicesOverview} />
        <PricingSection items={pricingCards} />
        <TechStackSection />
        <HowItWorksSection />
        <PortfolioSection items={portfolioCases} />
        <FeaturesSection />
        <TestimonialsSection items={testimonials} />
        <FaqSection />
        <CtaSection />
        <ContactSection />
      </main>
      <Footer />
    </>
  );
}
