import { catById } from "../lib/categories.js";
import { money, dayLabel } from "../lib/format.js";

export default function ExpenseList({ items, onEdit }) {
  if (!items.length) {
    return (
      <p className="empty">
        No expenses yet.
        <br />
        Tap + to add your first one.
      </p>
    );
  }

  // Group consecutive items by day (items arrive already sorted newest-first).
  const groups = [];
  for (const e of items) {
    const last = groups[groups.length - 1];
    if (last && last.date === e.date) last.items.push(e);
    else groups.push({ date: e.date, items: [e] });
  }

  return (
    <ul className="list">
      {groups.map((g) => {
        const dayTotal = g.items.reduce((s, x) => s + x.amount, 0);
        return (
          <li key={g.date}>
            <div className="day-head">
              <span>{dayLabel(g.date)}</span>
              <span>{money(dayTotal)}</span>
            </div>
            <ul className="day-items">
              {g.items.map((e) => (
                <ExpenseRow key={e.id} e={e} onEdit={onEdit} />
              ))}
            </ul>
          </li>
        );
      })}
    </ul>
  );
}

function ExpenseRow({ e, onEdit }) {
  const c = catById(e.cat);
  return (
    <li className="item" onClick={() => onEdit(e)}>
      <span className="emoji">{c.emoji}</span>
      <span className="meta">
        <span className="t">{e.note || c.label}</span>
        <span className="s">{c.label}</span>
      </span>
      <span className="amt">{money(e.amount)}</span>
    </li>
  );
}
