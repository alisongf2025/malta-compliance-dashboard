'use client';
import { useEffect, useState } from 'react';

type Filing = {
  id: string;
  type: string;
  period: string;
  dueDate: string;
  status: 'DUE'|'SUBMITTED'|'OVERDUE';
};

export default function Dashboard() {
  const [session, setSession] = useState<{ signedIn: boolean }|null>(null);
  const [subscription, setSubscription] = useState<{ active: boolean }|null>(null);
  const [traffic, setTraffic] = useState<'GREEN'|'AMBER'|'RED'>('GREEN');
  const [filings, setFilings] = useState<Filing[]>([]);

  useEffect(() => {
    (async () => {
      const s = await fetch('/api/session').then(r=>r.json());
      setSession(s);
      const sub = await fetch('/api/subscription').then(r=>r.json());
      setSubscription(sub);
      const data = await fetch('/api/demo/filings').then(r=>r.json());
      setFilings(data.filings);
      setTraffic(data.traffic);
    })();
  }, []);

  if (!session) return <main><div className="card">Loading…</div></main>;
  if (!session.signedIn) return <main><div className="card">Please <a href="/api/demo/sign-in">sign in</a> to view your dashboard.</div></main>;
  if (!subscription?.active) return <main><div className="card">Your subscription is inactive. Please subscribe on Shopify (demo). <br/>You can toggle demo subscription <a href="/api/demo/toggle-subscription">here</a>.</div></main>;

  return (
    <main>
      <h1>Company Dashboard</h1>
      <div className="card" style={{display:'flex',justifyContent:'space-between',alignItems:'center'}}>
        <div className="traffic">
          <span className={`dot ${traffic==='GREEN'?'green':traffic==='AMBER'?'amber':'red'}`}></span>
          <strong>Overall status: {traffic}</strong>
        </div>
        <div>
          <a className="btn outline" href="#">Add company</a>
          <a className="btn" style={{marginLeft:8}} href="#">Upload document</a>
        </div>
      </div>

      <section style={{marginTop:24}}>
        <h3>Upcoming Filings</h3>
        <table className="table">
          <thead>
            <tr><th>Type</th><th>Period</th><th>Due</th><th>Status</th><th>Action</th></tr>
          </thead>
          <tbody>
            {filings.map(f => (
              <tr key={f.id}>
                <td>{f.type}</td>
                <td>{f.period}</td>
                <td>{f.dueDate}</td>
                <td>{f.status}</td>
                <td><a className="btn outline" href="#">Mark submitted</a></td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>
    </main>
  );
}
