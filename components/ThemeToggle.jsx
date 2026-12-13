import Link from 'next/link';
import { useTheme } from './ThemeContext';

const THEME_LABELS = {
  dark: 'Dark Mode',
  light: 'Light Mode',
  'high-contrast': 'High Contrast Mode',
};

const THEME_ICONS = {
  dark: '🌙',
  light: '☀️',
  'high-contrast': '♿',
};

export default function ThemeToggle() {
  const { theme, cycleTheme, themes } = useTheme();
  const nextTheme = themes[(themes.indexOf(theme) + 1) % themes.length];

  return (
    <button
      onClick={cycleTheme}
      aria-label={`Switch to ${THEME_LABELS[nextTheme]}`}
      title={`Current: ${THEME_LABELS[theme]}. Switch to ${THEME_LABELS[nextTheme]}`}
      style={{
        background: 'transparent',
        border: '2px solid currentColor',
        borderRadius: '6px',
        color: 'inherit',
        cursor: 'pointer',
        fontSize: '1.25rem',
        padding: '0.5rem',
        transition: 'all 0.2s',
      }}
    >
      <span style={{ display: 'inline-block', transition: 'transform 0.3s ease' }}>
        {THEME_ICONS[theme]}
      </span>
      <span style={{ position: 'absolute', width: 1, height: 1, padding: 0, margin: -1, overflow: 'hidden', clip: 'rect(0, 0, 0, 0)', whiteSpace: 'nowrap', border: 0 }}>
        Switch theme to {THEME_LABELS[nextTheme]}
      </span>
    </button>
  );
}
