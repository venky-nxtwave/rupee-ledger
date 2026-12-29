import Card from "../components/Card";

export default function Stats({ items }) {
  return <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">{items.map(([l, v]) => <Card key={l}><div className="text-sm text-slate-500">{l}</div><div className="mt-1 truncate text-xl font-bold md:text-2xl">{v}</div></Card>)}</div>;
}
