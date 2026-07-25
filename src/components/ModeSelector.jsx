import React from 'react';
import { FileText, FileSpreadsheet, ArrowRightLeft } from 'lucide-react';


export default function ModeSelector({ mode, setMode, disabled }) {
  return (
    <div style={{ textAlign: 'center', margin: '1.5rem 0' }}>
      <div className="mode-selector-group">
        <button
          onClick={() => !disabled && setMode('word-to-pdf')}
          disabled={disabled}
          className="btn mode-selector-btn"
          style={{
            backgroundColor: mode === 'word-to-pdf' ? 'var(--bg-card)' : 'transparent',
            color: mode === 'word-to-pdf' ? 'var(--primary)' : 'var(--text-muted)',
            boxShadow: mode === 'word-to-pdf' ? 'var(--shadow-sm)' : 'none',
            border: mode === 'word-to-pdf' ? '1px solid var(--border)' : '1px solid transparent',
            padding: '0.6rem 1.25rem',
            fontSize: '0.9rem',
            fontWeight: 600,
            borderRadius: 'var(--radius-md)',
            opacity: disabled ? 0.6 : 1,
            cursor: disabled ? 'not-allowed' : 'pointer'
          }}
        >
          <FileText size={18} />
          Word to PDF
        </button>

        <button
          onClick={() => !disabled && setMode('pdf-to-word')}
          disabled={disabled}
          className="btn mode-selector-btn"
          style={{
            backgroundColor: mode === 'pdf-to-word' ? 'var(--bg-card)' : 'transparent',
            color: mode === 'pdf-to-word' ? 'var(--primary)' : 'var(--text-muted)',
            boxShadow: mode === 'pdf-to-word' ? 'var(--shadow-sm)' : 'none',
            border: mode === 'pdf-to-word' ? '1px solid var(--border)' : '1px solid transparent',
            padding: '0.6rem 1.25rem',
            fontSize: '0.9rem',
            fontWeight: 600,
            borderRadius: 'var(--radius-md)',
            opacity: disabled ? 0.6 : 1,
            cursor: disabled ? 'not-allowed' : 'pointer'
          }}
        >
          <FileSpreadsheet size={18} />
          PDF to Word
        </button>
      </div>

      <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginTop: '0.75rem', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.4rem' }}>
        <ArrowRightLeft size={14} />
        <span>
          {mode === 'word-to-pdf'
            ? 'Convert Microsoft Word (.docx) documents into standard PDF files'
            : 'Extract and convert Adobe PDF (.pdf) documents into editable Word (.docx) files'}
        </span>
      </div>
    </div>
  );
}
