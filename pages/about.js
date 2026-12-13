import Link from 'next/link';
import Header from '../components/Header';

export default function About() {
  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #050505 0%, #001a1a 50%, #050505 100%)',
      color: '#e0f7fa',
      fontFamily: 'system-ui, -apple-system, sans-serif',
      padding: '2rem',
    }}>
      <Header active="/about" />

      <div style={{ maxWidth: '800px', margin: '0 auto' }} id="main-content">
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
            About Uns1L3nc3d Phoenix Rizin
          </h1>
          <p style={{ fontSize: '1.1rem', opacity: 0.9, marginBottom: '0.5rem' }}>
            The creative & awareness extension of 3mpwrapp
          </p>
          <p style={{ fontSize: '0.9rem', color: '#b8c2d9', fontStyle: 'italic', fontWeight: 'bold' }}>
            One moment. That's all it took.
          </p>
        </div>

        <div style={{ marginBottom: '3rem' }}>
          <h2 style={{ color: '#7b1fa2', marginTop: 0, fontSize: '1.5rem', marginBottom: '1rem' }}>
            🩹 What Happened
          </h2>
          <p style={{ color: '#b8c2d9', lineHeight: '1.9', marginBottom: '1rem', textAlign: 'left' }}>
            I was a PSW (Personal Support Worker). It was my passion — I gave it my everything. I loved being
            with my clients and advocating for them. Nursing school was in my books; my goal was to become a
            nurse.
          </p>
          <p style={{ color: '#b8c2d9', lineHeight: '1.9', marginBottom: '1rem', textAlign: 'left' }}>
            Then, <strong>in one moment</strong>, I was severely injured from my neck to my tailbone. My mobility
            became limited. My entire life changed that day. Becoming an injured worker was never in my plan.
          </p>
          <p style={{ color: '#b8c2d9', lineHeight: '1.9', marginBottom: '1rem', textAlign: 'left' }}>
            It will be <strong>6 years in February 2027</strong>. This unknown, foreign life has been a roller
            coaster — a nightmare that never ends. Adjusting to a new life, to accommodations and limitations,
            to rehabilitation — and on top of that, advocating for myself for the help I truly need to continue.
          </p>
          <p style={{ color: '#b8c2d9', lineHeight: '1.9', marginBottom: '1rem', textAlign: 'left' }}>
            I was unable to continue my return-to-work plan. I was deemed to have reached <strong>MMR</strong> —
            Max Medical Recovery. Everything got cut off: no treatments, zero payments. Despite all the
            denials — [X denials, [Y] months without treatment, [Z] appeals — I'm still pushing my way through life.
          </p>
          <p style={{ color: '#b8c2d9', lineHeight: '1.9', marginBottom: '1rem', textAlign: 'left' }}>
            My memes are my creative outlet — funny, satirical, real. <strong>3mpwrapp is my precious</strong>: all
            of my lived experiences, real-time data, turned into accountability and true justice.
          </p>
        </div>

        <div style={{ marginBottom: '3rem' }}>
          <h2 style={{ color: '#7b1fa2', marginTop: 0, fontSize: '1.5rem', marginBottom: '1rem' }}>
            🏛️ Why This Site Exists
          </h2>
          <p style={{ color: '#b8c2d9', lineHeight: '1.9', marginBottom: '1rem', textAlign: 'left' }}>
            <strong>Uns1L3nc3d Phoenix Rizin</strong> — like the phoenix, we rize from the ashes. Personal
            advocacy, activism, creative outlet — and the creative & awareness extension of 3mpwrapp.
          </p>
          <p style={{ color: '#b8c2d9', lineHeight: '1.9', marginBottom: '1rem', textAlign: 'left' }}>
            The numerology: <strong>1 + 3 = 4</strong> (stability, foundation) — or read as <strong>13</strong>
            (transformation). We are unsilenced, and we are rising.
          </p>
        </div>

        <div style={{ marginBottom: '3rem' }}>
          <h2 style={{ color: '#7b1fa2', marginTop: 0, fontSize: '1.5rem', marginBottom: '1rem' }}>
            ⚖️ What I Believe
          </h2>
          <p style={{ color: '#b8c2d9', lineHeight: '1.9', marginBottom: '1rem', textAlign: 'left' }}>
            Justice, accountability, and accessibility must be at the forefront — not stigma, not bashing the
            most vulnerable.
          </p>
          <p style={{ color: '#b8c2d9', lineHeight: '1.9', marginBottom: '1rem', textAlign: 'left', fontWeight: 'bold' }}>
            At the end of the day, we are all one moment away from life-altering circumstances.
          </p>
          <p style={{ color: '#b8c2d9', lineHeight: '1.9', marginBottom: '1rem', textAlign: 'left' }}>
            Every person in every 3mpwrapp user base — injured workers, persons with disabilities,
            Indigenous peoples, families, veterans, seniors, the public, allies, advocates,
            WSIB/WSIAT claimants, creative resistance — deserves way better.
          </p>
          <div style={{
            background: 'rgba(255,255,255,0.08)',
            borderLeft: '4px solid #7b1fa2',
            padding: '1.5rem',
            margin: '1.5rem 0',
            borderRadius: '0 8px 8px 0',
          }}>
            <p style={{ color: '#e0e0e0', fontSize: '1.1rem', lineHeight: '1.8', margin: 0, fontStyle: 'italic' }}>
              "We are all the backbone of our communities — locally, provincially, Canada-wide, worldwide."
            </p>
          </div>
          <p style={{ color: '#b8c2d9', lineHeight: '1.9', marginBottom: '1rem', textAlign: 'left' }}>
            This is about humanity, bringing us closer together, reconnecting with nature and each other.
            A world with dignity and compassion. Accessibility, accommodations, accountability, justice —
            at the forefront, always.
          </p>
        </div>

        <div style={{ marginBottom: '3rem' }}>
          <h2 style={{ color: '#7b1fa2', marginTop: 0, fontSize: '1.5rem', marginBottom: '1rem' }}>
            🗣️ Breaking the Silence
          </h2>
          <p style={{ color: '#b8c2d9', lineHeight: '1.9', marginBottom: '1rem', textAlign: 'left' }}>
            As a disabled injured worker, I shut down. People didn't listen. I didn't feel heard.
            But I can no longer remain silent.
          </p>
          <p style={{ color: '#b8c2d9', lineHeight: '1.9', marginBottom: '1rem', textAlign: 'left' }}>
            I'm using the tools I learned at <strong>New Directions Speakers School</strong> —
            channeling them through 3mpwrapp, finding my voice, speaking up. This site is that voice.
            Not asking permission. Not waiting to be heard. Speaking.
          </p>
        </div>

        <div style={{ marginBottom: '3rem' }}>
          <h2 style={{ color: '#7b1fa2', marginTop: 0, fontSize: '1.5rem', marginBottom: '1rem' }}>
            🎨 Why Memes Matter
          </h2>
          <p style={{ color: '#b8c2d9', lineHeight: '1.9', marginBottom: '1rem', textAlign: 'left' }}>
            My memes are my funny, creative, satirical outlet. They say what words sometimes can't — about
            the injustice, the resilience, the humour of navigating systems that weren't built for us.
          </p>
        </div>

        <div style={{ marginBottom: '3rem' }}>
          <h2 style={{ color: '#7b1fa2', marginTop: 0, fontSize: '1.5rem', marginBottom: '1rem' }}>
            🤝 What You Can Do
          </h2>
          <p style={{ color: '#b8c2d9', lineHeight: '1.9', marginBottom: '1rem', textAlign: 'left' }}>
            Be inspired to take action. Speak up. Join communities and organisations. Help empower each other
            — every single one of us. Actions louder than words, but bigger numbers of people coming together
            have a big impact that can bring change.
          </p>
          <p style={{ color: '#b8c2d9', lineHeight: '1.9', marginBottom: '1.5rem', textAlign: 'left', fontWeight: 'bold' }}>
            We all deserve better.
          </p>
          <div style={{
            display: 'flex',
            gap: '1rem',
            flexWrap: 'wrap',
            justifyContent: 'center',
            marginBottom: '1rem',
          }}>
            <a href="https://3mpwrapp.ca" style={{
              padding: '0.8rem 1.5rem',
              background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
              border: '2px solid #667eea',
              borderRadius: '8px',
              color: 'white',
              textDecoration: 'none',
              fontWeight: 'bold',
              fontSize: '0.95rem',
              transition: 'all 0.2s'
            }}>
              🔗 Visit 3mpwrapp
            </a>
            <a href="mailto:Injuredworker34@gmail.com" style={{
              padding: '0.8rem 1.5rem',
              background: 'transparent',
              border: '2px solid #667eea',
              borderRadius: '8px',
              color: '#667eea',
              textDecoration: 'none',
              fontWeight: 'bold',
              fontSize: '0.95rem',
              transition: 'all 0.2s'
            }}>
              ✉️ Share Your Story
            </a>
          </div>
          <p style={{ color: '#b8c2d9', fontSize: '0.9rem', textAlign: 'left' }}>
            File an appeal · Contact your MPP · Join a community organisation · Support someone who's been
            denied. Every action counts.
          </p>
        </div>
      </div>
    </div>
  );
}
