import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import {
  MapPin,
  Cpu,
  Zap,
  Building,
  Monitor,
  FileCheck,
  Shield,
  Fence,
  Wrench,
  ShieldCheck,
  Sparkles,
  BarChart3,
  Landmark,
  Info
} from 'lucide-react';
import { projectConfig } from '@/lib/projectConfig';

const costItems = [
  { icon: MapPin, label: 'Land & Development' },
  { icon: Cpu, label: 'Tier-1 Modules & Inverters' },
  { icon: Zap, label: 'HT Transmission Line' },
  { icon: Building, label: 'Substation Bay Extension' },
  { icon: Monitor, label: 'SCADA & Remote Monitoring' },
  { icon: FileCheck, label: 'Open Access Approvals & PPA' },
  { icon: Shield, label: 'Liaisoning & Statutory Charges' },
  { icon: Fence, label: 'Fencing, Roads & Drainage' },
  { icon: Wrench, label: '5-Year Comprehensive AMC' },
  { icon: ShieldCheck, label: '5-Year Insurance' },
  { icon: Sparkles, label: '5-Year Module Cleaning' },
  { icon: BarChart3, label: 'Energy Forecasting & Scheduling' },
  { icon: Landmark, label: 'Finance Arrangement Support' },
];

const ProjectCostSection: React.FC = () => {
  const ref = React.useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="project-cost" className="relative py-24 bg-gradient-to-b from-background to-secondary/20">
      <div className="section-container" ref={ref}>
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-accent font-medium text-sm uppercase tracking-wider">Investment Breakdown</span>
          <h2 className="section-title mt-2">
            Project Cost Structure
          </h2>
          <p className="section-subtitle mx-auto mt-4">
            Unite Solar's all-inclusive pricing with verified costings
          </p>
        </motion.div>

        {/* Cost Highlight Cards */}
        <div className="grid md:grid-cols-3 gap-6 mb-16">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="premium-card text-center relative overflow-hidden group"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-accent/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            <span className="text-muted-foreground text-sm">Cost Per MW</span>
            <div className="stat-number mt-2">₹{projectConfig.costPerMW.toFixed(2)} Cr</div>
            <p className="text-foreground mt-2 font-medium">All-Inclusive</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="premium-card text-center relative overflow-hidden group"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-accent/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            <span className="text-muted-foreground text-sm">Equity Per MW</span>
            <div className="stat-number mt-2">₹{projectConfig.equityPerMW.toFixed(2)} Cr</div>
            <p className="text-foreground mt-2 font-medium">Total: ₹{projectConfig.equityAmountCr} Cr</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="premium-card text-center relative overflow-hidden group border-2 border-accent/30"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-accent/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            <span className="text-muted-foreground text-sm">Total Project Cost ({projectConfig.acCapacityMW} MW)</span>
            <div className="stat-number mt-2">₹{projectConfig.projectCostCr.toFixed(2)} Cr</div>
            <p className="text-accent mt-2 font-medium">Ready-to-Commission</p>
          </motion.div>
        </div>

        {/* Financing Structure */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="mb-12 premium-card"
        >
          <div className="flex items-start gap-3 mb-6">
            <Info className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
            <h3 className="text-lg font-semibold">Unite Solar Financing Structure</h3>
          </div>
          <div className="grid md:grid-cols-4 gap-6">
            <div className="text-center">
              <div className="text-muted-foreground text-sm">Equity Required</div>
              <div className="text-foreground text-2xl font-bold">₹{projectConfig.equityPerMW} Cr/MW</div>
              <div className="text-accent text-sm mt-1">₹{projectConfig.equityAmountCr} Cr Total</div>
            </div>
            <div className="text-center">
              <div className="text-muted-foreground text-sm">Loan Per MW</div>
              <div className="text-foreground text-2xl font-bold">₹{projectConfig.loanPerMW} Cr/MW</div>
              <div className="text-accent text-sm mt-1">₹{projectConfig.loanAmountCr} Cr Total</div>
            </div>
            <div className="text-center">
              <div className="text-muted-foreground text-sm">Interest Rate</div>
              <div className="text-foreground text-2xl font-bold">{(projectConfig.interestRate * 100).toFixed(1)}% p.a.</div>
              <div className="text-accent text-sm mt-1">{projectConfig.loanTenureYears} Year Tenure</div>
            </div>
            <div className="text-center">
              <div className="text-muted-foreground text-sm">Annual EMI</div>
              <div className="text-foreground text-2xl font-bold">₹{projectConfig.annualEMICr} Cr</div>
              <div className="text-accent text-sm mt-1">₹{projectConfig.monthlyEMICr} Cr/month</div>
            </div>
          </div>
        </motion.div>

        {/* What's Included Grid */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.6 }}
        >
          <h3 className="text-2xl font-display font-semibold text-center mb-8">
            What's <span className="text-gold-gradient">Included</span>
          </h3>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {costItems.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.4, delay: 0.1 * index }}
                className="icon-block group cursor-default"
              >
                <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center group-hover:bg-accent/20 transition-colors">
                  <item.icon className="w-5 h-5 text-accent" />
                </div>
                <span className="text-foreground font-medium">{item.label}</span>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Unite Group Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="mt-16 text-center"
        >
          <div className="inline-flex flex-col items-center gap-2 bg-card border border-accent/20 rounded-xl px-8 py-4">
            <span className="text-muted-foreground text-sm">Delivered By</span>
            <span className="text-foreground font-display font-semibold text-lg">Unite Group Inc. USA</span>
            <span className="text-muted-foreground text-sm">Unite Developers Global Inc</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default ProjectCostSection;
