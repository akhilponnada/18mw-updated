import React from 'react';
import { motion, useInView } from 'framer-motion';
import { 
  Sun, 
  Radio, 
  Building2, 
  Wallet, 
  Landmark, 
  Users, 
  Shield, 
  TrendingUp,
  FileCheck,
  BadgeCheck,
  Umbrella
} from 'lucide-react';

const flowSteps = [
  { icon: Sun, label: 'Solar Plant', description: '18 MW Generation' },
  { icon: Radio, label: 'SLDC', description: 'State Load Dispatch' },
  { icon: Building2, label: 'OA Consumer', description: 'Industrial Offtaker' },
  { icon: Wallet, label: 'Escrow', description: 'Payment Security' },
  { icon: Landmark, label: 'Lenders', description: 'Debt Service' },
  { icon: Users, label: 'Investors', description: 'Equity Returns' },
];

const riskMitigations = [
  { icon: Shield, label: 'Payment Security Mechanism', description: 'Escrow account with DSRA buffer' },
  { icon: TrendingUp, label: 'Forecasting & DSM Protection', description: 'Energy scheduling with deviation limits' },
  { icon: Umbrella, label: 'Insurance Cover', description: 'All Risk + Loss of Profit coverage' },
  { icon: FileCheck, label: 'Long-Term O&M', description: 'Performance guarantee included' },
  { icon: BadgeCheck, label: 'Repowering Option', description: 'Technology upgrade after Year 20' },
];

const RiskMitigationSection: React.FC = () => {
  const ref = React.useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="risk-mitigation" className="relative py-24 bg-gradient-to-b from-background to-secondary/20">
      <div className="section-container" ref={ref}>
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-accent font-medium text-sm uppercase tracking-wider">Security Framework</span>
          <h2 className="section-title mt-2">
            Risk Mitigation
          </h2>
          <p className="section-subtitle mx-auto mt-4">
            Multi-layered protection for your investment
          </p>
        </motion.div>

        {/* Payment Flow Diagram */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="premium-card mb-16"
        >
          <h3 className="text-xl font-display font-semibold text-center mb-8">Payment Flow Structure</h3>
          
          <div className="flex flex-wrap justify-center items-center gap-4 md:gap-2">
            {flowSteps.map((step, index) => (
              <React.Fragment key={index}>
                <motion.div
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={isInView ? { opacity: 1, scale: 1 } : {}}
                  transition={{ duration: 0.4, delay: 0.3 + index * 0.1 }}
                  className="flex flex-col items-center text-center p-4 min-w-[100px]"
                >
                  <div className="w-14 h-14 rounded-xl bg-accent/10 flex items-center justify-center mb-2 hover:bg-accent/20 transition-colors">
                    <step.icon className="w-7 h-7 text-accent" />
                  </div>
                  <span className="text-foreground font-medium text-sm">{step.label}</span>
                  <span className="text-muted-foreground text-xs">{step.description}</span>
                </motion.div>
                {index < flowSteps.length - 1 && (
                  <motion.div
                    initial={{ opacity: 0, scaleX: 0 }}
                    animate={isInView ? { opacity: 1, scaleX: 1 } : {}}
                    transition={{ duration: 0.3, delay: 0.4 + index * 0.1 }}
                    className="hidden md:block w-8 h-0.5 bg-gradient-to-r from-accent/50 to-accent"
                  />
                )}
              </React.Fragment>
            ))}
          </div>
        </motion.div>

        {/* Risk Protection Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {riskMitigations.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.4, delay: 0.5 + index * 0.1 }}
              className="premium-card group"
            >
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-emerald-900/30 flex items-center justify-center group-hover:bg-emerald-800/40 transition-colors shrink-0">
                  <item.icon className="w-6 h-6 text-emerald-400" />
                </div>
                <div>
                  <h3 className="text-foreground font-semibold mb-1">{item.label}</h3>
                  <p className="text-muted-foreground text-sm">{item.description}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* AMC Post-Handover Notice */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="mt-12 text-center"
        >
          <div className="inline-flex items-center gap-3 bg-card border border-border rounded-xl px-6 py-4">
            <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center">
              <FileCheck className="w-5 h-5 text-accent" />
            </div>
            <div className="text-left">
              <span className="text-foreground font-medium">Post 5-Year AMC</span>
              <p className="text-muted-foreground text-sm">Optional @ 40 paise/unit</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default RiskMitigationSection;
