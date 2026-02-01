import React from 'react';
import { motion, useInView } from 'framer-motion';
import { Calculator, TrendingDown, Wallet, Calendar, AlertTriangle, Building2 } from 'lucide-react';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { projectConfig, generateLoanSchedule, calculateSummaryStats } from '@/lib/projectConfig';

const EMIScheduleSection: React.FC = () => {
  const ref = React.useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  const schedule = generateLoanSchedule();
  const stats = calculateSummaryStats();

  const totalEMI = schedule.reduce((sum, row) => sum + row.annualEMICr, 0);
  const totalInterest = schedule.reduce((sum, row) => sum + row.interestCr, 0);
  const totalPrincipal = schedule.reduce((sum, row) => sum + row.principalCr, 0);

  const summaryStats = [
    {
      icon: Building2,
      label: 'Project Cost',
      value: `₹${projectConfig.projectCostCr.toFixed(2)} Cr`,
      subtext: 'All-inclusive (Unite Solar)'
    },
    {
      icon: Wallet,
      label: 'Loan Amount',
      value: `₹${projectConfig.loanAmountCr.toFixed(2)} Cr`,
      subtext: `₹${projectConfig.loanPerMW} Cr/MW`
    },
    {
      icon: TrendingDown,
      label: 'Interest Rate',
      value: `${(projectConfig.interestRate * 100).toFixed(1)}% p.a.`,
      subtext: `${projectConfig.loanTenureYears} year tenure`
    },
    {
      icon: Calculator,
      label: 'Annual EMI',
      value: `₹${projectConfig.annualEMICr.toFixed(2)} Cr`,
      subtext: `₹${projectConfig.monthlyEMICr.toFixed(2)} Cr/month`
    },
  ];

  return (
    <section id="emi-schedule" className="relative py-24 bg-secondary/30">
      <div className="section-container" ref={ref}>
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <span className="text-accent font-medium text-sm uppercase tracking-wider">Debt Repayment</span>
          <h2 className="section-title mt-2">
            Loan Amortization Schedule
          </h2>
          <p className="section-subtitle mx-auto mt-4">
            {projectConfig.loanTenureYears}-year repayment of ₹{projectConfig.loanAmountCr.toFixed(2)} Cr @ {(projectConfig.interestRate * 100).toFixed(1)}% p.a.
          </p>
        </motion.div>

        {/* Summary Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-12"
        >
          {summaryStats.map((stat, index) => (
            <div key={index} className="premium-card text-center">
              <div className="w-12 h-12 mx-auto rounded-xl bg-accent/10 flex items-center justify-center mb-3">
                <stat.icon className="w-6 h-6 text-accent" />
              </div>
              <div className="text-muted-foreground text-sm">{stat.label}</div>
              <div className="text-foreground text-xl font-semibold">{stat.value}</div>
              {stat.subtext && (
                <div className="text-muted-foreground text-xs mt-1">{stat.subtext}</div>
              )}
            </div>
          ))}
        </motion.div>

        {/* EMI Table */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="premium-card overflow-hidden"
        >
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold">Year-by-Year Amortization</h3>
            <span className="text-muted-foreground text-sm">All amounts in ₹ Crores</span>
          </div>
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow className="border-border bg-secondary/50">
                  <TableHead className="text-foreground font-semibold">Year</TableHead>
                  <TableHead className="text-foreground font-semibold text-right">Opening Balance</TableHead>
                  <TableHead className="text-foreground font-semibold text-right">Annual EMI</TableHead>
                  <TableHead className="text-foreground font-semibold text-right">Principal</TableHead>
                  <TableHead className="text-foreground font-semibold text-right">Interest</TableHead>
                  <TableHead className="text-foreground font-semibold text-right">Closing Balance</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {schedule.map((row, index) => (
                  <motion.tr
                    key={row.year}
                    initial={{ opacity: 0, x: -20 }}
                    animate={isInView ? { opacity: 1, x: 0 } : {}}
                    transition={{ duration: 0.3, delay: 0.4 + index * 0.05 }}
                    className="border-border hover:bg-secondary/30 transition-colors"
                  >
                    <TableCell className="font-medium text-foreground">Year {row.year}</TableCell>
                    <TableCell className="text-right text-muted-foreground">₹{row.openingBalanceCr.toFixed(2)}</TableCell>
                    <TableCell className="text-right text-foreground font-medium">₹{row.annualEMICr.toFixed(2)}</TableCell>
                    <TableCell className="text-right text-accent">₹{row.principalCr.toFixed(2)}</TableCell>
                    <TableCell className="text-right text-muted-foreground">₹{row.interestCr.toFixed(2)}</TableCell>
                    <TableCell className="text-right text-foreground">₹{row.closingBalanceCr.toFixed(2)}</TableCell>
                  </motion.tr>
                ))}
                {/* Totals Row */}
                <TableRow className="border-t-2 border-accent/30 bg-accent/5">
                  <TableCell className="font-bold text-foreground">TOTAL</TableCell>
                  <TableCell className="text-right text-muted-foreground">—</TableCell>
                  <TableCell className="text-right text-gold-gradient font-bold">₹{totalEMI.toFixed(2)}</TableCell>
                  <TableCell className="text-right text-accent font-bold">₹{totalPrincipal.toFixed(2)}</TableCell>
                  <TableCell className="text-right text-muted-foreground font-bold">₹{totalInterest.toFixed(2)}</TableCell>
                  <TableCell className="text-right text-foreground">—</TableCell>
                </TableRow>
              </TableBody>
            </Table>
          </div>
        </motion.div>

        {/* Key Metrics */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="mt-8 grid md:grid-cols-3 gap-6"
        >
          <div className="premium-card">
            <h4 className="text-foreground font-semibold mb-2">Total Interest Cost</h4>
            <p className="text-2xl font-bold text-gold-gradient">₹{totalInterest.toFixed(2)} Cr</p>
            <p className="text-muted-foreground text-sm mt-1">
              {((totalInterest / projectConfig.loanAmountCr) * 100).toFixed(0)}% of principal
            </p>
          </div>
          <div className="premium-card">
            <h4 className="text-foreground font-semibold mb-2">Total Debt Service</h4>
            <p className="text-2xl font-bold text-gold-gradient">₹{totalEMI.toFixed(2)} Cr</p>
            <p className="text-muted-foreground text-sm mt-1">
              Over {projectConfig.loanTenureYears} years
            </p>
          </div>
          <div className="premium-card">
            <h4 className="text-foreground font-semibold mb-2">Equity Investment</h4>
            <p className="text-2xl font-bold text-gold-gradient">₹{projectConfig.equityAmountCr.toFixed(2)} Cr</p>
            <p className="text-muted-foreground text-sm mt-1">
              ₹{projectConfig.equityPerMW} Cr per MW
            </p>
          </div>
        </motion.div>

        {/* Disclaimer */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="mt-6 flex items-start gap-3 p-4 bg-amber-500/10 border border-amber-500/30 rounded-lg"
        >
          <AlertTriangle className="w-5 h-5 text-amber-500 flex-shrink-0 mt-0.5" />
          <p className="text-muted-foreground text-sm">
            EMI calculations based on {(projectConfig.interestRate * 100).toFixed(1)}% annual rate with yearly compounding.
            Actual terms may vary based on lender policies. {projectConfig.moratoriumMonths}-month moratorium period assumed.
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default EMIScheduleSection;
