export const CATEGORIES = [
  { id: "food", label: "Food", emoji: "🍔" },
  { id: "transport", label: "Transport", emoji: "🚌" },
  { id: "shopping", label: "Shopping", emoji: "🛍️" },
  { id: "bills", label: "Bills", emoji: "🧾" },
  { id: "health", label: "Health", emoji: "💊" },
  { id: "fun", label: "Fun", emoji: "🎉" },
  { id: "other", label: "Other", emoji: "💸" },
];

export const catById = (id) =>
  CATEGORIES.find((c) => c.id === id) || CATEGORIES[CATEGORIES.length - 1];
