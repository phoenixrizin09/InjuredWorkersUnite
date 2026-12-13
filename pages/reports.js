import Link from 'next/link';

export default function Reports() {
  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #0f0f23 0%, #1a1a3e 50%, #0f0f23 100%)',
      color: '#e0e0e0',
      fontFamily: 'system-ui, -apple-system, sans-serif',
      padding: '2rem'
    }}>
      <div style={{ maxWidth: '1400px', margin: '0 auto' }}>
        <Link href="/" style={{
          display: 'inline-block',
          color: '#888',
          textDecoration: 'none',
          marginBottom: '1rem',
          fontSize: '0.9rem'
        }}>
          ← Back to Home
        </Link>

        <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
          <div style={{
            fontSize: '4rem',
            marginBottom: '0.5rem',
            animation: 'pulse 3s infinite'
          }}>
            📋
          </div>
          <h1 style={{
            fontSize: 'clamp(2rem, 5vw, 3.5rem)',
            fontWeight: '900',
            marginBottom: '0.5rem',
            background: 'linear-gradient(90deg, #4facfe 0%, #00f2fe 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text'
          }}>
            Uns1L3nc3d Phoenix Rizin
          </h1>
          <p style={{ fontSize: '1.2rem', color: '#888', marginBottom: '0.5rem' }}>
            3mpwrapp Activity & Accountability Reports
          </p>
          <p style={{ fontSize: '0.9rem', color: '#666', fontStyle: 'italic' }}>
            The creative & awareness arm of 3mpwrapp — reporting across all user bases
          </p>
        </div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))',
          gap: '2rem',
          marginBottom: '3rem'
        }}>
          <div style={{
            background: 'rgba(255,255,255,0.03)',
            border: '1px solid #333',
            borderRadius: '15px',
            padding: '1.5rem'
          }}>
            <h3 style={{ color: '#4facfe', marginTop: 0, fontSize: '1.3rem' }}>👁️ The Eye Reports</h3>
            <p style={{ color: '#ccc', fontSize: '0.95rem', lineHeight: '1.6' }}>
              What 3mpwrapp is doing right now — app updates, deployments, user base growth,
              and systemic pattern detection across all 3mpwrapp user bases.
            </p>
            <ul style={{ color: '#aaa', fontSize: '0.85rem', marginTop: '1rem', paddingLeft: '1.5rem' }}>
              <li>Injured worker advocacy tracking</li>
              <li>Disability benefits monitoring</li>
              <li>Seniors support initiatives</li>
              <li>WSIB/WSIAT claim pattern analysis</li>
            </ul>
          </div>

          <div style={{
            background: 'rgba(255,255,255,0.03)',
            border: '1px solid #333',
            borderRadius: '15px',
            padding: '1.5rem'
          }}>
            <h3 style={{ color: '#4facfe', marginTop: 0, fontSize: '1.3rem' }}>🌀 Flywheel Reports</h3>
            <p style={{ color: '#ccc', fontSize: '0.95rem', lineHeight: '1.6' }}>
              How 3mpwrapp's flywheels work across every user base — mutual aid, creative resistance,
              and awareness building that compounds over time.
            </p>
          </div>

          <div style={{
            background: 'rgba(255,255,255,0.03)',
            border: '1px solid #333',
            borderRadius: '15px',
            padding: '1.5rem'
          }}>
            <h3 style={{ color: '#ff4444', marginTop: 0, fontSize: '1.3rem' }}>⚠️ Exposures</h3>
            <p style={{ color: '#ccc', fontSize: '0.95rem', lineHeight: '1.6' }}>
              Where systems fall short — lack of justice, accountability failures, and accessibility
              gaps across all 3mpwrapp user bases.
            </p>
          </div>

          <div style={{
            background: 'rgba(255,255,255,0.03)',
            border: '1px solid #333',
            borderRadius: '15px',
            padding: '1.5rem'
          }}>
            <h3 style={{ color: '#4facfe', marginTop: 0, fontSize: '1.3rem' }}>📊 Accountability & Accessibility</h3>
            <p style={{ color: '#ccc', fontSize: '0.95rem', lineHeight: '1.6' }}>
              Who's being held accountable, who isn't, and where accessibility is failing —
              documented across every 3mpwrapp community.
            </p>
          </div>
        </div>

        <div style={{
          background: 'rgba(255, 68, 68, 0.05)',
          border: '1px solid #ff4444',
          borderRadius: '15px',
          padding: '2rem',
          marginBottom: '3rem'
        }}>
          <h3 style={{ color: '#ff4444', marginTop: 0, fontSize: '1.5rem' }}>🎯 All 3mpwrapp User Bases</h3>
          <p style={{ color: '#ccc', lineHeight: '1.8', marginBottom: '1rem' }}>
            This site reports on every 3mpwrapp user base:
          </p>
          <ul style={{ color: '#ccc', lineHeight: '1.8', paddingLeft: '1.5rem' }}>
            <li>🩹 Injured Workers — WSIB/WSIAT claims, denial patterns, return-to-work fights</li>
            <li>♿ Disability Advocates — ODSP, disability benefits, accessibility barriers</li>
            <li>👵 Seniors — elder care, pension, aging with disability</li>
            <li>🎨 Creative Resistance — memes, art, storytelling as activism</li>
          </ul>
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
          <Link href="/targets" style={{
            padding: '1rem 2rem',
            background: 'rgba(255,255,255,0.1)',
            border: '2px solid rgba(255,255,255,0.3)',
            borderRadius: '50px',
            color: 'white',
            textDecoration: 'none',
            fontWeight: 'bold',
            fontSize: '1.1rem'
          }}>
            View Targets →
          </Link>
        </div>

        <style jsx>{`
          @keyframes pulse {
            0%, 100% { opacity: 1; transform: scale(1); }
            50% { opacity: 0.7; transform: scale(1.05); }
          }
        `}</style>
      </div>
    </div>
  );
}
