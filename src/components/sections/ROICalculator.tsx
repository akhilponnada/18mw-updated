import React, { useState, useMemo } from 'react';
import { motion, useInView } from 'framer-motion';
import { Calculator, TrendingUp, Calendar, Wallet, BarChart3, AlertTriangle, Info, Target } from 'lucide-react';
import { Slider } from '@/components/ui/slider';
import { projectConfig, generateProjection, calculateSummaryStats } from '@/lib/projectConfig';

const ROICalculator: React.FC = () => {
  const ref = React.useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  const [tariff, setTariff] = useState(projectConfig.ppaTariffDefault);
  const [years, setYears] = useState(25);

  const calculations = useMemo(() => {
    const stats = calculateSummaryStats(years, tariff);
    const projection = generateProjection(years, tariff);

    const y1Revenue = projection[0]?.revenueCr || 0;
    const y1EBITDA = projection[0]?.ebitdaCr || 0;
    const y1DSCR = projection[0]?.dscr || 0;

    return {
      y1RevenueCr: y1Revenue.toFixed(2),
      y1EBITDACr: y1EBITDA.toFixed(2),
      y1DSCR: y1DSCR.toFixed(2),
      totalRevenueCr: stats.lifetimeRevenueCr.toFixed(0),
      totalEBITDACr: stats.lifetimeEBITDACr.toFixed(0),
      totalCashflowCr: stats.lifetimeCashflowCr.toFixed(0),
      paybackYears: stats.paybackYears.toFixed(1),
      equityMultiple: stats.equityMultiple.toFixed(2),
      avgDSCR: stats.avgDSCR.toFixed(2),
      approxIRR: stats.approxEquityIRR,
      isViable: stats.y1DSCR >= 1.0,
    };
  }, [tariff, years]);

  // Define tariff scenarios
  const scenarios = [
    { tariff: 3.00, label: 'PM-KUSUM', viable: false },
    { tariff: 4.50, label: 'Unite Solar', viable: true },
    { tariff: 4.95, label: 'Premium', viable: true },
  ];

  return (
    <section id="roi-calculator" className="relative py-24 bg-background">
      <div className="section-container" ref={ref}>
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-accent font-medium text-sm uppercase tracking-wider">Tariff Sensitivity Analysis</span>
          <h2 className="section-title mt-2">
            Scenario Calculator
          </h2>
          <p className="section-subtitle mx-auto mt-4">
            Adjust PPA tariff to see impact on project financials
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Controls */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="premium-card"
          >
            <div className="flex items-center gap-3 mb-8">
              <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center">
                <Calculator className="w-6 h-6 text-accent" />
              </div>
              <h3 className="text-xl font-display font-semibold">Adjust Parameters</h3>
            </div>

            {/* Tariff Slider */}
            <div className="mb-8">
              <div className="flex justify-between mb-3">
                <label className="text-foreground font-medium">PPA Tariff Rate</label>
                <span className={`font-bold text-xl ${tariff < 3.5 ? 'text-red-400' : 'text-gold-gradient'}`}>
                  ₹{tariff.toFixed(2)}/kWh
                </span>
              </div>
              <Slider
                value={[tariff]}
                onValueChange={(value) => setTariff(value[0])}
                min={3.0}
                max={5.5}
                step={0.25}
                className="py-4"
              />
              <div className="flex justify-between text-sm text-muted-foreground mt-2">
                <span className="text-amber-400">₹3.00 (PM-KUSUM)</span>
                <span>₹5.50 (Premium)</span>
              </div>
            </div>

            {/* Years Slider */}
            <div className="mb-8">
              <div className="flex justify-between mb-3">
                <label className="text-foreground font-medium">Investment Horizon</label>
                <span className="text-gold-gradient font-bold text-xl">{years} Years</span>
              </div>
              <Slider
                value={[years]}
                onValueChange={(value) => setYears(value[0])}
                min={15}
                max={30}
                step={5}
                className="py-4"
              />
              <div className="flex justify-between text-sm text-muted-foreground mt-2">
                <span>15 Years</span>
                <span>30 Years</span>
              </div>
            </div>

            {/* Quick Presets */}
            <div className="pt-6 border-t border-border">
              <span className="text-muted-foreground text-sm mb-3 block">Tariff Scenarios</span>
              <div className="flex gap-3 flex-wrap">
                {scenarios.map((s) => (
                  <button
                    key={s.tariff}
                    onClick={() => setTariff(s.tariff)}
                    className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${tariff === s.tariff
                        ? 'bg-accent text-accent-foreground'
                        : s.viable
                          ? 'bg-emerald-500/20 text-emerald-400 hover:opacity-80'
                          : 'bg-amber-500/20 text-amber-400 hover:opacity-80'
                      }`}
                  >
                    ₹{s.tariff.toFixed(2)} ({s.label})
                  </button>
                ))}
              </div>
            </div>

            {/* Fixed Parameters Info */}
            <div className="mt-6 p-4 bg-secondary/50 rounded-lg">
              <div className="flex items-center gap-2 mb-2">
                <Info className="w-4 h-4 text-muted-foreground" />
                <span className="text-muted-foreground text-sm font-medium">Unite Solar Structure</span>
              </div>
              <div className="grid grid-cols-2 gap-2 text-sm">
                <div className="text-muted-foreground">Project Cost:</div>
                <div className="text-foreground">₹{projectConfig.projectCostCr} Cr</div>
                <div className="text-muted-foreground">Equity:</div>
                <div className="text-foreground">₹{projectConfig.equityAmountCr} Cr (₹{projectConfig.equityPerMW} Cr/MW)</div>
                <div className="text-muted-foreground">Loan:</div>
                <div className="text-foreground">₹{projectConfig.loanAmountCr} Cr @ {(projectConfig.interestRate * 100).toFixed(1)}%</div>
                <div className="text-muted-foreground">Annual EMI:</div>
                <div className="text-foreground">₹{projectConfig.annualEMICr} Cr × {projectConfig.loanTenureYears} yrs</div>
              </div>
            </div>
          </motion.div>

          {/* Results */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="space-y-6"
          >
            {/* Primary Results */}
            <div className="grid grid-cols-2 gap-4">
              <div className="premium-card text-center">
                <Calendar className="w-8 h-8 text-accent mx-auto mb-2" />
                <div className={`stat-number text-3xl ${parseFloat(calculations.paybackYears) > 10 ? 'text-amber-400' : ''}`}>
                  {calculations.paybackYears} Yrs
                </div>
                <span className="text-muted-foreground text-sm">Equity Payback</span>
              </div>
              <div className="premium-card text-center">
                <TrendingUp className="w-8 h-8 text-accent mx-auto mb-2" />
                <div className={`stat-number text-3xl ${parseFloat(calculations.equityMultiple) < 5 ? 'text-amber-400' : ''}`}>
                  {calculations.equityMultiple}x
                </div>
                <span className="text-muted-foreground text-sm">Equity Multiple</span>
              </div>
            </div>

            {/* Year 1 Metrics */}
            <div className="premium-card">
              <h4 className="text-lg font-display font-semibold mb-4">Year 1 Performance</h4>
              <div className="grid grid-cols-3 gap-4">
                <div>
                  <div className="text-muted-foreground text-sm">Y1 Revenue</div>
                  <div className="text-foreground text-xl font-bold">₹{calculations.y1RevenueCr} Cr</div>
                </div>
                <div>
                  <div className="text-muted-foreground text-sm">Y1 EBITDA</div>
                  <div className="text-foreground text-xl font-bold">₹{calculations.y1EBITDACr} Cr</div>
                </div>
                <div>
                  <div className="text-muted-foreground text-sm">Y1 DSCR</div>
                  <div className={`text-xl font-bold ${parseFloat(calculations.y1DSCR) >= 1.3 ? 'text-emerald-400' : 'text-amber-400'}`}>
                    {calculations.y1DSCR}x
                  </div>
                </div>
              </div>
            </div>

            {/* Detailed Results */}
            <div className="premium-card">
              <h4 className="text-lg font-display font-semibold mb-4">{years}-Year Totals</h4>
              <div className="space-y-3">
                {[
                  { label: 'Total Revenue', value: `₹${calculations.totalRevenueCr} Cr`, icon: Wallet },
                  { label: 'Total EBITDA', value: `₹${calculations.totalEBITDACr} Cr`, icon: BarChart3 },
                  { label: 'Net Cashflow', value: `₹${calculations.totalCashflowCr} Cr`, icon: TrendingUp },
                  { label: 'Avg DSCR', value: `${calculations.avgDSCR}x`, icon: Target },
                ].map((item, index) => (
                  <div key={index} className="flex items-center justify-between py-2 border-b border-border last:border-0">
                    <div className="flex items-center gap-3">
                      <item.icon className="w-5 h-5 text-accent" />
                      <span className="text-muted-foreground">{item.label}</span>
                    </div>
                    <span className="text-foreground font-semibold">{item.value}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Viability Status */}
            <div className={`premium-card ${calculations.isViable ? 'bg-gradient-to-r from-emerald-500/10 to-transparent' : 'bg-gradient-to-r from-amber-500/10 to-transparent'}`}>
              <div className="flex items-center gap-4">
                <div className={`w-12 h-12 rounded-full flex items-center justify-center ${calculations.isViable ? 'bg-emerald-500/20' : 'bg-amber-500/20'}`}>
                  {calculations.isViable ? (
                    <TrendingUp className="w-6 h-6 text-emerald-400" />
                  ) : (
                    <AlertTriangle className="w-6 h-6 text-amber-400" />
                  )}
                </div>
                <div>
                  <div className={`font-bold text-lg ${calculations.isViable ? 'text-emerald-400' : 'text-amber-400'}`}>
                    {calculations.isViable ? 'Project Viable' : 'Marginal Viability'}
                  </div>
                  <div className="text-muted-foreground text-sm">
                    Est. Equity IRR: <strong className="text-foreground">{calculations.approxIRR}</strong>
                  </div>
                </div>
              </div>
            </div>

            {/* Disclaimer */}
            <div className="flex items-start gap-3 p-4 bg-amber-500/10 border border-amber-500/30 rounded-lg">
              <AlertTriangle className="w-5 h-5 text-amber-500 flex-shrink-0 mt-0.5" />
              <div className="text-muted-foreground text-sm">
                <strong className="text-foreground">Note:</strong> IRR estimates are approximate.
                True IRR requires DCF analysis. Unite Solar projects typically deliver 18-22% equity IRR
                at ₹4.50/unit tariff.
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ROICalculator;
