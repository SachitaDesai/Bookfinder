import React, { useState } from "react";
import BookDetailsModal from "./BookDetailsModal";

function BookGrid({ books, addFavorite, removeFavorite, darkMode }) {
  const [selectedBook, setSelectedBook] = useState(null);

  if (!books.length)
    return (
      <p className={`${darkMode ? "text-gray-300" : "text-gray-500"} text-center mt-10`}>
        No books found. Try searching!
      </p>
    );

  return (
    <>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {books.map((book) => {
          const info = book.volumeInfo;
          return (
            <div
              key={book.id}
              className={`${darkMode ? "bg-gray-800 text-gray-100" : "bg-white text-gray-900"} p-4 rounded-2xl shadow-md hover:shadow-xl hover:scale-105 transition-transform duration-300 flex flex-col items-center cursor-pointer`}
              onClick={() => setSelectedBook(book)}
            >
              <img
                src={info.imageLinks?.thumbnail || "https://via.placeholder.com/128x180?text=No+Cover"}
                alt={info.title}
                className="w-32 h-48 object-cover mb-4 rounded-lg shadow-sm"
              />
              <h3 className="text-lg font-semibold text-center">{info.title}</h3>
              <p className="text-sm text-center mt-1">
                {info.authors ? info.authors.join(", ") : "Unknown Author"}
              </p>

              <button
                onClick={(e) => {
                  e.stopPropagation();
                  addFavorite(book);
                }}
                className="mt-3 px-4 py-2 rounded-lg bg-blue-600 text-white font-semibold hover:bg-blue-700 hover:scale-105 transform transition"
              >
                ❤️ Add to Favorites
              </button>
            </div>
          );
        })}
      </div>

      {selectedBook && (
        <BookDetailsModal book={selectedBook} onClose={() => setSelectedBook(null)} darkMode={darkMode} />
      )}
    </>
  );
}

export default BookGrid;
