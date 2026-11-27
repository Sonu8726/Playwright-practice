import React, { useRef, useState } from 'react';

export default function AlertsFramesPage() {
  const [dialogResult, setDialogResult] = useState('');
  const [iframeSrc, setIframeSrc] = useState(
    'data:text/html,<html><body><h4 id="frame-heading">Single Iframe Content</h4><button onclick="document.getElementById(\'frame-heading\').textContent=\'Iframe Clicked\'">Click Inside</button></body></html>'
  );
  const [showNewsletter, setShowNewsletter] = useState(true);
  const [bgClicks, setBgClicks] = useState(0);
  const modalRef = useRef(null);

  return (
    <div>
      <h2>3. Alerts, Popups, Windows & Iframes (Q31–Q42)</h2>

      {showNewsletter && (
        <div className="card" data-qa="newsletter-modal" style={{ borderColor: 'var(--primary)' }}>
          <strong>Newsletter Offer!</strong> Subscribe for updates.{' '}
          <button type="button" onClick={() => setShowNewsletter(false)}>Dismiss Newsletter</button>
        </div>
      )}

      <div id="card-js-dialogs-alert-confirm-prompt" name="card-js-dialogs-alert-confirm-prompt" aria-label="JS Dialogs (alert, confirm, prompt)" data-testid="card-js-dialogs-alert-confirm-prompt" className="card">
        <h3>Q31–Q33: JS Dialogs (alert, confirm, prompt)</h3>
        <div style={{ display: 'flex', gap: '0.5rem' }}>
          <button id="trigger-alert-btn" name="trigger-alert" type="button" aria-label="Trigger Alert" data-testid="trigger-alert-btn" onClick={() => { window.alert('Hello Alert!'); setDialogResult('Alert closed'); }}>
            Trigger Alert
          </button>
          <button id="trigger-confirm-btn" name="trigger-confirm" type="button" aria-label="Trigger Confirm" data-testid="trigger-confirm-btn" onClick={() => setDialogResult(window.confirm('Are you sure?') ? 'Confirmed' : 'Dismissed')}>
            Trigger Confirm
          </button>
          <button id="trigger-prompt-btn" name="trigger-prompt" type="button" aria-label="Trigger Prompt" data-testid="trigger-prompt-btn" onClick={() => setDialogResult(`Prompt: ${window.prompt('Enter your name:') ?? 'Cancelled'}`)}>
            Trigger Prompt
          </button>
        </div>
        {dialogResult && <p id="dialog-result" data-qa="dialog-result" data-testid="dialog-result">{dialogResult}</p>}
      </div>

      <div id="card-popups-new-tabs" name="card-popups-new-tabs" aria-label="Popups & New Tabs" data-testid="card-popups-new-tabs" className="card">
        <h3>Q34–Q35 & Q41: Popups & New Tabs</h3>
        <div style={{ display: 'flex', gap: '0.5rem' }}>
          <a href="/core-basics" target="_blank" rel="noreferrer">
            <button type="button">Open Popup Link</button>
          </a>
          <button type="button" onClick={() => window.open('/waits-sync', '_blank')}>
            Window Open Tab
          </button>
        </div>
      </div>

      <div id="card-single-navigating-nested-iframes" name="card-single-navigating-nested-iframes" aria-label="Single, Navigating & Nested Iframes" data-testid="card-single-navigating-nested-iframes" className="card">
        <h3>Q36–Q38 & Q42: Single, Navigating & Nested Iframes</h3>
        <button
          type="button"
          onClick={() => setIframeSrc('data:text/html,<html><body><h4 id="frame-heading">Navigated Iframe</h4></body></html>')}
          style={{ marginBottom: '0.5rem' }}
        >
          Navigate Iframe
        </button>
        <iframe title="single-iframe" src={iframeSrc} style={{ width: '100%', height: 100, border: '1px solid var(--border)' }} />

        <iframe
          title="outer-iframe"
          srcDoc="<html><body><p>Outer Frame</p><iframe title='inner-iframe' srcdoc='<html><body><button id=nested-btn>Nested Button</button></body></html>'></iframe></body></html>"
          style={{ width: '100%', height: 120, border: '1px solid var(--border)', marginTop: '0.5rem' }}
        />
      </div>

      <div id="card-native-dialog-modal-with-backdrop" name="card-native-dialog-modal-with-backdrop" aria-label="Native dialog Modal with Backdrop" data-testid="card-native-dialog-modal-with-backdrop" className="card">
        <h3>Q39: Native &lt;dialog&gt; Modal with Backdrop</h3>
        <button type="button" onClick={() => modalRef.current?.showModal()}>Open Modal</button>{' '}
        <button type="button" className="secondary" onClick={() => setBgClicks((c) => c + 1)}>
          Background Button ({bgClicks})
        </button>
        <dialog ref={modalRef}>
          <h4>Modal Title</h4>
          <p>Backdrop blocks background clicks.</p>
          <button type="button" onClick={() => modalRef.current?.close()}>Close Modal</button>
        </dialog>
      </div>
    </div>
  );
}
