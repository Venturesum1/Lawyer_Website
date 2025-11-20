import { Trophy, CheckCircle } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

const CaseResults = () => {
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

  const caseResults = [
    {
      title: "State v. Client - Drug Trafficking",
      outcome: "Charges Dismissed",
      description: "Successfully challenged illegal search and seizure, resulting in complete dismissal of felony drug trafficking charges carrying 10+ years."
    },
    {
      title: "Federal Wire Fraud Case",
      outcome: "Not Guilty Verdict",
      description: "Secured acquittal in complex federal white-collar case involving allegations of $2M wire fraud through rigorous cross-examination."
    },
    {
      title: "Assault & Battery Case",
      outcome: "Reduced to Misdemeanor",
      description: "Negotiated plea reduction from felony assault to misdemeanor battery with probation, avoiding mandatory prison time."
    },
    {
      title: "DUI - Third Offense",
      outcome: "Case Dismissed",
      description: "Successfully suppressed breathalyzer results due to procedural errors, leading to full dismissal of third-offense DUI charges."
    },
    {
      title: "Juvenile Robbery Case",
      outcome: "Diversion Program",
      description: "Secured alternative sentencing for minor client, avoiding juvenile detention and expunging record upon completion."
    },
    {
      title: "Appellate Victory - Armed Robbery",
      outcome: "Conviction Overturned",
      description: "Won appeal overturning wrongful conviction due to ineffective counsel, resulting in freedom after 4 years incarceration."
    }
  ];

  return (
    <section 
      id="case-results" 
      ref={sectionRef}
      className="py-24 bg-beige"
    >
      <div className="container px-6 max-w-7xl mx-auto">
        <div className={`space-y-12 ${isVisible ? 'animate-section-reveal' : 'opacity-0'}`}>
          {/* Header */}
          <div className="text-center max-w-3xl mx-auto">
            <div className="flex justify-center mb-6">
              <Trophy className="w-16 h-16 text-accent" />
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
              Case Results & Victories
            </h2>
            <div className="w-24 h-1 bg-accent mx-auto mb-8" />
            <p className="text-lg text-muted-foreground">
              A proven track record of successful outcomes for our clients
            </p>
            <p className="text-sm text-muted-foreground/70 mt-4 italic">
              *Past results do not guarantee future outcomes. Each case is unique.
            </p>
          </div>

          {/* Case Result Cards */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {caseResults.map((result, index) => (
              <Card 
                key={result.title}
                className="border-2 border-border bg-background card-bloom"
                style={{ 
                  animationDelay: `${(index + 1) * 80}ms`,
                  opacity: isVisible ? 1 : 0,
                  transform: isVisible ? 'translateY(0)' : 'translateY(24px)',
                  transition: `opacity 600ms ease-out ${(index + 1) * 80}ms, transform 600ms ease-out ${(index + 1) * 80}ms`
                }}
              >
                <CardHeader>
                  <div className="flex items-start gap-3 mb-3">
                    <CheckCircle className="w-6 h-6 text-accent flex-shrink-0 mt-1" />
                    <div>
                      <div className="text-sm font-semibold text-accent mb-2">{result.outcome}</div>
                      <CardTitle className="text-xl text-foreground">{result.title}</CardTitle>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-base text-foreground/70">
                    {result.description}
                  </CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default CaseResults;
