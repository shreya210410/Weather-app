import React, { useState } from "react";

export default function WeatherCard() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);

  const fetchWeather = async () => {
    if (!city) return;

    const apiKey = "1b13939f8260caaf09e9229e9fbf7b4c"; // 🔑 Replace with your OpenWeatherMap API key
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

    try {
      const response = await fetch(url);
      const data = await response.json();
      if (data.cod === 200) {
        setWeather(data);
      } else {
        alert(data.message);
      }
    } catch (error) {
      console.error("Error fetching weather:", error);
    }
  };

  const getBackground = (main) => {
    switch (main) {
      case "Clear": return "url('/clear.jpg')";
      case "Clouds": return "url('/clouds.jpg')";
      case "Rain": return "url('/rain.jpg')";
      case "Snow": return "url('/snow.jpg')";
      case "Thunderstorm": return "url('/storm.jpg')";
      default: return "url('/default.jpg')";
    }
  };

  const getLocalTime = (timezone) => {
    const utc = new Date().getTime() + new Date().getTimezoneOffset() * 60000;
    const localTime = new Date(utc + timezone * 1000);
    return localTime.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
  };

  return (
    <div className="weather-app">
      <h1>🌍 Weather App</h1>
      <div className="search">
        <input
          type="text"
          placeholder="Enter city..."
          value={city}
          onChange={(e) => setCity(e.target.value)}
        />
        <button onClick={fetchWeather}>Get Weather</button>
      </div>
      

      {weather && (
        <div
          className="weather-card"
          style={{
            backgroundImage: getBackground(weather.weather[0].main),
          }}
        >
          <h2>
            {weather.name}, {weather.sys.country}
          </h2>
          <p>⏰ Local Time: {getLocalTime(weather.timezone)}</p>
          <h3>🌡 {weather.main.temp}°C</h3>
          <p>{weather.weather[0].description}</p>
          <img
            src={`https://openweathermap.org/img/wn/${weather.weather[0].icon}@2x.png`}
            alt="weather-icon"
          />
        </div>
        
      )}
    </div>
    
  );
}
