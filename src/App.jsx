import { useMemo, useState } from "react";
import { useExpenses } from "./hooks/useExpenses.js";
import {
  startOfMonth,
  sameMonth,
  isToday,
  monthLabel,
} from "./lib/format.js";
import Summary from "./components/Summary.jsx";
import Breakdown from "./components/Breakdown.jsx";
import ExpenseList from "./components/ExpenseList.jsx";
import ExpenseSheet from "./components/ExpenseSheet.jsx";

export default function App() {
  const { expenses, addExpense, updateExpense, deleteExpense } = useExpenses();
  const [viewMonth, setViewMonth] = useState(() => startOfMonth(new Date()));

  // Sheet state: false = closed, null = adding, object = editing.
  const [sheet, setSheet] = useState(false);

  const monthItems = useMemo(
    () =>
      expenses
        .filter((e) => sameMonth(e.date, viewMonth))
        .sort((a, b) =>
          a.date < b.date ? 1 : a.date > b.date ? -1 : b.created - a.created
        ),
    [expenses, viewMonth]
  );

  const monthTotal = monthItems.reduce((s, e) => s + e.amount, 0);
  const todayTotal = monthItems
    .filter((e) => isToday(e.date))
    .reduce((s, e) => s + e.amount, 0);

  const stepMonth = (delta) =>
    setViewMonth(
      (m) => new Date(m.getFullYear(), m.getMonth() + delta, 1)
    );

  const isCurrentMonth =
    viewMonth.getTime() === startOfMonth(new Date()).getTime();

  const save = (data) => {
    if (sheet && sheet.id) updateExpense(sheet.id, data);
    else addExpense(data);
    setSheet(false);
  };

  return (
    <>
      <header className="topbar">
        <h1>Expenses</h1>
        <div className="month-nav">
          <button className="ghost icon" onClick={() => stepMonth(-1)} aria-label="Previous month">
            ‹
          </button>
          <button
            className="ghost month-label"
            onClick={() => setViewMonth(startOfMonth(new Date()))}
            title="Back to this month"
          >
            {monthLabel(viewMonth)}
          </button>
          <button
            className="ghost icon"
            onClick={() => stepMonth(1)}
            aria-label="Next month"
            disabled={isCurrentMonth}
          >
            ›
          </button>
        </div>
      </header>

      <main>
        <Summary
          monthTotal={monthTotal}
          todayTotal={todayTotal}
          count={monthItems.length}
        />
        <Breakdown items={monthItems} total={monthTotal} />
        <div className="list-wrap">
          <ExpenseList items={monthItems} onEdit={(e) => setSheet(e)} />
        </div>
      </main>

      <button
        className="fab"
        onClick={() => setSheet(null)}
        aria-label="Add expense"
      >
        +
      </button>

      {sheet !== false && (
        <ExpenseSheet
          editing={sheet}
          onSave={save}
          onDelete={(id) => {
            deleteExpense(id);
            setSheet(false);
          }}
          onClose={() => setSheet(false)}
        />
      )}
    </>
  );
}
