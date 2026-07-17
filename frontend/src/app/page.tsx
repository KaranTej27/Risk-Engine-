import Hero from "@/components/Hero";
import WhyRiskEngine from "@/components/WhyRiskEngine";
import Capabilities from "@/components/Capabilities";
import PlatformPreview from "@/components/PlatformPreview";
import HowItWorks from "@/components/HowItWorks";
import QuantitativeRisk from "@/components/QuantitativeRisk";
import MachineLearning from "@/components/MachineLearning";
import ResearchArchitecture from "@/components/ResearchArchitecture";
import FinalCTA from "@/components/FinalCTA";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <div className="w-full flex flex-col bg-[#0B0F19]">
      <Hero />
      <WhyRiskEngine />
      <Capabilities />
      <PlatformPreview />
      <HowItWorks />
      <QuantitativeRisk />
      <MachineLearning />
      <ResearchArchitecture />
      <FinalCTA />
      <Footer />
    </div>
  );
}
