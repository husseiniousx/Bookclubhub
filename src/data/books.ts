export type Book = {
  id: string;
  title: string;
  author: string;
  genre: string;
  year: number;
  rating: number;
  pages?: number;
  cover: string;
  desc: string;
};

export const BOOKS: Book[] = [
  {
    id: "b1",
    title: "1984",
    author: "George Orwell",
    genre: "Dystopian",
    year: 1949,
    rating: 4.8,
    pages: 328,
    cover: "https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?q=80&w=800&auto=format&fit=crop",
    desc: "A chilling vision of a totalitarian future where Big Brother watches all.",
  },
  {
    id: "b2",
    title: "Pride and Prejudice",
    author: "Jane Austen",
    genre: "Romance",
    year: 1813,
    rating: 4.6,
    pages: 279,
    cover: "https://images.unsplash.com/photo-1528207776546-365bb710ee93?q=80&w=800&auto=format&fit=crop",
    desc: "A witty and wise social comedy about love, reputation, and class.",
  },
  {
    id: "b3",
    title: "To Kill a Mockingbird",
    author: "Harper Lee",
    genre: "Classic",
    year: 1960,
    rating: 4.9,
    pages: 336,
    cover: "https://images.unsplash.com/photo-1507842217343-583bb7270b66?q=80&w=800&auto=format&fit=crop",
    desc: "Through Scout Finch’s eyes, a moving tale about justice and empathy.",
  },
];

export const GENRES = ["All", ...Array.from(new Set(BOOKS.map((b) => b.genre)))];

export const SORTS = [
  { id: "featured", name: "Featured" },
  { id: "rating", name: "Rating (High → Low)" },
  { id: "year-desc", name: "Year (New → Old)" },
  { id: "year-asc", name: "Year (Old → New)" },
];
