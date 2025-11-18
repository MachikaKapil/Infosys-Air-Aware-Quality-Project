import './PresentAirQuality.css';

function PresentAirQuality() {
  const currentAQI = 181;
  const status = currentAQI > 150 ? 'Unhealthy' : 'Moderate';

  return (
    <div className="present-air-quality">
      <h3>Current AQI</h3>
      <p>AQI: <strong>{currentAQI}</strong></p>
      <p>Status: <span className={`status ${status.toLowerCase()}`}>{status}</span></p>
    </div>
  );
}

export default PresentAirQuality;

