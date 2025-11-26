import React from "react";
import "./WeatherCard.css";

function WeatherCard({ data }) {
  return (
    <div className="card">
      <h2>{data.name}</h2>
      <h3>{data.weather[0].main}</h3>
      <p>{data.weather[0].description}</p>

      <div className="temp">{Math.round(data.main.temp)}°C</div>

      <div className="details">
        <p>Humidity: {data.main.humidity}%</p>
        <p>Pressure: {data.main.pressure} hPa</p>
        <p>Wind: {data.wind.speed} m/s</p>
      </div>
    </div>
  );
}

export default WeatherCard;
