import Link from 'next/link';

export default function Templates() {
  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #1a1a2e 0%, #16213e 100%)',
      color: '#fff',
      fontFamily: 'system-ui, -apple-system, sans-serif',
      padding: '2rem'
    }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        <Link href="/" style={{
          display: 'inline-block',
          color: '#667eea',
          textDecoration: 'none',
          marginBottom: '1rem',
          fontSize: '0.9rem'
        }}>
          ← Back to Home
        </Link>

        <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
          <div style={{ fontSize: '4rem', marginBottom: '0.5rem' }}>📄</div>
          <h1 style={{
            fontSize: 'clamp(2rem, 5vw, 3.5rem)',
            fontWeight: '900',
            marginBottom: '0.5rem',
            background: 'linear-gradient(90deg, #667eea 0%, #764ba2 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text'
          }}>
            Uns1L3nc3d Phoenix Rizin
          </h1>
          <p style={{ fontSize: '1.2rem', opacity: 0.9, marginBottom: '0.5rem' }}>
            Advocacy Templates Connected to 3mpwrapp
          </p>
          <p style={{ fontSize: '0.9rem', color: '#888', fontStyle: 'italic' }}>
            Ready-to-use documents for injured workers, disability advocates, and all 3mpwrapp user bases
          </p>
        </div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          gap: '2rem',
          marginBottom: '3rem'
        }}>
          <div style={{
            background: 'rgba(255,255,255,0.05)',
            border: '1px solid rgba(255,255,255,0.1)',
            borderRadius: '15px',
            padding: '1.5rem'
          }}>
            <h3 style={{ color: '#667eea', marginTop: 0, fontSize: '1.2rem' }}>📋 FOI Request Template</h3>
            <p style={{ color: '#ccc', fontSize: '0.9rem', lineHeight: '1.6' }}>
              Freedom of Information request template for WSIB, WSIAT, ODSP, and other government agencies.
              Connects to 3mpwrapp's accountability automation.
            </p>
          </div>

          <div style={{
            background: 'rgba(255,255,255,0.05)',
            border: '1px solid rgba(255,255,255,0.1)',
            borderRadius: '15px',
            padding: '1.5rem'
          }}>
            <h3 style={{ color: '#667eea', marginTop: 0, fontSize: '1.2rem' }}>⚖️ Ombudsman Complaint</h3>
            <p style={{ color: '#ccc', fontSize: '0.9rem', lineHeight: '1.6' }}>
              Complaint template for Ombudsman filings across all 3mpwrapp user bases — injured workers,
              disability, seniors, and more.
            </p>
          </div>

          <div style={{
            background: 'rgba(255,255,255,0.05)',
            border: '1px solid rgba(255,255,255,0.1)',
            borderRadius: '15px',
            padding: '1.5rem'
          }}>
            <h3 style={{ color: '#667eea', marginTop: 0, fontSize: '1.2rem' }}>📝 Appeal Letter Template</h3>
            <p style={{ color: '#ccc', fontSize: '0.9rem', lineHeight: '1.6' }}>
              WSIB/WSIAT appeal letter template. Personalizable for individual claim situations.
              Linked to 3mpwrapp justice workflow.
            </p>
          </div>

          <div style={{
            background: 'rgba(255,255,255,0.05)',
            border: '1px solid rgba(255,255,255,0.1)',
            borderRadius: '15px',
            padding: '1.5rem'
          }}>
            <h3 style={{ color: '#667eea', marginTop: 0, fontSize: '1.2rem' }}>🗣️ Media Contact Template</h3>
            <p style={{ color: '#ccc', fontSize: '0.9rem', lineHeight: '1.6' }}>
              Press release and media outreach template for sharing your story. Connects to 3mpwrapp's
              reputation warfare capabilities.
            </p>
          </div>

          <div style={{
            background: 'rgba(255,255,255,0.05)',
            border: '1px solid rgba(255,255,255,0.1)',
            borderRadius: '15px',
            padding: '1.5rem'
          }}>
            <h3 style={{ color: '#667eea', marginTop: 0, fontSize: '1.2rem' }}>📢 Social Media Template</h3>
            <p style={{ color: '#ccc', fontSize: '0.9rem', lineHeight: '1.6' }}>
              Advocacy post templates for every 3mpwrapp user base. Pair with your memes from the Memes page.
            </p>
          </div>

          <div style={{
            background: 'rgba(255,255,255,0.05)',
            border: '1px solid rgba(255,255,255,0.1)',
            borderRadius: '15px',
            padding: '1.5rem'
          }}>
            <h3 style={{ color: '#667eea', marginTop: 0, fontSize: '1.2rem' }}>✊ Solidarity Letter</h3>
            <p style={{ color: '#ccc', fontSize: '0.9rem', lineHeight: '1.6' }}>
              Coalition-building template to connect with other injured workers, disability advocates,
              and supporters across Ontario and Canada.
            </p>
          </div>
        </div>

        <div style={{
          background: 'rgba(102, 126, 234, 0.1)',
          border: '1px solid #667eea',
          borderRadius: '15px',
          padding: '2rem',
          marginBottom: '3rem'
        }}>
          <h3 style={{ color: '#667eea', marginTop: 0, fontSize: '1.5rem' }}>🔗 Connect to 3mpwrapp</h3>
          <p style={{ color: '#ccc', lineHeight: '1.8', marginBottom: '1rem' }}>
            These templates are designed to work with 3mpwrapp — the justice workflow app for injured
            workers and persons with disabilities. Every template connects to at least one 3mpwrapp user base.
          </p>
        </div>

        <div style={{ textAlign: 'center' }}>
          <a href="https://3mpwrapp.ca" style={{
            display: 'inline-block',
            padding: '1rem 2rem',
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            border: '2px solid #667eea',
            borderRadius: '50px',
            color: 'white',
            textDecoration: 'none',
            fontWeight: 'bold',
            fontSize: '1.1rem',
            marginRight: '1rem'
          }}>
            Visit 3mpwrapp →
          </a>
          <Link href="/reports" style={{
            padding: '1rem 2rem',
            background: 'rgba(255,255,255,0.1)',
            border: '2px solid rgba(255,255,255,0.3)',
            borderRadius: '50px',
            color: 'white',
            textDecoration: 'none',
            fontWeight: 'bold',
            fontSize: '1.1rem'
          }}>
            View Reports →
          </Link>
        </div>
      </div>
    </div>
  );
}
