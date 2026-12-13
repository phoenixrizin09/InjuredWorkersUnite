import Link from 'next/link';
import Header from '../components/Header';

export default function Home() {
  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #050505 0%, #001a1a 50%, #050505 100%)',
      color: '#e0f7fa',
      fontFamily: 'system-ui, -apple-system, sans-serif',
    }}>
      <div style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        minHeight: '100vh',
        padding: '2rem',
        textAlign: 'center'
      }} id="main-content">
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

        <Header active="/" />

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
            every 3mpwrapp user base: injured workers, persons with disabilities, Indigenous peoples, families,
            veterans, seniors, the public, allies, advocates, and WSIB/WSIAT claimants — everyone fighting for
            justice, accountability, and accessibility.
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
          <p><strong>3mpwrapp User Bases:</strong> Injured Workers • Persons with Disabilities • Indigenous Peoples • Families • Veterans • Seniors • The Public • Allies • Advocates • WSIB/WSIAT Claimants • Creative Resistance</p>
          <p>All sections of this site connect back to 3mpwrapp and the fight for justice, accountability, and accessibility.</p>
        </div>
      </div>
    </div>
  );
}
