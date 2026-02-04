import { useState } from "react";
import SearchBox from "./SearchBox";
import WeatherInfo from "./WeatherInfo";
import LiveDateTime from "./LiveDateTime";

const API_KEY ="f2c857036bd311bb1b07e26a5ff3a76b";

function Weather() {
  const [weather, setWeather] = useState(null);
  const [error, setError] = useState("");

  const fetchWeather = async (city) => {
    try {
      const res = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`
      );
      const data = await res.json();

      if (data.cod !== 200) {
        setError("City not found 😢");
        setWeather(null);
      } else {
        setWeather(data);
        setError("");
      }
    } catch (err) {
      setError("Something went wrong");
    }
  };

  return (
    <div className="weather-card">
      <h1>🌦️ Weather App</h1>
      <LiveDateTime />

      <SearchBox onSearch={fetchWeather} />

      {error && <p className="error">{error}</p>}

      {weather && <WeatherInfo data={weather} />}
    </div>
  );
}



export default Weather;
