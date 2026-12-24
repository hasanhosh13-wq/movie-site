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
  // סינון סרטים
  const [genre, setGenre] = useState("All");

  const filteredMovies = movies.filter(
    movie => genre === "All" || movie.genre === genre
  );

  return (
    <section className="movie-list">
      <h2 className="movie-list__title">כל הסרטים</h2>

      <select
        value={genre}
        onChange={e => setGenre(e.target.value)}
      >
        <option value="All">כל הסרטים</option>
        <option value="Sci-Fi">Sci-Fi</option>
        <option value="Animation">Animation</option>
        <option value="Thriller">Thriller</option>
        <option value="Action">Action</option>
      </select>

      <div className="movie-list__grid">
        {filteredMovies.map(movie => (
          <MovieCard key={movie.title} {...movie} />
        ))}
      </div>
    </section>
  );
}

export default MovieList;