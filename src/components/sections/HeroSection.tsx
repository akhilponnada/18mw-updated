import React from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Phone, ChevronDown } from 'lucide-react';
import heroImage from '@/assets/hero-solar-plant.jpg';
import logo from '@/assets/logo2.svg';
import { projectConfig, calculateSummaryStats } from '@/lib/projectConfig';

const HeroSection: React.FC = () => {
  const stats = calculateSummaryStats();

  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  // Key stats from Unite Solar model
  const heroStats = [
    { value: `₹${projectConfig.projectCostCr.toFixed(2)}`, label: 'Cr Total Investment' },
    { value: stats.approxEquityIRR, label: 'Est. Equity IRR' },
    { value: `~${stats.paybackYears.toFixed(1)}`, label: 'Years Payback' },
    { value: `${stats.equityMultiple}x`, label: 'Equity Multiple' },
  ];

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src={heroImage}
          alt="Solar Power Plant"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/95 via-background/80 to-background" />
        <div className="absolute inset-0 bg-gradient-to-r from-background/90 via-transparent to-background/50" />
      </div>

      {/* Content */}
      <div className="relative z-10 section-container text-center">
        {/* Logo */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-8"
        >
          <img
            src={logo}
            alt="Unite Solar"
            className="h-20 md:h-28 mx-auto"
          />
        </motion.div>

        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="inline-flex items-center gap-2 bg-accent/10 border border-accent/30 rounded-full px-4 py-2 mb-6"
        >
          <span className="w-2 h-2 bg-accent rounded-full animate-pulse" />
          <span className="text-accent text-sm font-medium">Investment Opportunity • 2025</span>
        </motion.div>

        {/* Main Title */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="font-display text-4xl md:text-5xl lg:text-7xl font-bold mb-6 leading-tight"
        >
          <span className="text-foreground">{projectConfig.acCapacityMW} MW Open Access</span>
          <br />
          <span className="text-gold-gradient">Solar Power Plant</span>
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-xl md:text-2xl text-foreground/90 mb-4 font-medium"
        >
          25-Year Assured Revenue @ ₹{projectConfig.ppaTariffDefault}/unit | Bankable Returns | ESG Asset
        </motion.p>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="text-muted-foreground text-lg mb-10 max-w-3xl mx-auto"
        >
          All-Inclusive @ ₹{projectConfig.costPerMW} Cr/MW | Grid-Ready | Finance-Supported | Zero Operational Risk
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-16"
        >
          <Button variant="hero" size="xl" className="group">
            <Phone className="w-5 h-5" />
            Schedule Investor Call
          </Button>
        </motion.div>

        {/* Key Stats */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.7 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto"
        >
          {heroStats.map((stat, index) => (
            <div
              key={index}
              className="bg-card/50 backdrop-blur-sm border border-border rounded-xl p-4 hover:border-accent/50 transition-all duration-300"
            >
              <div className="text-gold-gradient text-2xl md:text-3xl font-display font-bold">
                {stat.value}
              </div>
              <div className="text-muted-foreground text-sm">{stat.label}</div>
            </div>
          ))}
        </motion.div>

        {/* Scroll Indicator */}
        <motion.button
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
          onClick={() => scrollToSection('project-cost')}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 text-muted-foreground hover:text-accent transition-colors"
        >
          <ChevronDown className="w-8 h-8 animate-bounce" />
        </motion.button>
      </div>
    </section>
  );
};

export default HeroSection;
