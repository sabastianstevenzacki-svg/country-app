import { useEffect, useState } from "react";

function App() {
  const [countries, setCountries] = useState([]);

  useEffect(() => {
    fetch("https://restcountries.com/v3.1/all?fields=name,cca3")
      .then((res) => res.json())
      .then((data) => {
        setCountries(data);
      });
  }, []);

  return (
  <div style={{ padding: "20px", fontFamily: "Arial" }}>
    <h1>Daftar Negara Dunia</h1>

    <ul style={{ lineHeight: "1.8" }}>
      {countries.map((country) => (
        <li key={country.cca3}>
          {country.name.common}
        </li>
      ))}
    </ul>
  </div>
);

}

export default App;
