import Link from 'next/link';
import Header from '../components/Header';

export default function About() {
  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #4a148c 0%, #1a237e 50%, #4a148c 100%)',
      color: '#fff',
      fontFamily: 'system-ui, -apple-system, sans-serif',
      padding: '2rem',
    }}>
      <Header active="/about" />

      <div style={{ maxWidth: '800px', margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
          <div style={{ fontSize: '4rem', marginBottom: '0.5rem' }}>ℹ️</div>
          <h1 style={{
            fontSize: 'clamp(2rem, 5vw, 3.5rem)',
            fontWeight: '900',
            marginBottom: '0.5rem',
            background: 'linear-gradient(90deg, #7b1fa2 0%, #1565c0 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
          }}>
            About
          </h1>
          <p style={{ fontSize: '1.1rem', opacity: 0.9, marginBottom: '0.5rem' }}>
            Uns1L3nc3d Phoenix Rizin — creative & awareness extension of 3mpwrapp
          </p>
          <p style={{ fontSize: '0.9rem', color: '#b8c2d9', fontStyle: 'italic' }}>
            Page under construction — your answers will fill it in
          </p>
        </div>

        <div style={{
          background: 'rgba(255,255,255,0.04)',
          border: '1px solid rgba(255,255,255,0.15)',
          borderRadius: '15px',
          padding: '2rem',
          marginBottom: '2rem',
        }}>
          <h2 style={{ color: '#7b1fa2', marginTop: 0, fontSize: '1.5rem', marginBottom: '1rem' }}>
            About This Site — Questions for Lissa
          </h2>
          <p style={{ color: '#b8c2d9', lineHeight: '1.8', marginBottom: '1.5rem', fontSize: '0.95rem' }}>
            This is your personal activism website — the creative & awareness arm of 3mpwrapp —
            encompassing every user base: injured workers, disability advocates, seniors, WSIB/WSIAT claimants,
            and creative resistance.
          </p>
          <p style={{ color: '#b8c2d9', lineHeight: '1.8', marginBottom: '1rem', fontSize: '0.95rem' }}>
            <strong>To complete this page, please answer:</strong>
          </p>
          <ul style={{ color: '#b8c2d9', lineHeight: '1.9', paddingLeft: '1.5rem', fontSize: '0.95rem', textAlign: 'left' }}>
            <li>What is your personal journey as a disabled injured worker from Thunder Bay? (WSIB/WSIAT experience, how 3mpwrapp started)</li>
            <li>Why did you create Uns1L3nc3d Phoenix Rizin? What does the name mean to you? (numerology: 1+3=4 stability, or 13 transformation)</li>
            <li>What do you want visitors to understand about the fight for justice, accountability, and accessibility?</li>
            <li>Which 3mpwrapp user bases matter most to you right now — injured workers, disability advocates, seniors, creative resistance, or all of them?</li>
            <li>What kinds of memes do you create, and what do they say about your experience?</li>
            <li>What should people do after visiting this site? (Contact you, visit 3mpwrapp.ca, share their own story, take action on a specific bill?)</li>
            <li>Anything else you want on the About page — quotes, principles, calls to action?</li>
          </ul>
        </div>

        <div style={{
          background: 'rgba(102, 126, 234, 0.1)',
          border: '1px solid #667eea',
          borderRadius: '15px',
          padding: '1.5rem',
          marginBottom: '2rem',
        }}>
          <h3 style={{ color: '#667eea', marginTop: 0, fontSize: '1.2rem' }}>
            Connected to 3mpwrapp
          </h3>
          <p style={{ color: '#ccc', lineHeight: '1.8', marginBottom: '1rem', fontSize: '0.9rem' }}>
            Uns1L3nc3d Phoenix Rizin is not a standalone project — it's the creative & awareness extension of
            <strong>3mpwrapp</strong>, the justice workflow app for injured workers and persons with disabilities.
          </p>
          <a href="https://3mpwrapp.ca" style={{
            display: 'inline-block',
            padding: '0.8rem 1.5rem',
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            border: '2px solid #667eea',
            borderRadius: '50px',
            color: 'white',
            textDecoration: 'none',
            fontWeight: 'bold',
            fontSize: '1rem',
            transition: 'all 0.3s'
          }}>
            Visit 3mpwrapp →
          </a>
        </div>

        <div style={{ textAlign: 'center', marginTop: '2rem' }}>
          <Link href="/" style={{
            color: '#667eea',
            textDecoration: 'none',
            fontSize: '0.9rem',
          }}>
            ← Back to Home
          </Link>
        </div>
      </div>
    </div>
  );
}
