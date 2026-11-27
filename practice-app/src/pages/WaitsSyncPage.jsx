import React, { useState } from 'react';

export default function WaitsSyncPage() {
  const [delayedVisible, setDelayedVisible] = useState(false);
  const [delayedClicked, setDelayedClicked] = useState(false);
  const [attached, setAttached] = useState(true);
  const [visible, setVisible] = useState(true);
  const [slowData, setSlowData] = useState('');
  const [items] = useState(['Alpha', 'Beta', 'Gamma']);

  const triggerDelayedButton = () => {
    setDelayedVisible(false);
    setDelayedClicked(false);
    setTimeout(() => setDelayedVisible(true), 2000);
  };

  const fetchSlow = async () => {
    setSlowData('Loading...');
    const res = await fetch('/api/slow?delay=600');
    const data = await res.json();
    setSlowData(data.message);
  };

  return (
    <div>
      <h2>4. Waits, Assertions & Synchronization (Q43–Q55)</h2>

      <div id="card-auto-waiting-timeouts-element-states" name="card-auto-waiting-timeouts-element-states" aria-label="Auto-waiting, Timeouts & Element States" data-testid="card-auto-waiting-timeouts-element-states" className="card">
        <h3>Q43–Q46: Auto-waiting, Timeouts & Element States</h3>
        <button type="button" onClick={triggerDelayedButton}>Spawn Delayed Button (2s)</button>{' '}
        {delayedVisible && (
          <button type="button" onClick={() => setDelayedClicked(true)}>Delayed Action</button>
        )}
        {delayedClicked && <span data-qa="delayed-clicked"> Clicked!</span>}

        <div style={{ marginTop: '0.75rem' }}>
          <button type="button" onClick={() => setAttached((a) => !a)}>Toggle Attach</button>{' '}
          <button type="button" onClick={() => setVisible((v) => !v)}>Toggle Visibility</button>{' '}
          {attached && (
            <span data-qa="state-target" style={{ display: visible ? 'inline' : 'none' }}>
              State Target
            </span>
          )}
        </div>
      </div>

      <div id="card-attributes-classes-styles-text-count-editability" name="card-attributes-classes-styles-text-count-editability" aria-label="Attributes, Classes, Styles, Text, Count & Editability" data-testid="card-attributes-classes-styles-text-count-editability" className="card">
        <h3>Q47–Q50: Attributes, Classes, Styles, Text, Count & Editability</h3>
        <div
          data-qa="styled-box"
          className="badge highlight"
          data-status="active"
          style={{ color: 'rgb(37, 99, 235)', fontWeight: 600 }}
        >
          Exact and Substring Text
        </div>
        <ul data-qa="item-list">
          {items.map((item) => <li key={item}>{item}</li>)}
        </ul>
        <div style={{ display: 'flex', gap: '0.5rem' }}>
          <button type="button" disabled>Disabled Button</button>
          <button type="button">Enabled Button</button>
          <input aria-label="Editable Input" defaultValue="Can edit" />
          <input aria-label="Readonly Input" defaultValue="Read only" readOnly />
        </div>
      </div>

      <div id="card-network-response-console-error" name="card-network-response-console-error" aria-label="Network Response & Console Error" data-testid="card-network-response-console-error" className="card">
        <h3>Q53–Q55: Network Response & Console Error</h3>
        <button type="button" onClick={fetchSlow}>Fetch Slow API</button>{' '}
        {slowData && <span data-qa="slow-result">{slowData}</span>}
        <button
          type="button"
          className="danger"
          style={{ marginLeft: '0.5rem' }}
          onClick={() => console.error('Intentional test console error')}
        >
          Log Console Error
        </button>
      </div>
    </div>
  );
}
