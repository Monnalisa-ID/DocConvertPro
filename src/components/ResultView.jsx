import React, { useState } from 'react';
import { Download, CheckCircle2, RefreshCw, Eye, FileCheck, ShieldCheck } from 'lucide-react';


export default function ResultView({ result, mode, onReset }) {
  const [activeTab, setActiveTab] = useState('preview');

  if (!result) return null;

  const handleDownload = () => {
    const link = document.createElement('a');
    link.href = result.previewUrl;
    link.download = result.outputName;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="card animate-fade-in" style={{ padding: '2rem' }}>
      {/* Top Banner */}
      <div style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        flexWrap: 'wrap',
        gap: '1rem',
        paddingBottom: '1.5rem',
        borderBottom: '1px solid var(--border)',
        marginBottom: '1.5rem'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <div style={{
            width: '44px',
            height: '44px',
            borderRadius: 'var(--radius-full)',
            backgroundColor: 'var(--success-light)',
            color: 'var(--success)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
          }}>
            <CheckCircle2 size={26} />
          </div>
          <div>
            <h3 style={{ fontSize: '1.15rem', fontWeight: 700, color: 'var(--text-main)' }}>
              Conversion Complete!
            </h3>
            <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
              Your file is ready: <strong>{result.outputName}</strong>
            </p>
          </div>
        </div>

        <div className="result-banner-actions">
          <button onClick={onReset} className="btn btn-outline" style={{ fontSize: '0.85rem' }}>
            <RefreshCw size={16} /> Convert Another
          </button>

          <button onClick={handleDownload} className="btn btn-primary" style={{ fontSize: '0.9rem' }}>
            <Download size={18} /> Download {mode === 'word-to-pdf' ? 'PDF' : 'DOCX'}
          </button>
        </div>
      </div>

      {/* Tabs */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem', flexWrap: 'wrap' }}>
        <button
          onClick={() => setActiveTab('preview')}
          className="btn btn-secondary"
          style={{
            padding: '0.4rem 0.9rem',
            fontSize: '0.85rem',
            backgroundColor: activeTab === 'preview' ? 'var(--primary-light)' : 'transparent',
            color: activeTab === 'preview' ? 'var(--primary)' : 'var(--text-muted)',
            border: activeTab === 'preview' ? '1px solid rgba(37,99,235,0.3)' : '1px solid transparent'
          }}
        >
          <Eye size={14} /> Document Preview
        </button>

        <button
          onClick={() => setActiveTab('details')}
          className="btn btn-secondary"
          style={{
            padding: '0.4rem 0.9rem',
            fontSize: '0.85rem',
            backgroundColor: activeTab === 'details' ? 'var(--primary-light)' : 'transparent',
            color: activeTab === 'details' ? 'var(--primary)' : 'var(--text-muted)',
            border: activeTab === 'details' ? '1px solid rgba(37,99,235,0.3)' : '1px solid transparent'
          }}
        >
          <FileCheck size={14} /> Output Details
        </button>
      </div>

      {/* Tab Contents */}
      {activeTab === 'preview' ? (
        <div style={{
          backgroundColor: 'var(--bg-subtle)',
          border: '1px solid var(--border)',
          borderRadius: 'var(--radius-md)',
          padding: '1rem',
          maxHeight: '450px',
          overflowY: 'auto',
          overflowX: 'auto',
          color: 'var(--text-main)',
          fontSize: '0.9rem'
        }}>
          {mode === 'word-to-pdf' ? (
            <div
              dangerouslySetInnerHTML={{ __html: result.htmlPreview }}
              style={{
                backgroundColor: '#ffffff',
                color: '#000000',
                padding: '1.25rem',
                borderRadius: 'var(--radius-sm)',
                boxShadow: 'var(--shadow-sm)',
                fontFamily: 'Helvetica, Arial, sans-serif',
                overflowX: 'auto'
              }}
            />
          ) : (
            <div
              dangerouslySetInnerHTML={{ __html: result.htmlPreview }}
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: '0.85rem',
                lineHeight: '1.6',
                overflowX: 'auto',
                whiteSpace: 'pre-wrap'
              }}
            />
          )}
        </div>
      ) : (
        <div style={{
          backgroundColor: 'var(--bg-subtle)',
          border: '1px solid var(--border)',
          borderRadius: 'var(--radius-md)',
          padding: '1.5rem'
        }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem' }}>
            <div>
              <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Target File Name</span>
              <div style={{ fontWeight: 600, color: 'var(--text-main)', marginTop: '0.2rem' }}>{result.outputName}</div>
            </div>

            <div>
              <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Format</span>
              <div style={{ fontWeight: 600, color: 'var(--text-main)', marginTop: '0.2rem' }}>
                {mode === 'word-to-pdf' ? 'Portable Document Format (PDF)' : 'Microsoft Word OpenXML (DOCX)'}
              </div>
            </div>

            <div>
              <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Security Status</span>
              <div style={{ fontWeight: 600, color: 'var(--success)', marginTop: '0.2rem', display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
                <ShieldCheck size={14} /> Processed Client-Side Only
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
