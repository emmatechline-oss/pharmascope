// doses.js - The Pharma Scope / DoseWise
// Worked example only: Cefuroxime (oral)
// IMPORTANT: EMDEX is not publicly readable online, so this was NOT taken from EMDEX.
// Numbers below were checked 31 Dec 2026 against BNF search result and FDA Ceftin label.
// Status stays "confirm" until Emmanuel reads EMDEX at his office himself
// and changes status to "emdex-seen" only if EMDEX agrees. Never merge sources silently.

"use strict";

const DRUG_DATA = [
  {
    id: "cefuroxime-oral",
    name: "Cefuroxime (oral)",
    sourceView: "emdex", // intended view in app; verification pending
    status: "confirm",
    source: "To verify in EMDEX at office; cross-checked BNF + FDA label 31 Dec 2026",
    retrieved: "31 Dec 2026",
    notes: {
      food: "Tablets with or without food; suspension with food. Swallow tablets whole, do not crush.",
      duration: "Commonly 7-10 days depending on infection; follow prescriber/local guideline.",
      warnings: [
        "Cephalosporin / serious penicillin allergy: caution, seek senior advice",
        "Kidney impairment: dose interval may need adjustment",
        "Pregnancy/breastfeeding: use only when clearly needed, prescriber advice",
        "Severe or bloody diarrhoea, rash, swelling, breathing difficulty: urgent care",
        "Antacids/acid reducers can reduce absorption; separate timing"
      ]
    },
    rules: [
      {
        group: "adult",
        indication: "Susceptible infection, standard oral",
        ageMonths: [216, null],
        kg: [null, null],
        mode: "fixed",
        doseMg: [250, 250],
        timesPerDay: 2,
        freq: "twice daily (every 12 hours)",
        maxDailyMg: 1000,
        notes: "May be doubled to 500 mg twice daily in severe lower respiratory infection / suspected pneumonia, per BNF. Confirm in EMDEX.",
        status: "confirm",
        source: "BNF cefuroxime by mouth, adult; FDA label adult 250 mg q12h, some infections 250-500 mg q12h"
      },
      {
        group: "child",
        indication: "Susceptible infection, oral, 3 months-1 year",
        ageMonths: [3, 23],
        kg: [null, null],
        mode: "perKgDose",
        mgPerKgPerDose: [10, 10],
        timesPerDay: 2,
        freq: "twice daily (every 12 hours)",
        maxPerDoseMg: 125,
        maxDailyMg: 250,
        notes: "BNF age band. Confirm exact EMDEX age band before use.",
        status: "confirm",
        source: "BNF cefuroxime by mouth, child 3 months-1 year"
      },
      {
        group: "child",
        indication: "Susceptible infection, oral, 2-11 years",
        ageMonths: [24, 143],
        kg: [null, null],
        mode: "perKgDose",
        mgPerKgPerDose: [15, 15],
        timesPerDay: 2,
        freq: "twice daily (every 12 hours)",
        maxPerDoseMg: 250,
        maxDailyMg: 500,
        notes: "BNF age band; lower UTI weight rule also exists. Confirm in EMDEX.",
        status: "confirm",
        source: "BNF cefuroxime by mouth, child 2-11 years"
      },
      {
        group: "child",
        indication: "Susceptible infection, oral, 12-17 years",
        ageMonths: [144, 215],
        kg: [null, null],
        mode: "fixed",
        doseMg: [250, 250],
        timesPerDay: 2,
        freq: "twice daily (every 12 hours)",
        maxDailyMg: 1000,
        notes: "Adult-like dose; may double in severe lower respiratory infection per BNF. Confirm in EMDEX.",
        status: "confirm",
        source: "BNF cefuroxime by mouth, child 12-17 years"
      }
    ]
  }
];

// Template for Emmanuel to copy for other drugs he reads himself:
// {
//   id: "", name: "", sourceView: "emdex", status: "confirm",
//   source: "EMDEX, read by Emmanuel on [date]",
//   retrieved: "",
//   notes: { food: "", duration: "", warnings: [] },
//   rules: []
// }