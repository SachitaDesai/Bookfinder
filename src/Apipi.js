const API_KEY = process.env.REACT_APP_GOOGLE_BOOKS_API_KEY;

export async function fetchBooks(query) {
  const response = await fetch(
    `https://www.googleapis.com/books/v1/volumes?q=${query}&key=${API_KEY}`
  );
  const data = await response.json();
  return data.items || [];
}
