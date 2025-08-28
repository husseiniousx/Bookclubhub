import type { Book } from "../data/books";

type Props = {
  book: Book;
  onDetails?: (book: Book) => void;
  onAdd?: (book: Book) => void;
  actionLabel?: string;
};

export default function BookCard({ book, onDetails, onAdd, actionLabel = "Add" }: Props) {
  return (
    <article className="rounded-2xl border border-slate-200 bg-white shadow-sm hover:shadow-md transition">
      <img src={book.cover} alt={book.title} className="h-64 w-full object-cover rounded-t-2xl" />
      <div className="p-4 space-y-2">
        <h3 className="text-lg font-semibold">{book.title}</h3>
        <p className="text-slate-600">{book.author}</p>
        <p className="text-sm text-slate-500">
          {book.genre} • {book.year}
        </p>
        <p className="font-medium">⭐ {book.rating}</p>
        <div className="flex gap-2 pt-2">
          {onDetails && (
            <button
              onClick={() => onDetails(book)}
              className="flex-1 rounded-xl border px-3 py-2 hover:bg-slate-50"
            >
              Details
            </button>
          )}
          {onAdd && (
            <button
              onClick={() => onAdd(book)}
              className="flex-1 rounded-xl bg-slate-900 text-white px-3 py-2 hover:bg-slate-800"
            >
              {actionLabel}
            </button>
          )}
        </div>
      </div>
    </article>
  );
}
