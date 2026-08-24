import { OfferBar } from "@/components/layout/offer-bar";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { FloatingButtons } from "@/components/layout/floating-buttons";
import { Hero } from "@/components/sections/hero";
import { WhyUs } from "@/components/sections/why-us";
import { Solutions } from "@/components/sections/solutions";
import { HowItWorks } from "@/components/sections/how-it-works";
import { Industries } from "@/components/sections/industries";
import { Integrations } from "@/components/sections/integrations";
import { Testimonials } from "@/components/sections/testimonials";
import { FAQ } from "@/components/sections/faq";
import { Pricing } from "@/components/sections/pricing";

export default function Home() {
  return (
    <>
      <OfferBar />
      <Navbar />
      <main>
        <Hero />
        <WhyUs />
        <Solutions />
        <HowItWorks />
        <Industries />
        <Integrations />
        <Testimonials />
        <FAQ />
        <Pricing />
      </main>
      <Footer />
      <FloatingButtons />
    </>
  );
}
