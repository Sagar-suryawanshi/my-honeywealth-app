// src/utils/calculations.js

export const calculateBasicSalaried = (values = {}) => {
  // parse numbers safely
  const num = (k) => Number(values[k] || 0);

  const monthlyIncome = num("monthlyInHand");
  const otherIncome = num("otherIncome");
  const totalMonthlyIncome = monthlyIncome + otherIncome;

  const monthlyExpenses = num("monthlyHouseholdExpenses");
  const monthlySavings = num("monthlySavings");

  // net savings (simple)
  const netSavings = totalMonthlyIncome - monthlyExpenses - monthlySavings;
  const savingPercent = monthlyIncome ? ((monthlySavings / monthlyIncome) * 100) : 0;

  return {
    totalMonthlyIncome,
    monthlyExpenses,
    monthlySavings,
    netSavings,
    savingPercent: Number(savingPercent.toFixed(2)),
  };
};
