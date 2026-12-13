import Link from 'next/link';

export default function Memes() {
  return (
    <div style={{
      minHeight: '100vh',
      background: '#0a0a0a',
      color: '#fff',
      fontFamily: 'system-ui, -apple-system, sans-serif'
    }}>
      <div style={{
        maxWidth: '1200px',
        margin: '0 auto',
        padding: '2rem'
      }}>
        <Link href="/" style={{
          display: 'inline-block',
          color: '#667eea',
          textDecoration: 'none',
          marginBottom: '2rem',
          fontSize: '0.9rem'
        }}>
          ← Back to Home
        </Link>

        <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
          <h1 style={{
            fontSize: 'clamp(2rem, 6vw, 4rem)',
            fontWeight: '900',
            marginBottom: '1rem',
            background: 'linear-gradient(45deg, #667eea, #764ba2)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent'
          }}>
            Uns1L3nc3d Phoenix Rizin
          </h1>
          <p style={{ fontSize: 'clamp(1rem, 2vw, 1.5rem)', maxWidth: '600px', margin: '0 auto 2rem', opacity: 0.9 }}>
            All memes on this site are personally created by me over the years — spanning every 3mpwrapp user base: injured workers, disability advocates, seniors, WSIB/WSIAT claimants, and creative resistance.
          </p>
        </div>

        <div id="meme-gallery" style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))',
          gap: '1.5rem',
          marginBottom: '3rem'
        }}>
          {/* Meme images go here — user provides */}
        </div>

        <div style={{
          padding: '2rem',
          background: '#1a1a2e',
          borderRadius: '15px',
          border: '2px solid #764ba2',
          marginBottom: '2rem'
        }}>
          <h3 style={{ marginBottom: '1rem', color: '#667eea' }}>About This Gallery</h3>
          <p style={{ lineHeight: '1.8', marginBottom: '1rem' }}>
            These are memes I've personally created over the years — part of my creative resistance as a disabled
            injured worker and advocate. Each one speaks to the injustice, the resilience, and the humour of
            navigating systems that weren't built for us.
          </p>
          <p style={{ lineHeight: '1.8', marginBottom: '0' }}>
            Want to use or share a meme? Reach out via the Contact page. Attribution appreciated.
          </p>
        </div>

        <div style={{
          display: 'flex',
          gap: '1rem',
          justifyContent: 'center',
          flexWrap: 'wrap',
          marginTop: '2rem'
        }}>
          <a href="https://3mpwrapp.ca" style={{
            padding: '1rem 2rem',
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            border: '2px solid #667eea',
            borderRadius: '50px',
            color: 'white',
            textDecoration: 'none',
            fontWeight: 'bold',
            fontSize: '1.1rem',
            transition: 'all 0.3s'
          }}>
            Visit 3mpwrapp →
          </a>
          <Link href="/contact" style={{
            padding: '1rem 2rem',
            background: 'rgba(255,255,255,0.1)',
            border: '2px solid rgba(255,255,255,0.3)',
            borderRadius: '50px',
            color: 'white',
            textDecoration: 'none',
            fontWeight: 'bold',
            fontSize: '1.1rem',
            transition: 'all 0.3s'
          }}>
            Contact →
          </Link>
        </div>

        <footer style={{
          marginTop: '3rem',
          padding: '2rem',
          textAlign: 'center',
          fontSize: '0.85rem',
          opacity: 0.5,
          borderTop: '1px solid #333'
        }}>
          <p>Part of 3mpwrapp — creative & awareness extension for all 3mpwrapp user bases</p>
        </footer>
      </div>
    </div>
  );
}
