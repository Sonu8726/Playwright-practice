import React, { useEffect, useState } from 'react';

export default function CoreBasicsPage() {
  const [labelInput, setLabelInput] = useState('');
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [typeDemo, setTypeDemo] = useState('');
  const [clearDemo, setClearDemo] = useState('Initial text to clear');
  const [mouseLog, setMouseLog] = useState('None');
  const [selectedCard, setSelectedCard] = useState('');

  useEffect(() => {
    document.title = 'Core Basics - Playwright Practice Lab';
  }, []);

  return (
    <div>
      <h2>1. Core Basics & Navigation (Q1–Q15)</h2>

      <div id="card-role-label-placeholder-text-locators" name="card-role-label-placeholder-text-locators" aria-label="Role, Label, Placeholder & Text Locators" data-testid="card-role-label-placeholder-text-locators" className="card">
        <h3>Q5–Q8: Role, Label, Placeholder & Text Locators</h3>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem', maxWidth: 360 }}>
          <label htmlFor="full-name">Full Name</label>
          <input
            id="full-name"
            name="fullName"
            aria-label="Full Name"
            data-testid="full-name-input"
            value={labelInput}
            onChange={(e) => setLabelInput(e.target.value)}
          />
          <input
            id="core-username"
            name="username"
            aria-label="Username"
            data-testid="core-username-input"
            placeholder="Enter username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />
          <input
            id="core-password"
            name="password"
            aria-label="Password"
            data-testid="core-password-input"
            type="password"
            placeholder="Enter password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          <button id="core-submit-btn" name="submit" type="button" aria-label="Submit" data-testid="core-submit-btn" onClick={() => setSubmitted(true)}>Submit</button>
          {submitted && <p id="submit-status" data-qa="submit-status" data-testid="submit-status">Submitted: {labelInput || username}</p>}
        </div>
        <p>Exact Match Target</p>
        <p>This is a partial matching text example.</p>
      </div>

      <div id="card-images-getbyalttext-custom-testid-data-qa" name="card-images-getbyalttext-custom-testid-data-qa" aria-label="Images (getByAltText) & Custom TestId (data-qa)" data-testid="card-images-getbyalttext-custom-testid-data-qa" className="card">
        <h3>Q9–Q10: Images (getByAltText) & Custom TestId (data-qa)</h3>
        <img
          src="data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='120' height='60'><rect width='120' height='60' fill='%232563eb'/><text x='15' y='35' fill='white' font-size='14'>Playwright</text></svg>"
          alt="Playwright Logo"
          width={120}
          height={60}
        />
        <div data-qa="custom-testid-box" style={{ marginTop: '0.5rem' }}>
          Custom data-qa element
        </div>
      </div>

      <div id="card-chained-locators-filters" name="card-chained-locators-filters" aria-label="Chained Locators & Filters" data-testid="card-chained-locators-filters" className="card">
        <h3>Q11–Q12: Chained Locators & Filters</h3>
        <table>
          <thead>
            <tr><th>Name</th><th>Role</th><th>Status</th></tr>
          </thead>
          <tbody>
            <tr><td>Alice</td><td>Admin</td><td>Active</td></tr>
            <tr><td>Bob</td><td>Editor</td><td>Pending</td></tr>
            <tr><td>Charlie</td><td>Viewer</td><td>Inactive</td></tr>
          </tbody>
        </table>
        <div className="grid" style={{ marginTop: '1rem' }}>
          <div className="card" data-qa="product-card">
            <h4>Starter Plan</h4>
            <button type="button" onClick={() => setSelectedCard('Starter')}>Select Starter</button>
          </div>
          <div className="card" data-qa="product-card">
            <h4>Pro Plan</h4>
            <button type="button" onClick={() => setSelectedCard('Pro')}>Select Pro</button>
          </div>
        </div>
        {selectedCard && <p data-qa="selected-card">Selected: {selectedCard}</p>}
      </div>

      <div id="card-fill-vs-presssequentially-clear-mouse-events" name="card-fill-vs-presssequentially-clear-mouse-events" aria-label="Fill vs PressSequentially, Clear & Mouse Events" data-testid="card-fill-vs-presssequentially-clear-mouse-events" className="card">
        <h3>Q13–Q15: Fill vs PressSequentially, Clear & Mouse Events</h3>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem', maxWidth: 360 }}>
          <input
            aria-label="Typing Demo"
            value={typeDemo}
            onChange={(e) => setTypeDemo(e.target.value)}
          />
          <input
            aria-label="Clearable Input"
            value={clearDemo}
            onChange={(e) => setClearDemo(e.target.value)}
          />
          <div style={{ display: 'flex', gap: '0.5rem' }}>
            <button
              type="button"
              onDoubleClick={() => setMouseLog('double-click')}
              onContextMenu={(e) => { e.preventDefault(); setMouseLog('right-click'); }}
              onAuxClick={(e) => { if (e.button === 1) setMouseLog('middle-click'); }}
            >
              Mouse Target
            </button>
            <span data-qa="mouse-log">Last action: {mouseLog}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
