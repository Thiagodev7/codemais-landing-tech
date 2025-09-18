import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Features from "@/components/Features";
import Cases from "@/components/Cases";
import Stack from "@/components/Stack";
import FAQ from "@/components/FAQ";
import CTA from "@/components/CTA";
import Footer from "@/components/Footer";

export default function Page() {
  return (
    <main>
      <Navbar />
      <Hero />
      <Features />
      <Cases />
      <Stack />
      <FAQ />
      <CTA />
      <Footer />
    </main>
  );
}
