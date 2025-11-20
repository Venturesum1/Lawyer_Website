import { Quote, Star } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { Card, CardContent } from "@/components/ui/card";

const Testimonials = () => {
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

  const testimonials = [
    {
      name: "Michael R.",
      case: "Federal Drug Case",
      rating: 5,
      text: "Prajuri saved my life. I was facing 15 years for drug charges, and thanks to their expert defense and knowledge of federal law, we got the charges reduced significantly. Professional, compassionate, and incredibly skilled."
    },
    {
      name: "Sarah T.",
      case: "DUI Defense",
      rating: 5,
      text: "After my second DUI, I thought my career was over. Prajuri fought hard and got the case dismissed on technical grounds. They truly care about their clients and work tirelessly to get results."
    },
    {
      name: "James K.",
      case: "White-Collar Defense",
      rating: 5,
      text: "Facing embezzlement charges was the darkest time of my life. Prajuri's strategic approach and courtroom presence led to a not guilty verdict. I can't recommend them highly enough."
    },
    {
      name: "Angela M.",
      case: "Juvenile Case (Parent)",
      rating: 5,
      text: "Our son made a mistake, and Prajuri helped him get a second chance. Instead of juvenile detention, they secured a diversion program that allowed him to turn his life around. Forever grateful."
    }
  ];

  return (
    <section 
      id="testimonials" 
      ref={sectionRef}
      className="py-24 bg-background"
    >
      <div className="container px-6 max-w-7xl mx-auto">
        <div className={`space-y-12 ${isVisible ? 'animate-section-reveal' : 'opacity-0'}`}>
          {/* Header */}
          <div className="text-center max-w-3xl mx-auto">
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
              Client Testimonials
            </h2>
            <div className="w-24 h-1 bg-accent mx-auto mb-8" />
            <p className="text-lg text-muted-foreground">
              Don't just take our word for it — hear from our satisfied clients
            </p>
          </div>

          {/* Testimonial Cards */}
          <div className="grid md:grid-cols-2 gap-8">
            {testimonials.map((testimonial, index) => (
              <Card 
                key={testimonial.name}
                className="border-2 border-border bg-card card-bloom relative overflow-hidden"
                style={{ 
                  animationDelay: `${(index + 1) * 80}ms`,
                  opacity: isVisible ? 1 : 0,
                  transform: isVisible ? 'translateY(0)' : 'translateY(24px)',
                  transition: `opacity 600ms ease-out ${(index + 1) * 80}ms, transform 600ms ease-out ${(index + 1) * 80}ms`
                }}
              >
                <Quote className="absolute top-6 right-6 w-16 h-16 text-accent/10" />
                <CardContent className="pt-8 relative z-10">
                  <div className="flex gap-1 mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="w-5 h-5 fill-accent text-accent" />
                    ))}
                  </div>
                  
                  <p className="text-lg text-foreground/90 mb-6 leading-relaxed">
                    "{testimonial.text}"
                  </p>
                  
                  <div className="border-t border-border pt-4">
                    <div className="font-semibold text-foreground">{testimonial.name}</div>
                    <div className="text-sm text-muted-foreground">{testimonial.case}</div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
