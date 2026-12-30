import ExcelJS from "exceljs";
import { MONTHS } from "./date";

const day = (s) => new Date(s + "T00:00:00Z");

export function buildWorkbook({ tx, cats: names = [], limits, balance, goals, subs, range = "All" }) {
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
  sheet("Categories", ["Name"], names.map((n) => [n]));
  sheet("Info", ["Item", "Value"], [["Exported range", range]]);
  return wb;
}

// Reads an exported Excel file back into app data. Any bad row stops the whole import.
export async function readWorkbook(buffer) {
  const wb = new ExcelJS.Workbook();
  await wb.xlsx.load(buffer);

  const value = (cell) => (cell.value && typeof cell.value === "object" && "result" in cell.value ? cell.value.result : cell.value);
  const rows = (name) => {
    const ws = wb.getWorksheet(name);
    if (!ws) return undefined;
    const headers = [];
    ws.getRow(1).eachCell((c, i) => (headers[i] = String(c.value).trim()));
    const list = [];
    ws.eachRow((row, number) => {
      if (number === 1) return;
      const item = { row: number };
      headers.forEach((h, i) => (item[h] = value(row.getCell(i))));
      if (headers.some((h) => h && item[h] !== null && item[h] !== "")) list.push(item);
    });
    return list;
  };
  const text = (v) => String(v ?? "").trim();
  const number = (v, where) => {
    const n = Number(text(v).replace(/[₹,]/g, ""));
    if (text(v) === "" || !Number.isFinite(n)) throw new Error(where + " needs a number.");
    return n;
  };
  const date = (v, where) => {
    let s = v instanceof Date ? v.toISOString().slice(0, 10) : text(v);
    const dmy = s.match(/^(\d{1,2})[/-](\d{1,2})[/-](\d{4})$/);
    if (dmy) s = dmy[3] + "-" + dmy[2].padStart(2, "0") + "-" + dmy[1].padStart(2, "0");
    const d = new Date(s + "T00:00:00Z");
    if (!/^\d{4}-\d{2}-\d{2}$/.test(s) || Number.isNaN(d.getTime()) || d.toISOString().slice(0, 10) !== s)
      throw new Error(where + " needs a date like 30/12/2026.");
    return s;
  };
  const time = (v) => {
    if (v instanceof Date) return v.toISOString().slice(11, 16);
    if (typeof v === "number") return new Date(Math.round(v * 1440) * 60000).toISOString().slice(11, 16);
    return text(v).slice(0, 5);
  };

  const transactions = rows("Transactions");
  if (!transactions) throw new Error("This file has no Transactions sheet.");
  const stamp = Date.now();
  const tx = transactions.map((t, i) => {
    const where = "Transactions row " + t.row;
    const type = text(t.Type).toLowerCase();
    const amount = number(t.Amount, where);
    const title = text(t["Title or merchant"]);
    if (!["income", "expense"].includes(type)) throw new Error(where + ": Type must be income or expense.");
    if (!title || !(amount > 0)) throw new Error(where + " needs a title and an amount above zero.");
    return { id: stamp + i, type, title, amount, category: text(t.Category) || "Bills", method: text(t["Payment method"]) || "UPI", date: date(t.Date, where), time: time(t.Time) };
  });

  const categories = rows("Categories");
  const budgets = rows("Budgets");
  const savings = rows("Savings goals");
  const bills = rows("Recurring");
  const account = rows("Account");
  const info = rows("Info");
  return {
    tx,
    cats: categories?.map((c) => text(c.Name)).filter(Boolean),
    limits: budgets && Object.fromEntries(budgets.map((b) => [text(b.Category), number(b["Monthly limit"], "Budgets row " + b.row)])),
    goals: savings?.map((g, i) => ({ id: stamp + i, name: text(g.Goal), saved: number(g.Saved, "Savings goals row " + g.row), target: number(g.Target, "Savings goals row " + g.row) })),
    subs: bills?.map((s) => ({ name: text(s.Name), category: text(s.Category), amount: number(s.Amount, "Recurring row " + s.row), due: date(s["Next due"], "Recurring row " + s.row) })),
    balance: account?.[0] && number(account[0].Balance, "Account sheet"),
    range: info?.[0] ? text(info[0].Value) : "Unknown",
  };
}
