import React from 'react';
import { motion, useInView } from 'framer-motion';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';
import { Wallet, Building2, Clock, TrendingUp, Shield, Calendar } from 'lucide-react';
import { projectConfig, calculateSummaryStats } from '@/lib/projectConfig';

const FinancialStructureSection: React.FC = () => {
  const ref = React.useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });
  const stats = calculateSummaryStats();

  // Calculate percentages
  const equityPercentage = (projectConfig.equityAmountCr / projectConfig.projectCostCr * 100).toFixed(0);
  const loanPercentage = (projectConfig.loanAmountCr / projectConfig.projectCostCr * 100).toFixed(0);

  const capitalData = [
    { name: `Equity (${equityPercentage}%)`, value: parseFloat(projectConfig.equityAmountCr.toFixed(2)), color: 'hsl(35, 90%, 55%)' },
    { name: `Term Loan (${loanPercentage}%)`, value: parseFloat(projectConfig.loanAmountCr.toFixed(2)), color: 'hsl(155, 45%, 35%)' },
  ];

  const financialDetails = [
    {
      icon: Wallet,
      label: 'Equity Required',
      value: `₹${projectConfig.equityPerMW} Cr/MW`,
      subValue: `Total: ₹${projectConfig.equityAmountCr} Cr`
    },
    {
      icon: Building2,
      label: 'Term Loan',
      value: `₹${projectConfig.loanPerMW} Cr/MW`,
      subValue: `Total: ₹${projectConfig.loanAmountCr} Cr`
    },
    {
      icon: Clock,
      label: 'Debt Tenure',
      value: `${projectConfig.loanTenureYears} Years`,
      subValue: 'Bank/NBFC'
    },
    {
      icon: TrendingUp,
      label: 'Y1 DSCR',
      value: `${stats.y1DSCR}x`,
      subValue: 'First year coverage'
    },
    {
      icon: Shield,
      label: 'Interest Rate',
      value: `${(projectConfig.interestRate * 100).toFixed(1)}%`,
      subValue: 'Per annum'
    },
    {
      icon: Calendar,
      label: 'Moratorium',
      value: `${projectConfig.moratoriumMonths} Months`,
      subValue: 'Grace Period'
    },
  ];

  const totalInterest = (projectConfig.annualEMICr * projectConfig.loanTenureYears) - projectConfig.loanAmountCr;

  return (
    <section id="financial-structure" className="relative py-24 bg-background">
      <div className="section-container" ref={ref}>
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-accent font-medium text-sm uppercase tracking-wider">Capital Stack</span>
          <h2 className="section-title mt-2">
            Financial Structure
          </h2>
          <p className="section-subtitle mx-auto mt-4">
            {loanPercentage}:{equityPercentage} debt-equity ratio (Unite Solar structure)
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Pie Chart */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="premium-card"
          >
            <h3 className="text-xl font-display font-semibold text-center mb-6">Capital Stack Distribution</h3>
            <div className="h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={capitalData}
                    cx="50%"
                    cy="50%"
                    innerRadius={70}
                    outerRadius={110}
                    paddingAngle={5}
                    dataKey="value"
                    animationBegin={0}
                    animationDuration={1500}
                  >
                    {capitalData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} stroke="transparent" />
                    ))}
                  </Pie>
                  <Tooltip
                    formatter={(value: number) => [`₹${value.toFixed(2)} Cr`, '']}
                    contentStyle={{
                      backgroundColor: 'hsl(160, 20%, 10%)',
                      border: '1px solid hsl(160, 20%, 20%)',
                      borderRadius: '8px',
                      color: 'hsl(45, 20%, 95%)',
                    }}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>
            {/* Legend */}
            <div className="flex justify-center gap-8 mt-4">
              {capitalData.map((item, index) => (
                <div key={index} className="flex items-center gap-2">
                  <div
                    className="w-4 h-4 rounded-sm"
                    style={{ backgroundColor: item.color }}
                  />
                  <span className="text-sm text-muted-foreground">{item.name}</span>
                </div>
              ))}
            </div>
            {/* Center Stats */}
            <div className="text-center mt-6">
              <div className="text-gold-gradient text-3xl font-display font-bold">₹{projectConfig.projectCostCr.toFixed(2)} Cr</div>
              <div className="text-muted-foreground text-sm">Total Project Cost (All-Inclusive)</div>
            </div>
          </motion.div>

          {/* Financial Details Grid */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="grid sm:grid-cols-2 gap-4"
          >
            {financialDetails.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.4, delay: 0.1 * index + 0.3 }}
                className="premium-card group"
              >
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center group-hover:bg-accent/20 transition-colors">
                    <item.icon className="w-6 h-6 text-accent" />
                  </div>
                  <div>
                    <span className="text-muted-foreground text-sm">{item.label}</span>
                    <div className="text-foreground text-xl font-semibold">{item.value}</div>
                    <span className="text-muted-foreground text-xs">{item.subValue}</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* EMI Summary */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="mt-12 premium-card"
        >
          <div className="grid md:grid-cols-4 gap-6 text-center">
            <div>
              <div className="text-muted-foreground text-sm">Monthly EMI</div>
              <div className="text-foreground text-2xl font-bold">₹{projectConfig.monthlyEMICr.toFixed(2)} Cr</div>
            </div>
            <div>
              <div className="text-muted-foreground text-sm">Annual EMI</div>
              <div className="text-foreground text-2xl font-bold">₹{projectConfig.annualEMICr.toFixed(2)} Cr</div>
            </div>
            <div>
              <div className="text-muted-foreground text-sm">Total Interest</div>
              <div className="text-foreground text-2xl font-bold">₹{totalInterest.toFixed(2)} Cr</div>
            </div>
            <div>
              <div className="text-muted-foreground text-sm">Total Debt Service</div>
              <div className="text-foreground text-2xl font-bold">₹{(projectConfig.annualEMICr * projectConfig.loanTenureYears).toFixed(2)} Cr</div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default FinancialStructureSection;
