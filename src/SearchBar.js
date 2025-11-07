import React, { useState } from "react";

function SearchBar({ setBooks, darkMode }) {
  const [query, setQuery] = useState("");
  const [loading, setLoading] = useState(false);
  const API_KEY = process.env.REACT_APP_GOOGLE_BOOKS_API_KEY;

  const handleSearch = async (e) => {
    e.preventDefault();
    if (!query.trim()) return alert("Please enter a book name!");
    try {
      setLoading(true);
      const res = await fetch(
        `https://www.googleapis.com/books/v1/volumes?q=${encodeURIComponent(query)}&maxResults=20&key=${API_KEY}`
      );
      const data = await res.json();
      setBooks(data.items || [], query);
    } catch (err) {
      console.error("Search error:", err);
      alert("Failed to fetch books");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSearch} className="flex flex-col sm:flex-row justify-center mb-6 gap-2">
      <input
        type="text"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Search for books..."
        className={`border rounded-l-lg p-3 w-full sm:w-80 focus:outline-none focus:ring-2 focus:ring-blue-400
          ${darkMode ? "border-gray-700 bg-gray-800 text-white" : "border-gray-300 bg-white text-black"}
        `}
      />
      <button
        type="submit"
        className="bg-blue-500 text-white px-6 py-3 rounded-r-lg hover:bg-blue-600 transition"
      >
        {loading ? "Searching..." : "🔍 Search"}
      </button>
    </form>
  );
}

export default SearchBar;
