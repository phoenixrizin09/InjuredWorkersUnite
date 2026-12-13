import Link from 'next/link';
import ThemeToggle from './ThemeToggle';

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
      position: 'sticky',
      top: 0,
      zIndex: 9999,
      background: '#050505',
      borderBottom: '2px solid #00f2fe',
      padding: '0.85rem 2rem',
      backdropFilter: 'blur(12px)',
      boxShadow: '0 4px 20px rgba(0, 242, 254, 0.15)',
    }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        <div style={{
          display: 'flex',
          gap: '0.5rem',
          flexWrap: 'wrap',
          alignItems: 'center',
        }}>
          <Link href="/" style={{
            color: '#39ff14',
            textDecoration: 'none',
            fontWeight: '900',
            fontSize: '1.25rem',
            marginRight: '1rem',
            letterSpacing: '-0.5px',
            textShadow: '0 0 10px rgba(57, 255, 20, 0.5)',
          }}>
            Uns1L3nc3d Phoenix Rizin
          </Link>
          {navItems.map((item) => {
            const isActive = active === item.href;
            return (
              <Link key={item.href} href={item.href} style={{
                padding: '0.55rem 0.95rem',
                background: isActive ? 'rgba(57, 255, 20, 0.15)' : 'transparent',
                border: isActive ? '1px solid #39ff14' : '1px solid rgba(0, 242, 254, 0.3)',
                borderRadius: '6px',
                color: isActive ? '#ffffff' : '#b8c2d9',
                textDecoration: 'none',
                fontSize: '0.88rem',
                transition: 'all 0.2s',
                whiteSpace: 'nowrap',
                textShadow: isActive ? '0 0 10px rgba(57, 255, 20, 0.6)' : 'none',
              }}>
                {item.icon} {item.label}
              </Link>
            );
          })}
          <a href="https://3mpwrapp.ca" style={{
            marginLeft: 'auto',
            padding: '0.55rem 1rem',
            background: 'linear-gradient(135deg, #00f2fe 0%, #39ff14 100%)',
            border: '2px solid #00f2fe',
            borderRadius: '6px',
            color: '#000000',
            textDecoration: 'none',
            fontWeight: 'bold',
            fontSize: '0.88rem',
            transition: 'all 0.2s',
            whiteSpace: 'nowrap',
            boxShadow: '0 0 15px rgba(0, 242, 254, 0.4)',
          }}>
            🔗 3mpwrapp
          </a>

          <div style={{
            display: 'flex',
            gap: '0.5rem',
            alignItems: 'center',
            borderLeft: '1px solid rgba(0, 242, 254, 0.15)',
            paddingLeft: '1rem',
            marginLeft: '1rem',
          }}>
            <ThemeToggle />
            <a href="mailto:Injuredworker34@gmail.com" style={{
              padding: '0.55rem 0.95rem',
              background: 'transparent',
              border: '1px solid rgba(0, 242, 254, 0.3)',
              borderRadius: '6px',
              color: '#39ff14',
              textDecoration: 'none',
              fontSize: '0.88rem',
              whiteSpace: 'nowrap',
              transition: 'all 0.2s',
            }}>✉️</a>
            <a href="https://mastodon.social/@PhoenixRizin09" target="_blank" rel="noopener noreferrer" style={{
              padding: '0.55rem 0.95rem',
              background: 'transparent',
              border: '1px solid rgba(0, 242, 254, 0.3)',
              borderRadius: '6px',
              color: '#00f2fe',
              textDecoration: 'none',
              fontSize: '0.88rem',
              whiteSpace: 'nowrap',
              transition: 'all 0.2s',
            }}>🐘</a>
            <a href="https://bsky.app/profile/phoenixrizin09.bsky.social" target="_blank" rel="noopener noreferrer" style={{
              padding: '0.55rem 0.95rem',
              background: 'transparent',
              border: '1px solid rgba(0, 242, 254, 0.3)',
              borderRadius: '6px',
              color: '#00f2fe',
              textDecoration: 'none',
              fontSize: '0.88rem',
              whiteSpace: 'nowrap',
              transition: 'all 0.2s',
            }}>🦋</a>
            <a href="https://x.com/PhoenixRizin09" target="_blank" rel="noopener noreferrer" style={{
              padding: '0.55rem 0.95rem',
              background: 'transparent',
              border: '1px solid rgba(0, 242, 254, 0.3)',
              borderRadius: '6px',
              color: '#39ff14',
              textDecoration: 'none',
              fontSize: '0.88rem',
              whiteSpace: 'nowrap',
              transition: 'all 0.2s',
            }}>𝕏</a>
            <a href="https://www.facebook.com/share/1ETRebsfJY/" target="_blank" rel="noopener noreferrer" style={{
              padding: '0.55rem 0.95rem',
              background: 'transparent',
              border: '1px solid rgba(0, 242, 254, 0.3)',
              borderRadius: '6px',
              color: '#00f2fe',
              textDecoration: 'none',
              fontSize: '0.88rem',
              whiteSpace: 'nowrap',
              transition: 'all 0.2s',
            }}>📘</a>
            <a href="https://www.instagram.com/phoenixrizin09?jplx=MWVldG5obW05eWtlcQ==" target="_blank" rel="noopener noreferrer" style={{
              padding: '0.55rem 0.95rem',
              background: 'transparent',
              border: '1px solid rgba(0, 242, 254, 0.3)',
              borderRadius: '6px',
              color: '#39ff14',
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
