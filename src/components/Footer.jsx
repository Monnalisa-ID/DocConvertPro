import React from 'react';
import { Shield, Keyboard } from 'lucide-react';

// ponytail: minimal footer with keyboard shortcuts guide modal toggle
export default function Footer({ onOpenShortcuts }) {
  return (
    <footer style={{
      borderTop: '1px solid var(--border)',
      backgroundColor: 'var(--bg-card)',
      marginTop: 'auto',
      padding: '1.5rem 0',
      fontSize: '0.85rem',
      color: 'var(--text-muted)'
    }}>
      <div className="container" style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        flexWrap: 'wrap',
        gap: '1rem'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
          <Shield size={16} color="var(--primary)" />
          <span>DocConvert PRO • Zero Server Storage Engine</span>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '1.25rem' }}>
          <button
            onClick={onOpenShortcuts}
            style={{
              background: 'none',
              border: 'none',
              color: 'var(--text-muted)',
              cursor: 'pointer',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.35rem',
              fontSize: '0.85rem'
            }}
          >
            <Keyboard size={14} /> Keyboard Shortcuts
          </button>

          <span>© {new Date().getFullYear()} DocConvert</span>
        </div>
      </div>
    </footer>
  );
}
