import { Phone, Mail, MapPin, Clock } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";

const Contact = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  const { toast } = useToast();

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

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast({
      title: "Message Sent!",
      description: "Thank you for contacting us. We'll get back to you within 24 hours.",
    });
  };

  const contactInfo = [
    {
      icon: Phone,
      label: "Phone",
      value: "(555) 123-4567",
      link: "tel:+15551234567"
    },
    {
      icon: Mail,
      label: "Email",
      value: "contact@prajuribose.law",
      link: "mailto:contact@prajuribose.law"
    },
    {
      icon: MapPin,
      label: "Office",
      value: "123 Justice Boulevard, Suite 500, New York, NY 10001",
      link: "https://maps.google.com"
    },
    {
      icon: Clock,
      label: "Hours",
      value: "Mon-Fri: 9am-6pm | Emergency: 24/7",
      link: null
    }
  ];

  return (
    <section 
      id="contact" 
      ref={sectionRef}
      className="py-24 bg-beige"
    >
      <div className="container px-6 max-w-7xl mx-auto">
        <div className={`space-y-12 ${isVisible ? 'animate-section-reveal' : 'opacity-0'}`}>
          {/* Header */}
          <div className="text-center max-w-3xl mx-auto">
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
              Contact & Free Consultation
            </h2>
            <div className="w-24 h-1 bg-accent mx-auto mb-8" />
            <p className="text-lg text-muted-foreground">
              Get expert legal advice today. Your consultation is completely confidential.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <div className="bg-background p-8 rounded-2xl shadow-lg card-bloom">
              <h3 className="text-2xl font-semibold text-foreground mb-6">Send a Message</h3>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">
                      First Name *
                    </label>
                    <Input 
                      required 
                      placeholder="John"
                      className="bg-background border-border"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">
                      Last Name *
                    </label>
                    <Input 
                      required 
                      placeholder="Doe"
                      className="bg-background border-border"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    Email *
                  </label>
                  <Input 
                    type="email" 
                    required 
                    placeholder="john.doe@example.com"
                    className="bg-background border-border"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    Phone *
                  </label>
                  <Input 
                    type="tel" 
                    required 
                    placeholder="(555) 123-4567"
                    className="bg-background border-border"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    Case Type
                  </label>
                  <Input 
                    placeholder="e.g., DUI, Drug Offense, White-Collar"
                    className="bg-background border-border"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    Message *
                  </label>
                  <Textarea 
                    required 
                    placeholder="Please describe your situation..."
                    className="min-h-32 bg-background border-border"
                  />
                </div>

                <Button 
                  type="submit"
                  size="lg"
                  className="w-full bg-accent hover:bg-gold-hover text-slate font-semibold"
                >
                  Request Free Consultation
                </Button>
              </form>
            </div>

            {/* Contact Information */}
            <div className="space-y-8">
              {contactInfo.map((info, index) => {
                const Icon = info.icon;
                return (
                  <div 
                    key={info.label}
                    className="bg-background p-6 rounded-xl shadow-lg card-bloom"
                    style={{ 
                      animationDelay: `${(index + 1) * 80}ms`,
                      opacity: isVisible ? 1 : 0,
                      transform: isVisible ? 'translateY(0)' : 'translateY(24px)',
                      transition: `opacity 600ms ease-out ${(index + 1) * 80}ms, transform 600ms ease-out ${(index + 1) * 80}ms`
                    }}
                  >
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center flex-shrink-0">
                        <Icon className="w-6 h-6 text-accent" />
                      </div>
                      <div>
                        <div className="font-semibold text-foreground mb-1">{info.label}</div>
                        {info.link ? (
                          <a 
                            href={info.link}
                            className="text-muted-foreground hover:text-accent transition-colors"
                          >
                            {info.value}
                          </a>
                        ) : (
                          <div className="text-muted-foreground">{info.value}</div>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}

              {/* Emergency CTA */}
              <div className="bg-slate p-8 rounded-xl text-center">
                <h4 className="text-2xl font-bold text-background mb-4">
                  Emergency? Call Now
                </h4>
                <p className="text-beige-light mb-6">
                  Available 24/7 for urgent legal matters
                </p>
                <Button 
                  size="lg"
                  className="bg-accent hover:bg-gold-hover text-slate font-semibold"
                  asChild
                >
                  <a href="tel:+15551234567">(555) 123-4567</a>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
