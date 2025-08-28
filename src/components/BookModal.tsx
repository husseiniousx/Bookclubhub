import type { Book } from "../data/books";

type Props = {
  book: Book | null;
  onClose: () => void;
  onPrimary?: (book: Book) => void;
  primaryLabel?: string;
};

export default function BookModal({ book, onClose, onPrimary, primaryLabel = "Add to Shelf" }: Props) {
  if (!book) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50" onClick={onClose}>
      <div className="bg-white rounded-2xl max-w-lg w-full p-6" onClick={(e) => e.stopPropagation()}>
        <img src={book.cover} alt={book.title} className="h-64 w-full object-cover rounded-xl" />
        <h2 className="text-2xl font-bold mt-4">{book.title}</h2>
        <p className="text-slate-600">{book.author}</p>
        <p className="text-sm text-slate-500">
          {book.genre} • {book.year} {book.pages ? `• ${book.pages} pages` : ""}
        </p>
        <p className="mt-3 text-slate-700">{book.desc}</p>
        <div className="flex justify-end gap-2 mt-4">
          <button onClick={onClose} className="px-4 py-2 rounded-xl border hover:bg-slate-50">
            Close
          </button>
          {onPrimary && (
            <button
              onClick={() => onPrimary(book)}
              className="px-4 py-2 rounded-xl bg-slate-900 text-white hover:bg-slate-800"
            >
              {primaryLabel}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
