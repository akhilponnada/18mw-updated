// ============================================================
// 18 MW SOLAR PROJECT - UNITE SOLAR'S EXACT NUMBERS
// All-Inclusive Cost Structure (NO GST Added)
// All amounts use ₹ (Rupee) symbol
// ============================================================

export const projectConfig = {
    // ============== PROJECT BASICS ==============
    projectName: "18 MW Open Access Solar Project",
    acCapacityMW: 18,
    dcAcRatio: 1.2,
    dcCapacityMWp: 21.6, // 18 × 1.2

    // ============== GENERATION PARAMETERS ==============
    cuf: 0.19, // 19% Capacity Utilization Factor
    hoursPerYear: 8760,

    // Year 1 Generation (from spreadsheet)
    y1GenerationMU: 29.9592, // Gross annual = 29.96 MU

    // Degradation
    panelDegradationFirstYear: 0.02, // 2% first year
    panelDegradationPerYear: 0.005, // 0.5% per year thereafter

    // ============== COST STRUCTURE (UNITE SOLAR ALL-INCLUSIVE) ==============
    costPerMW: 3.75, // ₹3.75 Cr/MW (all-inclusive)
    projectCostCr: 67.5, // ₹67.5 Cr total (18 × 3.75)

    // ============== FINANCING STRUCTURE (UNITE SOLAR) ==============
    equityPerMW: 1, // ₹1 Cr/MW
    loanPerMW: 2.75, // ₹2.75 Cr/MW

    equityAmountCr: 18, // ₹18 Cr total (18 × 1)
    loanAmountCr: 49.5, // ₹49.5 Cr total (18 × 2.75)

    interestRate: 0.105, // 10.5% per annum
    loanTenureYears: 12,
    moratoriumMonths: 6,

    // EMI values (from spreadsheet)
    monthlyEMICr: 0.61, // ₹0.61 Cr/month
    annualEMICr: 7.27, // ₹7.27 Cr/year

    // ============== OPERATING COSTS ==============
    oAndMPerMWPerYear: 5, // ₹5 Lakh/MW/Year
    oAndMEscalation: 0.03, // 3% annual escalation
    insurancePerMWp: 1, // ₹1 Lakh/MWp/Year

    // Land Parameters
    landPerMWpAcres: 3, // 3 acres per MWp
    totalLandAcres: 64.8, // 21.6 × 3
    landRentPerAcre: 60000, // ₹60,000 per acre per year
    landEscalation: 0.02, // 2% annual escalation

    // Year 1 Operating Costs (₹ Cr)
    y1OAndMCr: 0.9, // 18 × 5 Lakh = 0.9 Cr
    y1InsuranceCr: 0.216, // 21.6 × 1 Lakh = 0.216 Cr
    y1LandLeaseCr: 0.3888, // 64.8 × 60000 / 10000000 = 0.3888 Cr
    y1TotalOpExCr: 1.5048, // Total Y1 OpEx

    // ============== PPA TARIFFS ==============
    ppaTariffPMKUSUM: 3.00, // ₹3.00/kWh (PM-KUSUM)
    ppaTariffDefault: 4.50, // ₹4.50/kWh (Unite Solar)
    ppaTariffHigh: 4.95, // ₹4.95/kWh (Higher rate)
    ppaTenureYears: 25,

    // ============== KEY METRICS @ ₹4.50/unit ==============
    metrics450: {
        totalRevenue25YrCr: 311.22,
        totalEBITDA25YrCr: 260.55,
        totalDebtService25YrCr: 87.26,
        netCashflow25YrCr: 173.30,
        equityMultiple: 9.63,
        y1DSCR: 1.61,
        approxEquityIRR: "18-22%",
    },

    // ============== KEY METRICS @ ₹3.00/unit (PM-KUSUM) ==============
    metrics300: {
        totalRevenue25YrCr: 207.48,
        totalEBITDA25YrCr: 156.81,
        totalDebtService25YrCr: 87.26,
        netCashflow25YrCr: 69.56,
        equityMultiple: 3.86,
        y1DSCR: 1.00,
        approxEquityIRR: "8-12%",
    },

    // ============== KEY METRICS @ ₹4.95/unit ==============
    metrics495: {
        totalRevenue25YrCr: 342.34,
        totalEBITDA25YrCr: 291.68,
        totalDebtService25YrCr: 87.26,
        netCashflow25YrCr: 204.42,
        equityMultiple: 11.36,
        y1DSCR: 1.79,
        approxEquityIRR: "20-25%",
    },
};

// ============================================================
// LOAN AMORTIZATION SCHEDULE
// ============================================================

export interface LoanScheduleRow {
    year: number;
    openingBalanceCr: number;
    annualEMICr: number;
    principalCr: number;
    interestCr: number;
    closingBalanceCr: number;
}

export const generateLoanSchedule = (): LoanScheduleRow[] => {
    const schedule: LoanScheduleRow[] = [];
    let balance = projectConfig.loanAmountCr;
    const annualRate = projectConfig.interestRate;
    const annualEMI = projectConfig.annualEMICr;

    for (let year = 1; year <= projectConfig.loanTenureYears; year++) {
        const openingBalance = balance;
        const interestForYear = openingBalance * annualRate;
        const principalForYear = annualEMI - interestForYear;
        balance = Math.max(0, openingBalance - principalForYear);

        schedule.push({
            year,
            openingBalanceCr: parseFloat(openingBalance.toFixed(2)),
            annualEMICr: parseFloat(annualEMI.toFixed(2)),
            principalCr: parseFloat(principalForYear.toFixed(2)),
            interestCr: parseFloat(interestForYear.toFixed(2)),
            closingBalanceCr: parseFloat(balance.toFixed(2)),
        });
    }

    return schedule;
};

// ============================================================
// 25-YEAR FINANCIAL PROJECTION
// ============================================================

export interface ProjectionRow {
    year: number;
    yearLabel: string;
    generationMU: number;
    tariff: number;
    revenueCr: number;
    oAndMCr: number;
    insuranceCr: number;
    landLeaseCr: number;
    totalOpExCr: number;
    ebitdaCr: number;
    emiCr: number;
    freeCashflowCr: number;
    cumCashflowCr: number;
    dscr: number;
}

export const generateProjection = (
    years: number = 25,
    tariff: number = projectConfig.ppaTariffDefault
): ProjectionRow[] => {
    const data: ProjectionRow[] = [];
    const annualEMI = projectConfig.annualEMICr;

    let cumCashflow = 0;
    // Start with gross generation, then apply degradation
    let generation = projectConfig.y1GenerationMU / (1 - projectConfig.panelDegradationFirstYear);

    for (let year = 1; year <= years; year++) {
        // Generation with degradation
        if (year === 1) {
            generation = generation * (1 - projectConfig.panelDegradationFirstYear);
        } else {
            generation = generation * (1 - projectConfig.panelDegradationPerYear);
        }

        // Revenue (₹ Cr) = MU × tariff / 10 (since 1 MU × ₹1/kWh = ₹0.1 Cr)
        // Actually: 1 MU = 1,000,000 kWh. Revenue = MU × tariff × 1,000,000 / 10,000,000 = MU × tariff / 10
        // Wait, let me verify: 29.36 MU × ₹4.50 = ? Spreadsheet shows ₹13.21 Cr
        // 29.36 × 4.50 / 10 = 13.21 ✓
        const revenueCr = generation * tariff / 10;

        // Operating Expenses with escalation (₹ Cr)
        const oAndMCr = projectConfig.y1OAndMCr * Math.pow(1 + projectConfig.oAndMEscalation, year - 1);
        const insuranceCr = projectConfig.y1InsuranceCr; // No escalation
        const landLeaseCr = projectConfig.y1LandLeaseCr * Math.pow(1 + projectConfig.landEscalation, year - 1);
        const totalOpExCr = oAndMCr + insuranceCr + landLeaseCr;

        // EBITDA
        const ebitdaCr = revenueCr - totalOpExCr;

        // EMI (only during loan tenure)
        const emiCr = year <= projectConfig.loanTenureYears ? annualEMI : 0;

        // Free Cashflow
        const freeCashflowCr = ebitdaCr - emiCr;

        // Cumulative Cashflow
        cumCashflow += freeCashflowCr;

        // DSCR (only meaningful during loan period)
        const dscr = emiCr > 0 ? ebitdaCr / emiCr : 0;

        data.push({
            year,
            yearLabel: `Y${year}`,
            generationMU: parseFloat(generation.toFixed(2)),
            tariff,
            revenueCr: parseFloat(revenueCr.toFixed(2)),
            oAndMCr: parseFloat(oAndMCr.toFixed(4)),
            insuranceCr: parseFloat(insuranceCr.toFixed(3)),
            landLeaseCr: parseFloat(landLeaseCr.toFixed(4)),
            totalOpExCr: parseFloat(totalOpExCr.toFixed(4)),
            ebitdaCr: parseFloat(ebitdaCr.toFixed(2)),
            emiCr: parseFloat(emiCr.toFixed(2)),
            freeCashflowCr: parseFloat(freeCashflowCr.toFixed(2)),
            cumCashflowCr: parseFloat(cumCashflow.toFixed(2)),
            dscr: parseFloat(dscr.toFixed(2)),
        });
    }

    return data;
};

// ============================================================
// SUMMARY STATISTICS
// ============================================================

export interface SummaryStats {
    monthlyEMICr: number;
    annualEMICr: number;
    totalDebtServiceCr: number;
    lifetimeRevenueCr: number;
    lifetimeEBITDACr: number;
    lifetimeCashflowCr: number;
    paybackYears: number;
    equityMultiple: number;
    y1DSCR: number;
    avgDSCR: number;
    minDSCR: number;
    approxEquityIRR: string;
}

export const calculateSummaryStats = (
    years: number = 25,
    tariff: number = projectConfig.ppaTariffDefault
): SummaryStats => {
    const projection = generateProjection(years, tariff);
    const loanSchedule = generateLoanSchedule();

    // Totals from projection
    const totalRevenueCr = projection.reduce((sum, row) => sum + row.revenueCr, 0);
    const totalEBITDACr = projection.reduce((sum, row) => sum + row.ebitdaCr, 0);
    const totalCashflowCr = projection.reduce((sum, row) => sum + row.freeCashflowCr, 0);

    // Total debt service
    const totalDebtService = loanSchedule.reduce((sum, row) => sum + row.annualEMICr, 0);

    // Payback calculation
    let paybackYear = 0;
    let cumCashflow = 0;
    for (const row of projection) {
        cumCashflow += row.freeCashflowCr;
        if (paybackYear === 0 && cumCashflow >= projectConfig.equityAmountCr) {
            const prevCum = cumCashflow - row.freeCashflowCr;
            const needed = projectConfig.equityAmountCr - prevCum;
            const fraction = needed / row.freeCashflowCr;
            paybackYear = row.year - 1 + fraction;
            break;
        }
    }

    // Equity Multiple = Total Cashflow / Equity (as per spreadsheet)
    const equityMultiple = totalCashflowCr / projectConfig.equityAmountCr;

    // DSCR analysis (only during loan period)
    const loanPeriodRows = projection.filter(r => r.year <= projectConfig.loanTenureYears);
    const y1DSCR = loanPeriodRows[0]?.dscr || 0;
    const avgDSCR = loanPeriodRows.reduce((sum, r) => sum + r.dscr, 0) / loanPeriodRows.length;
    const minDSCR = Math.min(...loanPeriodRows.map(r => r.dscr));

    // IRR estimation based on tariff
    let approxIRR = "18-22%";
    if (tariff <= 3.0) {
        approxIRR = "8-12%";
    } else if (tariff < 4.0) {
        approxIRR = "12-16%";
    } else if (tariff < 4.5) {
        approxIRR = "16-20%";
    } else if (tariff >= 4.95) {
        approxIRR = "20-25%";
    }

    return {
        monthlyEMICr: projectConfig.monthlyEMICr,
        annualEMICr: projectConfig.annualEMICr,
        totalDebtServiceCr: parseFloat(totalDebtService.toFixed(2)),
        lifetimeRevenueCr: parseFloat(totalRevenueCr.toFixed(2)),
        lifetimeEBITDACr: parseFloat(totalEBITDACr.toFixed(2)),
        lifetimeCashflowCr: parseFloat(totalCashflowCr.toFixed(2)),
        paybackYears: parseFloat(paybackYear.toFixed(1)) || years,
        equityMultiple: parseFloat(equityMultiple.toFixed(2)),
        y1DSCR: parseFloat(y1DSCR.toFixed(2)),
        avgDSCR: parseFloat(avgDSCR.toFixed(2)),
        minDSCR: parseFloat(minDSCR.toFixed(2)),
        approxEquityIRR: approxIRR,
    };
};

export default projectConfig;
