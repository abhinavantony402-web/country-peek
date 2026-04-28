import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";

function CountryPage() {
  const { name } = useParams();
  const [country, setCountry] = useState(null);

  useEffect(() => {
    fetch(`https://restcountries.com/v3.1/alpha/${name}`)
      .then((res) => res.json())
      .then((data) => setCountry(data[0]));
  }, [name]);

  if (!country) return <p>Loading...</p>;

  return (
    <div style={{ padding: "2rem" }}>
      <img src={country.flags.svg} width="200" />

      <h1>{country.name.common}</h1>

      <p><b>Population:</b> {country.population.toLocaleString()}</p>
      <p><b>Region:</b> {country.region}</p>
      <p><b>Capital:</b> {country.capital?.[0]}</p>
      <p><b>Subregion:</b> {country.subregion}</p>
    </div>
  );
}

export default CountryPage;