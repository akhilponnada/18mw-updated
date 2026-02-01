import React from 'react';
import { motion, useInView } from 'framer-motion';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { AlertTriangle } from 'lucide-react';
import { projectConfig, calculateSummaryStats } from '@/lib/projectConfig';

const ComparisonSection: React.FC = () => {
  const ref = React.useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });
  const stats = calculateSummaryStats();

  // Comparison data with realistic Solar OA IRR (18-22% equity IRR for Unite Solar)
  const comparisonData = [
    { name: 'Bank FD', irr: 6, color: 'hsl(160, 15%, 35%)' },
    { name: 'Commercial Real Estate', irr: 11, color: 'hsl(160, 20%, 40%)' },
    { name: 'Stock Market', irr: 13.5, color: 'hsl(160, 25%, 45%)' },
    { name: `Solar OA @ ₹${projectConfig.ppaTariffDefault}`, irr: 20, color: 'hsl(35, 90%, 55%)' },
  ];

  return (
    <section id="comparison" className="relative py-24 bg-background">
      <div className="section-container" ref={ref}>
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-accent font-medium text-sm uppercase tracking-wider">Asset Comparison</span>
          <h2 className="section-title mt-2">
            Comparative Returns
          </h2>
          <p className="section-subtitle mx-auto mt-4">
            How solar compares to traditional investment classes
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Chart */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="premium-card"
          >
            <h3 className="text-xl font-display font-semibold text-center mb-6">Est. Equity IRR Comparison (%)</h3>
            <div className="h-[350px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart
                  data={comparisonData}
                  layout="vertical"
                  margin={{ top: 20, right: 30, left: 20, bottom: 5 }}
                >
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(160, 20%, 20%)" horizontal={false} />
                  <XAxis
                    type="number"
                    stroke="hsl(160, 10%, 60%)"
                    tick={{ fill: 'hsl(160, 10%, 60%)' }}
                    domain={[0, 25]}
                    tickFormatter={(value) => `${value}%`}
                  />
                  <YAxis
                    type="category"
                    dataKey="name"
                    stroke="hsl(160, 10%, 60%)"
                    tick={{ fill: 'hsl(160, 10%, 60%)', fontSize: 12 }}
                    width={160}
                  />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: 'hsl(160, 20%, 10%)',
                      border: '1px solid hsl(160, 20%, 20%)',
                      borderRadius: '8px',
                      color: 'hsl(45, 20%, 95%)',
                    }}
                    formatter={(value: number) => [`${value}%`, 'Est. IRR']}
                  />
                  <Bar
                    dataKey="irr"
                    radius={[0, 8, 8, 0]}
                    animationBegin={500}
                    animationDuration={1500}
                  >
                    {comparisonData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </motion.div>

          {/* Stats Cards */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="space-y-6"
          >
            {comparisonData.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: 20 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.4, delay: 0.4 + index * 0.1 }}
                className={`premium-card flex items-center justify-between ${item.name.includes('Solar') ? 'border-accent/50 bg-gradient-to-r from-accent/5 to-transparent' : ''
                  }`}
              >
                <div className="flex items-center gap-4">
                  <div
                    className="w-4 h-12 rounded-full"
                    style={{ backgroundColor: item.color }}
                  />
                  <span className="text-foreground font-medium">{item.name}</span>
                </div>
                <div className={`text-2xl font-display font-bold ${item.name.includes('Solar') ? 'text-gold-gradient' : 'text-muted-foreground'
                  }`}>
                  {item.name.includes('Solar') ? stats.approxEquityIRR : `${item.irr}%`}
                </div>
              </motion.div>
            ))}

            {/* Highlight Box */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.5, delay: 0.8 }}
              className="bg-accent/10 border border-accent/30 rounded-xl p-6 text-center"
            >
              <p className="text-accent font-semibold text-lg">
                Solar OA delivers <span className="text-gold-gradient">2-3x higher returns</span> than traditional assets
              </p>
              <p className="text-muted-foreground text-sm mt-2">
                With locked PPA rates and reduced market volatility
              </p>
            </motion.div>
          </motion.div>
        </div>

        {/* IRR Disclaimer */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.9 }}
          className="mt-8 flex items-start gap-3 p-4 bg-amber-500/10 border border-amber-500/30 rounded-lg max-w-3xl mx-auto"
        >
          <AlertTriangle className="w-5 h-5 text-amber-500 flex-shrink-0 mt-0.5" />
          <div className="text-muted-foreground text-sm">
            <strong className="text-foreground">Note:</strong> Solar OA equity IRR of {stats.approxEquityIRR} is an estimate
            based on ₹{projectConfig.ppaTariffDefault}/unit tariff, {stats.equityMultiple}x equity multiple
            with payback in ~{stats.paybackYears} years. Actual returns depend on tariff rates, generation,
            and operating costs.
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default ComparisonSection;
