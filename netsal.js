function calculateNetSalary(basicSalary, benefits) {
  const grossSalary = basicSalary + benefits;

  //PAYE Compilation
  const relief = 2400;
  let taxable = grossSalary;
  let tax = 0;
  const bands = [
    { limit: 24000, rate: 0.10 },
    { limit: 8333,  rate: 0.25 },
    { limit: 467667, rate: 0.30 },
    { limit: 300000, rate: 0.325 },
    { limit: Infinity, rate: 0.35 }
  ];

  for (const band of bands) {
    if (taxable <= 0) break;
    const amount = Math.min(band.limit, taxable);
    tax += amount * band.rate;
    taxable -= amount;
  }
  tax = Math.max(tax - relief, 0);

  // SHIF Deduction 
  const shif = Math.max(grossSalary * 0.0275, 300);

  // NSSF Deduction 
  const nssf = Math.min(grossSalary * 0.06, 4320);

  const netSalary = grossSalary - (tax + shif + nssf);

  return {
    grossSalary: grossSalary.toFixed(2),
    payee: tax.toFixed(2),
    shif: shif.toFixed(2),
    nssf: nssf.toFixed(2),
    netSalary: netSalary.toFixed(2)
  };
}

//SAMPLE SOLUTIONS
const result = calculateNetSalary(50000, 10000);
console.log("SHIF:", result.shif);
console.log("NSSF:", result.nssf);