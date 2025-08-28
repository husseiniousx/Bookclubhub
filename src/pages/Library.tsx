import { useMemo, useState } from "react";
import { BOOKS, GENRES, SORTS, type Book } from "../data/books";
import { useShelf } from "../hooks/useShelf";
import BookCard from "../components/BookCard";
import BookModal from "../components/BookModal";

export default function Library() {
  const { add } = useShelf();
  const [query, setQuery] = useState("");
  const [genre, setGenre] = useState("All");
  const [sort, setSort] = useState("featured");
  const [modal, setModal] = useState<Book | null>(null);

  const filtered = useMemo(() => {
    let list = BOOKS.filter((b) => {
      const q = query.toLowerCase();
      const matchesQ =
        b.title.toLowerCase().includes(q) ||
        b.author.toLowerCase().includes(q) ||
        b.genre.toLowerCase().includes(q);
      const matchesG = genre === "All" ? true : b.genre === genre;
      return matchesQ && matchesG;
    });

    switch (sort) {
      case "rating":
        list = [...list].sort((a, b) => b.rating - a.rating);
        break;
      case "year-desc":
        list = [...list].sort((a, b) => b.year - a.year);
        break;
      case "year-asc":
        list = [...list].sort((a, b) => a.year - b.year);
        break;
      default:
        break;
    }
    return list;
  }, [query, genre, sort]);

  return (
    <div>
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold">Library</h2>
          <p className="text-slate-600">Browse and discover your next read.</p>
        </div>
        <div className="flex flex-wrap gap-2">
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search..."
            className="w-72 rounded-2xl border px-3 py-2"
          />
          <select value={genre} onChange={(e) => setGenre(e.target.value)} className="rounded-2xl border px-3 py-2">
            {GENRES.map((g) => (
              <option key={g}>{g}</option>
            ))}
          </select>
          <select value={sort} onChange={(e) => setSort(e.target.value)} className="rounded-2xl border px-3 py-2">
            {SORTS.map((s) => (
              <option key={s.id} value={s.id}>
                {s.name}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map((b) => (
          <BookCard key={b.id} book={b} onDetails={setModal} onAdd={add} actionLabel="Add to Shelf" />
        ))}
      </div>

      <BookModal book={modal} onClose={() => setModal(null)} onPrimary={(b) => { add(b); setModal(null); }} />
    </div>
  );
}
