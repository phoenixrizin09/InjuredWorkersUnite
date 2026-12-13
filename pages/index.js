import Link from 'next/link';

export default function Home() {
  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      color: 'white',
      fontFamily: 'system-ui, -apple-system, sans-serif'
    }}>
      <div style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        minHeight: '100vh',
        padding: '2rem',
        textAlign: 'center'
      }}>
        <h1 style={{
          fontSize: 'clamp(2.5rem, 8vw, 5rem)',
          fontWeight: '900',
          marginBottom: '1rem',
          textShadow: '2px 2px 4px rgba(0,0,0,0.3)'
        }}>
          Uns1L3nc3d Phoenix Rizin
        </h1>

        <p style={{
          fontSize: 'clamp(1rem, 3vw, 1.5rem)',
          maxWidth: '800px',
          marginBottom: '3rem',
          opacity: 0.95
        }}>
          A Digital Sanctuary for Injured Workers, Disabled Persons, and Creative Resistance
        </p>

        <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', justifyContent: 'center', marginBottom: '2rem' }}>
          <Link href="/the-eye" style={{
            padding: '1rem 2rem',
            background: 'linear-gradient(135deg, rgba(79, 172, 254, 0.3), rgba(0, 242, 254, 0.3))',
            border: '2px solid #4facfe',
            borderRadius: '50px',
            color: 'white',
            textDecoration: 'none',
            fontWeight: 'bold',
            fontSize: '1.1rem',
            backdropFilter: 'blur(10px)',
            boxShadow: '0 0 20px rgba(79, 172, 254, 0.4)',
            transition: 'all 0.3s'
          }}>
            👁️ The EYE
          </Link>
          <Link href="/targets" style={{
            padding: '1rem 2rem',
            background: 'rgba(255,255,255,0.2)',
            border: '2px solid white',
            borderRadius: '50px',
            color: 'white',
            textDecoration: 'none',
            fontWeight: 'bold',
            fontSize: '1.1rem',
            backdropFilter: 'blur(10px)'
          }}>
            🎯 Targets
          </Link>
          <Link href="/memes" style={{
            padding: '1rem 2rem',
            background: 'rgba(255,255,255,0.2)',
            border: '2px solid white',
            borderRadius: '50px',
            color: 'white',
            textDecoration: 'none',
            fontWeight: 'bold',
            fontSize: '1.1rem',
            backdropFilter: 'blur(10px)'
          }}>
            🏛️ Memes
          </Link>
          <Link href="/reports" style={{
            padding: '1rem 2rem',
            background: 'rgba(255,255,255,0.2)',
            border: '2px solid white',
            borderRadius: '50px',
            color: 'white',
            textDecoration: 'none',
            fontWeight: 'bold',
            fontSize: '1.1rem',
            backdropFilter: 'blur(10px)'
          }}>
            📋 Reports
          </Link>
          <Link href="/templates" style={{
            padding: '1rem 2rem',
            background: 'rgba(255,255,255,0.2)',
            border: '2px solid white',
            borderRadius: '50px',
            color: 'white',
            textDecoration: 'none',
            fontWeight: 'bold',
            fontSize: '1.1rem',
            backdropFilter: 'blur(10px)'
          }}>
            📄 Templates
          </Link>
          <Link href="/bills" style={{
            padding: '1rem 2rem',
            background: 'rgba(255,255,255,0.2)',
            border: '2px solid white',
            borderRadius: '50px',
            color: 'white',
            textDecoration: 'none',
            fontWeight: 'bold',
            fontSize: '1.1rem',
            backdropFilter: 'blur(10px)'
          }}>
            🏛️ Bills
          </Link>
          <Link href="/map" style={{
            padding: '1rem 2rem',
            background: 'rgba(255,255,255,0.2)',
            border: '2px solid white',
            borderRadius: '50px',
            color: 'white',
            textDecoration: 'none',
            fontWeight: 'bold',
            fontSize: '1.1rem',
            backdropFilter: 'blur(10px)'
          }}>
            🗺️ Map
          </Link>
          <Link href="/contact" style={{
            padding: '1rem 2rem',
            background: 'rgba(255,255,255,0.2)',
            border: '2px solid white',
            borderRadius: '50px',
            color: 'white',
            textDecoration: 'none',
            fontWeight: 'bold',
            fontSize: '1.1rem',
            backdropFilter: 'blur(10px)'
          }}>
            📧 Contact
          </Link>
        </div>

        <div style={{
          marginTop: '4rem',
          padding: '2rem',
          background: 'rgba(0,0,0,0.2)',
          borderRadius: '20px',
          maxWidth: '800px',
          backdropFilter: 'blur(10px)'
        }}>
          <h3 style={{ marginBottom: '1rem', fontSize: '1.5rem' }}>My Story</h3>
          <p style={{ lineHeight: '1.8', marginBottom: '1.5rem' }}>
            I'm a disabled injured worker from Thunder Bay, Ontario. After navigating the WSIB and WSIAT systems,
            I built <strong>3mpwrapp</strong> — a justice workflow app for injured workers and persons with disabilities —
            because no one should fight the system alone.
          </p>
          <p style={{ lineHeight: '1.8', marginBottom: '1.5rem' }}>
            This site is my personal activism hub — the creative & awareness extension of 3mpwrapp — encompassing
            every 3mpwrapp user base: injured workers, disability advocates, seniors, WSIB/WSIAT claimants, and
            everyone fighting for justice, accountability, and accessibility.
          </p>
          <a href="https://3mpwrapp.ca" style={{
            display: 'inline-block',
            padding: '1rem 2rem',
            background: 'rgba(255,255,255,0.2)',
            border: '2px solid white',
            borderRadius: '50px',
            color: 'white',
            textDecoration: 'none',
            fontWeight: 'bold',
            fontSize: '1.1rem',
            marginTop: '1rem',
            transition: 'all 0.3s'
          }}>
            Visit 3mpwrapp →
          </a>
        </div>

        <div style={{
          marginTop: '4rem',
          padding: '2rem',
          background: 'rgba(0,0,0,0.2)',
          borderRadius: '20px',
          maxWidth: '800px',
          backdropFilter: 'blur(10px)'
        }}>
          <h3 style={{ marginBottom: '1rem', fontSize: '1.5rem' }}>🎨 My Memes</h3>
          <p style={{ opacity: 0.8, fontSize: '0.95rem', marginBottom: '1.5rem' }}>
            All memes on this site are personally created by me over the years, spanning every 3mpwrapp user base.
          </p>
          <div id="meme-gallery" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: '1rem' }}>
            {/* Meme images go here — user provides */}
          </div>
        </div>

        <div style={{
          marginTop: '3rem',
          padding: '2rem',
          background: 'rgba(0,0,0,0.2)',
          borderRadius: '20px',
          maxWidth: '800px',
          backdropFilter: 'blur(10px)',
          fontSize: '0.9rem',
          opacity: 0.8
        }}>
          <p><strong>3mpwrapp User Bases:</strong> Injured Workers • Disability Advocates • Seniors • WSIB/WSIAT Claimants • Creative Resistance</p>
          <p>All sections of this site connect back to 3mpwrapp and the fight for justice, accountability, and accessibility.</p>
        </div>
      </div>
    </div>
  );
}
