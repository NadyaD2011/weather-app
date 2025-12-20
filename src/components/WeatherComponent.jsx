import WeatherInfoComponent from './WeatherInfoComponent.jsx';
import { WeatherIcons, WeatherInfoIcons } from '../Constants.js';

function WeatherComponent({ weather }) {
  const isDay = (weather?.weather[0].icon).includes('d');

  const getTime = (timeStamp) => {
    return `${new Date(timeStamp*1000).getHours()} : ${new Date(timeStamp*1000).getMinutes()}`
  };

  return (
    <>
      <div className="WeatherContainer">
        <span className="Condition">
          <span>{`${Math.floor(weather?.main?.temp - 273)}°C`}</span>
          {` | ${weather?.weather[0]?.description}`}
        </span>
        <img
          className="WeatherIcon"
          src={WeatherIcons?.[weather?.weather[0]?.icon] || ''}
          alt="Weather icon"
        />
      </div>

      <span className={"Location"}>
        {`${weather?.name}, ${weather?.sys?.country}`}
      </span>
      <span className={"WeatherInfoLabel"}>Weather Info</span>

      <div className={"WeatherInfoContainer"}>
        <WeatherInfoComponent
          name={isDay ? "sunset" : "sunrise"}
          value={`${getTime(weather?.sys[isDay ? "sunset" : "sunrise"])}`}
          icon={WeatherInfoIcons.sunset}
        />
        <WeatherInfoComponent
          name={'humidity'}
          value={weather?.main?.humidity}
          icon={WeatherInfoIcons.humidity}
        />
        <WeatherInfoComponent
          name={'wind'}
          value={weather?.wind?.speed}
          icon={WeatherInfoIcons.wind}
        />
        <WeatherInfoComponent
          name={'pressure'}
          value={weather?.main?.pressure}
          icon={WeatherInfoIcons.pressure}
        />
      </div>
    </>
  );
}

export default WeatherComponent;