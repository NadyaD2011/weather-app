import perfectDay from '../assets/icons/perfect-day.svg';

function CityComponent({ fetchWeather, setCity, city }) {
  return (
    <>
      <img className="WelcomeLogo" src={perfectDay} alt="Perfect day" />
      <span className="ChooseCityLabel">Find Weather of your city.</span>

      <form className="SearchBox" onSubmit={fetchWeather}>
        <input
          type="text"
          placeholder="City"
          value={city}
          onChange={(e) => setCity(e.target.value)}
        />
        <button type="submit">Search</button>
      </form>
    </>
  );
}

export default CityComponent;