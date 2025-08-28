import { useEffect, useMemo, useState } from "react";

/** --- Sample Book Data --- */
const BOOKS = [
  {
    id: "b1",
    title: "1984",
    author: "George Orwell",
    genre: "Dystopian",
    year: 1949,
    rating: 4.8,
    cover:
      "https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?q=80&w=600&auto=format&fit=crop",
    desc:
      "A chilling vision of a totalitarian future where Big Brother watches all. A classic exploration of surveillance, truth, and power.",
  },
  {
    id: "b2",
    title: "Pride and Prejudice",
    author: "Jane Austen",
    genre: "Romance",
    year: 1813,
    rating: 4.6,
    cover:
      "https://images.unsplash.com/photo-1528207776546-365bb710ee93?q=80&w=600&auto=format&fit=crop",
    desc:
      "A witty and wise social comedy about love, reputation, and class as Elizabeth Bennet spars with Mr. Darcy.",
  },
  {
    id: "b3",
    title: "To Kill a Mockingbird",
    author: "Harper Lee",
    genre: "Classic",
    year: 1960,
    rating: 4.9,
    cover:
      "https://images.unsplash.com/photo-1507842217343-583bb7270b66?q=80&w=600&auto=format&fit=crop",
    desc:
      "Told through Scout Finch’s eyes, a moving tale about justice, empathy, and childhood in the American South.",
  },
];

/** --- Custom Hook: My Shelf stored in localStorage --- */
function useShelf() {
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
    setShelf((prev) => (prev.find((b) => b.id === book.id) ? prev : [...prev, book]));
  const remove = (id) => setShelf((prev) => prev.filter((b) => b.id !== id));

  return { shelf, add, remove };
}

/** --- App --- */
export default function App() {
  const { shelf, add, remove } = useShelf();

  const [query, setQuery] = useState("");
  const [activeTab, setActiveTab] = useState("library"); // "library" or "shelf"
  const [modal, setModal] = useState(null);

  // search filter
  const filtered = useMemo(() => {
    const q = query.toLowerCase();
    return BOOKS.filter(
      (b) =>
        b.title.toLowerCase().includes(q) ||
        b.author.toLowerCase().includes(q) ||
        b.genre.toLowerCase().includes(q)
    );
  }, [query]);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      {/* Navbar */}
      <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/80 backdrop-blur">
        <div className="mx-auto max-w-5xl px-4 py-3 flex items-center justify-between">
          <h1 className="text-xl font-bold">📚 Book Club Hub</h1>
          <nav className="flex gap-3">
            <button
              onClick={() => setActiveTab("library")}
              className={`px-3 py-1.5 rounded-xl text-sm ${
                activeTab === "library"
                  ? "bg-slate-900 text-white"
                  : "hover:bg-slate-100"
              }`}
            >
              Library
            </button>
            <button
              onClick={() => setActiveTab("shelf")}
              className={`px-3 py-1.5 rounded-xl text-sm ${
                activeTab === "shelf"
                  ? "bg-slate-900 text-white"
                  : "hover:bg-slate-100"
              }`}
            >
              My Shelf ({shelf.length})
            </button>
          </nav>
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search books..."
            className="rounded-xl border border-slate-200 px-3 py-2 outline-none focus:ring focus:ring-slate-300"
          />
        </div>
      </header>

      {/* Main */}
      <main className="mx-auto max-w-5xl px-4 py-8">
        {activeTab === "library" ? (
          filtered.length ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filtered.map((b) => (
                <article
                  key={b.id}
                  className="rounded-2xl border border-slate-200 bg-white shadow-sm hover:shadow-md transition"
                >
                  <img
                    src={b.cover}
                    alt={b.title}
                    className="h-64 w-full object-cover rounded-t-2xl"
                  />
                  <div className="p-4 space-y-2">
                    <h3 className="text-lg font-semibold">{b.title}</h3>
                    <p className="text-slate-600">{b.author}</p>
                    <p className="text-sm text-slate-500">
                      {b.genre} • {b.year}
                    </p>
                    <p className="font-medium">⭐ {b.rating}</p>
                    <div className="flex gap-2 pt-2">
                      <button
                        onClick={() => setModal(b)}
                        className="flex-1 rounded-xl border border-slate-200 px-4 py-2 hover:bg-slate-50"
                      >
                        Details
                      </button>
                      <button
                        onClick={() => add(b)}
                        className="flex-1 rounded-xl bg-slate-900 px-4 py-2 text-white hover:bg-slate-800"
                      >
                        Add
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <p>No books match your search.</p>
          )
        ) : (
          <Shelf shelf={shelf} remove={remove} open={setModal} />
        )}
      </main>

      {/* Modal */}
      {modal && (
        <div
          className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50"
          onClick={() => setModal(null)}
        >
          <div
            className="bg-white rounded-2xl max-w-xl w-full p-6"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={modal.cover}
              alt={modal.title}
              className="h-64 w-full object-cover rounded-xl"
            />
            <h2 className="text-2xl font-bold mt-4">{modal.title}</h2>
            <p className="text-slate-600">{modal.author}</p>
            <p className="text-sm text-slate-500">
              {modal.genre} • {modal.year}
            </p>
            <p className="mt-3 text-slate-700">{modal.desc}</p>
            <div className="flex justify-end gap-2 mt-4">
              <button
                onClick={() => setModal(null)}
                className="px-4 py-2 rounded-xl border hover:bg-slate-50"
              >
                Close
              </button>
              <button
                onClick={() => {
                  add(modal);
                  setModal(null);
                }}
                className="px-4 py-2 rounded-xl bg-slate-900 text-white hover:bg-slate-800"
              >
                Add to Shelf
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

/** --- Shelf Component --- */
function Shelf({ shelf, remove, open }) {
  if (!shelf.length)
    return <p className="text-slate-600">Your shelf is empty.</p>;

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {shelf.map((b) => (
        <article
          key={b.id}
          className="rounded-2xl border border-slate-200 bg-white shadow-sm"
        >
          <img
            src={b.cover}
            alt={b.title}
            className="h-56 w-full object-cover rounded-t-2xl"
          />
          <div className="p-4 space-y-2">
            <h3 className="text-lg font-semibold">{b.title}</h3>
            <p className="text-slate-600">{b.author}</p>
            <div className="flex justify-between text-sm text-slate-500">
              <span>{b.genre}</span>
              <span>⭐ {b.rating}</span>
            </div>
            <div className="flex gap-2 pt-2">
              <button
                onClick={() => open(b)}
                className="flex-1 rounded-xl border px-3 py-2 hover:bg-slate-50"
              >
                Details
              </button>
              <button
                onClick={() => remove(b.id)}
                className="flex-1 rounded-xl bg-rose-600 text-white px-3 py-2 hover:bg-rose-700"
              >
                Remove
              </button>
            </div>
          </div>
        </article>
      ))}
    </div>
  );
}
