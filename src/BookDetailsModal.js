import React, { useEffect, useState } from "react";

function BookDetailsModal({ book, onClose }) {
  const [isFav, setIsFav] = useState(false);
  const [rating, setRating] = useState(0);
  const [review, setReview] = useState("");
  const [reviews, setReviews] = useState([]);

  useEffect(() => {
    const favs = JSON.parse(localStorage.getItem("favorites") || "[]");
    setIsFav(favs.some(f => f.id === book.id));

    const storedReviews = JSON.parse(localStorage.getItem("bookReviews") || "{}");
    if (storedReviews[book.id]) {
      setReviews(storedReviews[book.id]);
    } else {
      setReviews([]);
    }
  }, [book]);

  const toggleFav = () => {
    const favs = JSON.parse(localStorage.getItem("favorites") || "[]");
    if (favs.some(f => f.id === book.id)) {
      const updated = favs.filter(f => f.id !== book.id);
      localStorage.setItem("favorites", JSON.stringify(updated));
      setIsFav(false);
    } else {
      favs.push(book);
      localStorage.setItem("favorites", JSON.stringify(favs));
      setIsFav(true);
    }
  };

  const addReview = () => {
    if (!rating) return alert("Please select a rating!");
    const storedReviews = JSON.parse(localStorage.getItem("bookReviews") || "{}");
    const bookReviews = storedReviews[book.id] || [];
    bookReviews.push({ rating, review });
    storedReviews[book.id] = bookReviews;
    localStorage.setItem("bookReviews", JSON.stringify(storedReviews));
    setReviews(bookReviews);
    setRating(0);
    setReview("");
  };

  if (!book) return null;
  const info = book.volumeInfo;
  const cover = info.imageLinks?.thumbnail || "https://via.placeholder.com/200x300.png?text=No+Cover";
  const previewLink = info.previewLink || info.infoLink || "#";

  const averageRating = reviews.length
    ? (reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length).toFixed(1)
    : info.averageRating || "N/A";

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl p-6 w-full md:w-3/4 lg:w-2/3 max-h-[90vh] overflow-y-auto shadow-xl relative">
        <button onClick={onClose} className="absolute right-4 top-3 text-gray-600 hover:text-gray-900 text-xl font-bold z-50">✕</button>
        <div className="flex flex-col md:flex-row gap-6">
          <img src={cover} alt={info.title} className="w-40 h-56 object-cover rounded shadow-sm mx-auto md:mx-0" />
          <div className="flex-1">
            <h2 className="text-2xl font-bold">{info.title}</h2>
            <p className="text-sm text-gray-600">{info.authors?.join(", ")}</p>
            <p className="mt-1 text-gray-500 text-sm">Published: {info.publishedDate || "N/A"}</p>
            <p className="mt-1 text-gray-500 text-sm">Categories: {info.categories?.join(", ") || "N/A"}</p>
            <p className="mt-1 text-gray-500 text-sm">Average Rating: {averageRating}</p>
            <p className="mt-3 text-gray-600 text-sm">{info.description || "No description available."}</p>

            <div className="mt-6 flex flex-wrap gap-4">
              <button onClick={toggleFav} className={`px-4 py-2 rounded-lg font-semibold transition transform hover:scale-105 ${isFav ? "bg-red-500 text-white hover:bg-red-600" : "bg-gray-100 text-gray-800 hover:bg-gray-200"}`}>
                {isFav ? "🤍 Remove Favorite" : "❤️ Add to Favorites"}
              </button>

              <a href={previewLink} target="_blank" rel="noopener noreferrer" className="px-4 py-2 rounded-lg font-semibold bg-blue-600 text-white hover:bg-blue-700 transition transform hover:scale-105">
                📖 Read Online
              </a>
            </div>

            {/* Ratings */}
            <div className="mt-6">
              <h3 className="font-semibold mb-2">Rate & Review</h3>
              <div className="flex gap-2 mb-2">
                {[1,2,3,4,5].map(n => (
                  <button key={n} onClick={() => setRating(n)} className={`px-3 py-1 rounded ${rating >= n ? "bg-yellow-400" : "bg-gray-200"}`}>
                    ⭐
                  </button>
                ))}
              </div>
              <textarea
                value={review}
                onChange={(e) => setReview(e.target.value)}
                placeholder="Write a short review..."
                className="w-full border border-gray-300 p-2 rounded-lg mb-2"
              />
              <button onClick={addReview} className="bg-green-500 text-white px-4 py-2 rounded-lg hover:bg-green-600 transition">
                Submit Review
              </button>

              {/* Display reviews */}
              <div className="mt-4 max-h-40 overflow-y-auto">
                {reviews.map((r, idx) => (
                  <div key={idx} className="border-b border-gray-200 py-1">
                    <span className="text-yellow-400">{'⭐'.repeat(r.rating)}</span>
                    <p className="text-sm text-gray-700">{r.review}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default BookDetailsModal;
