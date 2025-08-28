export default function BookModal({ book, onClose, onPrimary, primaryLabel = "Add to Shelf" }) {
  if (!book) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4" onClick={onClose}>
      <div className="w-full max-w-3xl overflow-hidden rounded-2xl bg-white shadow-xl" onClick={(e) => e.stopPropagation()}>
        <div className="grid gap-6 p-6 md:grid-cols-2">
          <img src={book.cover} alt={book.title} className="h-64 w-full rounded-xl object-cover" />
          <div className="space-y-2">
            <h3 className="text-xl font-semibold">{book.title}</h3>
            <p className="text-slate-600">{book.author}</p>
            <p className="text-sm text-slate-500">
              {book.genre} • {book.year} {book.pages ? `• ${book.pages} pages` : ""}
            </p>
            <p className="pt-2 text-slate-700">{book.desc}</p>
            <div className="flex items-center justify-between pt-3">
              <span className="font-medium">⭐ {book.rating}</span>
              <div className="flex gap-2">
                <button onClick={onClose} className="rounded-xl border border-slate-200 px-4 py-2 hover:bg-slate-50">
                  Close
                </button>
                {onPrimary && (
                  <button
                    onClick={() => onPrimary(book)}
                    className="rounded-xl bg-slate-900 px-4 py-2 text-white hover:bg-slate-800"
                  >
                    {primaryLabel}
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
