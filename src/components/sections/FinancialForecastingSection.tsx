import React, { useState } from 'react';
import { motion, useInView } from 'framer-motion';
import {
    Building2,
    Landmark,
    Wallet,
    Percent,
    Calculator,
    Receipt,
    TrendingUp,
    Calendar,
    Info,
    ChevronDown,
    ChevronUp,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from '@/components/ui/table';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { projectConfig, generateProjection, generateLoanSchedule, calculateSummaryStats } from '@/lib/projectConfig';

const FinancialForecastingSection: React.FC = () => {
    const ref = React.useRef(null);
    const isInView = useInView(ref, { once: true, margin: '-100px' });
    const [showAllRows, setShowAllRows] = useState(false);

    const projection = generateProjection(25);
    const loanSchedule = generateLoanSchedule();
    const stats = calculateSummaryStats();

    const keyMetrics = [
        { label: 'Total Project Cost', value: `₹${projectConfig.projectCostCr.toFixed(2)} Cr`, icon: Building2 },
        { label: 'Loan Amount', value: `₹${projectConfig.loanAmountCr.toFixed(2)} Cr`, icon: Landmark },
        { label: 'Equity Investment', value: `₹${projectConfig.equityAmountCr.toFixed(2)} Cr`, icon: Wallet },
        { label: 'Cost Per MW', value: `₹${projectConfig.costPerMW.toFixed(2)} Cr`, icon: Building2 },
        { label: 'Interest Rate', value: `${(projectConfig.interestRate * 100).toFixed(1)}%`, icon: Percent },
        { label: 'Monthly EMI', value: `₹${projectConfig.monthlyEMICr.toFixed(2)} Cr`, icon: Calculator },
        { label: 'Annual EMI', value: `₹${projectConfig.annualEMICr.toFixed(2)} Cr`, icon: Receipt },
        { label: 'PPA Tariff', value: `₹${projectConfig.ppaTariffDefault}/unit`, icon: TrendingUp },
    ];

    const operatingAssumptions = [
        { label: 'O&M per MW/Year', value: `₹${projectConfig.oAndMPerMWPerYear} Lakh` },
        { label: 'O&M Escalation', value: `${(projectConfig.oAndMEscalation * 100).toFixed(0)}% p.a.` },
        { label: 'Insurance/MWp/Year', value: `₹${projectConfig.insurancePerMWp} Lakh` },
        { label: 'Land per MWp', value: `${projectConfig.landPerMWpAcres} Acres` },
        { label: 'Land Rent/Acre/Year', value: `₹${(projectConfig.landRentPerAcre / 1000).toFixed(0)}K` },
        { label: 'Land Escalation', value: `${(projectConfig.landEscalation * 100).toFixed(0)}% p.a.` },
    ];

    const displayedRows = showAllRows ? projection : projection.slice(0, 10);

    return (
        <section id="financial-forecasting" className="relative py-24 bg-gradient-to-b from-background to-secondary/10">
            <div className="section-container" ref={ref}>
                {/* Section Header */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-12"
                >
                    <span className="text-accent font-medium text-sm uppercase tracking-wider">Unite Solar Model</span>
                    <h2 className="section-title mt-2">
                        Complete Financial Projections
                    </h2>
                    <p className="section-subtitle mx-auto mt-4">
                        25-year cashflow model with {(projectConfig.cuf * 100).toFixed(0)}% CUF @ ₹{projectConfig.ppaTariffDefault}/kWh
                    </p>
                </motion.div>

                {/* Tabs for different views */}
                <Tabs defaultValue="summary" className="w-full">
                    <TabsList className="grid w-full max-w-md mx-auto mb-8 grid-cols-3">
                        <TabsTrigger value="summary">Summary</TabsTrigger>
                        <TabsTrigger value="projection">25-Yr Cashflow</TabsTrigger>
                        <TabsTrigger value="loan">Loan Schedule</TabsTrigger>
                    </TabsList>

                    {/* Summary Tab */}
                    <TabsContent value="summary">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.4 }}
                        >
                            {/* Key Metrics Grid */}
                            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
                                {keyMetrics.map((metric, index) => (
                                    <div
                                        key={index}
                                        className="premium-card text-center py-4"
                                    >
                                        <metric.icon className="w-6 h-6 text-accent mx-auto mb-2" />
                                        <div className="text-muted-foreground text-xs">{metric.label}</div>
                                        <div className="text-foreground text-lg font-semibold">{metric.value}</div>
                                    </div>
                                ))}
                            </div>

                            {/* Operating Assumptions */}
                            <div className="premium-card mb-8">
                                <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                                    <Info className="w-5 h-5 text-accent" />
                                    Operating Assumptions
                                </h3>
                                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                                    {operatingAssumptions.map((item, index) => (
                                        <div key={index} className="flex justify-between py-2 border-b border-border last:border-0">
                                            <span className="text-muted-foreground text-sm">{item.label}</span>
                                            <span className="text-foreground font-medium text-sm">{item.value}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {/* 25-Year Summary */}
                            <div className="grid md:grid-cols-3 gap-6">
                                <div className="premium-card text-center bg-gradient-to-br from-accent/10 to-transparent">
                                    <div className="text-gold-gradient text-3xl md:text-4xl font-display font-bold mb-1">
                                        ₹{stats.lifetimeCashflowCr.toFixed(0)} Cr
                                    </div>
                                    <div className="text-foreground font-medium">25-Year Net Cashflow</div>
                                    <div className="text-muted-foreground text-sm mt-2">
                                        After all OpEx + Debt Service
                                    </div>
                                </div>

                                <div className="premium-card text-center">
                                    <div className="text-foreground text-3xl md:text-4xl font-display font-bold mb-1">
                                        {stats.equityMultiple}x
                                    </div>
                                    <div className="text-foreground font-medium">Equity Multiple</div>
                                    <div className="text-muted-foreground text-sm mt-2">
                                        On ₹{projectConfig.equityAmountCr} Cr equity
                                    </div>
                                </div>

                                <div className="premium-card text-center">
                                    <div className="text-foreground text-3xl md:text-4xl font-display font-bold mb-1">
                                        {stats.approxEquityIRR}
                                    </div>
                                    <div className="text-foreground font-medium">Est. Equity IRR</div>
                                    <div className="text-muted-foreground text-sm mt-2">
                                        Approximate range
                                    </div>
                                </div>
                            </div>

                            {/* Unite Solar Model Details */}
                            <div className="mt-8 premium-card bg-secondary/30">
                                <h4 className="text-foreground font-semibold mb-4">Unite Solar Structure Summary</h4>
                                <div className="grid md:grid-cols-2 gap-6">
                                    <div>
                                        <h5 className="text-accent text-sm mb-2">Cost & Investment</h5>
                                        <ul className="text-sm text-muted-foreground space-y-1">
                                            <li>• ₹{projectConfig.costPerMW} Cr/MW all-inclusive cost</li>
                                            <li>• ₹{projectConfig.projectCostCr} Cr total project cost</li>
                                            <li>• ₹{projectConfig.equityPerMW} Cr/MW equity (₹{projectConfig.equityAmountCr} Cr total)</li>
                                            <li>• ₹{projectConfig.loanPerMW} Cr/MW loan (₹{projectConfig.loanAmountCr} Cr total)</li>
                                        </ul>
                                    </div>
                                    <div>
                                        <h5 className="text-accent text-sm mb-2">Key Metrics @ ₹{projectConfig.ppaTariffDefault}/unit</h5>
                                        <ul className="text-sm text-muted-foreground space-y-1">
                                            <li>• 25-Year Revenue: ₹{stats.lifetimeRevenueCr.toFixed(0)} Cr</li>
                                            <li>• 25-Year EBITDA: ₹{stats.lifetimeEBITDACr.toFixed(0)} Cr</li>
                                            <li>• Equity Payback: ~{stats.paybackYears.toFixed(1)} years</li>
                                            <li>• Approx. Equity IRR: {stats.approxEquityIRR}</li>
                                        </ul>
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    </TabsContent>

                    {/* 25-Year Projection Tab */}
                    <TabsContent value="projection">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.4 }}
                            className="premium-card overflow-hidden"
                        >
                            <div className="flex justify-between items-center mb-4">
                                <h3 className="text-lg font-semibold">25-Year Cashflow Projection @ ₹{projectConfig.ppaTariffDefault}/kWh</h3>
                                <span className="text-muted-foreground text-sm">All amounts in ₹ Crores</span>
                            </div>
                            <div className="overflow-x-auto">
                                <Table>
                                    <TableHeader>
                                        <TableRow className="border-border bg-secondary/50">
                                            <TableHead className="text-foreground font-semibold sticky left-0 bg-secondary/50">Year</TableHead>
                                            <TableHead className="text-foreground font-semibold text-right">Gen (MU)</TableHead>
                                            <TableHead className="text-foreground font-semibold text-right">Revenue</TableHead>
                                            <TableHead className="text-foreground font-semibold text-right">O&M</TableHead>
                                            <TableHead className="text-foreground font-semibold text-right">Ins</TableHead>
                                            <TableHead className="text-foreground font-semibold text-right">Land</TableHead>
                                            <TableHead className="text-foreground font-semibold text-right">OpEx</TableHead>
                                            <TableHead className="text-foreground font-semibold text-right">EBITDA</TableHead>
                                            <TableHead className="text-foreground font-semibold text-right">EMI</TableHead>
                                            <TableHead className="text-foreground font-semibold text-right">Free CF</TableHead>
                                            <TableHead className="text-foreground font-semibold text-right">Cum CF</TableHead>
                                            <TableHead className="text-foreground font-semibold text-right">DSCR</TableHead>
                                        </TableRow>
                                    </TableHeader>
                                    <TableBody>
                                        {displayedRows.map((row) => (
                                            <TableRow key={row.year} className="border-border hover:bg-secondary/30 transition-colors">
                                                <TableCell className="font-medium text-foreground sticky left-0 bg-card">{row.yearLabel}</TableCell>
                                                <TableCell className="text-right text-muted-foreground">{row.generationMU.toFixed(2)}</TableCell>
                                                <TableCell className="text-right text-emerald-400 font-medium">₹{row.revenueCr.toFixed(2)}</TableCell>
                                                <TableCell className="text-right text-muted-foreground">₹{row.oAndMCr.toFixed(2)}</TableCell>
                                                <TableCell className="text-right text-muted-foreground">₹{row.insuranceCr.toFixed(2)}</TableCell>
                                                <TableCell className="text-right text-muted-foreground">₹{row.landLeaseCr.toFixed(2)}</TableCell>
                                                <TableCell className="text-right text-orange-400">₹{row.totalOpExCr.toFixed(2)}</TableCell>
                                                <TableCell className="text-right text-accent font-medium">₹{row.ebitdaCr.toFixed(2)}</TableCell>
                                                <TableCell className="text-right text-muted-foreground">{row.emiCr > 0 ? `₹${row.emiCr.toFixed(2)}` : '—'}</TableCell>
                                                <TableCell className={`text-right font-medium ${row.freeCashflowCr >= 0 ? 'text-emerald-400' : 'text-red-400'}`}>
                                                    ₹{row.freeCashflowCr.toFixed(2)}
                                                </TableCell>
                                                <TableCell className={`text-right font-bold ${row.cumCashflowCr >= 0 ? 'text-gold-gradient' : 'text-red-400'}`}>
                                                    ₹{row.cumCashflowCr.toFixed(2)}
                                                </TableCell>
                                                <TableCell
                                                    className={`text-right ${row.dscr >= 1.3 ? 'text-emerald-400' : row.dscr > 0 ? 'text-amber-400' : 'text-muted-foreground'}`}
                                                >
                                                    {row.dscr > 0 ? `${row.dscr.toFixed(2)}x` : '—'}
                                                </TableCell>
                                            </TableRow>
                                        ))}
                                    </TableBody>
                                </Table>
                            </div>
                            {projection.length > 10 && (
                                <div className="mt-4 text-center">
                                    <Button
                                        variant="outline"
                                        size="sm"
                                        onClick={() => setShowAllRows(!showAllRows)}
                                        className="gap-2"
                                    >
                                        {showAllRows ? (
                                            <>
                                                <ChevronUp className="w-4 h-4" />
                                                Show Less
                                            </>
                                        ) : (
                                            <>
                                                <ChevronDown className="w-4 h-4" />
                                                Show All 25 Years
                                            </>
                                        )}
                                    </Button>
                                </div>
                            )}
                        </motion.div>
                    </TabsContent>

                    {/* Loan Schedule Tab */}
                    <TabsContent value="loan">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.4 }}
                            className="premium-card overflow-hidden"
                        >
                            <div className="flex justify-between items-center mb-4">
                                <h3 className="text-lg font-semibold">Loan Amortization Schedule</h3>
                                <span className="text-muted-foreground text-sm">₹{projectConfig.loanAmountCr} Cr @ {(projectConfig.interestRate * 100).toFixed(1)}% for {projectConfig.loanTenureYears} years</span>
                            </div>
                            <div className="overflow-x-auto">
                                <Table>
                                    <TableHeader>
                                        <TableRow className="border-border bg-secondary/50">
                                            <TableHead className="text-foreground font-semibold">Year</TableHead>
                                            <TableHead className="text-foreground font-semibold text-right">Opening (₹ Cr)</TableHead>
                                            <TableHead className="text-foreground font-semibold text-right">EMI (₹ Cr)</TableHead>
                                            <TableHead className="text-foreground font-semibold text-right">Principal (₹ Cr)</TableHead>
                                            <TableHead className="text-foreground font-semibold text-right">Interest (₹ Cr)</TableHead>
                                            <TableHead className="text-foreground font-semibold text-right">Closing (₹ Cr)</TableHead>
                                        </TableRow>
                                    </TableHeader>
                                    <TableBody>
                                        {loanSchedule.map((row) => (
                                            <TableRow key={row.year} className="border-border hover:bg-secondary/30 transition-colors">
                                                <TableCell className="font-medium text-foreground">Year {row.year}</TableCell>
                                                <TableCell className="text-right text-muted-foreground">₹{row.openingBalanceCr.toFixed(2)}</TableCell>
                                                <TableCell className="text-right text-foreground font-medium">₹{row.annualEMICr.toFixed(2)}</TableCell>
                                                <TableCell className="text-right text-accent">₹{row.principalCr.toFixed(2)}</TableCell>
                                                <TableCell className="text-right text-muted-foreground">₹{row.interestCr.toFixed(2)}</TableCell>
                                                <TableCell className="text-right text-foreground">₹{row.closingBalanceCr.toFixed(2)}</TableCell>
                                            </TableRow>
                                        ))}
                                        <TableRow className="border-t-2 border-accent/30 bg-accent/5">
                                            <TableCell className="font-bold text-foreground">TOTAL</TableCell>
                                            <TableCell className="text-right text-muted-foreground">—</TableCell>
                                            <TableCell className="text-right text-gold-gradient font-bold">
                                                ₹{loanSchedule.reduce((sum, r) => sum + r.annualEMICr, 0).toFixed(2)}
                                            </TableCell>
                                            <TableCell className="text-right text-accent font-bold">
                                                ₹{loanSchedule.reduce((sum, r) => sum + r.principalCr, 0).toFixed(2)}
                                            </TableCell>
                                            <TableCell className="text-right text-muted-foreground font-bold">
                                                ₹{loanSchedule.reduce((sum, r) => sum + r.interestCr, 0).toFixed(2)}
                                            </TableCell>
                                            <TableCell className="text-right text-foreground">—</TableCell>
                                        </TableRow>
                                    </TableBody>
                                </Table>
                            </div>
                        </motion.div>
                    </TabsContent>
                </Tabs>
            </div>
        </section>
    );
};

export default FinancialForecastingSection;
