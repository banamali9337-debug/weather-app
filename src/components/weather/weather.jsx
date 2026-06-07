import "./weather.css";

function Weather() {
  return (
    <div className="weather-card">
      <h1>🌤 Weather Report</h1>

      <div className="icon">
        ☀️
      </div>

      <h2>Kolkata</h2>

      <h3>32°C</h3>

      <p>Sunny</p>
    </div>
  );
}

export default Weather;