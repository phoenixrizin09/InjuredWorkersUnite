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
            My Story — Uns1L3nc3d Phoenix Rizin
          </h2>

          <h3 style={{ color: '#667eea', marginBottom: '0.75rem', fontSize: '1.2rem' }}>
            🩹 My Personal Journey
          </h3>
          <p style={{ color: '#b8c2d9', lineHeight: '1.9', marginBottom: '1rem', textAlign: 'left' }}>
            I was a PSW (Personal Support Worker). It was my passion — I gave it my everything. I loved being
            with my clients and advocating for them. Nursing school was in my books; my goal was to become a
            nurse. Then, in one moment, I was severely injured from my neck to my tailbone. My mobility became
            limited. My entire life changed that day. Becoming an injured worker was never in my plan.
          </p>
          <p style={{ color: '#b8c2d9', lineHeight: '1.9', marginBottom: '1rem', textAlign: 'left' }}>
            It will be 6 years in February 2027. This unknown, foreign life has been a roller coaster — a
            nightmare that never ends. Not only adjusting to a new life, to accommodations and limitations, to
            rehabilitation, but also advocating for myself for the help I truly need in order to continue. I was
            unable to continue my return-to-work plan. I was deemed to have reached MMR — Max Medical
            Recovery. Everything got cut off: no treatments, zero payments. Despite all the denials, I'm still
            pushing my way through life.
          </p>
          <p style={{ color: '#b8c2d9', lineHeight: '1.9', marginBottom: '1rem', textAlign: 'left' }}>
            My memes are my creative outlet — funny, satirical, real. <strong>3mpwrapp is my precious</strong>: all
            of my lived experiences, real-time data, turned into accountability and true justice.
          </p>

          <h3 style={{ color: '#667eea', marginBottom: '0.75rem', fontSize: '1.2rem' }}>
            🏛️ About the Name — Uns1L3nc3d Phoenix Rizin
          </h3>
          <p style={{ color: '#b8c2d9', lineHeight: '1.9', marginBottom: '1rem', textAlign: 'left' }}>
            Like the phoenix, we rize from the ashes. Personal advocacy, activism, creative outlet — and the
            creative & awareness extension of 3mpwrapp. The numerology: <strong>1 + 3 = 4</strong> (stability,
            foundation) — or read as <strong>13</strong> (transformation). We are unsilenced, and we are rising.
          </p>

          <h3 style={{ color: '#667eea', marginBottom: '0.75rem', fontSize: '1.2rem' }}>
            ⚖️ What I Want Visitors to Understand
          </h3>
          <p style={{ color: '#b8c2d9', lineHeight: '1.9', marginBottom: '1rem', textAlign: 'left' }}>
            Justice, accountability, and accessibility must be at the forefront — not stigma, not bashing the
            most vulnerable. At the end of the day, we are all one moment away from life-altering circumstances.
            Every person in every 3mpwrapp user base — injured workers, disability advocates, seniors,
            WSIB/WSIAT claimants, creative resistance — deserves way better. We are all the backbone of our
            communities, locally, provincially, Canada-wide, worldwide. This is about humanity, bringing us
            closer together, reconnecting with nature and each other. A world with dignity and compassion.
          </p>

          <h3 style={{ color: '#667eea', marginBottom: '0.75rem', fontSize: '1.2rem' }}>
            🎨 My Memes
          </h3>
          <p style={{ color: '#b8c2d9', lineHeight: '1.9', marginBottom: '1rem', textAlign: 'left' }}>
            My memes are my funny, creative, satirical outlet. They say what words sometimes can't — about the
            injustice, the resilience, the humour of navigating systems that weren't built for us.
          </p>

          <h3 style={{ color: '#667eea', marginBottom: '0.75rem', fontSize: '1.2rem' }}>
            🤝 What I Hope You'll Do
          </h3>
          <p style={{ color: '#b8c2d9', lineHeight: '1.9', marginBottom: '1rem', textAlign: 'left' }}>
            Be inspired to take action. Speak up. Join communities and organisations. Help empower each other
            — every single one of us. Actions louder than words, but bigger numbers of people coming together
            have a big impact that can bring change. We all deserve better.
          </p>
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
