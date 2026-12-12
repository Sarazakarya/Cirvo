import CtaSection from "../organisms/CtaSection";
import FaqSection from "../organisms/FaqSection";
import Hero from "../organisms/Hero";
import LatenessSection from "../organisms/LatenessSection";
import LearnMoreSection from "../organisms/LearnMoreSection";
import LinksSection from "../organisms/LinksSection";
import PartnersStrip from "../organisms/PartnersStrip";
import PricingSection from "../organisms/PricingSection";
import RecordingsSection from "../organisms/RecordingsSection";
import RolesSection from "../organisms/RolesSection";
import StepsSection from "../organisms/StepsSection";
import TestimonialsSection from "../organisms/TestimonialsSection";

const HomeTemplate = () => (
  <>
    <main>
      <Hero />
      <PartnersStrip />
      <StepsSection />
      <LatenessSection />
      <RecordingsSection />
      <LinksSection />
      <RolesSection />
      <PricingSection />
      <FaqSection />
      <TestimonialsSection />
      <LearnMoreSection />
      <CtaSection />
    </main>
  </>
);

export default HomeTemplate;
