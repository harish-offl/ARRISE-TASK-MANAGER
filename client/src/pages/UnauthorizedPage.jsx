export default function UnauthorizedPage({ onBack }) {
  return (
    <div style={{
      minHeight: 420,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      textAlign: 'center',
      padding: 24,
    }}>
      <div style={{
        background: '#fff',
        border: '1px solid #e5e7eb',
        borderRadius: 20,
        padding: '40px 28px',
        maxWidth: 440,
        boxShadow: '0 12px 30px rgba(15, 23, 42, 0.05)',
      }}>
        <div style={{ fontSize: 52, fontWeight: 800, color: '#d9534f', lineHeight: 1 }}>403</div>
        <h2 style={{ margin: '12px 0 8px', fontSize: 28 }}>Access Restricted</h2>
        <p style={{ margin: 0, color: '#5b6470', lineHeight: 1.6 }}>
          You don't have permission to access this page.
        </p>
        <button
          type="button"
          onClick={onBack}
          style={{
            marginTop: 20,
            background: '#1f1f1f',
            color: '#fff',
            border: 'none',
            borderRadius: 10,
            padding: '10px 18px',
            cursor: 'pointer',
            fontWeight: 600,
          }}
        >
          Back to Dashboard
        </button>
      </div>
    </div>
  )
}
