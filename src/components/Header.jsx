import React from 'react';
import { ShieldCheck, Moon, Sun, FileCode } from 'lucide-react';

// ponytail: clean header with dark mode toggle and privacy status badge
export default function Header({ theme, toggleTheme }) {
  return (
    <header style={{
      borderBottom: '1px solid var(--border)',
      backgroundColor: 'var(--bg-card)',
      backdropFilter: 'blur(8px)',
      position: 'sticky',
      top: 0,
      zIndex: 40,
      transition: 'var(--transition)'
    }}>
      <div className="container" style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        height: '70px'
      }}>
        {/* Brand Logo */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <div style={{
            width: '40px',
            height: '40px',
            borderRadius: 'var(--radius-md)',
            background: 'linear-gradient(135deg, #2563eb, #3b82f6)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: '#ffffff',
            boxShadow: '0 4px 12px rgba(37, 99, 235, 0.3)'
          }}>
            <FileCode size={24} />
          </div>
          <div>
            <div style={{ fontWeight: 700, fontSize: '1.2rem', color: 'var(--text-main)', letterSpacing: '-0.02em' }}>
              DocConvert <span style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--primary)', verticalAlign: 'super' }}>PRO</span>
            </div>
            <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
              Word ↔ PDF Converter
            </div>
          </div>
        </div>

        {/* Security Badge & Theme Toggle */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <div className="badge badge-success" style={{ padding: '0.4rem 0.8rem', fontSize: '0.75rem' }}>
            <ShieldCheck size={14} />
            <span>Zero Data Storage • 100% Client-Side</span>
          </div>

          <button
            onClick={toggleTheme}
            className="btn btn-secondary"
            style={{
              width: '42px',
              height: '42px',
              padding: 0,
              borderRadius: 'var(--radius-full)',
              color: 'var(--text-main)'
            }}
            title={theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
            aria-label="Toggle theme"
          >
            {theme === 'dark' ? <Sun size={18} color="#f59e0b" /> : <Moon size={18} />}
          </button>
        </div>
      </div>
    </header>
  );
}
