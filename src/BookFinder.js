import React, { useState, useEffect } from "react";
import SearchBar from "./SearchBar";
import BookGrid from "./BookGrid";
import { useNavigate } from "react-router-dom";

function BookFinder({ favorites, addFavorite, removeFavorite, favButtonColor, darkMode, setDarkMode }) {
  const [books, setBooks] = useState([]);
  const [filteredBooks, setFilteredBooks] = useState([]);
  const [sortOption, setSortOption] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("");
  const [authorFilter, setAuthorFilter] = useState("");
  const [startIndex, setStartIndex] = useState(0);
  const [loadingMore, setLoadingMore] = useState(false);
  const [currentQuery, setCurrentQuery] = useState(null);

  const navigate = useNavigate();
  const API_KEY = process.env.REACT_APP_GOOGLE_BOOKS_API_KEY;

  // Fetch initial books
  useEffect(() => {
    fetchBooksBatch(0);
  }, []);

  const fetchBooksBatch = async (index, query = null) => {
    try {
      setLoadingMore(true);
      const queries = ["bestseller", "popular", "new+releases"];
      const randomQuery = query || queries[Math.floor(Math.random() * queries.length)];
      const res = await fetch(
        `https://www.googleapis.com/books/v1/volumes?q=${encodeURIComponent(randomQuery)}&startIndex=${index}&maxResults=20&key=${API_KEY}`
      );
      const data = await res.json();
      const newBooks = data.items || [];
      const updatedBooks = index === 0 ? newBooks : [...books, ...newBooks];
      setBooks(updatedBooks);
      setFilteredBooks(updatedBooks);
      setStartIndex(updatedBooks.length);
      if (query) setCurrentQuery(query);
    } catch (err) {
      console.error("Error fetching books:", err);
    } finally {
      setLoadingMore(false);
    }
  };

  // Apply sorting & filtering
  useEffect(() => {
    let updatedBooks = [...books];

    // Category filter
    if (categoryFilter) {
      updatedBooks = updatedBooks.filter((b) =>
        b.volumeInfo.categories?.some(cat =>
          cat.toLowerCase().includes(categoryFilter.toLowerCase())
        )
      );
    }

    // Author filter
    if (authorFilter) {
      updatedBooks = updatedBooks.filter((b) =>
        b.volumeInfo.authors?.some(a =>
          a.toLowerCase().includes(authorFilter.toLowerCase())
        )
      );
    }

    // Sorting
    if (sortOption === "rating") {
      updatedBooks.sort((a, b) => (b.volumeInfo.averageRating || 0) - (a.volumeInfo.averageRating || 0));
    } else if (sortOption === "date") {
      updatedBooks.sort(
        (a, b) => new Date(b.volumeInfo.publishedDate || 0) - new Date(a.volumeInfo.publishedDate || 0)
      );
    } else if (sortOption === "title") {
      updatedBooks.sort((a, b) =>
        (a.volumeInfo.title || "").localeCompare(b.volumeInfo.title || "")
      );
    }

    setFilteredBooks(updatedBooks);
  }, [books, sortOption, categoryFilter, authorFilter]);

  // Extract unique categories and authors
  const categories = [...new Set(books.flatMap(b => b.volumeInfo.categories || []))];
  const authors = [...new Set(books.flatMap(b => b.volumeInfo.authors || []))];

  return (
    <div className={`min-h-screen p-6 ${darkMode ? "bg-gray-900 text-white" : "bg-gray-50 text-gray-900"}`}>
      <header className="flex flex-col md:flex-row justify-between items-center mb-6 gap-4">
        <h1 className="text-3xl font-bold">📚 BookFinder</h1>
        <div className="flex gap-3 items-center flex-wrap">
          {/* Dark Mode Toggle */}
          <button
            onClick={() => setDarkMode(!darkMode)}
            className="px-4 py-2 rounded-lg bg-gray-300 dark:bg-gray-700 text-gray-900 dark:text-white font-semibold hover:scale-105 transition"
          >
            {darkMode ? "🌞 Light Mode" : "🌙 Dark Mode"}
          </button>

          <button
            onClick={() => navigate("/favorites")}
            className={`px-4 py-2 rounded-lg bg-gradient-to-r ${favButtonColor} text-white font-semibold hover:scale-105 transition`}
          >
            ❤️ Favorites ({favorites.length})
          </button>

          <button
            onClick={() => navigate("/")}
            className="px-4 py-2 rounded-lg bg-red-600 text-white font-semibold hover:bg-red-700 transition"
          >
            🚪 Logout
          </button>
        </div>
      </header>

      <SearchBar
        setBooks={(books, query) => {
          setBooks(books);
          setFilteredBooks(books);
          setStartIndex(books.length);
          setCurrentQuery(query);
        }}
      />

      {/* Sort & Filter */}
      <div className="flex flex-col sm:flex-row gap-2 mb-4 items-center flex-wrap">
        <select
          value={sortOption}
          onChange={(e) => setSortOption(e.target.value)}
          className={`p-2 rounded border focus:outline-none focus:ring-2 focus:ring-blue-400 ${
            darkMode ? "bg-gray-800 text-white border-gray-700" : "bg-white text-black border-gray-300"
          }`}
        >
          <option value="">Sort By</option>
          <option value="rating">Rating (High → Low)</option>
          <option value="date">Published Date (New → Old)</option>
          <option value="title">Title (A → Z)</option>
        </select>

        <select
          value={categoryFilter}
          onChange={(e) => setCategoryFilter(e.target.value)}
          className={`p-2 rounded border focus:outline-none focus:ring-2 focus:ring-blue-400 ${
            darkMode ? "bg-gray-800 text-white border-gray-700" : "bg-white text-black border-gray-300"
          }`}
        >
          <option value="">Filter by Category</option>
          {categories.map((cat) => (
            <option key={cat} value={cat}>{cat}</option>
          ))}
        </select>

        <select
          value={authorFilter}
          onChange={(e) => setAuthorFilter(e.target.value)}
          className={`p-2 rounded border focus:outline-none focus:ring-2 focus:ring-blue-400 flex-1 min-w-[180px] ${
            darkMode ? "bg-gray-800 text-white border-gray-700" : "bg-white text-black border-gray-300"
          }`}
        >
          <option value="">Filter by Author</option>
          {authors.map((author) => (
            <option key={author} value={author}>{author}</option>
          ))}
        </select>
      </div>

      <BookGrid
        books={filteredBooks}
        addFavorite={addFavorite}
        removeFavorite={removeFavorite}
        darkMode={darkMode}
      />

      {books.length > 0 && (
        <div className="flex justify-center mt-6">
          <button
            onClick={() => fetchBooksBatch(startIndex, currentQuery)}
            disabled={loadingMore}
            className="px-6 py-3 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transition disabled:bg-gray-400"
          >
            {loadingMore ? "Loading..." : "Load More Books"}
          </button>
        </div>
      )}
    </div>
  );
}

export default BookFinder;
