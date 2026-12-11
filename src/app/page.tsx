import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Credibility from "@/components/Credibility";
import BrandMarquee from "@/components/BrandMarquee";
import BrandStories from "@/components/BrandStories";
import Inventory from "@/components/Inventory";
import Departments from "@/components/Departments";
import TransferDesk from "@/components/TransferDesk";
import Storefront from "@/components/Storefront";
import PopCTA from "@/components/PopCTA";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Credibility />
        <BrandMarquee />
        <BrandStories />
        <Inventory />
        <Departments />
        <TransferDesk />
        <Storefront />
        <PopCTA />
      </main>
      <Footer />
    </>
  );
}
