import Hero from "@/components/Hero";
import About from "@/components/About";
import PracticeAreas from "@/components/PracticeAreas";
import CaseResults from "@/components/CaseResults";
import Testimonials from "@/components/Testimonials";
import Contact from "@/components/Contact";

const Index = () => {
  return (
    <main className="min-h-screen">
      <Hero />
      <About />
      <PracticeAreas />
      <CaseResults />
      <Testimonials />
      <Contact />
      
      {/* Footer */}
      <footer className="bg-slate text-beige-light py-12">
        <div className="container px-6 max-w-7xl mx-auto">
          <div className="text-center space-y-4">
            <h3 className="text-2xl font-bold">Prajuri Bose</h3>
            <p className="text-sm">Criminal Defense Attorney | Former Judge</p>
            <p className="text-sm text-beige/80">
              © {new Date().getFullYear()} Prajuri Bose Law. All rights reserved.
            </p>
            <p className="text-xs text-beige/60">
              Attorney advertising. Prior results do not guarantee a similar outcome.
            </p>
          </div>
        </div>
      </footer>
    </main>
  );
};

export default Index;
