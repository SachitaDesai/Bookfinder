import React, { useState, useEffect } from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import LoginForm from "./Login";
import RegisterForm from "./Register";
import BookFinder from "./BookFinder";
import Favorites from "./Favorites";

function App() {
  const [favorites, setFavorites] = useState([]);
  const [favButtonColor, setFavButtonColor] = useState("from-pink-500 via-red-500 to-yellow-400");
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    const favs = JSON.parse(localStorage.getItem("favorites") || "[]");
    setFavorites(favs);
  }, []);

  const addFavorite = (book) => {
    if (!favorites.find((b) => b.id === book.id)) {
      const updated = [...favorites, book];
      setFavorites(updated);
      localStorage.setItem("favorites", JSON.stringify(updated));
    }
  };

  const removeFavorite = (bookId) => {
    const updated = favorites.filter((b) => b.id !== bookId);
    setFavorites(updated);
    localStorage.setItem("favorites", JSON.stringify(updated));
  };

  return (
    <div className={darkMode ? "dark" : ""}>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<LoginForm />} />
          <Route path="/register" element={<RegisterForm />} />
          <Route
            path="/users"
            element={
              <BookFinder
                favorites={favorites}
                addFavorite={addFavorite}
                removeFavorite={removeFavorite}
                favButtonColor={favButtonColor}
                darkMode={darkMode}
                setDarkMode={setDarkMode}
              />
            }
          />
          <Route
            path="/favorites"
            element={
              <Favorites
                favorites={favorites}
                removeFavorite={removeFavorite}
                darkMode={darkMode}
              />
            }
          />
          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;
