import { Link } from "react-router-dom";
import { useContext } from "react";
import { ThemeContext } from "../context/ThemeContext";
import "../styles/App.css";

function Header() {
  const { toggleTheme } = useContext(ThemeContext);

  return (
    <header className="header">
      <Link to="/" className="header__brand">
        CountryPeek
      </Link>

      <nav className="header__nav">
        <Link to="/">Home</Link>
        <Link to="/favourites">Favourites</Link>
      </nav>

      <button onClick={toggleTheme}>
        🌙 Toggle
      </button>
    </header>
  );
}

export default Header;