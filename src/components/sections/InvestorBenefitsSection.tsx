import React from 'react';
import { motion, useInView } from 'framer-motion';
import {
  Calendar,
  Lock,
  TrendingUp,
  Shield,
  Building2,
  Leaf,
  DollarSign,
  BarChart3,
  Wallet,
  BadgePercent,
  Receipt,
  Landmark
} from 'lucide-react';

const benefits = [
  { icon: Calendar, label: '25-Year Locked PPA @ ₹4.50/unit', description: 'Long-term revenue certainty' },
  { icon: Lock, label: 'Zero Merchant Power Risk', description: 'No market price volatility' },
  { icon: TrendingUp, label: 'Inflation-Protected Returns', description: 'Hedge against inflation' },
  { icon: Shield, label: 'Fully Insured Asset', description: 'All-risk coverage included' },
  { icon: Building2, label: 'Bank-Financed SPV Structure', description: 'Institutional grade setup' },
  { icon: Leaf, label: 'Carbon Credit & ESG Rating', description: 'Green asset benefits' },
  { icon: DollarSign, label: 'InvIT / Yieldco Exit Potential', description: 'Multiple exit routes' },
  { icon: BarChart3, label: 'Asset Value Appreciation', description: 'Growing asset value' },
  { icon: Wallet, label: 'Predictable Monthly Cashflow', description: 'Regular distributions' },
];

const taxBenefits = [
  { icon: BadgePercent, label: 'Accelerated Depreciation', value: '40%', description: 'First year tax benefit' },
  { icon: Receipt, label: 'Tax-Free Interest', value: '80IA', description: 'Section 80IA benefits' },
  { icon: Landmark, label: 'GST Credit', value: '18%', description: 'Input tax credit available' },
];

const InvestorBenefitsSection: React.FC = () => {
  const ref = React.useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="investor-benefits" className="relative py-24 bg-background">
      <div className="section-container" ref={ref}>
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-accent font-medium text-sm uppercase tracking-wider">Why Invest</span>
          <h2 className="section-title mt-2">
            Investor Benefits
          </h2>
          <p className="section-subtitle mx-auto mt-4">
            Comprehensive advantages for institutional and HNI investors
          </p>
        </motion.div>

        {/* Benefits Grid */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-16"
        >
          {benefits.map((benefit, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.4, delay: 0.1 * index }}
              className="premium-card group hover:scale-[1.02] transition-transform"
            >
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center group-hover:bg-accent/20 transition-colors shrink-0">
                  <benefit.icon className="w-6 h-6 text-accent" />
                </div>
                <div>
                  <h3 className="text-foreground font-semibold mb-1">{benefit.label}</h3>
                  <p className="text-muted-foreground text-sm">{benefit.description}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Tax Benefits Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.5 }}
        >
          <h3 className="text-2xl font-display font-semibold text-center mb-8">
            Income Tax <span className="text-gold-gradient">Benefits</span>
          </h3>

          <div className="grid md:grid-cols-3 gap-6">
            {taxBenefits.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={isInView ? { opacity: 1, scale: 1 } : {}}
                transition={{ duration: 0.4, delay: 0.6 + index * 0.1 }}
                className="premium-card text-center group"
              >
                <div className="w-16 h-16 mx-auto rounded-2xl bg-accent/10 flex items-center justify-center group-hover:bg-accent/20 transition-colors mb-4">
                  <item.icon className="w-8 h-8 text-accent" />
                </div>
                <div className="stat-number text-3xl mb-2">{item.value}</div>
                <h4 className="text-foreground font-semibold mb-1">{item.label}</h4>
                <p className="text-muted-foreground text-sm">{item.description}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Carbon Credits */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="mt-16"
        >
          <div className="premium-card bg-gradient-to-r from-emerald-900/30 to-secondary/30 border-emerald-700/30">
            <div className="flex flex-col md:flex-row items-center gap-8">
              <div className="w-20 h-20 rounded-2xl bg-emerald-600/20 flex items-center justify-center shrink-0">
                <Leaf className="w-10 h-10 text-emerald-400" />
              </div>
              <div className="text-center md:text-left">
                <h3 className="text-2xl font-display font-semibold mb-2">Carbon Credits</h3>
                <p className="text-muted-foreground mb-4">
                  Generate certified carbon credits (VCUs/CERs) annually. Average 30,000+ tonnes CO₂ offset per year,
                  providing additional revenue stream at $10-25 per tonne market rate.
                </p>
                <div className="flex flex-wrap gap-4 justify-center md:justify-start">
                  <div className="bg-emerald-900/30 px-4 py-2 rounded-lg">
                    <span className="text-emerald-400 font-semibold">30,000+ tCO₂</span>
                    <span className="text-muted-foreground text-sm ml-2">Annual Offset</span>
                  </div>
                  <div className="bg-emerald-900/30 px-4 py-2 rounded-lg">
                    <span className="text-emerald-400 font-semibold">$3-7.5 Lakh</span>
                    <span className="text-muted-foreground text-sm ml-2">Additional Revenue</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default InvestorBenefitsSection;
