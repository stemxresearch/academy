import CTASection from "@/components/Home/cta-section";
import DeliveryModesSection from "@/components/Home/delivery-modes-section";
import { EngagementProcess } from "@/components/Home/EngagementProcess";
import FeaturedCoursesSection from "@/components/Home/featured-courses-section";
import HeroSection from "@/components/Home/hero-section";
import IntroductionSection from "@/components/Home/introduction-section";
import LearningApproachSection from "@/components/Home/learning-approach-section";
import LearningAreasSection from "@/components/Home/learning-areas-section";
import { CareerDestinations } from "@/components/Includes/LogosDestinations";
import { companyLogos } from "./learning-paths/_data/course-paths";

export default function HomePage() {
  return (
    <main>
        <HeroSection />
        <IntroductionSection />
        <LearningAreasSection />
        <CareerDestinations companies={companyLogos} />
        <FeaturedCoursesSection />
        {/* <LearningApproachSection /> */}
        <EngagementProcess />
        <DeliveryModesSection />
        <CTASection />
      </main>
  );
}
