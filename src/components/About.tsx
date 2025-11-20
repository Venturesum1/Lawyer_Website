import { Award, BookOpen, Scale, Users } from "lucide-react";
import { useEffect, useRef, useState } from "react";

const About = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const stats = [
    { icon: Scale, label: "Years of Experience", value: "12+" },
    { icon: Users, label: "Clients Served", value: "500+" },
    { icon: Award, label: "Cases Won", value: "95%" },
    { icon: BookOpen, label: "Published Articles", value: "20+" },
  ];

  return (
    <section 
      id="about" 
      ref={sectionRef}
      className="py-24 bg-beige"
    >
      <div className="container px-6 max-w-7xl mx-auto">
        <div className={`space-y-12 ${isVisible ? 'animate-section-reveal' : 'opacity-0'}`}>
          {/* Header */}
          <div className="text-center max-w-3xl mx-auto">
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
              About Prajuri Bose
            </h2>
            <div className="w-24 h-1 bg-accent mx-auto mb-8" />
          </div>

          {/* Main Content */}
          <div className="grid lg:grid-cols-2 gap-12 items-start">
            <div className="space-y-6">
              <p className="text-lg text-foreground/90 leading-relaxed">
                With over 12 years of distinguished experience in criminal law, Prajuri Bose brings 
                a unique perspective to every case, having served both as a judge and as a defense attorney. 
                This dual experience provides invaluable insight into courtroom dynamics and judicial reasoning.
              </p>
              
              <p className="text-lg text-foreground/90 leading-relaxed">
                Prajuri's approach combines rigorous legal analysis with compassionate client care. 
                Every client receives personalized attention and a defense strategy tailored to their 
                unique circumstances.
              </p>

              <div className="space-y-4 pt-4">
                <h3 className="text-2xl font-semibold text-foreground">Education & Bar Admissions</h3>
                <ul className="space-y-3 text-foreground/80">
                  <li className="flex items-start gap-3">
                    <div className="w-2 h-2 bg-accent rounded-full mt-2 flex-shrink-0" />
                    <span>Juris Doctor (J.D.) - Harvard Law School</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="w-2 h-2 bg-accent rounded-full mt-2 flex-shrink-0" />
                    <span>Bachelor of Arts - Political Science, Yale University</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="w-2 h-2 bg-accent rounded-full mt-2 flex-shrink-0" />
                    <span>Licensed to practice in New York, New Jersey, and Federal Courts</span>
                  </li>
                </ul>
              </div>

              <div className="space-y-4 pt-4">
                <h3 className="text-2xl font-semibold text-foreground">Awards & Recognition</h3>
                <ul className="space-y-3 text-foreground/80">
                  <li className="flex items-start gap-3">
                    <div className="w-2 h-2 bg-accent rounded-full mt-2 flex-shrink-0" />
                    <span>Super Lawyers Rising Stars (2018-2023)</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="w-2 h-2 bg-accent rounded-full mt-2 flex-shrink-0" />
                    <span>Top 40 Under 40 Criminal Defense Lawyers - National Trial Lawyers</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="w-2 h-2 bg-accent rounded-full mt-2 flex-shrink-0" />
                    <span>AVVO Rating: 10.0 Superb</span>
                  </li>
                </ul>
              </div>
            </div>

            {/* Stats Grid */}
            <div className="grid sm:grid-cols-2 gap-6">
              {stats.map((stat, index) => {
                const Icon = stat.icon;
                return (
                  <div 
                    key={stat.label}
                    className="bg-background p-8 rounded-xl shadow-lg card-bloom"
                    style={{ 
                      animationDelay: `${(index + 1) * 80}ms`,
                      opacity: isVisible ? 1 : 0,
                      transform: isVisible ? 'translateY(0)' : 'translateY(24px)',
                      transition: `opacity 600ms ease-out ${(index + 1) * 80}ms, transform 600ms ease-out ${(index + 1) * 80}ms`
                    }}
                  >
                    <Icon className="w-12 h-12 text-accent mb-4" />
                    <div className="text-4xl font-bold text-foreground mb-2">{stat.value}</div>
                    <div className="text-muted-foreground font-medium">{stat.label}</div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
