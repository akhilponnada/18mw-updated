import React from 'react';
import { motion, useInView } from 'framer-motion';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  LineChart,
  Line,
} from 'recharts';
import { TrendingUp, Calendar, Wallet, BadgePercent, AlertTriangle, ShieldCheck, Target } from 'lucide-react';
import { generateProjection, calculateSummaryStats, projectConfig } from '@/lib/projectConfig';

const ThirtyYearBenefitsSection: React.FC = () => {
  const ref = React.useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  const projection = generateProjection(25);
  const stats = calculateSummaryStats(25);

  // Prepare chart data
  const chartData = projection.map(row => ({
    year: row.yearLabel,
    revenue: row.revenueCr,
    ebitda: row.ebitdaCr,
    cashflow: row.freeCashflowCr,
    cumCashflow: row.cumCashflowCr,
  }));

  // DSCR data for loan period only
  const dscrData = projection
    .filter(r => r.year <= projectConfig.loanTenureYears)
    .map(row => ({
      year: row.yearLabel,
      dscr: row.dscr,
    }));

  const summaryStats = [
    {
      icon: Wallet,
      label: '25-Year Revenue',
      value: `₹${stats.lifetimeRevenueCr.toFixed(0)} Cr`,
      color: 'text-accent',
    },
    {
      icon: TrendingUp,
      label: '25-Year EBITDA',
      value: `₹${stats.lifetimeEBITDACr.toFixed(0)} Cr`,
      color: 'text-emerald-400',
    },
    {
      icon: BadgePercent,
      label: 'Net Cashflow',
      value: `₹${stats.lifetimeCashflowCr.toFixed(0)} Cr`,
      color: 'text-gold-400',
    },
    {
      icon: Calendar,
      label: 'Equity Payback',
      value: `~${stats.paybackYears.toFixed(1)} Yrs`,
      color: 'text-accent',
    },
  ];

  return (
    <section id="25-year-benefits" className="relative py-24 bg-gradient-to-b from-secondary/20 to-background">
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
            25-Year Financial Outlook
          </h2>
          <p className="section-subtitle mx-auto mt-4">
            Based on {(projectConfig.cuf * 100).toFixed(0)}% CUF with {(projectConfig.panelDegradationPerYear * 100).toFixed(1)}%/year degradation
          </p>
        </motion.div>

        {/* Summary Stats */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-12"
        >
          {summaryStats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.4, delay: 0.3 + index * 0.1 }}
              className="premium-card text-center relative"
            >
              <stat.icon className={`w-8 h-8 mx-auto mb-2 ${stat.color}`} />
              <div className="text-gold-gradient text-2xl md:text-3xl font-display font-bold mb-1">
                {stat.value}
              </div>
              <span className="text-muted-foreground text-sm">{stat.label}</span>
            </motion.div>
          ))}
        </motion.div>

        {/* Key Metrics Row */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-12"
        >
          <div className="premium-card text-center py-4">
            <div className="text-muted-foreground text-sm">Equity Multiple</div>
            <div className="text-foreground text-2xl font-bold">{stats.equityMultiple}x</div>
            <div className="text-muted-foreground text-xs">On ₹{projectConfig.equityAmountCr} Cr</div>
          </div>
          <div className="premium-card text-center py-4">
            <div className="text-muted-foreground text-sm">Y1 DSCR</div>
            <div className={`text-2xl font-bold ${stats.y1DSCR >= 1.3 ? 'text-emerald-400' : 'text-amber-400'}`}>
              {stats.y1DSCR}x
            </div>
            <div className="text-muted-foreground text-xs">First year</div>
          </div>
          <div className="premium-card text-center py-4">
            <div className="text-muted-foreground text-sm">Avg DSCR</div>
            <div className={`text-2xl font-bold ${stats.avgDSCR >= 1.3 ? 'text-emerald-400' : 'text-amber-400'}`}>
              {stats.avgDSCR}x
            </div>
            <div className="text-muted-foreground text-xs">Loan period avg</div>
          </div>
          <div className="premium-card text-center py-4">
            <div className="text-muted-foreground text-sm">Est. Equity IRR</div>
            <div className="text-foreground text-2xl font-bold">{stats.approxEquityIRR}</div>
            <div className="text-muted-foreground text-xs">Approximate</div>
          </div>
        </motion.div>

        {/* Charts Grid */}
        <div className="grid lg:grid-cols-2 gap-8">
          {/* Cumulative Cashflow Chart */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="premium-card"
          >
            <h3 className="text-xl font-display font-semibold mb-6">Cumulative Cashflow (25 Years)</h3>
            <div className="h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={chartData}>
                  <defs>
                    <linearGradient id="cashflowGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="hsl(155, 45%, 40%)" stopOpacity={0.4} />
                      <stop offset="95%" stopColor="hsl(155, 45%, 40%)" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(160, 20%, 20%)" />
                  <XAxis
                    dataKey="year"
                    stroke="hsl(160, 10%, 60%)"
                    tick={{ fill: 'hsl(160, 10%, 60%)', fontSize: 12 }}
                    interval={4}
                  />
                  <YAxis
                    stroke="hsl(160, 10%, 60%)"
                    tick={{ fill: 'hsl(160, 10%, 60%)', fontSize: 12 }}
                    tickFormatter={(value) => `₹${value}`}
                  />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: 'hsl(160, 20%, 10%)',
                      border: '1px solid hsl(160, 20%, 20%)',
                      borderRadius: '8px',
                      color: 'hsl(45, 20%, 95%)',
                    }}
                    formatter={(value: number) => [`₹${value.toFixed(2)} Cr`, 'Cumulative Cashflow']}
                  />
                  <Area
                    type="monotone"
                    dataKey="cumCashflow"
                    stroke="hsl(155, 45%, 40%)"
                    strokeWidth={2}
                    fill="url(#cashflowGradient)"
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </motion.div>

          {/* DSCR Chart */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="premium-card"
          >
            <h3 className="text-xl font-display font-semibold mb-6">DSCR During Loan Period</h3>
            <div className="h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={dscrData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(160, 20%, 20%)" />
                  <XAxis
                    dataKey="year"
                    stroke="hsl(160, 10%, 60%)"
                    tick={{ fill: 'hsl(160, 10%, 60%)', fontSize: 12 }}
                  />
                  <YAxis
                    stroke="hsl(160, 10%, 60%)"
                    tick={{ fill: 'hsl(160, 10%, 60%)', fontSize: 12 }}
                    domain={[1, 1.8]}
                    tickFormatter={(value) => `${value}x`}
                  />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: 'hsl(160, 20%, 10%)',
                      border: '1px solid hsl(160, 20%, 20%)',
                      borderRadius: '8px',
                      color: 'hsl(45, 20%, 95%)',
                    }}
                    formatter={(value: number) => [`${value}x`, 'DSCR']}
                  />
                  {/* Reference line at 1.3x */}
                  <Line
                    type="monotone"
                    dataKey={() => 1.3}
                    stroke="hsl(45, 90%, 50%)"
                    strokeDasharray="5 5"
                    strokeWidth={1}
                    dot={false}
                  />
                  <Line
                    type="monotone"
                    dataKey="dscr"
                    stroke="hsl(155, 45%, 50%)"
                    strokeWidth={3}
                    dot={{ fill: 'hsl(155, 45%, 50%)', r: 4 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
            <div className="flex justify-center gap-6 mt-4">
              <div className="flex items-center gap-2">
                <div className="w-4 h-1 rounded bg-emerald-500" />
                <span className="text-sm text-muted-foreground">Actual DSCR</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-4 h-0.5 rounded bg-amber-500" style={{ borderStyle: 'dashed' }} />
                <span className="text-sm text-muted-foreground">Min Requirement (1.3x)</span>
              </div>
            </div>
          </motion.div>
        </div>

        {/* PM-KUSUM Comparison */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.7 }}
          className="mt-8 flex items-start gap-3 p-4 bg-amber-500/10 border border-amber-500/30 rounded-lg"
        >
          <AlertTriangle className="w-5 h-5 text-amber-500 flex-shrink-0 mt-0.5" />
          <div className="text-muted-foreground text-sm">
            <strong className="text-foreground">PM-KUSUM Comparison (₹3.00/unit):</strong>
            <p className="mt-1">
              At ₹3.00/unit, 25-year cashflow drops to ₹{projectConfig.metrics300.netCashflow25YrCr} Cr with
              equity multiple of {projectConfig.metrics300.equityMultiple}x. Y1 DSCR = {projectConfig.metrics300.y1DSCR}x
              (barely covers debt). The ₹4.50/unit C&I rate is recommended for project viability.
            </p>
          </div>
        </motion.div>

        {/* Model Assumptions */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="mt-4 flex items-start gap-3 p-4 bg-secondary/50 border border-border rounded-lg"
        >
          <Target className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
          <div className="text-muted-foreground text-sm">
            <strong className="text-foreground">Unite Solar Model:</strong>
            <ul className="mt-2 space-y-1 list-disc list-inside">
              <li>Project Cost: ₹{projectConfig.projectCostCr} Cr (all-inclusive @ ₹{projectConfig.costPerMW} Cr/MW)</li>
              <li>Equity: ₹{projectConfig.equityAmountCr} Cr | Loan: ₹{projectConfig.loanAmountCr} Cr @ {(projectConfig.interestRate * 100).toFixed(1)}%</li>
              <li>Annual EMI: ₹{projectConfig.annualEMICr} Cr for {projectConfig.loanTenureYears} years</li>
              <li>Tariff: ₹{projectConfig.ppaTariffDefault}/kWh fixed for 25 years</li>
            </ul>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default ThirtyYearBenefitsSection;
