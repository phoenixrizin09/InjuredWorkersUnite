import Link from 'next/link';

export default function Bills() {
  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #4a148c 0%, #1a237e 100%)',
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
          <div style={{ fontSize: '4rem', marginBottom: '0.5rem' }}>🏛️</div>
          <h1 style={{
            fontSize: 'clamp(2rem, 5vw, 3.5rem)',
            fontWeight: '900',
            marginBottom: '0.5rem',
            background: 'linear-gradient(90deg, #7b1fa2 0%, #1565c0 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text'
          }}>
            Uns1L3nc3d Phoenix Rizin
          </h1>
          <p style={{ fontSize: '1.2rem', opacity: 0.9, marginBottom: '0.5rem' }}>
            Legislation Tracked by 3mpwrapp
          </p>
          <p style={{ fontSize: '0.9rem', color: '#888', fontStyle: 'italic' }}>
            Bill 105, WSIB/WSIAT changes, disability policy — across all 3mpwrapp user bases
          </p>
        </div>

        <div style={{
          background: 'rgba(255,255,255,0.03)',
          border: '1px solid #333',
          borderRadius: '15px',
          padding: '2rem',
          marginBottom: '3rem'
        }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.9rem' }}>
            <thead>
              <tr style={{ textAlign: 'left', borderBottom: '2px solid #667eea' }}>
                <th style={{ padding: '1rem', color: '#667eea' }}>Bill / Policy</th>
                <th style={{ padding: '1rem', color: '#667eea' }}>Status</th>
                <th style={{ padding: '1rem', color: '#667eea' }}>User Bases Affected</th>
                <th style={{ padding: '1rem', color: '#667eea' }}>Action</th>
              </tr>
            </thead>
            <tbody>
              <tr style={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                <td style={{ padding: '1rem', color: '#fff', fontWeight: 'bold' }}>Bill 105</td>
                <td style={{ padding: '1rem', color: '#ff8844' }}>Active</td>
                <td style={{ padding: '1rem', color: '#ccc' }}>Injured Workers • Disability Advocates • Seniors</td>
                <td style={{ padding: '1rem', color: '#667eea' }}>Contact MPP →</td>
              </tr>
              <tr style={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                <td style={{ padding: '1rem', color: '#fff', fontWeight: 'bold' }}>WSIB Claim Denial Policy</td>
                <td style={{ padding: '1rem', color: '#ff4444' }}>Critical</td>
                <td style={{ padding: '1rem', color: '#ccc' }}>Injured Workers • WSIB Claimants</td>
                <td style={{ padding: '1rem', color: '#667eea' }}>File Appeal →</td>
              </tr>
              <tr style={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                <td style={{ padding: '1rem', color: '#fff', fontWeight: 'bold' }}>ODSP Eligibility Changes</td>
                <td style={{ padding: '1rem', color: '#ff8844' }}>Monitoring</td>
                <td style={{ padding: '1rem', color: '#ccc' }}>Disability Advocates • Seniors</td>
                <td style={{ padding: '1rem', color: '#667eea' }}>Ombudsman →</td>
              </tr>
              <tr style={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                <td style={{ padding: '1rem', color: '#fff', fontWeight: 'bold' }}>WSIAT Appeal Timelines</td>
                <td style={{ padding: '1rem', color: '#ff8844' }}>Warning</td>
                <td style={{ padding: '1rem', color: '#ccc' }}>Injured Workers</td>
                <td style={{ padding: '1rem', color: '#667eea' }}>Legal Prep →</td>
              </tr>
            </tbody>
          </table>
        </div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          gap: '2rem',
          marginBottom: '3rem'
        }}>
          <div style={{
            background: 'rgba(255,255,255,0.03)',
            border: '1px solid #333',
            borderRadius: '15px',
            padding: '1.5rem'
          }}>
            <h3 style={{ color: '#7b1fa2', marginTop: 0, fontSize: '1.2rem' }}>Bill 105 — Chronic Stress</h3>
            <p style={{ color: '#ccc', fontSize: '0.9rem', lineHeight: '1.6' }}>
              Ontario legislation addressing chronic stress and mental health in the workplace.
              Affects injured workers and disability advocates across all 3mpwrapp user bases.
            </p>
          </div>

          <div style={{
            background: 'rgba(255,255,255,0.03)',
            border: '1px solid #333',
            borderRadius: '15px',
            padding: '1.5rem'
          }}>
            <h3 style={{ color: '#7b1fa2', marginTop: 0, fontSize: '1.2rem' }}>WSIB Reform</h3>
            <p style={{ color: '#ccc', fontSize: '0.9rem', lineHeight: '1.6' }}>
              Workers' Compensation changes affecting claim approvals, denial rates, and appeal processes.
              Core to injured worker user base.
            </p>
          </div>

          <div style={{
            background: 'rgba(255,255,255,0.03)',
            border: '1px solid #333',
            borderRadius: '15px',
            padding: '1.5rem'
          }}>
            <h3 style={{ color: '#7b1fa2', marginTop: 0, fontSize: '1.2rem' }}>Disability Benefits</h3>
            <p style={{ color: '#ccc', fontSize: '0.9rem', lineHeight: '1.6' }}>
              ODSP and disability support program changes. Affects disability advocates and seniors.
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
          <h3 style={{ color: '#ff4444', marginTop: 0, fontSize: '1.5rem' }}>⚠️ Why This Matters</h3>
          <p style={{ color: '#ccc', lineHeight: '1.8', marginBottom: '1rem' }}>
            Legislation directly impacts every 3mpwrapp user base. Track bills, take action, and connect
            with 3mpwrapp's advocacy tools to make your voice heard.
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
          <Link href="/templates" style={{
            padding: '1rem 2rem',
            background: 'rgba(255,255,255,0.1)',
            border: '2px solid rgba(255,255,255,0.3)',
            borderRadius: '50px',
            color: 'white',
            textDecoration: 'none',
            fontWeight: 'bold',
            fontSize: '1.1rem'
          }}>
            View Templates →
          </Link>
        </div>
      </div>
    </div>
  );
}
