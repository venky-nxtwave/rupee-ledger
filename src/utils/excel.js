import ExcelJS from "exceljs";
import { MONTHS } from "./date";

const day = (s) => new Date(s + "T00:00:00Z");

export function buildWorkbook({ tx, limits, balance, goals, subs }) {
  const wb = new ExcelJS.Workbook();
  const sheet = (name, headers, rows) => {
    const ws = wb.addWorksheet(name, { views: [{ state: "frozen", ySplit: 1 }] });
    ws.addRow(headers).font = { bold: true };
    rows.forEach((row) => ws.addRow(row));
    ws.columns.forEach((c, i) => {
      c.width = 20;
      if (/date|due/i.test(headers[i])) c.numFmt = "dd/mm/yyyy";
      if (/amount|income|expense|saved|target|limit|balance/i.test(headers[i])) c.numFmt = "#,##,##0.00";
    });
  };
  const sorted = [...tx].sort((a, b) => (a.date + (a.time || "")).localeCompare(b.date + (b.time || "")));
  sheet("Transactions", ["Date", "Time", "Type", "Title or merchant", "Category", "Payment method", "Amount"],
    sorted.map((t) => [day(t.date), t.time || "", t.type, t.title, t.category, t.method, t.amount]));

  const months = {}, cats = {};
  sorted.forEach((t) => {
    const key = t.date.slice(0, 7);
    months[key] ||= { income: 0, expense: 0 };
    months[key][t.type] += t.amount;
    if (t.type === "expense") cats[key + "|" + t.category] = (cats[key + "|" + t.category] || 0) + t.amount;
  });
  const label = (k) => MONTHS[Number(k.slice(5, 7)) - 1] + " " + k.slice(0, 4);
  sheet("Monthly summary", ["Month", "Income", "Expense", "Balance left"],
    Object.entries(months).map(([k, v]) => [label(k), v.income, v.expense, v.income - v.expense]));
  sheet("Category summary", ["Month", "Category", "Amount"],
    Object.entries(cats).map(([k, v]) => [label(k.split("|")[0]), k.split("|")[1], v]));
  sheet("Budgets", ["Category", "Monthly limit"], Object.entries(limits));
  sheet("Savings goals", ["Goal", "Saved", "Target"], goals.map((g) => [g.name, g.saved, g.target]));
  sheet("Recurring", ["Name", "Category", "Amount", "Next due"], subs.map((s) => [s.name, s.category, s.amount, day(s.due)]));
  sheet("Account", ["Item", "Balance"], [["Current account balance", balance]]);
  return wb;
}
