// One-time removal of the old demo values already saved in this browser.
// It only removes values that still match the demo exactly, so your entries stay.
const P = "rupee-ledger:";

export default function startFresh() {
  try {
    if (localStorage.getItem(P + "freshStart")) return;
    const edit = (key, change) => {
      const saved = localStorage.getItem(P + key);
      if (saved !== null) localStorage.setItem(P + key, JSON.stringify(change(JSON.parse(saved))));
    };
    edit("tx", (tx) => tx.filter((t) => t.id > 101));
    edit("balance", (b) => (b === 125000 ? 0 : b));
    const limits = { Overall: 50000, Food: 10000, Transport: 8000, Shopping: 6000, Entertainment: 3000 };
    edit("limits", (l) => Object.fromEntries(Object.entries(l).filter(([k, v]) => limits[k] !== v)));
    const goals = { "Emergency fund": [200000, 90000], "New laptop": [80000, 45000], Travel: [60000, 12000] };
    edit("goals", (list) => list.filter((g) => !(goals[g.name] && g.target === goals[g.name][0] && (g.saved === 0 || g.saved === goals[g.name][1]))));
    const bills = ["Netflix|649|2027-01-15", "Internet|999|2026-12-30", "Rent|18000|2027-01-05"];
    edit("recurring", (list) => list.filter((s) => !bills.includes([s.name, s.amount, s.due].join("|"))));
    localStorage.setItem(P + "freshStart", "done");
  } catch {
    // Leave saved data untouched if anything is unreadable.
  }
}
