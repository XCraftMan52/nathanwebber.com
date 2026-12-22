import About from "@/components/About";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Gallery from "@/components/Gallery";
import Experience from "@/components/Experience";
import Athletics from "@/components/Athletics";
import Honors from "@/components/Honors";
import Education from "@/components/Education";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col font-sans selection:bg-accent selection:text-background">
      <Header />
      <Hero />
      <main className="flex flex-1 w-full max-w-6xl mx-auto flex-col px-6 pb-16 sm:px-12">
        <Gallery />
        <About />
        <Experience />
        <Athletics />
        <Honors />
        <Education />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
