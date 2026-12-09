import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Credibility from "@/components/Credibility";
import Departments from "@/components/Departments";
import TransferDesk from "@/components/TransferDesk";
import Storefront from "@/components/Storefront";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Credibility />
        <Departments />
        <TransferDesk />
        <Storefront />
      </main>
      <Footer />
    </>
  );
}
