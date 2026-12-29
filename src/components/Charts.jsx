import { ResponsiveContainer, PieChart, Pie, Cell, BarChart, Bar, AreaChart, Area, XAxis, YAxis, Tooltip } from "recharts";
import { COLORS } from "../data/constants";
import { inr } from "../utils/finance";

export const Chart = ({ children }) => <div className="h-64"><ResponsiveContainer width="100%" height="100%">{children}</ResponsiveContainer></div>;
export const Donut = ({ data }) => data.length ? (
  <>
    <Chart><PieChart><Pie data={data} dataKey="value" innerRadius={60} outerRadius={95}>{data.map((d, i) => <Cell key={d.name} fill={COLORS[i % 7]} />)}</Pie><Tooltip formatter={inr} /></PieChart></Chart>
    {data.map((d, i) => <div key={d.name} className="flex justify-between text-sm"><span><span className="mr-2 inline-block h-2 w-2 rounded-full" style={{ background: COLORS[i % 7] }} />{d.name}</span><b>{inr(d.value)}</b></div>)}
  </>
) : <p className="text-slate-500">No expenses in this period.</p>;

export const TrendChart = ({ data }) => <Chart><AreaChart data={data}><XAxis dataKey="name" fontSize={11} /><YAxis width={45} fontSize={11} /><Tooltip formatter={inr} /><Area dataKey="value" name="Spent" stroke="#047857" fill="#d1fae5" /></AreaChart></Chart>;
export const CompareChart = ({ data }) => <Chart><BarChart data={data}><XAxis dataKey="name" fontSize={12} /><YAxis width={50} fontSize={11} /><Tooltip formatter={inr} /><Bar dataKey="value" name="Amount" fill="#047857" radius={[6, 6, 0, 0]} /></BarChart></Chart>;
