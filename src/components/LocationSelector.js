import './LocationSelector.css';

function LocationSelector({ onSelect }) {
  const locations = ['Hyderabad', 'Warangal', 'Delhi', 'Mumbai'];

  return (
    <div className="location-selector">
      <h3>Select Location</h3>
      <select onChange={(e) => onSelect(e.target.value)}>
        {locations.map((loc) => (
          <option key={loc} value={loc}>{loc}</option>
        ))}
      </select>
    </div>
  );
}

export default LocationSelector;

