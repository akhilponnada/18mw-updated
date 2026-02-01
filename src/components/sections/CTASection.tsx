import React from 'react';
import { motion, useInView } from 'framer-motion';
import { Button } from '@/components/ui/button';
import {
  FileText,
  FileCheck,
  MapPin,
  UserPlus,
  Phone,
  Mail,
  Building2
} from 'lucide-react';
import logo from '@/assets/logo2.svg';

const ctaButtons = [
  { icon: FileCheck, label: 'View PPA Draft', description: 'Power Purchase Agreement' },
  { icon: MapPin, label: 'Land & Grid Proof', description: 'Site Documentation' },
  { icon: UserPlus, label: 'Investor Onboarding', description: 'Start the process' },
];

const CTASection: React.FC = () => {
  const ref = React.useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="cta" className="relative py-24 bg-gradient-to-b from-background via-secondary/20 to-background overflow-hidden">
      {/* Background Glow */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-accent/5 rounded-full blur-3xl" />
      </div>

      <div className="section-container relative z-10" ref={ref}>
        {/* Main CTA Banner */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <motion.div
            initial={{ scale: 0.9 }}
            animate={isInView ? { scale: 1 } : {}}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="inline-block mb-6"
          >
            <div className="w-20 h-20 mx-auto rounded-2xl bg-accent/10 flex items-center justify-center animate-pulse-glow">
              <Building2 className="w-10 h-10 text-accent" />
            </div>
          </motion.div>

          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
            Invest in India's Fastest Growing
            <br />
            <span className="text-gold-gradient">Infrastructure Asset</span>
          </h2>
          <p className="text-muted-foreground text-lg md:text-xl max-w-2xl mx-auto">
            Solar Open Access — Guaranteed Returns, Zero Hassle, Complete Project Delivery by Unite Group
          </p>
        </motion.div>

        {/* CTA Buttons Grid */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-16"
        >
          {ctaButtons.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.4, delay: 0.4 + index * 0.1 }}
            >
              <Button
                variant="outline-gold"
                size="lg"
                className="w-full h-auto py-6 flex flex-col items-center gap-2 group"
              >
                <item.icon className="w-8 h-8 group-hover:scale-110 transition-transform" />
                <span className="font-semibold">{item.label}</span>
                <span className="text-xs opacity-70 font-normal">{item.description}</span>
              </Button>
            </motion.div>
          ))}
        </motion.div>

        {/* Unite Group Info */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="premium-card max-w-3xl mx-auto"
        >
          <div className="flex flex-col md:flex-row items-center gap-8">
            {/* Logo */}
            <div className="shrink-0">
              <img
                src={logo}
                alt="Unite Solar"
                className="h-24 md:h-32"
              />
            </div>

            {/* Info */}
            <div className="text-center md:text-left flex-1">
              <h3 className="text-xl font-display font-semibold mb-2">Unite Group Inc. USA</h3>
              <p className="text-muted-foreground mb-4">
                A global renewable energy developer delivering end-to-end solar solutions across India
              </p>

              <div className="space-y-2">
                <div className="flex items-center gap-3 justify-center md:justify-start">
                  <div className="w-8 h-8 rounded-lg bg-accent/10 flex items-center justify-center">
                    <Phone className="w-4 h-4 text-accent" />
                  </div>
                  <div>
                    <span className="text-foreground font-medium">Dr. Ravi Varma</span>
                    <a href="tel:+919667660773" className="text-accent ml-2 hover:underline">+91 96676 60773</a>
                  </div>
                </div>
                <div className="flex items-center gap-3 justify-center md:justify-start">
                  <div className="w-8 h-8 rounded-lg bg-accent/10 flex items-center justify-center">
                    <Building2 className="w-4 h-4 text-accent" />
                  </div>
                  <span className="text-muted-foreground">Unite Developers Global Inc</span>
                </div>
              </div>
            </div>
          </div>

          {/* Services Provided */}
          <div className="mt-8 pt-6 border-t border-border">
            <h4 className="text-sm text-muted-foreground mb-3 text-center">End-to-End Services</h4>
            <div className="flex flex-wrap justify-center gap-3">
              {['Monthly Settlements', 'AMC', 'PPA Connections', 'All Permissions', 'Finance Support'].map((service, index) => (
                <span
                  key={index}
                  className="bg-secondary px-4 py-2 rounded-lg text-sm text-foreground"
                >
                  {service}
                </span>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Final CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="text-center mt-12"
        >
          <Button variant="hero" size="xl" className="group">
            <Phone className="w-5 h-5 group-hover:animate-bounce" />
            Schedule Your Investor Call Today
          </Button>
        </motion.div>
      </div>
    </section>
  );
};

export default CTASection;
