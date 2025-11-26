import React, { useState } from "react";
import "./App.css";

function WeatherCard({ data }) {
  const getWeatherIcon = (main) => {
    const icons = {
      Clear: "☀️",
      Clouds: "☁️",
      Rain: "🌧️",
      Snow: "❄️",
      Thunderstorm: "⛈️",
      Drizzle: "🌦️",
      Mist: "🌫️",
      Fog: "🌫️"
    };
    return icons[main] || "🌤️";
  };

  return (
    <div className="weather-card">
      <div className="blur-circle blur-circle-1"></div>
      <div className="blur-circle blur-circle-2"></div>
      
      <div className="card-content">
        <div className="location">
          <span className="location-icon">📍</span>
          <h2>{data.name}</h2>
        </div>
        
        <div className="temperature-section">
          <div className="temp-info">
            <div className="temperature">{Math.round(data.main.temp)}°C</div>
            <div className="weather-description">
              <span className="weather-icon-large">{getWeatherIcon(data.weather[0].main)}</span>
              <span>{data.weather[0].description}</span>
            </div>
          </div>
          <div className="weather-icon-bg">{getWeatherIcon(data.weather[0].main)}</div>
        </div>

        <div className="weather-details">
          <div className="detail-box">
            <div className="detail-label">
              <span className="detail-icon">💧</span>
              <span>Humidity</span>
            </div>
            <div className="detail-value">{data.main.humidity}%</div>
          </div>

          <div className="detail-box">
            <div className="detail-label">
              <span className="detail-icon">💨</span>
              <span>Wind Speed</span>
            </div>
            <div className="detail-value">{data.wind.speed} m/s</div>
          </div>

          <div className="detail-box">
            <div className="detail-label">
              <span className="detail-icon">🌡️</span>
              <span>Pressure</span>
            </div>
            <div className="detail-value">{data.main.pressure} hPa</div>
          </div>

          <div className="detail-box">
            <div className="detail-label">
              <span className="detail-icon">🌤️</span>
              <span>Feels Like</span>
            </div>
            <div className="detail-value">{Math.round(data.main.feels_like)}°C</div>
          </div>
        </div>
      </div>
    </div>
  );
}

function App() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const fetchWeather = async () => {
    if (!city.trim()) return;
    setLoading(true);
    setError("");
    try {
      const response = await fetch(`http://localhost:8080/api/weather?city=${city}`);
      if (!response.ok) throw new Error("City not found");
      const data = await response.json();
      setWeather(data);
    } catch (err) {
      setError("Could not fetch weather data. Please check the city name and try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter") {
      fetchWeather();
    }
  };

  return (
    <div className="app-container">
      <div className="content-wrapper">
        <div className="header">
          <h1 className="app-title">
            <span className="title-icon">🌤️</span>
            Weather Forecast
          </h1>
          <p className="app-subtitle">Get real-time weather information for any city</p>
        </div>

        <div className="search-container">
          <div className="search-box">
            <span className="search-icon">🔍</span>
            <input
              type="text"
              placeholder="Enter city name (e.g., London, Tokyo, New York)..."
              value={city}
              onChange={(e) => setCity(e.target.value)}
              onKeyPress={handleKeyPress}
              className="search-input"
            />
            <button
              onClick={fetchWeather}
              disabled={loading}
              className="search-button"
            >
              {loading ? (
                <>
                  <span className="loader"></span>
                  <span>Searching...</span>
                </>
              ) : (
                <>
                  <span>🔍</span>
                  <span>Search</span>
                </>
              )}
            </button>
          </div>
        </div>

        {error && (
          <div className="error-message">
            {error}
          </div>
        )}

        {weather && <WeatherCard data={weather} />}

        {!weather && !loading && !error && (
          <div className="empty-state">
            <span className="empty-icon">☁️</span>
            <p>Search for a city to see the weather forecast</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;