import React, { useEffect, useState } from 'react';

export default function NetworkApiPage() {
  const [items, setItems] = useState([]);
  const [name, setName] = useState('');
  const [category, setCategory] = useState('Testing');
  const [price, setPrice] = useState('10');
  const [error, setError] = useState('');
  const [analyticsStatus, setAnalyticsStatus] = useState('');

  const loadItems = async () => {
    setError('');
    try {
      const res = await fetch('/api/items');
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      setItems(await res.json());
    } catch (err) {
      setError(`Failed to load items: ${err.message}`);
    }
  };

  useEffect(() => {
    loadItems();
  }, []);

  const addItem = async (e) => {
    e.preventDefault();
    if (!name.trim()) return;
    const res = await fetch('/api/items', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, category, price: Number(price) }),
    });
    if (res.ok) {
      setName('');
      loadItems();
    }
  };

  const deleteItem = async (id) => {
    await fetch(`/api/items/${id}`, { method: 'DELETE' });
    loadItems();
  };

  const sendAnalytics = async () => {
    try {
      const res = await fetch('/api/analytics', { method: 'POST' });
      setAnalyticsStatus(res.ok ? 'Analytics Sent' : 'Analytics Failed');
    } catch {
      setAnalyticsStatus('Analytics Blocked');
    }
  };

  return (
    <div>
      <h2>5. Network Interception, Mocking & APIs (Q56–Q70)</h2>

      {error && <div className="error-banner" role="alert">{error}</div>}

      <div id="card-db-backed-items-crud-api-mocking" name="card-db-backed-items-crud-api-mocking" aria-label="DB-Backed Items CRUD & API Mocking" data-testid="card-db-backed-items-crud-api-mocking" className="card">
        <h3>Q58–Q60 & Q64–Q67: DB-Backed Items CRUD & API Mocking</h3>
        <form id="add-item-form" onSubmit={addItem} style={{ display: 'flex', gap: '0.5rem', marginBottom: '1rem' }}>
          <input id="item-name-input" name="itemName" aria-label="Item name" data-testid="item-name-input" placeholder="Item name" value={name} onChange={(e) => setName(e.target.value)} />
          <input id="item-category-input" name="itemCategory" aria-label="Category" data-testid="item-category-input" placeholder="Category" value={category} onChange={(e) => setCategory(e.target.value)} />
          <input id="item-price-input" name="itemPrice" aria-label="Price" data-testid="item-price-input" type="number" placeholder="Price" value={price} onChange={(e) => setPrice(e.target.value)} style={{ width: 90 }} />
          <button id="add-item-btn" name="addItem" type="submit" aria-label="Add Item" data-testid="add-item-btn">Add Item</button>
          <button id="refresh-items-btn" name="refreshItems" type="button" className="secondary" aria-label="Refresh" data-testid="refresh-items-btn" onClick={loadItems}>Refresh</button>
        </form>

        <table>
          <thead>
            <tr><th>ID</th><th>Name</th><th>Category</th><th>Status</th><th>Price</th><th>Action</th></tr>
          </thead>
          <tbody>
            {items.map((item) => (
              <tr key={item.id} data-qa={`item-row-${item.id}`}>
                <td>{item.id}</td>
                <td>{item.name}</td>
                <td>{item.category}</td>
                <td>{item.status}</td>
                <td>${item.price}</td>
                <td>
                  <button type="button" className="danger" onClick={() => deleteItem(item.id)}>Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div id="card-analytics-block-file-downloads" name="card-analytics-block-file-downloads" aria-label="Analytics Block & File Downloads" data-testid="card-analytics-block-file-downloads" className="card">
        <h3>Q56 & Q68–Q69: Analytics Block & File Downloads</h3>
        <button type="button" onClick={sendAnalytics}>Send Analytics</button>{' '}
        {analyticsStatus && <span data-qa="analytics-status">{analyticsStatus}</span>}
        <div style={{ marginTop: '0.75rem', display: 'flex', gap: '0.5rem' }}>
          <a href="/api/download/csv" download="items-export.csv"><button type="button">Download CSV</button></a>
          <a href="/api/download/json" download="items-export.json"><button type="button">Download JSON</button></a>
        </div>
      </div>
    </div>
  );
}
