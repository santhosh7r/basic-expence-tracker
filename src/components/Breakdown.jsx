import { catById } from "../lib/categories.js";
import { money } from "../lib/format.js";

export default function Breakdown({ items, total }) {
  if (!items.length) return null;

  const byCat = {};
  for (const e of items) byCat[e.cat] = (byCat[e.cat] || 0) + e.amount;
  const rows = Object.entries(byCat)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 5);

  return (
    <section className="breakdown">
      {rows.map(([cat, val]) => {
        const c = catById(cat);
        const pct = total ? Math.round((val / total) * 100) : 0;
        return (
          <div className="bar-row" key={cat}>
            <span className="name">
              {c.emoji} {c.label}
            </span>
            <span className="bar-track">
              <span className="bar-fill" style={{ width: `${pct}%` }} />
            </span>
            <span className="val">{money(val)}</span>
          </div>
        );
      })}
    </section>
  );
}
