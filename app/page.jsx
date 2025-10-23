function Stat({ label, value }) {
  return (
    <div style={{ padding: '12px 16px', border: '1px solid #e2e8f0', borderRadius: 10, background: 'white' }}>
      <div style={{ fontSize: 12, color: '#64748b', textTransform: 'uppercase', letterSpacing: 0.6 }}>{label}</div>
      <div style={{ fontSize: 20, fontWeight: 600 }}>{value}</div>
    </div>
  );
}

export default function Page() {
  return (
    <main style={{ maxWidth: 880, margin: '64px auto', padding: '0 24px' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
        <img src="/favicon.svg" alt="logo" width={32} height={32} />
        <h1 style={{ margin: 0, fontSize: 32 }}>Agentic Next.js App</h1>
      </div>
      <p style={{ marginTop: 8, color: '#334155' }}>
        Minimal App Router setup deployed to Vercel.
      </p>

      <section style={{ marginTop: 24, display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 12 }}>
        <Stat label="Framework" value="Next.js (App Router)" />
        <Stat label="Runtime" value="Node.js" />
        <Stat label="Deployment" value="Vercel" />
      </section>

      <section style={{ marginTop: 32 }}>
        <a href="https://nextjs.org" target="_blank" rel="noreferrer" style={{
          display: 'inline-block', padding: '10px 14px', borderRadius: 10, border: '1px solid #e2e8f0', textDecoration: 'none', color: '#0f172a', background: 'white'
        }}>Learn Next.js</a>
      </section>
    </main>
  );
}
