import { useCallback, useEffect, useState } from "react";

const STORE_KEY = "expenses.v1";

function load() {
  try {
    const raw = localStorage.getItem(STORE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function uid() {
  return Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
}

/**
 * All expense data + mutations, persisted to localStorage.
 * No server, no account — the data stays on this device.
 */
export function useExpenses() {
  const [expenses, setExpenses] = useState(load);

  useEffect(() => {
    localStorage.setItem(STORE_KEY, JSON.stringify(expenses));
  }, [expenses]);

  const addExpense = useCallback((data) => {
    setExpenses((list) => [
      ...list,
      { id: uid(), created: Date.now(), ...data },
    ]);
  }, []);

  const updateExpense = useCallback((id, data) => {
    setExpenses((list) =>
      list.map((e) => (e.id === id ? { ...e, ...data } : e))
    );
  }, []);

  const deleteExpense = useCallback((id) => {
    setExpenses((list) => list.filter((e) => e.id !== id));
  }, []);

  return { expenses, addExpense, updateExpense, deleteExpense };
}
