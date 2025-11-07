import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import BookDetailsModal from "./BookDetailsModal";

function Favorites({ favorites, removeFavorite }) {
  const navigate = useNavigate();
  const [selectedBook, setSelectedBook] = useState(null);
  const [darkMode, setDarkMode] = useState(false);

  return (
    <div className={`${darkMode ? "bg-gray-900 text-gray-100" : "bg-gray-50 text-gray-900"} min-h-screen p-6 transition-colors duration-500`}>
      <header className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold">❤️ Favorite Books</h1>
        <div className="flex gap-3">
          <button onClick={() => navigate("/users")} className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition">🔙 Back to Search</button>
          <button onClick={() => setDarkMode(!darkMode)} className="px-3 py-2 rounded-lg bg-gray-700 text-white hover:bg-gray-600 transition">{darkMode ? "☀️ Light Mode" : "🌙 Dark Mode"}</button>
        </div>
      </header>

      {favorites.length === 0 ? (
        <p className="text-center mt-10">{darkMode ? "text-gray-300" : "text-gray-500"}No favorites yet.</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {favorites.map((book) => {
            const info = book.volumeInfo;
            return (
              <div
                key={book.id}
                className={`${darkMode ? "bg-gray-800 text-gray-100" : "bg-white text-gray-900"} p-4 rounded-2xl shadow-md hover:shadow-lg hover:scale-105 transition-transform duration-300 flex flex-col items-center cursor-pointer`}
                onClick={() => setSelectedBook(book)}
              >
                <img
                  src={info.imageLinks?.thumbnail || "https://via.placeholder.com/128x180?text=No+Image"}
                  alt={info.title}
                  className="w-32 h-48 object-cover mb-4 rounded shadow-sm"
                />
                <h3 className="text-lg font-semibold text-center">{info.title}</h3>
                <p className="text-sm text-center mt-1">{info.authors ? info.authors.join(", ") : "Unknown Author"}</p>

                <button
                  onClick={(e) => { e.stopPropagation(); removeFavorite(book.id); }}
                  className="mt-3 px-4 py-2 rounded-lg bg-red-500 text-white font-semibold hover:bg-red-600 hover:scale-105 transform transition"
                >
                  ❌ Remove
                </button>
              </div>
            );
          })}
        </div>
      )}

      {selectedBook && (
        <BookDetailsModal book={selectedBook} onClose={() => setSelectedBook(null)} darkMode={darkMode} />
      )}
    </div>
  );
}

export default Favorites;
