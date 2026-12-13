import Link from 'next/link';

export default function MapPage() {
  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #0f3460 0%, #16213e 100%)',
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
          <div style={{ fontSize: '4rem', marginBottom: '0.5rem' }}>🗺️</div>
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
          <p style={{ fontSize: '1.2rem', opacity: 0.9, marginBottom: '0.5rem' }}>
            Injured Worker Resources & 3mpwrapp Hubs
          </p>
          <p style={{ fontSize: '0.9rem', color: '#888', fontStyle: 'italic' }}>
            Locations across all 3mpwrapp user bases — Ontario and Canada
          </p>
        </div>

        <div style={{
          background: 'rgba(255,255,255,0.03)',
          border: '1px solid #333',
          borderRadius: '15px',
          padding: '2rem',
          height: '400px',
          marginBottom: '3rem',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center'
        }}>
          <div style={{ textAlign: 'center', color: '#666' }}>
            <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>🗺️</div>
            <p style={{ fontSize: '1.1rem', marginBottom: '0.5rem' }}>Interactive Map Coming Soon</p>
            <p style={{ fontSize: '0.9rem', opacity: 0.8, maxWidth: '400px', lineHeight: '1.6' }}>
              Map of injured worker resources, advocacy hubs, WSIB/WSIAT offices,
              and 3mpwrapp connection points across all user bases.
            </p>
          </div>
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
            <h3 style={{ color: '#667eea', marginTop: 0, fontSize: '1.2rem' }}>🩹 Injured Workers</h3>
            <p style={{ color: '#ccc', fontSize: '0.9rem', lineHeight: '1.6' }}>
              WSIB offices, WSIAT hearing locations, injured worker support groups,
              and legal clinics across Ontario.
            </p>
          </div>

          <div style={{
            background: 'rgba(255,255,255,0.03)',
            border: '1px solid #333',
            borderRadius: '15px',
            padding: '1.5rem'
          }}>
            <h3 style={{ color: '#667eea', marginTop: 0, fontSize: '1.2rem' }}>♿ Disability Advocates</h3>
            <p style={{ color: '#ccc', fontSize: '0.9rem', lineHeight: '1.6' }}>
              ODSP offices, disability rights organizations, independent living centres,
              and accessibility resource hubs.
            </p>
          </div>

          <div style={{
            background: 'rgba(255,255,255,0.03)',
            border: '1px solid #333',
            borderRadius: '15px',
            padding: '1.5rem'
          }}>
            <h3 style={{ color: '#667eea', marginTop: 0, fontSize: '1.2rem' }}>👵 Seniors</h3>
            <p style={{ color: '#ccc', fontSize: '0.9rem', lineHeight: '1.6' }}>
              Senior centres, elder care advocacy, pension offices, and aging-with-disability
              support networks across Canada.
            </p>
          </div>

          <div style={{
            background: 'rgba(255,255,255,0.03)',
            border: '1px solid #333',
            borderRadius: '15px',
            padding: '1.5rem'
          }}>
            <h3 style={{ color: '#667eea', marginTop: 0, fontSize: '1.2rem' }}>🎨 Creative Resistance</h3>
            <p style={{ color: '#ccc', fontSize: '0.9rem', lineHeight: '1.6' }}>
              Art collectives, meme-making workshops, storytelling events, and creative
              activism spaces connected to 3mpwrapp.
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
            Every location on this map connects to at least one 3mpwrapp user base.
            Add your location or suggest a resource through the Contact page.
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
