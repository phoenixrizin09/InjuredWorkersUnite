import Link from 'next/link';
import Header from '../components/Header';

export default function Blog() {
  const posts = [
    {
      title: 'Denial Is Not a Strategy',
      date: 'Dec 12, 2026',
      excerpt: 'Why WSIB claim denials spike in winter and what injured workers can do about it. Pattern recognition from 847 affected workers across the 3mpwrapp injured worker user base.',
      href: '/blog/denial-not-strategy',
    },
    {
      title: 'The Flywheel Effect',
      date: 'Dec 10, 2026',
      excerpt: 'How 3mpwrapp flywheels compound across every user base — injured workers, disability advocates, seniors, and creative resistance. Small actions, exponential results.',
      href: '/blog/flywheel-effect',
    },
    {
      title: 'My Memes, My Rules',
      date: 'Dec 8, 2026',
      excerpt: 'Why I refuse the "denial squad" framing and create my own memes. Personal creative resistance spanning every 3mpwrapp user base.',
      href: '/blog/memes-my-rules',
    },
    {
      title: 'Bill 105: Chronic Stress & the Workplace',
      date: 'Dec 5, 2026',
      excerpt: 'Ontario legislation addressing chronic stress and mental health at work. What it means for injured workers and disability advocates.',
      href: '/blog/bill-105',
    },
  ];

  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #050505 0%, #001a1a 50%, #050505 100%)',
      color: '#e0f7fa',
      fontFamily: 'system-ui, -apple-system, sans-serif',
      padding: '2rem'
    }}>
      <Header active="/blog" />

      <div style={{ maxWidth: '800px', margin: '0 auto' }} id="main-content">
        <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
          <div style={{ fontSize: '4rem', marginBottom: '0.5rem' }}>📝</div>
          <h1 style={{
            fontSize: 'clamp(2rem, 5vw, 3.5rem)',
            fontWeight: '900',
            marginBottom: '0.5rem',
            background: 'linear-gradient(90deg, #4facfe 0%, #00f2fe 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
          }}>
            Blog
          </h1>
          <p style={{ fontSize: '1.1rem', opacity: 0.8, marginBottom: '0.5rem' }}>
            Personal reflections, advocacy notes, and 3mpwrapp field reports
          </p>
          <p style={{ fontSize: '0.9rem', color: '#888', fontStyle: 'italic' }}>
            All posts connect back to at least one 3mpwrapp user base
          </p>
        </div>

        <div style={{
          display: 'flex',
          flexDirection: 'column',
          gap: '1.5rem',
        }}>
          {posts.map((post) => (
            <div key={post.href} style={{
              background: 'rgba(255,255,255,0.03)',
              border: '1px solid #333',
              borderRadius: '15px',
              padding: '1.5rem',
              transition: 'all 0.2s',
            }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.75rem' }}>
                <Link href={post.href} style={{
                  fontSize: '1.4rem',
                  fontWeight: '800',
                  color: '#4facfe',
                  textDecoration: 'none',
                  marginBottom: '0.25rem',
                  display: 'block',
                }}>
                  {post.title}
                </Link>
                <span style={{ fontSize: '0.8rem', color: '#888', background: 'rgba(255,255,255,0.05)', padding: '0.2rem 0.6rem', borderRadius: '4px' }}>
                  {post.date}
                </span>
              </div>
              <p style={{ color: '#b8c2d9', fontSize: '0.95rem', lineHeight: '1.7', margin: 0 }}>
                {post.excerpt}
              </p>
            </div>
          ))}
        </div>

        <div style={{
          marginTop: '3rem',
          padding: '2rem',
          background: 'rgba(102, 126, 234, 0.08)',
          border: '1px solid rgba(102, 126, 234, 0.2)',
          borderRadius: '15px',
          textAlign: 'center',
        }}>
          <p style={{ color: '#667eea', fontWeight: 'bold', marginBottom: '0.5rem', fontSize: '0.9rem' }}>
            More posts coming
          </p>
          <p style={{ color: '#b8c2d9', fontSize: '0.9rem', margin: 0 }}>
            New posts added as actions are taken and lessons are learned across all 3mpwrapp user bases.
          </p>
        </div>
      </div>
    </div>
  );
}
