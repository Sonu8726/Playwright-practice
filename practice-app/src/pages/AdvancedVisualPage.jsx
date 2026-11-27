import React, { useState } from 'react';

export default function AdvancedVisualPage() {
  const [coords, setCoords] = useState(null);
  const [lazyCount, setLazyCount] = useState(10);

  const getLocation = () => {
    navigator.geolocation?.getCurrentPosition(
      (pos) => setCoords({ lat: pos.coords.latitude, lng: pos.coords.longitude }),
      () => setCoords({ error: 'Permission denied' })
    );
  };

  return (
    <div>
      <h2>7. Advanced Scenarios & Visual Testing (Q81–Q90)</h2>

      <div className="card" data-qa="visual-card">
        <h3>Q82–Q88: Geolocation, Locale, Timezone & Visual Masking</h3>
        <button type="button" onClick={getLocation}>Get Geolocation</button>
        {coords && (
          <p data-qa="geo-result">
            {coords.error ? coords.error : `Lat: ${coords.lat}, Lng: ${coords.lng}`}
          </p>
        )}
        <p data-qa="locale-info">
          Locale: {navigator.language} | Timezone: {Intl.DateTimeFormat().resolvedOptions().timeZone}
        </p>
        <p data-qa="dynamic-timestamp">Timestamp: {new Date().toISOString()}</p>
      </div>

      <div id="card-lazy-loaded-infinite-list" name="card-lazy-loaded-infinite-list" aria-label="Lazy Loaded / Infinite List" data-testid="card-lazy-loaded-infinite-list" className="card">
        <h3>Q89: Lazy Loaded / Infinite List</h3>
        <ul data-qa="lazy-list">
          {Array.from({ length: lazyCount }, (_, i) => (
            <li key={i}>Lazy Item #{i + 1}</li>
          ))}
        </ul>
        <button type="button" onClick={() => setLazyCount((c) => c + 10)}>Load More</button>
      </div>
    </div>
  );
}
