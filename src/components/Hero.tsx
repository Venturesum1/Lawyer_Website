import { Button } from "@/components/ui/button";
import { Scale } from "lucide-react";
import heroBackground from "@/assets/hero-background.jpg";
import portraitImage from "@/assets/prajuri.jpeg";

const Hero = () => {
  const scrollToContact = () => {
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section 
      id="hero" 
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
      style={{
        backgroundImage: `url(${heroBackground})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
      }}
    >
      {/* Overlay for better text readability */}
      <div className="absolute inset-0 bg-background/60 backdrop-blur-sm" />
      
      <div className="container relative z-10 px-6 py-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center max-w-7xl mx-auto">
          {/* Left: Text Content */}
          <div className="text-left space-y-6 animate-hero-bloom">
            <div className="flex items-center gap-3 mb-4">
              <Scale className="w-8 h-8 text-accent" />
              <span className="text-sm font-medium text-muted-foreground uppercase tracking-wider">
                Former Judge / Criminal Defense Attorney
              </span>
            </div>
            
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-foreground leading-tight">
              Prajuri Bose
            </h1>
            
            <p className="text-xl md:text-2xl text-muted-foreground font-light">
              Defending Your Rights with 12+ Years of Legal Excellence
            </p>
            
            <p className="text-lg text-foreground/80 max-w-xl">
              Experienced criminal defense attorney and former judge specializing in criminal defense, 
              appeals, white-collar crime, and juvenile cases. Committed to protecting your freedom 
              and securing justice.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 pt-6">
              <Button 
                size="lg" 
                className="bg-accent hover:bg-gold-hover text-slate font-semibold text-lg px-8 py-6 animate-ripple"
                onClick={scrollToContact}
              >
                Free Consultation
              </Button>
              <Button 
                size="lg" 
                variant="outline"
                className="border-2 border-slate text-slate hover:bg-slate hover:text-background font-semibold text-lg px-8 py-6"
                onClick={() => document.getElementById('practice-areas')?.scrollIntoView({ behavior: 'smooth' })}
              >
                Practice Areas
              </Button>
            </div>
          </div>
          
          {/* Right: Portrait */}
          <div className="flex justify-center lg:justify-end animate-hero-bloom" style={{ animationDelay: '200ms' }}>
            <div className="relative">
              <div className="absolute -inset-4 bg-accent/20 rounded-2xl blur-2xl" />
              <img 
                src={portraitImage}
                alt="Prajuri Bose - Criminal Defense Attorney"
                className="relative rounded-2xl shadow-2xl w-full max-w-md lg:max-w-lg object-cover h-190"
              />
            </div>
          </div>
        </div>
      </div>
      
      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-slate rounded-full flex justify-center">
          <div className="w-1 h-3 bg-slate rounded-full mt-2" />
        </div>
      </div>
    </section>
  );
};

export default Hero;
