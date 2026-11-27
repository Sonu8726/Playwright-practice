import React, { useEffect, useRef, useState } from 'react';

export default function ExtendedLabPage() {
  const shadowHostRef = useRef(null);
  const canvasRef = useRef(null);
  const [shadowClicked, setShadowClicked] = useState(false);
  const [secondsLeft, setSecondsLeft] = useState(10);
  const [timerRunning, setTimerRunning] = useState(false);
  const [isOnline, setIsOnline] = useState(navigator.onLine);
  const [canvasClicks, setCanvasClicks] = useState(0);
  const [workflowState, setWorkflowState] = useState('Draft');
  const [workflowError, setWorkflowError] = useState('');
  const [age, setAge] = useState('65');
  const [isMember, setIsMember] = useState(true);
  const [discountResult, setDiscountResult] = useState('');

  useEffect(() => {
    const host = shadowHostRef.current;
    if (host && !host.shadowRoot) {
      const shadow = host.attachShadow({ mode: 'open' });
      const btn = document.createElement('button');
      btn.textContent = 'Shadow Action';
      btn.onclick = () => setShadowClicked(true);
      shadow.appendChild(btn);
    }
  }, []);

  useEffect(() => {
    const onOnline = () => setIsOnline(true);
    const onOffline = () => setIsOnline(false);
    window.addEventListener('online', onOnline);
    window.addEventListener('offline', onOffline);
    return () => {
      window.removeEventListener('online', onOnline);
      window.removeEventListener('offline', onOffline);
    };
  }, []);

  useEffect(() => {
    if (!timerRunning || secondsLeft <= 0) return;
    const id = setTimeout(() => setSecondsLeft((s) => s - 1), 1000);
    return () => clearTimeout(id);
  }, [timerRunning, secondsLeft]);

  const transitionTo = async (to) => {
    setWorkflowError('');
    const res = await fetch('/api/workflow/transition', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ from: workflowState, to }),
    });
    const data = await res.json();
    if (res.ok) setWorkflowState(data.state);
    else setWorkflowError(data.error);
  };

  const checkDiscount = async (e) => {
    e.preventDefault();
    const res = await fetch('/api/discount', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ age: Number(age), isMember }),
    });
    const data = await res.json();
    setDiscountResult(res.ok ? `Discount: ${data.discount}%` : `Error: ${data.error}`);
  };

  return (
    <div>
      <h2>8. Extended Lab: Protocol, ISTQB &amp; DSA (Q101–Q140)</h2>

      <div id="card-open-shadow-dom" name="card-open-shadow-dom" aria-label="Open Shadow DOM" data-testid="card-open-shadow-dom" className="card">
        <h3>Q101: Open Shadow DOM</h3>
        <div ref={shadowHostRef} data-qa="shadow-host" />
        {shadowClicked && <p data-qa="shadow-status">Shadow Button Clicked!</p>}
      </div>

      <div id="card-clock-timer-offline-mode" name="card-clock-timer-offline-mode" aria-label="Clock Timer  Offline Mode" data-testid="card-clock-timer-offline-mode" className="card">
        <h3>Q103–Q104: Clock Timer &amp; Offline Mode</h3>
        <button type="button" onClick={() => { setSecondsLeft(10); setTimerRunning(true); }}>
          Start 10s Countdown
        </button>
        <span data-qa="countdown-val" style={{ marginLeft: '0.75rem' }}>
          {secondsLeft === 0 ? 'Expired!' : `${secondsLeft}s`}
        </span>
        <p data-qa="network-status">Network: {isOnline ? 'Online' : 'Offline'}</p>
      </div>

      <div id="card-canvas-interaction" name="card-canvas-interaction" aria-label="Canvas Interaction" data-testid="card-canvas-interaction" className="card">
        <h3>Q106: Canvas Interaction</h3>
        <canvas
          ref={canvasRef}
          width={200}
          height={60}
          data-qa="practice-canvas"
          style={{ border: '1px solid var(--border)', cursor: 'crosshair' }}
          onClick={() => setCanvasClicks((c) => c + 1)}
        />
        <span data-qa="canvas-clicks" style={{ marginLeft: '0.75rem' }}>Clicks: {canvasClicks}</span>
      </div>

      <div id="card-ep-bva-decision-table-state-transition" name="card-ep-bva-decision-table-state-transition" aria-label="EP / BVA / Decision Table  State Transition" data-testid="card-ep-bva-decision-table-state-transition" className="card">
        <h3>Q111–Q114: EP / BVA / Decision Table &amp; State Transition</h3>
        <form onSubmit={checkDiscount} style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
          <input aria-label="Customer Age" type="number" value={age} onChange={(e) => setAge(e.target.value)} style={{ width: 90 }} />
          <label><input type="checkbox" checked={isMember} onChange={(e) => setIsMember(e.target.checked)} /> Member</label>
          <button type="submit">Calculate Discount</button>
          {discountResult && <span data-qa="discount-result">{discountResult}</span>}
        </form>

        <div style={{ marginTop: '0.75rem', display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
          <strong data-qa="workflow-state">State: {workflowState}</strong>
          <button type="button" onClick={() => transitionTo('Submitted')}>Submit</button>
          <button type="button" onClick={() => transitionTo('Approved')}>Approve</button>
          <button type="button" className="danger" onClick={() => transitionTo('Rejected')}>Reject</button>
        </div>
        {workflowError && <p className="error-banner" data-qa="workflow-error">{workflowError}</p>}
      </div>
    </div>
  );
}
