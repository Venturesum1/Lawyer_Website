import { Shield, Scale, Briefcase, Users, FileText, Gavel } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

const PracticeAreas = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const practiceAreas = [
    {
      icon: Shield,
      title: "Criminal Defense",
      description: "Comprehensive defense for all criminal charges, from misdemeanors to serious felonies. Protecting your rights at every stage of the legal process."
    },
    {
      icon: Scale,
      title: "Appeals",
      description: "Expert appellate representation to challenge wrongful convictions and secure favorable outcomes in higher courts."
    },
    {
      icon: Briefcase,
      title: "White-Collar Crime",
      description: "Defense against fraud, embezzlement, insider trading, and other complex financial crimes requiring sophisticated legal strategies."
    },
    {
      icon: Users,
      title: "Juvenile Defense",
      description: "Compassionate representation for young clients, focusing on rehabilitation and protecting their future opportunities."
    },
    {
      icon: FileText,
      title: "Drug Offenses",
      description: "Strategic defense for drug possession, distribution, and trafficking charges, including alternative sentencing options."
    },
    {
      icon: Gavel,
      title: "DUI / DWI",
      description: "Aggressive defense against drunk driving charges, challenging evidence and seeking reduced penalties or dismissals."
    }
  ];

  return (
    <section 
      id="practice-areas" 
      ref={sectionRef}
      className="py-24 bg-background"
    >
      <div className="container px-6 max-w-7xl mx-auto">
        <div className={`space-y-12 ${isVisible ? 'animate-section-reveal' : 'opacity-0'}`}>
          {/* Header */}
          <div className="text-center max-w-3xl mx-auto">
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
              Practice Areas
            </h2>
            <div className="w-24 h-1 bg-accent mx-auto mb-8" />
            <p className="text-lg text-muted-foreground">
              Specialized legal expertise across multiple areas of criminal defense
            </p>
          </div>

          {/* Practice Area Cards */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {practiceAreas.map((area, index) => {
              const Icon = area.icon;
              return (
                <Card 
                  key={area.title}
                  className="border-2 border-border bg-card card-bloom"
                  style={{ 
                    animationDelay: `${(index + 1) * 80}ms`,
                    opacity: isVisible ? 1 : 0,
                    transform: isVisible ? 'translateY(0)' : 'translateY(24px)',
                    transition: `opacity 600ms ease-out ${(index + 1) * 80}ms, transform 600ms ease-out ${(index + 1) * 80}ms`
                  }}
                >
                  <CardHeader>
                    <div className="w-16 h-16 bg-accent/10 rounded-xl flex items-center justify-center mb-4">
                      <Icon className="w-8 h-8 text-accent" />
                    </div>
                    <CardTitle className="text-2xl text-foreground">{area.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <CardDescription className="text-base text-foreground/70">
                      {area.description}
                    </CardDescription>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default PracticeAreas;
