import Hero from "@/components/home/Hero";
import CounterStatusBar from "@/components/home/CounterStatusBar";
import CollabStage from "@/components/home/CollabStage";
import BrandSpotlight from "@/components/home/BrandSpotlight";
import PopInShowcase from "@/components/home/PopInShowcase";
import HowItWorks from "@/components/home/HowItWorks";

export default function HomePage() {
  return (
    <>
      <Hero />
      <CounterStatusBar />
      <CollabStage />
      <BrandSpotlight />
      <PopInShowcase />
      <HowItWorks />
    </>
  );
}
