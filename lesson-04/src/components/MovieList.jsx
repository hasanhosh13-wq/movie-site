import { useState } from "react";
import MovieCard from "./MovieCard.jsx";
import "./MovieList.css";
import { movies } from "../data/movies.js";

function MovieList({ favorites = [], toggleFavorite }) {
  const [genre, setGenre] = useState("All");
  const [onlyAvailable, setOnlyAvailable] = useState(false);
  const [visibleCount, setVisibleCount] = useState(4);

  // רשימת ז'אנרים ללא כפילויות
  const genres = [...new Set(movies.map(movie => movie.genre))];

  // סרטים עם דירוג גבוה
  const topRated = movies.filter(movie => movie.rating >= 8.7);

  // סינון סרטים
  const filteredMovies = movies.filter(movie =>
    (genre === "All" || movie.genre === genre) &&
    (!onlyAvailable || movie.available)
  );

  // הצגת ארבעה סרטים בהתחלה
  const visibleMovies = filteredMovies.slice(0, visibleCount);

  return (
    <section className="movie-list">

      <h2 className="movie-list__title">
        הכי מדורגים
      </h2>

      <div className="movie-list__grid">
        {topRated.map(movie => (
          <MovieCard
            key={movie.title}
            {...movie}
            isFavorite={favorites.some(m => m.title === movie.title)}
            onToggleFavorite={() => toggleFavorite(movie)}
          />
        ))}
      </div>

      <div className="toolbar" style={{ marginTop: "32px" }}>

        <button
          className={onlyAvailable ? "btn btn--active" : "btn"}
          onClick={() => {
            setOnlyAvailable(!onlyAvailable);
            setVisibleCount(4);
          }}
        >
          רק זמינים לצפייה
        </button>

        <button
          className={genre === "All" ? "btn btn--active" : "btn"}
          onClick={() => {
            setGenre("All");
            setVisibleCount(4);
          }}
        >
          הכל
        </button>

        {genres.map(g => (
          <button
            key={g}
            className={genre === g ? "btn btn--active" : "btn"}
            onClick={() => {
              setGenre(g);
              setVisibleCount(4);
            }}
          >
            {g}
          </button>
        ))}

      </div>

      <h2 className="movie-list__title">
        כל הסרטים ({filteredMovies.length})
      </h2>

      {filteredMovies.length === 0 ? (
        <p className="movie-list__empty">
          לא נמצאו סרטים
        </p>
      ) : (
        <div className="movie-list__grid">
          {visibleMovies.map(movie => (
            <MovieCard
              key={movie.title}
              {...movie}
              isFavorite={favorites.some(m => m.title === movie.title)}
              onToggleFavorite={() => toggleFavorite(movie)}
            />
          ))}
        </div>
      )}

      {/* כפתור הצגת סרטים נוספים */}
      {visibleCount < filteredMovies.length && (
        <div style={{ textAlign: "center", marginTop: "24px" }}>
          <button
            className="btn"
            onClick={() => setVisibleCount(count => count + 4)}
          >
            הצג עוד
          </button>
        </div>
      )}

    </section>
  );
}

export default MovieList;