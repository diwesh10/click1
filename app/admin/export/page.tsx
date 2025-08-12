'use client';

import { useState } from 'react';

export default function ExportPage() {
  const [token, setToken] = useState('');
  const [limit, setLimit] = useState(1000);

  const download = () => {
    const url = new URL('/api/clickstream', window.location.origin);
    url.searchParams.set('format', 'csv');
    url.searchParams.set('limit', String(limit));
    fetch(url.toString(), {
      headers: { Authorization: `Bearer ${token}` },
    }).then(async (res) => {
      if (!res.ok) {
        const txt = await res.text();
        alert(`Failed: ${res.status} ${txt}`);
        return;
      }
      const blob = await res.blob();
      const href = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = href;
      a.download = `clickstream_export.csv`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(href);
    });
  };

  return (
    <div className="container">
      <h1>Export Clickstream (CSV)</h1>
      <div className="card">
        <label className="label">Export token</label>
        <input className="input" value={token} onChange={(e) => setToken(e.target.value)} placeholder="Enter export token" />
        <label className="label">Limit</label>
        <input className="input" type="number" value={limit} onChange={(e) => setLimit(parseInt(e.target.value || '1000', 10))} />
        <button className="btn" onClick={download} data-label="download_csv">Download CSV</button>
        <p style={{ color: '#6b7280', marginTop: 8 }}>Set CLICKSTREAM_EXPORT_TOKEN in your deployment and paste it here.</p>
      </div>
    </div>
  );
}
