import { useEffect, useState } from "react";
import type { Book } from "../data/books";

export function useShelf() {
  const [shelf, setShelf] = useState<Book[]>(() => {
    try {
      const raw = localStorage.getItem("bch:shelf");
      return raw ? (JSON.parse(raw) as Book[]) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem("bch:shelf", JSON.stringify(shelf));
  }, [shelf]);

  const add = (book: Book) =>
    setShelf((prev) => (prev.find((b) => b.id === book.id) ? prev : [...prev, book]));

  const remove = (id: string) => setShelf((prev) => prev.filter((b) => b.id !== id));

  return { shelf, add, remove };
}
