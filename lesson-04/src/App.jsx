import { useState } from "react";
import Header from "./components/Header.jsx";
import MovieList from "./components/MovieList.jsx";
import Footer from "./components/Footer.jsx";

function App() {
  const [page, setPage] = useState("movies");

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
            <MovieList />
          </>
        )}

        {page === "favorites" && (
          <h1>הרשימה שלי</h1>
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