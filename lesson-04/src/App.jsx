import { useState } from "react";
import Header from "./components/Header.jsx";
import MovieList from "./components/MovieList.jsx";
import MovieCard from "./components/MovieCard.jsx";
import Footer from "./components/Footer.jsx";

function App() {
  const [page, setPage] = useState("movies");
  const [favorites, setFavorites] = useState([]);

  // הוספה והסרה מרשימת המועדפים
  function toggleFavorite(movie) {
    setFavorites(prev =>
      prev.some(m => m.title === movie.title)
        ? prev.filter(m => m.title !== movie.title)
        : [...prev, movie]
    );
  }

  return (
    <>
      <Header page={page} setPage={setPage} />

      <main className="page container">
        {page === "movies" && (
          <>
            <section className="page__intro">
              <h1>הקטלוג</h1>
              <p>סרטים שכדאי לראות — הישנים הטובים והחדשים.</p>
            </section>

            <MovieList
              favorites={favorites}
              toggleFavorite={toggleFavorite}
            />
          </>
        )}

        {page === "favorites" && (
          <section>
            <h1>הרשימה שלי ({favorites.length})</h1>

            {favorites.length === 0 && (
              <p>אין סרטים ברשימה</p>
            )}

            <div className="movie-list__grid">
              {favorites.map(movie => (
                <MovieCard
                  key={movie.title}
                  {...movie}
                  isFavorite={true}
                  onToggleFavorite={() => toggleFavorite(movie)}
                />
              ))}
            </div>
          </section>
        )}

        {page === "about" && (
          <section>
            <h1>אודות</h1>
            <p>ברוכים הבאים ל-CinemaClub</p>
          </section>
        )}
      </main>

      <Footer />
    </>
  );
}

export default App;