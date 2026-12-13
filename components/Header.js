import Link from 'next/link';

export default function Header({ active }) {
  const navItems = [
    { href: '/', label: 'Home', icon: '🏠' },
    { href: '/the-eye', label: 'The Eye', icon: '👁️' },
    { href: '/targets', label: 'Targets', icon: '🎯' },
    { href: '/memes', label: 'Memes', icon: '🏛️' },
    { href: '/reports', label: 'Reports', icon: '📋' },
    { href: '/templates', label: 'Templates', icon: '📄' },
    { href: '/bills', label: 'Bills', icon: '🏛️' },
    { href: '/map', label: 'Map', icon: '🗺️' },
    { href: '/blog', label: 'Blog', icon: '📝' },
    { href: '/about', label: 'About', icon: 'ℹ️' },
    { href: '/contact', label: 'Contact', icon: '📧' },
  ];

  return (
    <nav style={{
      background: 'rgba(0,0,0,0.35)',
      padding: '0.85rem 2rem',
      borderBottom: '1px solid rgba(255,255,255,0.12)',
      position: 'sticky',
      top: 0,
      zIndex: 50,
      backdropFilter: 'blur(8px)',
    }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        <div style={{
          display: 'flex',
          gap: '0.5rem',
          flexWrap: 'wrap',
          alignItems: 'center',
        }}>
          <Link href="/" style={{
            color: '#667eea',
            textDecoration: 'none',
            fontWeight: '900',
            fontSize: '1.25rem',
            marginRight: '1rem',
            letterSpacing: '-0.5px',
          }}>
            Uns1L3nc3d Phoenix Rizin
          </Link>
          {navItems.map((item) => {
            const isActive = active === item.href;
            return (
              <Link key={item.href} href={item.href} style={{
                padding: '0.55rem 0.95rem',
                background: isActive ? 'rgba(102, 126, 234, 0.25)' : 'transparent',
                border: isActive ? '1px solid #667eea' : '1px solid rgba(255,255,255,0.18)',
                borderRadius: '6px',
                color: isActive ? '#ffffff' : '#b8c2d9',
                textDecoration: 'none',
                fontSize: '0.88rem',
                transition: 'all 0.2s',
                whiteSpace: 'nowrap',
              }}>
                {item.icon} {item.label}
              </Link>
            );
          })}
          <a href="https://3mpwrapp.ca" style={{
            padding: '0.55rem 1rem',
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            border: '2px solid #667eea',
            borderRadius: '6px',
            color: 'white',
            textDecoration: 'none',
            fontWeight: 'bold',
            fontSize: '0.88rem',
            transition: 'all 0.2s',
            whiteSpace: 'nowrap',
          }}>
            🔗 3mpwrapp
          </a>

          <div style={{
            display: 'flex',
            gap: '0.5rem',
            alignItems: 'center',
            borderLeft: '1px solid rgba(255,255,255,0.15)',
            paddingLeft: '1rem',
            marginLeft: '1rem',
          }}>
            <a href="mailto:Injuredworker34@gmail.com" style={{
              padding: '0.55rem 0.95rem',
              background: 'transparent',
              border: '1px solid rgba(255,255,255,0.18)',
              borderRadius: '6px',
              color: '#b8c2d9',
              textDecoration: 'none',
              fontSize: '0.88rem',
              whiteSpace: 'nowrap',
              transition: 'all 0.2s',
            }}>✉️</a>
            <a href="https://mastodon.social/@PhoenixRizin09" target="_blank" rel="noopener noreferrer" style={{
              padding: '0.55rem 0.95rem',
              background: 'transparent',
              border: '1px solid rgba(255,255,255,0.18)',
              borderRadius: '6px',
              color: '#b8c2d9',
              textDecoration: 'none',
              fontSize: '0.88rem',
              whiteSpace: 'nowrap',
              transition: 'all 0.2s',
            }}>🐘</a>
            <a href="https://bsky.app/profile/phoenixrizin09.bsky.social" target="_blank" rel="noopener noreferrer" style={{
              padding: '0.55rem 0.95rem',
              background: 'transparent',
              border: '1px solid rgba(255,255,255,0.18)',
              borderRadius: '6px',
              color: '#b8c2d9',
              textDecoration: 'none',
              fontSize: '0.88rem',
              whiteSpace: 'nowrap',
              transition: 'all 0.2s',
            }}>🦋</a>
            <a href="https://x.com/PhoenixRizin09" target="_blank" rel="noopener noreferrer" style={{
              padding: '0.55rem 0.95rem',
              background: 'transparent',
              border: '1px solid rgba(255,255,255,0.18)',
              borderRadius: '6px',
              color: '#b8c2d9',
              textDecoration: 'none',
              fontSize: '0.88rem',
              whiteSpace: 'nowrap',
              transition: 'all 0.2s',
            }}>𝕏</a>
            <a href="https://www.facebook.com/share/1ETRebsfJY/" target="_blank" rel="noopener noreferrer" style={{
              padding: '0.55rem 0.95rem',
              background: 'transparent',
              border: '1px solid rgba(255,255,255,0.18)',
              borderRadius: '6px',
              color: '#b8c2d9',
              textDecoration: 'none',
              fontSize: '0.88rem',
              whiteSpace: 'nowrap',
              transition: 'all 0.2s',
            }}>📘</a>
            <a href="https://www.instagram.com/phoenixrizin09?jplx=MWVldG5obW05eWtlcQ==" target="_blank" rel="noopener noreferrer" style={{
              padding: '0.55rem 0.95rem',
              background: 'transparent',
              border: '1px solid rgba(255,255,255,0.18)',
              borderRadius: '6px',
              color: '#b8c2d9',
              textDecoration: 'none',
              fontSize: '0.88rem',
              whiteSpace: 'nowrap',
              transition: 'all 0.2s',
            }}>📷</a>
          </div>
        </div>
      </div>
    </nav>
  );
}
