import { Link } from "react-router-dom";
import { useState, useEffect } from "react";

function CountryCard({ country }) {
  const { name, flags, population, region, capital, cca3 } = country;

  const [isFav, setIsFav] = useState(false);

  // check if already in favourites
  useEffect(() => {
    const saved =
      JSON.parse(localStorage.getItem("favourites")) || [];

    const exists = saved.find((c) => c.cca3 === cca3);
    setIsFav(!!exists);
  }, [cca3]);

  const toggleFavourite = (e) => {
    e.preventDefault();

    const saved =
      JSON.parse(localStorage.getItem("favourites")) || [];

    if (isFav) {
      const updated = saved.filter((c) => c.cca3 !== cca3);
      localStorage.setItem("favourites", JSON.stringify(updated));
      setIsFav(false);
    } else {
      const updated = [...saved, country];
      localStorage.setItem("favourites", JSON.stringify(updated));
      setIsFav(true);
    }
  };

  return (
    <Link to={`/country/${cca3}`} className="card">
      <img src={flags.svg} alt={name.common} />

      <div>
        <h3>{name.common}</h3>
        <p>Population: {population.toLocaleString()}</p>
        <p>Region: {region}</p>
        <p>Capital: {capital?.[0] ?? "N/A"}</p>

        <button onClick={toggleFavourite}>
          {isFav ? "❌ Remove" : "⭐ Add"}
        </button>
      </div>
    </Link>
  );
}

export default CountryCard;