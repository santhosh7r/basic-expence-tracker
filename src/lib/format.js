// Change this symbol to your local currency if you like.
export const CURRENCY = "$";

export function money(n) {
  return (
    CURRENCY +
    Number(n).toLocaleString(undefined, {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    })
  );
}

export function parseAmount(raw) {
  const n = parseFloat(String(raw).replace(/[^0-9.]/g, ""));
  return isNaN(n) ? 0 : Math.round(n * 100) / 100;
}

// ---- Dates ----
export function ymd(d) {
  const x = new Date(d);
  return `${x.getFullYear()}-${String(x.getMonth() + 1).padStart(2, "0")}-${String(
    x.getDate()
  ).padStart(2, "0")}`;
}

export function startOfMonth(d) {
  return new Date(d.getFullYear(), d.getMonth(), 1);
}

export function sameMonth(dateStr, monthDate) {
  const d = new Date(dateStr + "T00:00:00");
  return (
    d.getFullYear() === monthDate.getFullYear() &&
    d.getMonth() === monthDate.getMonth()
  );
}

export function isToday(dateStr) {
  return dateStr === ymd(new Date());
}

export function dayLabel(dateStr) {
  const today = ymd(new Date());
  const yesterday = ymd(new Date(Date.now() - 86400000));
  if (dateStr === today) return "Today";
  if (dateStr === yesterday) return "Yesterday";
  return new Date(dateStr + "T00:00:00").toLocaleDateString(undefined, {
    weekday: "short",
    month: "short",
    day: "numeric",
  });
}

export function monthLabel(d) {
  return d.toLocaleDateString(undefined, { month: "long", year: "numeric" });
}
