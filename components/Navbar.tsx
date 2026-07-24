import React from 'react';

interface NavbarProps {
  apiKey: string;
  onOpenKeyModal: () => void;
}

export function Navbar({ apiKey, onOpenKeyModal }: NavbarProps) {
  const hasKey = apiKey.trim().length > 0;

  return (
    <header style={styles.navbar}>
      <div style={styles.brand}>
        <div style={styles.logoBadge}>🤖</div>
        <div>
          <h1 style={styles.title}>AI README Generator</h1>
          <span style={styles.subtitle}>DevForge Project #07</span>
        </div>
      </div>

      <div style={styles.actions}>
        <button style={styles.keyButton} onClick={onOpenKeyModal}>
          <span style={{ color: hasKey ? '#3fb950' : '#8b949e' }}>●</span>
          {hasKey ? ' Gemini API Key Active' : ' Configure Gemini Key'}
        </button>
        <a
          href="https://github.com/DevForge"
          target="_blank"
          rel="noreferrer"
          style={styles.githubLink}
        >
          DevForge GitHub
        </a>
      </div>
    </header>
  );
}

const styles: Record<string, React.CSSProperties> = {
  navbar: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '16px 24px',
    backgroundColor: 'var(--bg-card)',
    borderBottom: '1px solid var(--border-color)',
  },
  brand: {
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
  },
  logoBadge: {
    fontSize: '24px',
    padding: '6px 10px',
    backgroundColor: 'rgba(88, 166, 255, 0.15)',
    borderRadius: '8px',
  },
  title: {
    fontSize: '18px',
    fontWeight: 'bold',
    color: 'var(--text-primary)',
    margin: 0,
  },
  subtitle: {
    fontSize: '12px',
    fontWeight: '600',
    color: 'var(--accent-blue)',
  },
  actions: {
    display: 'flex',
    alignItems: 'center',
    gap: '16px',
  },
  keyButton: {
    padding: '8px 14px',
    backgroundColor: 'var(--bg-dark)',
    color: 'var(--text-primary)',
    border: '1px solid var(--border-color)',
    borderRadius: '6px',
    cursor: 'pointer',
    fontSize: '13px',
    fontWeight: '500',
  },
  githubLink: {
    fontSize: '13px',
    color: 'var(--text-muted)',
  },
};
