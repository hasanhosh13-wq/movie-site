import "./Header.css";

function Header({ page, setPage }) {
  return (
    <header className="header">
      <div className="header__inner container">
        <a className="header__logo" href="/">
          <span className="header__logo-mark">▶</span>
          CinemaClub
        </a>

        <nav className="header__nav">
          <a
            href="#movies"
            className={`header__link ${page === "movies" ? "header__link--active" : ""}`}
            onClick={() => setPage("movies")}
          >
            סרטים
          </a>

          <a
            href="#favorites"
            className={`header__link ${page === "favorites" ? "header__link--active" : ""}`}
            onClick={() => setPage("favorites")}
          >
            הרשימה שלי
          </a>

          <a
            href="#about"
            className={`header__link ${page === "about" ? "header__link--active" : ""}`}
            onClick={() => setPage("about")}
          >
            אודות
          </a>
        </nav>
      </div>
    </header>
  );
}

export default Header;