import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Stats from "@/components/Stats";
import Services from "@/components/Services";
import Industries from "@/components/Industries";
import WhyChooseUs from "@/components/WhyChooseUs";
import Framework from "@/components/Framework";
import CaseStudies from "@/components/CaseStudies";
import Testimonials from "@/components/Testimonials";
import Faq from "@/components/Faq";
import ContactCta from "@/components/ContactCta";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="flex-1">
        <Hero />
        <Stats />
        <Services />
        <Industries />
        <WhyChooseUs />
        <Framework />
        <CaseStudies />
        <Testimonials />
        <Faq />
        <ContactCta />
      </main>
      <Footer />
    </>
  );
}
