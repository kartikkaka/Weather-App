function WeatherInfo({ data }) {
  return (
    <div className="result">
      <h2>{data.name}</h2>

      <img
        src={`https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`}
        alt="weather-icon"
      />

      <h1>{Math.round(data.main.temp)}°C</h1>
      <p>{data.weather[0].main}</p>

      <div className="extra">
        <p>💧 Humidity: {data.main.humidity}%</p>
        <p>🌬️ Wind: {data.wind.speed} km/h</p>
      </div>
    </div>
  );
}

export default WeatherInfo;
