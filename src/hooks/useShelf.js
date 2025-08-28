import { useEffect, useState } from "react";

export function useShelf() {
  const [shelf, setShelf] = useState(() => {
    try {
      const raw = localStorage.getItem("bch:shelf");
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem("bch:shelf", JSON.stringify(shelf));
  }, [shelf]);

  const add = (book) =>
    setShelf(prev => (prev.find(b => b.id === book.id) ? prev : [...prev, book]));

  const remove = (id) => setShelf(prev => prev.filter(b => b.id !== id));

  return { shelf, add, remove };
}
