import React from 'react';
import { motion, useInView } from 'framer-motion';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { TrendingUp, Calendar, Target, AlertTriangle, Wallet, BarChart3 } from 'lucide-react';
import { projectConfig, generateProjection, calculateSummaryStats } from '@/lib/projectConfig';

const RevenueReturnsSection: React.FC = () => {
  const ref = React.useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  const projection = generateProjection(25);
  const stats = calculateSummaryStats(25);

  // Prepare chart data
  const chartData = projection.map(row => ({
    year: row.yearLabel,
    revenue: parseFloat(row.revenueCr.toFixed(2)),
    cumulative: parseFloat(row.cumCashflowCr.toFixed(2)),
  }));

  const assumptions = [
    { label: 'CUF', value: `${(projectConfig.cuf * 100).toFixed(0)}%` },
    { label: 'Y1 Generation', value: `${projectConfig.y1GenerationMU.toFixed(2)} MU` },
    { label: 'PPA Tariff', value: `₹${projectConfig.ppaTariffDefault}/unit` },
    { label: 'Y1 Revenue', value: `₹${projection[0]?.revenueCr.toFixed(2)} Cr` },
    { label: 'Y1 EBITDA', value: `₹${projection[0]?.ebitdaCr.toFixed(2)} Cr` },
  ];

  const keyMetrics = [
    {
      icon: Wallet,
      value: `₹${stats.lifetimeCashflowCr.toFixed(0)} Cr`,
      label: '25-Year Net Cashflow',
      color: 'text-emerald-400'
    },
    {
      icon: Calendar,
      value: `${stats.paybackYears.toFixed(1)} Yrs`,
      label: 'Equity Payback',
      color: 'text-accent'
    },
    {
      icon: Target,
      value: `${stats.equityMultiple}x`,
      label: 'Equity Multiple',
      color: 'text-gold-gradient'
    },
    {
      icon: BarChart3,
      value: stats.approxEquityIRR,
      label: 'Est. Equity IRR',
      color: 'text-accent'
    },
  ];

  return (
    <section id="revenue-returns" className="relative py-24 bg-gradient-to-b from-background to-secondary/20">
      <div className="section-container" ref={ref}>
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-accent font-medium text-sm uppercase tracking-wider">Unite Solar @ ₹{projectConfig.ppaTariffDefault}/unit</span>
          <h2 className="section-title mt-2">
            Revenue & Returns
          </h2>
          <p className="section-subtitle mx-auto mt-4">
            25-year projections based on verified financial model
          </p>
        </motion.div>

        {/* Key Metrics */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-16"
        >
          {keyMetrics.map((metric, index) => (
            <motion.div
              key={index}
              className="premium-card text-center"
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.4, delay: 0.1 * index + 0.2 }}
            >
              <metric.icon className={`w-8 h-8 mx-auto mb-3 ${metric.color}`} />
              <div className={`text-2xl md:text-3xl font-display font-bold ${metric.color}`}>
                {metric.value}
              </div>
              <span className="text-muted-foreground text-sm">{metric.label}</span>
            </motion.div>
          ))}
        </motion.div>

        {/* Assumptions & Chart */}
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Assumptions */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="premium-card"
          >
            <h3 className="text-xl font-display font-semibold mb-6">Key Assumptions</h3>
            <div className="space-y-4">
              {assumptions.map((item, index) => (
                <div key={index} className="flex justify-between items-center py-3 border-b border-border last:border-0">
                  <span className="text-muted-foreground">{item.label}</span>
                  <span className="text-accent font-semibold">{item.value}</span>
                </div>
              ))}
            </div>

            {/* 25-Year Totals */}
            <div className="mt-6 pt-6 border-t border-border">
              <h4 className="text-foreground font-semibold mb-4">25-Year Totals</h4>
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span className="text-muted-foreground text-sm">Total Revenue</span>
                  <span className="text-emerald-400 font-bold">₹{stats.lifetimeRevenueCr.toFixed(0)} Cr</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground text-sm">Total EBITDA</span>
                  <span className="text-accent font-bold">₹{stats.lifetimeEBITDACr.toFixed(0)} Cr</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground text-sm">Debt Service</span>
                  <span className="text-orange-400 font-bold">₹{stats.totalDebtServiceCr.toFixed(0)} Cr</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground text-sm">Net Cashflow</span>
                  <span className="text-gold-gradient font-bold">₹{stats.lifetimeCashflowCr.toFixed(0)} Cr</span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Revenue Chart */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="lg:col-span-2 premium-card"
          >
            <h3 className="text-xl font-display font-semibold mb-6">25-Year Cumulative Cashflow</h3>
            <div className="h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={chartData}>
                  <defs>
                    <linearGradient id="revenueGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="hsl(35, 90%, 55%)" stopOpacity={0.4} />
                      <stop offset="95%" stopColor="hsl(35, 90%, 55%)" stopOpacity={0} />
                    </linearGradient>
                    <linearGradient id="cashflowGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="hsl(155, 45%, 40%)" stopOpacity={0.4} />
                      <stop offset="95%" stopColor="hsl(155, 45%, 40%)" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(160, 20%, 20%)" />
                  <XAxis
                    dataKey="year"
                    stroke="hsl(160, 10%, 60%)"
                    tick={{ fill: 'hsl(160, 10%, 60%)' }}
                    interval={4}
                  />
                  <YAxis
                    stroke="hsl(160, 10%, 60%)"
                    tick={{ fill: 'hsl(160, 10%, 60%)' }}
                    tickFormatter={(value) => `₹${value}`}
                  />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: 'hsl(160, 20%, 10%)',
                      border: '1px solid hsl(160, 20%, 20%)',
                      borderRadius: '8px',
                      color: 'hsl(45, 20%, 95%)',
                    }}
                    formatter={(value: number, name: string) => [
                      `₹${value} Cr`,
                      name === 'revenue' ? 'Annual Revenue' : 'Cumulative Cashflow'
                    ]}
                  />
                  <Area
                    type="monotone"
                    dataKey="revenue"
                    stroke="hsl(35, 90%, 55%)"
                    strokeWidth={2}
                    fill="url(#revenueGrad)"
                  />
                  <Area
                    type="monotone"
                    dataKey="cumulative"
                    stroke="hsl(155, 45%, 40%)"
                    strokeWidth={2}
                    fill="url(#cashflowGrad)"
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
            {/* Legend */}
            <div className="flex justify-center gap-8 mt-4">
              <div className="flex items-center gap-2">
                <div className="w-4 h-1 rounded bg-amber-500" />
                <span className="text-sm text-muted-foreground">Annual Revenue</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-4 h-1 rounded bg-emerald-500" />
                <span className="text-sm text-muted-foreground">Cumulative Cashflow</span>
              </div>
            </div>
          </motion.div>
        </div>

        {/* IRR Disclaimer */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="mt-8 flex items-start gap-3 p-4 bg-amber-500/10 border border-amber-500/30 rounded-lg"
        >
          <AlertTriangle className="w-5 h-5 text-amber-500 flex-shrink-0 mt-0.5" />
          <div className="text-muted-foreground text-sm">
            <strong className="text-foreground">Note:</strong> Equity IRR of {stats.approxEquityIRR} is an estimate.
            True IRR requires DCF calculation. Unite Solar projects at ₹{projectConfig.ppaTariffDefault}/unit typically
            deliver equity multiples of {stats.equityMultiple}x with payback in ~{stats.paybackYears.toFixed(1)} years.
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default RevenueReturnsSection;
