import './globals.css';
import Link from 'next/link';

export const metadata = {
  title: 'Compliance MT',
  description: 'Your Malta company compliance dashboard',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <div className="container">
          <nav className="nav">
            <div style={{display:'flex',gap:16,alignItems:'center'}}>
              <Link href="/">Compliance MT</Link>
              <span className="small">Never miss a Malta filing again</span>
            </div>
            <div style={{display:'flex',gap:12}}>
              <Link href="/pricing">Pricing</Link>
              <Link href="/dashboard">Dashboard</Link>
              <a className="btn outline" href="/api/demo/sign-in">Sign in</a>
            </div>
          </nav>
          {children}
          <footer className="footer">
            <div style={{display:'flex',justifyContent:'space-between'}}>
              <div>© {new Date().getFullYear()} Compliance MT</div>
              <div style={{display:'flex',gap:16}}>
                <Link href="/legal/privacy">Privacy</Link>
                <Link href="/legal/terms">Terms</Link>
              </div>
            </div>
          </footer>
        </div>
      </body>
    </html>
  );
}
