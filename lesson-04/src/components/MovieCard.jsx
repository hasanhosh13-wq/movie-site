import "./MovieCard.css";

function MovieCard({
  title, year, duration, genre, rating,
  poster, available, isFavorite = false,
  onToggleFavorite
}) {
  return (
    <article className="movie-card" style={{ position: "relative" }}>

      <button
        type="button"
        onClick={onToggleFavorite}
        aria-label="מועדפים"
        aria-pressed={isFavorite}
        style={{
          position: "absolute",
          top: "12px",
          left: "12px",
          zIndex: 2,
          background: "white",
          border: "none",
          borderRadius: "50%",
          width: "36px",
          height: "36px",
          fontSize: "22px",
          color: isFavorite ? "red" : "#555",
          cursor: "pointer"
        }}
      >
        {isFavorite ? "♥" : "♡"}
      </button>

      <div className="movie-card__poster">
        <img src={poster} alt={title}
          style={{ width: "100%", display: "block" }}
        />
        {available && (
          <span className="movie-card__badge">
            זמין לצפייה
          </span>
        )}
      </div>

      <div className="movie-card__body">
        <h3 className="movie-card__title">{title}</h3>
        <p className="movie-card__meta">
          {year} · {duration} דק׳
        </p>
        <div className="movie-card__footer">
          <span className="movie-card__genre">{genre}</span>
          <span className="movie-card__rating">★ {rating}</span>
        </div>
      </div>
    </article>
  );
}

export default MovieCard;