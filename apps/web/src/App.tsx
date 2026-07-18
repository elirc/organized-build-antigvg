import React from 'react';

function App() {
  return (
    <div style={{ fontFamily: 'Inter, sans-serif', padding: '2rem', backgroundColor: '#f9fafb', minHeight: '100vh' }}>
      <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <h1 style={{ color: '#111827', margin: 0 }}>GlobalWorkforce OS</h1>
        <div style={{ display: 'flex', gap: '1rem' }}>
          <span style={{ padding: '0.5rem 1rem', backgroundColor: '#e5e7eb', borderRadius: '4px', fontSize: '0.875rem' }}>Tenant: Acme Corp</span>
          <span style={{ padding: '0.5rem 1rem', backgroundColor: '#dbeafe', color: '#1e40af', borderRadius: '4px', fontSize: '0.875rem' }}>Role: INTERNAL_OPS</span>
        </div>
      </header>

      <main style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '1.5rem' }}>
        
        {/* Dashboard Card */}
        <div style={{ backgroundColor: '#ffffff', padding: '1.5rem', borderRadius: '8px', boxShadow: '0 1px 3px rgba(0,0,0,0.1)' }}>
          <h2 style={{ fontSize: '1.25rem', color: '#374151', marginTop: 0 }}>Active Workers</h2>
          <p style={{ fontSize: '2.5rem', fontWeight: 'bold', color: '#2563eb', margin: '1rem 0 0 0' }}>1,248</p>
        </div>

        <div style={{ backgroundColor: '#ffffff', padding: '1.5rem', borderRadius: '8px', boxShadow: '0 1px 3px rgba(0,0,0,0.1)' }}>
          <h2 style={{ fontSize: '1.25rem', color: '#374151', marginTop: 0 }}>Pending Onboarding</h2>
          <p style={{ fontSize: '2.5rem', fontWeight: 'bold', color: '#d97706', margin: '1rem 0 0 0' }}>42</p>
        </div>

        <div style={{ backgroundColor: '#ffffff', padding: '1.5rem', borderRadius: '8px', boxShadow: '0 1px 3px rgba(0,0,0,0.1)' }}>
          <h2 style={{ fontSize: '1.25rem', color: '#374151', marginTop: 0 }}>Open Support Cases</h2>
          <p style={{ fontSize: '2.5rem', fontWeight: 'bold', color: '#dc2626', margin: '1rem 0 0 0' }}>15</p>
        </div>

      </main>

      <section style={{ marginTop: '3rem', backgroundColor: '#ffffff', padding: '1.5rem', borderRadius: '8px', boxShadow: '0 1px 3px rgba(0,0,0,0.1)' }}>
        <h2 style={{ fontSize: '1.25rem', color: '#374151', marginTop: 0, marginBottom: '1.5rem' }}>Recent Audit Logs</h2>
        <table style={{ width: '100%', textAlign: 'left', borderCollapse: 'collapse' }}>
          <thead>
            <tr style={{ borderBottom: '2px solid #e5e7eb' }}>
              <th style={{ padding: '0.75rem', color: '#6b7280', fontWeight: 600 }}>Action</th>
              <th style={{ padding: '0.75rem', color: '#6b7280', fontWeight: 600 }}>Entity</th>
              <th style={{ padding: '0.75rem', color: '#6b7280', fontWeight: 600 }}>Actor</th>
              <th style={{ padding: '0.75rem', color: '#6b7280', fontWeight: 600 }}>Timestamp</th>
            </tr>
          </thead>
          <tbody>
            <tr style={{ borderBottom: '1px solid #e5e7eb' }}>
              <td style={{ padding: '0.75rem' }}><span style={{ padding: '0.25rem 0.5rem', backgroundColor: '#dcfce7', color: '#166534', borderRadius: '9999px', fontSize: '0.75rem' }}>WORKER_ACTIVATED</span></td>
              <td style={{ padding: '0.75rem' }}>Worker #a1b2</td>
              <td style={{ padding: '0.75rem' }}>ops@example.com</td>
              <td style={{ padding: '0.75rem', color: '#6b7280' }}>2 mins ago</td>
            </tr>
            <tr style={{ borderBottom: '1px solid #e5e7eb' }}>
              <td style={{ padding: '0.75rem' }}><span style={{ padding: '0.25rem 0.5rem', backgroundColor: '#fef3c7', color: '#92400e', borderRadius: '9999px', fontSize: '0.75rem' }}>DOCUMENT_UPLOADED</span></td>
              <td style={{ padding: '0.75rem' }}>Document #c3d4</td>
              <td style={{ padding: '0.75rem' }}>worker.one@example.com</td>
              <td style={{ padding: '0.75rem', color: '#6b7280' }}>15 mins ago</td>
            </tr>
          </tbody>
        </table>
      </section>
    </div>
  );
}

export default App;
