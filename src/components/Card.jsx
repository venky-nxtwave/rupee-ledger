export default function Card({ title, children, className = "" }) {
  return (
    <section className={"min-w-0 rounded-xl border border-slate-200 bg-white p-5 " + className}>
      {title && <h2 className="mb-3 font-semibold text-slate-900">{title}</h2>}
      {children}
    </section>
  );
}
