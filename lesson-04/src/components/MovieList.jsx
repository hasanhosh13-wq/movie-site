
import { useState } from "react";
import MovieCard from "./MovieCard.jsx";
import "./MovieList.css";

const movies = [
  {
    title: "Inception",
    year: 2010,
    duration: 148,
    genre: "Sci-Fi",
    rating: 8.8,
    poster: "/posters/inception.svg",
    available: true
  },
  {
    title: "The Lion King",
    year: 1994,
    duration: 88,
    genre: "Animation",
    rating: 8.5,
    poster: "/posters/the-lion-king.svg",
    available: true
  },
  {
    title: "Interstellar",
    year: 2014,
    duration: 169,
    genre: "Sci-Fi",
    rating: 8.7,
    poster: "/posters/interstellar.svg",
    available: false
  },
  {
    title: "Parasite",
    year: 2019,
    duration: 132,
    genre: "Thriller",
    rating: 8.5,
    poster: "/posters/parasite.svg",
    available: true
  },
  {
    title: "Toy Story",
    year: 1995,
    duration: 81,
    genre: "Animation",
    rating: 8.3,
    poster: "/posters/toy-story.svg",
    available: true
  },
  {
    title: "The Dark Knight",
    year: 2008,
    duration: 152,
    genre: "Action",
    rating: 9.0,
    poster: "/posters/the-dark-knight.svg",
    available: false
  }
];

function MovieList() {
  const [genre, setGenre] = useState("All");
  const [onlyAvailable, setOnlyAvailable] = useState(false);
  const [visibleCount, setVisibleCount] = useState(4);

  // רשימת ז'אנרים ללא כפילויות
  const genres = [...new Set(movies.map(movie => movie.genre))];

  // סינון סרטים
  const filteredMovies = movies.filter(movie =>
    (genre === "All" || movie.genre === genre) &&
    (!onlyAvailable || movie.available)
  );

  // הצגת ארבעה סרטים בהתחלה
  const visibleMovies = filteredMovies.slice(0, visibleCount);

  return (
    <section className="movie-list">

      <div className="toolbar">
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
        <p className="movie-list__empty">לא נמצאו סרטים</p>
      ) : (
        <div className="movie-list__grid">
          {visibleMovies.map(movie => (
            <MovieCard key={movie.title} {...movie} />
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
