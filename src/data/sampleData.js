import { METHODS } from "./constants";
export const seed = [
  ["Rent", 18000, "Household", "12-05"], ["Groceries", 6200, "Food", "12-12"], ["Dinner", 2100, "Food", "12-19"], ["Tea and coffee", 1120, "Food", "12-22"], ["Lunch", 180, "Food", "12-28"],
  ["Petrol", 1000, "Transport", "12-27"], ["Petrol", 3000, "Transport", "12-08"], ["Cab", 1200, "Transport", "12-17"], ["Clothing", 3200, "Shopping", "12-13"], ["Headphones", 1600, "Shopping", "12-24"],
  ["Electricity", 1450, "Bills", "12-20"], ["Netflix", 649, "Entertainment", "12-15"], ["Movies", 1101, "Entertainment", "12-06"], ["Medical", 1550, "Health", "12-10"],
  ["Rent", 18000, "Household", "11-05"], ["Groceries", 7400, "Food", "11-14"], ["Shopping", 9100, "Shopping", "11-21"], ["Fuel", 4600, "Transport", "11-09"],
].map(([title, amount, category, d], i) => ({ id: i + 1, type: "expense", title, amount, category, method: METHODS[i % 3], date: "2026-" + d }))
  .concat(["11-01", "12-01"].map((d, i) => ({ id: 100 + i, type: "income", title: "Salary", amount: 85000, category: "Salary", method: "Bank Transfer", date: "2026-" + d })));
