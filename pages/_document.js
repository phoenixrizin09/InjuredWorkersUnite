import { Html, Head, Main, NextScript } from 'next/document';

export default function Document() {
  return (
    <Html lang="en">
      <Head>
        {/* Cloudflare Web Analytics */}
        <script
          defer
          src="https://static.cloudflareinsights.com/beacon.min.js"
          data-cf-beacon='{"token": "YOUR_CLOUDFLARE_MEASUREMENT_TOKEN_HERE"}'
        ></script>
        <style jsx>{`
          :root {
            --bg-color: #050505;
            --text-color: #e0f7fa;
            --accent-color: #00f2fe;
            --accent-color-2: #39ff14;
            --surface-color: rgba(255, 255, 255, 0.05);
            --border-color: rgba(0, 242, 254, 0.3);
            --focus-color: #39ff14;
          }

          [data-theme="light"] {
            --bg-color: #ffffff;
            --text-color: #1a1a2e;
            --accent-color: #0066cc;
            --accent-color-2: #00aa00;
            --surface-color: rgba(0, 0, 0, 0.05);
            --border-color: rgba(0, 102, 204, 0.3);
            --focus-color: #0066cc;
          }

          [data-theme="high-contrast"] {
            --bg-color: #000000;
            --text-color: #ffffff;
            --accent-color: #ffff00;
            --accent-color-2: #ff00ff;
            --surface-color: #000000;
            --border-color: #ffffff;
            --focus-color: #ffff00;
          }

          html {
            background-color: var(--bg-color);
            color: var(--text-color);
            line-height: 1.6;
          }

          body {
            background-color: var(--bg-color);
            color: var(--text-color);
            margin: 0;
            padding: 0;
          }

          * {
            box-sizing: border-box;
          }

          a {
            color: var(--accent-color);
            text-decoration: none;
            border-bottom: 1px solid transparent;
            transition: border-color 0.2s;
          }

          a:hover {
            border-bottom-color: var(--accent-color);
          }

          .skip-link {
            position: absolute;
            top: -100px;
            left: 0;
            background: var(--accent-color);
            color: var(--bg-color);
            padding: 0.75rem 1.5rem;
            z-index: 10000;
            border-radius: 0 0 8px 8px;
            text-decoration: none;
            font-weight: bold;
            transition: top 0.3s;
          }

          .skip-link:focus {
            top: 0;
            outline: 3px solid var(--focus-color);
            outline-offset: 2px;
          }

          *:focus-visible {
            outline: 3px solid var(--focus-color);
            outline-offset: 2px;
          }

          button {
            cursor: pointer;
            font-family: inherit;
          }

          @media (prefers-reduced-motion: reduce) {
            * {
              animation-duration: 0.01ms !important;
              animation-iteration-count: 1 !important;
              transition-duration: 0.01ms !important;
              scroll-behavior: auto !important;
            }
          }
        `}</style>
      </Head>
      <body>
        <Main />
        <NextScript />
      </body>
    </Html>
  );
}
