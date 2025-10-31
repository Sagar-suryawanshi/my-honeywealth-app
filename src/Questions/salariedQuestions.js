// this file contains the all properties of salaried questions
import { SchemaTypes } from "../constants/schemaTypes";

export const salariedQuestions = [
    // 1. Personal Information
    {
        id: "name",
        name: "name",
        label: "Full name",
        type: SchemaTypes.TEXT,
        section: "personal",
        required: true
    },

    {
        id: "age",
        name: "age",
        label: "Age",
        type: SchemaTypes.NUMBER,
        section: "personal"
    },
    {
        id: "maritalStatus",
        name: "maritalStatus",
        label: "Marital status",
        type: SchemaTypes.DROPDOWN,
        options: ["Single", "Married", "Divorced", "Widowed"],
        section: "personal"
    },
    {
        id: "dependents",
        name: "dependents",
        label: "No. of dependents (spouse/children/parents)",
        type: SchemaTypes.NUMBER,
        section: "personal"
    },
    {
        id: "city",
        name: "city",
        label: "City of residence",
        type: SchemaTypes.TEXT,
        section: "personal"
    },
    {
        id: "homeStatus",
        name: "homeStatus",
        label: "Home status",
        type: SchemaTypes.DROPDOWN,
        options: ["Rented", "Owned", "Mortgaged"],
        section: "personal"
    },
    {
        id: "existingLoans",
        name: "existingLoans",
        label: "Any existing loans (home/car/personal)?",
        type: SchemaTypes.RADIO,
        options: ["No", "Yes"],
        section: "personal"
    },

    // 2. Income Details
    {
        id: "monthlyInHand",
        name: "monthlyInHand",
        label: "Monthly in-hand salary (₹)",
        type: SchemaTypes.NUMBER,
        section: "income"
    },
    {
        id: "annualBonus",
        name: "annualBonus",
        label: "Annual bonus/incentives (₹)",
        type: SchemaTypes.NUMBER,
        section: "income"
    },
    {
        id: "otherIncome",
        name: "otherIncome",
        label: "Any additional income (rent/interest/freelance) (₹)",
        type: SchemaTypes.NUMBER,
        section: "income"
    },

    // 3. Expense & Saving Pattern
    {
        id: "monthlyHouseholdExpenses",
        name: "monthlyHouseholdExpenses",
        label: "Monthly household expenses (including EMIs) (₹)",
        type: SchemaTypes.NUMBER,
        section: "expenses"
    },
    {
        id: "annualBigExpenses",
        name: "annualBigExpenses",
        label: "Annual big expenses (vacation, insurance, school fees) (₹)",
        type: SchemaTypes.NUMBER,
        section: "expenses"
    },
    {
        id: "monthlySavings",
        name: "monthlySavings",
        label: "Monthly savings amount (₹) / or % of income",
        type: SchemaTypes.NUMBER,
        section: "expenses"
    },

    // 4. Assets & Liabilities
    {
        id: "mutualFunds",
        name: "mutualFunds",
        label: "Current Mutual Funds (₹)",
        type: SchemaTypes.NUMBER,
        section: "assets"
    },
    {
        id: "fixedDeposits",
        name: "fixedDeposits",
        label: "Fixed Deposits (₹)",
        type: SchemaTypes.NUMBER,
        section: "assets"
    },
    {
        id: "stocks",
        name: "stocks",
        label: "Stocks / Equity value (₹)",
        type: SchemaTypes.NUMBER,
        section: "assets"
    },
    {
        id: "gold",
        name: "gold",
        label: "Gold (₹)",
        type: SchemaTypes.NUMBER,
        section: "assets"
    },
    {
        id: "realEstate",
        name: "realEstate",
        label: "Real Estate value (₹)",
        type: SchemaTypes.NUMBER,
        section: "assets"
    },
    {
        id: "loanOutstanding",
        name: "loanOutstanding",
        label: "Total ongoing loans outstanding (₹)",
        type: SchemaTypes.NUMBER,
        section: "liabilities"
    },
    {
        id: "emergencyFund",
        name: "emergencyFund",
        label: "Emergency fund available (₹)",
        type: SchemaTypes.NUMBER,
        section: "assets"
    },

    // 5. Goals
    {
        id: "shortTermGoals",
        name: "shortTermGoals",
        label: "Short-term goals (1-3 yrs) - comma separated",
        type: SchemaTypes.TEXTAREA,
        section: "goals"
    },
    {
        id: "mediumTermGoals",
        name: "mediumTermGoals",
        label: "Medium-term goals (3-7 yrs)",
        type: SchemaTypes.TEXTAREA,
        section: "goals"
    },
    {
        id: "longTermGoals",
        name: "longTermGoals",
        label: "Long-term goals (7+ yrs)",
        type: SchemaTypes.TEXTAREA,
        section: "goals"
    },

    // 6. Risk Appetite
    {
        id: "riskReaction",
        name: "riskReaction",
        label: "How do you react to short-term market losses?",
        type: SchemaTypes.RADIO,
        options: ["Panic / Sell", "Worried but hold", "Comfortable, hold more"],
        section: "risk"
    },
    {
        id: "volatilityComfort",
        name: "volatilityComfort",
        label: "Comfortable with volatility for long-term growth?",
        type: SchemaTypes.RADIO,
        options: ["No", "Somewhat", "Yes"],
        section: "risk"
    },

    // 7. Insurance & Protection
    {
        id: "termInsurance",
        name: "termInsurance",
        label: "Do you have term insurance? If yes, coverage amount (₹)",
        type: SchemaTypes.TEXT,
        section: "insurance"
    },
    {
        id: "healthInsurance",
        name: "healthInsurance",
        label: "Health insurance (individual/family floater)?",
        type: SchemaTypes.TEXT,
        section: "insurance"
    },

    // 8. Tax Planning
    {
        id: "section80C",
        name: "section80C",
        label: "Amount invested under 80C (₹)",
        type: SchemaTypes.NUMBER,
        section: "tax"
    },
    {
        id: "otherTaxSaving",
        name: "otherTaxSaving",
        label: "Other tax-saving instruments (NPS/80D/HRA etc.)",
        type: SchemaTypes.TEXT,
        section: "tax"
    },

    // 9. Retirement Planning
    {
        id: "desiredRetirementAge",
        name: "desiredRetirementAge",
        label: "Desired age of retirement",
        type: SchemaTypes.NUMBER,
        section: "retirement"
    },
    {
        id: "expectedMonthlyIncomePostRetirement",
        name: "expectedMonthlyIncomePostRetirement",
        label: "Expected monthly income after retirement (today's value) (₹)",
        type: SchemaTypes.NUMBER,
        section: "retirement"
    },

    // 10. Financial Behaviour
    {
        id: "investMonthly",
        name: "investMonthly",
        label: "Do you invest monthly or only year-end?",
        type: SchemaTypes.RADIO,
        options: ["Monthly", "Year-end"],
        section: "behavior"
    },
    {
        id: "decisionMaker",
        name: "decisionMaker",
        label: "Who handles financial decisions? (Self/Spouse/Advisor)",
        type: SchemaTypes.DROPDOWN,
        options: ["Self", "Spouse", "Advisor"],
        section: "behavior"
    },

];
