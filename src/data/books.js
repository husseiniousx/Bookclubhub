// Simple demo dataset (replace with API later if you want)
export const BOOKS = [
  {
    id: "b1",
    title: "1984",
    author: "George Orwell",
    genre: "Dystopian",
    year: 1949,
    rating: 4.8,
    pages: 328,
    cover:
      "https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?q=80&w=800&auto=format&fit=crop",
    desc:
      "A chilling vision of a totalitarian future where Big Brother watches all.",
  },
  {
    id: "b2",
    title: "Pride and Prejudice",
    author: "Jane Austen",
    genre: "Romance",
    year: 1813,
    rating: 4.6,
    pages: 279,
    cover:
      "https://images.unsplash.com/photo-1528207776546-365bb710ee93?q=80&w=800&auto=format&fit=crop",
    desc:
      "A witty and wise social comedy about love, reputation, and class.",
  },
  {
    id: "b3",
    title: "To Kill a Mockingbird",
    author: "Harper Lee",
    genre: "Classic",
    year: 1960,
    rating: 4.9,
    pages: 336,
    cover:
      "https://images.unsplash.com/photo-1507842217343-583bb7270b66?q=80&w=800&auto=format&fit=crop",
    desc:
      "Through Scout Finch’s eyes, a moving tale about justice and empathy.",
  },
  {
    id: "b4",
    title: "The Hobbit",
    author: "J.R.R. Tolkien",
    genre: "Fantasy",
    year: 1937,
    rating: 4.7,
    pages: 310,
    cover:
      "https://images.unsplash.com/photo-1526318472351-c75fcf070305?q=80&w=800&auto=format&fit=crop",
    desc:
      "Bilbo Baggins is swept into an epic quest with dwarves, a dragon, and a ring.",
  },
  {
    id: "b5",
    title: "The Alchemist",
    author: "Paulo Coelho",
    genre: "Adventure",
    year: 1988,
    rating: 4.5,
    pages: 208,
    cover:
      "https://images.unsplash.com/photo-1519681393784-d120267933ba?q=80&w=800&auto=format&fit=crop",
    desc:
      "A fable about following your dreams as Santiago seeks his Personal Legend.",
  },
];

export const GENRES = ["All", ...Array.from(new Set(BOOKS.map(b => b.genre)))];

export const SORTS = [
  { id: "featured", name: "Featured" },
  { id: "rating", name: "Rating (High → Low)" },
  { id: "year-desc", name: "Year (New → Old)" },
  { id: "year-asc", name: "Year (Old → New)" },
];
