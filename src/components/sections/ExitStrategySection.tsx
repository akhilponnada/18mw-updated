import React from 'react';
import { motion, useInView } from 'framer-motion';
import { RefreshCw, Building, TrendingUp, Zap } from 'lucide-react';

const exitTimeline = [
  { 
    year: 'Year 6–8', 
    icon: RefreshCw, 
    title: 'Refinancing', 
    description: 'Debt restructuring at lower rates after proven performance track record',
    color: 'hsl(35, 90%, 55%)'
  },
  { 
    year: 'Year 10–12', 
    icon: Building, 
    title: 'InvIT Monetization', 
    description: 'Infrastructure investment trust exit at premium valuation',
    color: 'hsl(40, 85%, 50%)'
  },
  { 
    year: 'Year 15+', 
    icon: TrendingUp, 
    title: 'Yieldco Exit', 
    description: 'Strategic sale to yield-focused infrastructure funds',
    color: 'hsl(45, 80%, 45%)'
  },
  { 
    year: 'Year 25', 
    icon: Zap, 
    title: 'Repower & Re-PPA', 
    description: 'Technology upgrade and new 25-year agreement',
    color: 'hsl(155, 45%, 40%)'
  },
];

const ExitStrategySection: React.FC = () => {
  const ref = React.useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="exit-strategy" className="relative py-24 bg-gradient-to-b from-background to-secondary/20">
      <div className="section-container" ref={ref}>
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-accent font-medium text-sm uppercase tracking-wider">Liquidity Options</span>
          <h2 className="section-title mt-2">
            Exit Strategy
          </h2>
          <p className="section-subtitle mx-auto mt-4">
            Multiple exit routes for liquidity at every stage
          </p>
        </motion.div>

        {/* Timeline */}
        <div className="max-w-4xl mx-auto">
          <div className="relative">
            {/* Vertical Line */}
            <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-accent via-accent/50 to-emerald-600 transform md:-translate-x-1/2" />

            {exitTimeline.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.2 + index * 0.15 }}
                className={`relative flex items-center gap-8 mb-12 last:mb-0 ${
                  index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                }`}
              >
                {/* Timeline Dot */}
                <div 
                  className="absolute left-8 md:left-1/2 w-4 h-4 rounded-full transform -translate-x-1/2 z-10 animate-pulse-glow"
                  style={{ backgroundColor: item.color }}
                />

                {/* Content Card */}
                <div className={`ml-16 md:ml-0 md:w-[calc(50%-2rem)] ${
                  index % 2 === 0 ? 'md:pr-8 md:text-right' : 'md:pl-8 md:text-left'
                }`}>
                  <motion.div
                    whileHover={{ scale: 1.02 }}
                    className="premium-card"
                  >
                    <div className={`flex items-center gap-4 mb-3 ${
                      index % 2 === 0 ? 'md:flex-row-reverse' : ''
                    }`}>
                      <div 
                        className="w-12 h-12 rounded-xl flex items-center justify-center shrink-0"
                        style={{ backgroundColor: `${item.color}20` }}
                      >
                        <item.icon className="w-6 h-6" style={{ color: item.color }} />
                      </div>
                      <div>
                        <span className="text-accent text-sm font-medium">{item.year}</span>
                        <h3 className="text-foreground font-display font-semibold text-lg">{item.title}</h3>
                      </div>
                    </div>
                    <p className="text-muted-foreground text-sm">{item.description}</p>
                  </motion.div>
                </div>

                {/* Empty space for alternating layout */}
                <div className="hidden md:block md:w-[calc(50%-2rem)]" />
              </motion.div>
            ))}
          </div>
        </div>

        {/* Land Appreciation Note */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="mt-16 max-w-3xl mx-auto"
        >
          <div className="premium-card text-center bg-gradient-to-r from-accent/5 via-transparent to-accent/5">
            <h3 className="text-xl font-display font-semibold mb-3">
              <span className="text-gold-gradient">Land Appreciation Bonus</span>
            </h3>
            <p className="text-muted-foreground">
              Industrial land in renewable energy zones appreciates 5-10% annually. 
              After 25 years, land value alone can exceed original equity investment, 
              providing a substantial additional return on exit.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default ExitStrategySection;
