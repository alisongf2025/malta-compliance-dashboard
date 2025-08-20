export default function PricingPage() {
  return (
    <main>
      <h1>Pricing</h1>
      <div className="grid" style={{marginTop:16}}>
        <div className="card">
          <h3>Basic</h3>
          <p className="small">Single company, dashboard, reminders</p>
          <h2>€9.99<span className="small">/mo</span></h2>
          <a className="btn" href="#">Subscribe on Shopify</a>
        </div>
        <div className="card">
          <h3>Pro</h3>
          <p className="small">Everything in Basic + priority support</p>
          <h2>€29.99<span className="small">/mo</span></h2>
          <a className="btn" href="#">Subscribe on Shopify</a>
        </div>
        <div className="card">
          <h3>Accountant</h3>
          <p className="small">Up to 25 companies</p>
          <h2>Custom</h2>
          <a className="btn outline" href="#">Contact sales</a>
        </div>
      </div>
    </main>
  );
}
