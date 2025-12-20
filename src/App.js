import './index.css';
import CityComponent from './components/CityComponent.jsx';
import WeatherComponent from './components/WeatherComponent.jsx';
import { useState } from 'react';

function App() {
  const [weather, setWeather] = useState(null);
  const [city, setCity] = useState('');

  const fetchWeather = async (event) => {
    event.preventDefault();
    if (!city.trim()) return;

    try {
      const response = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=fe4feefa8543e06d4f3c66d92c61b69c`
      );

      if (!response.ok) {
        throw new Error('City not found');
      }

      const data = await response.json();
      setWeather(data);
    } catch (error) {
      console.error('Ошибка при получении погоды:', error);
      setWeather(null);
    }
  };

  return (
    <div className="Container">
      <span className="AppLabel">React Weather App</span>
      {city && weather ? (
        <WeatherComponent weather={weather} />
      ) : (
        <CityComponent fetchWeather={fetchWeather} setCity={setCity} city={city} />
      )}
    </div>
  );
}

export default App;