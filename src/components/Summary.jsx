import { money } from "../lib/format.js";

export default function Summary({ monthTotal, todayTotal, count }) {
  return (
    <section className="summary" aria-live="polite">
      <div className="summary-total">
        <span className="label">This month</span>
        <strong>{money(monthTotal)}</strong>
      </div>
      <div className="summary-sub">
        <span>
          Today <b>{money(todayTotal)}</b>
        </span>
        <span>
          <b>{count}</b> {count === 1 ? "entry" : "entries"}
        </span>
      </div>
    </section>
  );
}
