import { useEffect, useRef, useState } from "react";
import { CATEGORIES } from "../lib/categories.js";
import { CURRENCY, parseAmount, ymd } from "../lib/format.js";

const blank = () => ({ amount: "", cat: "food", note: "", date: ymd(new Date()) });

/**
 * Bottom sheet for adding or editing an expense.
 * `editing` is null for "add", or an expense object for "edit".
 */
export default function ExpenseSheet({ editing, onSave, onDelete, onClose }) {
  const [form, setForm] = useState(blank);
  const amountRef = useRef(null);

  useEffect(() => {
    if (editing) {
      setForm({
        amount: String(editing.amount),
        cat: editing.cat,
        note: editing.note || "",
        date: editing.date,
      });
    } else {
      setForm(blank());
      const t = setTimeout(() => amountRef.current?.focus(), 80);
      return () => clearTimeout(t);
    }
  }, [editing]);

  // Close on Escape.
  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  const set = (k, v) => setForm((f) => ({ ...f, [k]: v }));

  const submit = (e) => {
    e.preventDefault();
    const amount = parseAmount(form.amount);
    if (amount <= 0) {
      amountRef.current?.focus();
      return;
    }
    onSave({
      amount,
      cat: form.cat,
      note: form.note.trim(),
      date: form.date || ymd(new Date()),
    });
  };

  return (
    <div className="sheet">
      <div className="sheet-backdrop" onClick={onClose} />
      <form className="sheet-card" onSubmit={submit}>
        <div className="grab" onClick={onClose} />
        <h2>{editing ? "Edit expense" : "Add expense"}</h2>

        <label className="amount-field">
          <span className="cur">{CURRENCY}</span>
          <input
            ref={amountRef}
            type="text"
            inputMode="decimal"
            placeholder="0.00"
            value={form.amount}
            onChange={(e) => set("amount", e.target.value)}
            aria-label="Amount"
          />
        </label>

        <div className="cats" role="radiogroup" aria-label="Category">
          {CATEGORIES.map((c) => (
            <button
              type="button"
              key={c.id}
              className="cat"
              role="radio"
              aria-checked={form.cat === c.id}
              onClick={() => set("cat", c.id)}
            >
              {c.emoji} {c.label}
            </button>
          ))}
        </div>

        <input
          type="text"
          maxLength={60}
          placeholder="Note (optional)"
          value={form.note}
          onChange={(e) => set("note", e.target.value)}
          aria-label="Note"
        />
        <input
          type="date"
          value={form.date}
          onChange={(e) => set("date", e.target.value)}
          aria-label="Date"
          required
        />

        <div className="sheet-actions">
          <button type="button" className="ghost" onClick={onClose}>
            Cancel
          </button>
          <button type="submit" className="primary">
            Save
          </button>
        </div>

        {editing && (
          <button
            type="button"
            className="danger"
            onClick={() => {
              if (confirm("Delete this expense?")) onDelete(editing.id);
            }}
          >
            Delete
          </button>
        )}
      </form>
    </div>
  );
}
