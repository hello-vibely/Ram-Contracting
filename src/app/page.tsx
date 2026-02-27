import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Services from "@/components/Services";
import Philosophy from "@/components/Philosophy";
import Projects from "@/components/Projects";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="bg-brand-bg min-h-screen font-(--font-inter) selection:bg-brand-accent selection:text-black">
      <Navbar />
      <Hero />
      <Services />
      <Philosophy />
      <Projects />
      <Footer />
    </main>
  );
}
