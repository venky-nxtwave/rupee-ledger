export const inr = (n) => "₹" + Math.round(n).toLocaleString("en-IN");
export const dmy = (d) => d.split("-").reverse().join("/");
export const sum = (a) => a.reduce((s, t) => s + t.amount, 0);
export const groupBy = (a, k) => Object.entries(a.reduce((o, t) => ({ ...o, [t[k]]: (o[t[k]] || 0) + t.amount }), {})).map(([name, value]) => ({ name, value })).sort((x, y) => y.value - x.value);
