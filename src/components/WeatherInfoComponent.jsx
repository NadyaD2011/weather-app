function WeatherInfoComponent({ name, value, icon}) {
  return (
    <div className="InfoContainer">
      <img className="InfoIcon" src={icon} alt={name} />
      <span className="InfoLabel">{value}</span>
      <span>{name}</span>
    </div>
  );
}

export default WeatherInfoComponent;