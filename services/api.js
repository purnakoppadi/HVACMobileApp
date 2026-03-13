const API_URL =
  'https://script.google.com/macros/s/AKfycbz2CwDr3IjMK5we3rwdolawt-63SToBsVY0tqvev_svoXOVzqMNWzI1MTnyeiQV7UcG/exec';

export async function fetchSensorData() {
  const response = await fetch(API_URL);
  const data = await response.json();

  const voltage = parseFloat(data.voltage || 0);
  const current = parseFloat(data.current || 0);
  const temperature = parseFloat(data.temperature || 0);
  const humidity = parseFloat(data.humidity || 0);
  const energy = parseFloat(data.energy_kwh || data.energy || 0);
  const occupancyRaw = data.occupancy;
  const occupancy =
    parseInt(occupancyRaw, 10) === 1 ||
    /^(present|occupied|detected|on|true|yes)$/i.test(
      String(occupancyRaw || '').trim()
    )
      ? 1
      : 0;
  const date = formatDate(data.date);
  const time = formatTime(data.time);

  // Carbon footprint: India grid emission factor ~0.82 kg CO₂ per kWh
  const EMISSION_FACTOR = 0.82;
  const carbonFootprint = energy * EMISSION_FACTOR;

  return { voltage, current, temperature, humidity, energy, occupancy, date, time, carbonFootprint };
}

function formatDate(dateValue) {
  if (!dateValue) return '--';
  if (typeof dateValue === 'string' && dateValue.includes('-') && !dateValue.includes('T')) {
    return dateValue;
  }
  const d = new Date(dateValue);
  if (isNaN(d.getTime())) return '--';
  const day = String(d.getDate()).padStart(2, '0');
  const month = String(d.getMonth() + 1).padStart(2, '0');
  const year = String(d.getFullYear()).slice(-2);
  return `${day}-${month}-${year}`;
}

function formatTime(timeValue) {
  if (!timeValue) return '--';
  if (typeof timeValue === 'string' && /^\d{2}:\d{2}:\d{2}$/.test(timeValue)) {
    return timeValue;
  }
  const t = new Date(timeValue);
  if (isNaN(t.getTime())) return '--';
  const h = String(t.getHours()).padStart(2, '0');
  const m = String(t.getMinutes()).padStart(2, '0');
  const s = String(t.getSeconds()).padStart(2, '0');
  return `${h}:${m}:${s}`;
}
