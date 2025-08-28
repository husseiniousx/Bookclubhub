import { Link } from "react-router-dom";

export default function Home() {
  return (
    <div className="text-center space-y-4">
      <h2 className="text-3xl font-bold">Welcome to Book Club Hub 📖</h2>
      <p className="text-slate-600 max-w-xl mx-auto">
        Discover, discuss, and track your favorite books. Browse the library, build your personal shelf, and connect with fellow readers.
      </p>
      <div className="flex gap-3 justify-center">
        <Link to="/library" className="rounded-xl bg-slate-900 px-5 py-3 text-white hover:bg-slate-800">
          Browse Library
        </Link>
        <Link to="/shelf" className="rounded-xl border border-slate-200 px-5 py-3 hover:bg-slate-50">
          My Shelf
        </Link>
      </div>
    </div>
  );
}
