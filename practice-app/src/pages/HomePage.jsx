import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';

const SECTIONS = [
  { path: '/core-basics', title: '1. Core Basics & Navigation (Q1–Q15)', desc: 'Locators, filters, inputs, images, mouse events, testId.' },
  { path: '/forms-gestures', title: '2. Form Inputs & Gestures (Q16–Q30)', desc: 'Checkboxes, radios, selects, searchable dropdown, drag & drop, uploads, hotkeys, dates.' },
  { path: '/alerts-frames', title: '3. Alerts, Popups & Iframes (Q31–Q42)', desc: 'JS dialogs, popups, tabs, single & nested iframes, modals.' },
  { path: '/waits-sync', title: '4. Waits & Synchronization (Q43–Q55)', desc: 'Auto-waiting, timeouts, states, polling, networkidle, console errors.' },
  { path: '/network-api', title: '5. Network, Mocking & APIs (Q56–Q70)', desc: 'DB-backed CRUD, route mocking, error banners, downloads.' },
  { path: '/auth-state', title: '6. Auth, State & Storage (Q71–Q80)', desc: 'Login/logout, cookies, localStorage, sessionStorage, multi-user chat.' },
  { path: '/advanced-visual', title: '7. Advanced & Visual (Q81–Q90)', desc: 'Geolocation, dark mode, timezone/locale, visual regression, infinite scroll.' },
];

export default function HomePage() {
  useEffect(() => {
    document.title = 'Playwright Practice Lab';
  }, []);

  return (
    <div id="home-page" data-testid="home-page">
      <h1 id="home-heading" data-testid="home-heading">🎭 Playwright Practice Lab</h1>
      <p id="home-subtitle" data-testid="home-subtitle">Full-stack React + Express + JSON DB practice environment covering all 100+ Playwright questions.</p>
      <div id="sections-grid" className="grid" data-testid="sections-grid">
        {SECTIONS.map((s) => {
          const slug = s.path.slice(1);
          return (
            <div key={s.path} id={`section-card-${slug}`} className="card" data-qa={`section-card-${slug}`} data-testid={`section-card-${slug}`}>
              <h3 id={`section-title-${slug}`} data-testid={`section-title-${slug}`}>{s.title}</h3>
              <p id={`section-desc-${slug}`} data-testid={`section-desc-${slug}`}>{s.desc}</p>
              <Link id={`section-link-${slug}`} name={`section-link-${slug}`} to={s.path} aria-label={`Open ${s.title}`} data-testid={`section-link-${slug}`}>
                <button id={`section-btn-${slug}`} name={`section-btn-${slug}`} type="button" aria-label={`Open Module ${s.title}`} data-testid={`section-btn-${slug}`}>Open Module</button>
              </Link>
            </div>
          );
        })}
      </div>
    </div>
  );
}
