import React from 'react';
import { Loader2, ShieldCheck, XCircle } from 'lucide-react';

// ponytail: clean progress indicator with animated percent bar and status message
export default function ProgressIndicator({ progress, statusMessage, onCancel }) {
  return (
    <div className="card animate-fade-in" style={{ textAlign: 'center', padding: '2.5rem 2rem' }}>
      <div style={{
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        width: '56px',
        height: '56px',
        borderRadius: 'var(--radius-full)',
        backgroundColor: 'var(--primary-light)',
        color: 'var(--primary)',
        marginBottom: '1.25rem'
      }}>
        <Loader2 size={30} className="animate-spin" style={{ animation: 'spin 1s linear infinite' }} />
      </div>

      <style>{`
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
      `}</style>

      <h3 style={{ fontSize: '1.2rem', fontWeight: 700, color: 'var(--text-main)', marginBottom: '0.4rem' }}>
        Converting Document... ({progress}%)
      </h3>

      <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)', marginBottom: '1.5rem' }}>
        {statusMessage || 'Processing client-side in browser memory...'}
      </p>

      {/* Progress Bar Container */}
      <div className="progress-bar-bg" style={{ marginBottom: '1.5rem' }}>
        <div
          className="progress-bar-fill"
          style={{ width: `${Math.min(100, Math.max(0, progress))}%` }}
        />
      </div>

      <div style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        fontSize: '0.8rem',
        color: 'var(--text-muted)'
      }}>
        <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.3rem', color: 'var(--success)' }}>
          <ShieldCheck size={14} /> Zero Data Storage Active
        </span>

        <button
          onClick={onCancel}
          style={{
            background: 'none',
            border: 'none',
            color: 'var(--error)',
            cursor: 'pointer',
            fontWeight: 500,
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.3rem'
          }}
        >
          <XCircle size={14} /> Cancel
        </button>
      </div>
    </div>
  );
}
