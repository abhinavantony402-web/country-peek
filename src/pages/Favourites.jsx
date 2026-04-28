import { useEffect, useState } from "react";

function Favourites() {
  const [favourites, setFavourites] = useState([]);

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("favourites")) || [];
    setFavourites(saved);
  }, []);

  const removeFromFavourites = (code) => {
    const updated = favourites.filter((c) => c.cca3 !== code);
    setFavourites(updated);
    localStorage.setItem("favourites", JSON.stringify(updated));
  };

  if (favourites.length === 0) {
    return <p style={{ padding: "2rem" }}>No favourites yet.</p>;
  }

  return (
    <div style={{ padding: "2rem" }}>
      <h2>Favourites</h2>

      {favourites.map((c) => (
        <div key={c.cca3} style={{ marginBottom: "10px" }}>
          <p>{c.name.common}</p>

          <button onClick={() => removeFromFavourites(c.cca3)}>
            ❌ Remove
          </button>
        </div>
      ))}
    </div>
  );
}

export default Favourites;