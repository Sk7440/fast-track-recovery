import type { Metadata } from "next";
import { Hero } from "@/components/home/hero";
import { TrustStrip } from "@/components/home/trust-strip";
import { ServicesSection } from "@/components/home/services-section";
import { WhyUs } from "@/components/home/why-us";
import { Coverage } from "@/components/home/coverage";
import { HowItWorks } from "@/components/home/how-it-works";
import { Testimonials } from "@/components/home/testimonials";
import { LocationContact } from "@/components/home/location-contact";
import { Faq } from "@/components/home/faq";
import { BlogPreview } from "@/components/home/blog-preview";
import { FinalCta } from "@/components/home/final-cta";

export const metadata: Metadata = {
  title: "Fast Track Recovery | 24/7 Car Towing Dubai, Abu Dhabi & UAE",
  description:
    "Need car towing near you? Fast Track Recovery offers 24/7 towing, vehicle recovery and roadside assistance across Dubai, Abu Dhabi, Sharjah and all UAE emirates. Cars, SUVs, vans & bikes. Call or WhatsApp 052 210 4350 now.",
  alternates: { canonical: "/" },
};

export default function HomePage() {
  return (
    <>
      <Hero />
      <TrustStrip />
      <ServicesSection />
      <WhyUs />
      <Coverage />
      <HowItWorks />
      <Testimonials />
      <LocationContact />
      <Faq />
      <BlogPreview />
      <FinalCta />
    </>
  );
}
