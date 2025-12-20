import cloudyNight from "./assets/icons/cloudy-night.svg";
import cloudy from "./assets/icons/cloudy.svg";
import perfectDay from "./assets/icons/perfect-day.svg";
import rain from "./assets/icons/rain.svg";
import rainNight from "./assets/icons/rain-night.svg";
import storm from "./assets/icons/storm.svg";
import sunset from "./assets/icons/temp.svg";
import sunrise from "./assets/icons/humidity.svg";
import humidity from "./assets/icons/humidity.svg";
import wind from "./assets/icons/wind.svg";
import pressure from "./assets/icons/pressure.svg";

export const WeatherIcons= {
    "01d": perfectDay,
    "01n": cloudyNight,
    "02d": perfectDay,
    "02n": cloudyNight,
    "03d": cloudy,
    "03n": cloudy,
    "04d": perfectDay,
    "04n": cloudyNight,
    "09d": rain,
    "09n": rainNight,
    "10d": rain,
    "10n": rainNight,
    "11d": storm,
    "11n": storm,
};

export const WeatherInfoIcons= {
    sunset: sunset,
    sunrise: sunrise,
    humidity: humidity,
    wind: wind,
    pressure: pressure,
};