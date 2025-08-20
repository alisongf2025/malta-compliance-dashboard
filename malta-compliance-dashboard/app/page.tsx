import Link from 'next/link';

export default function HomePage() {
  return (
    <main>
      <section className="hero">
        <h1 style={{fontSize:'2.4rem',marginBottom:8}}>Are you compliant with MBR & VAT?</h1>
        <p className="small" style={{maxWidth:700}}>
          Instant visibility into your Malta company’s filings, deadlines, and penalties. Traffic-light status, calendar reminders, and a simple dashboard.
        </p>
        <div style={{display:'flex',gap:12, marginTop:16}}>
          <Link className="btn" href="/pricing">Start now</Link>
          <Link className="btn outline" href="/dashboard">See demo</Link>
        </div>
      </section>

      <section>
        <div className="grid">
          <div className="card">
            <h3>Compliance status</h3>
            <p className="small">See at a glance if you’re green, amber, or red across VAT, MBR annual return, accounts, and income tax.</p>
          </div>
          <div className="card">
            <h3>Deadline calendar</h3>
            <p className="small">Automatic VAT period generation by frequency; reminders 7/3 days before due dates.</p>
          </div>
          <div className="card">
            <h3>Penalty tracking</h3>
            <p className="small">Log MBR/CfR notices, mark paid/contested, and keep an audit trail.</p>
          </div>
        </div>
      </section>

      <section style={{marginTop:32}}>
        <div className="kpis">
          <div className="card"><strong>€1,000s</strong><div className="small">in avoided penalties (target)</div></div>
          <div className="card"><strong>15 min</strong><div className="small">to set up your first company</div></div>
          <div className="card"><strong>GDPR</strong><div className="small">privacy-first design</div></div>
          <div className="card"><strong>Malta</strong><div className="small">built for local rules</div></div>
        </div>
      </section>
    </main>
  );
}
