import React, { useState, useRef } from 'react';
import { UploadCloud, File, AlertTriangle, CheckCircle2, X } from 'lucide-react';

// ponytail: drag drop zone with instant format & size validation (10MB limit)
export default function DropZone({ mode, onFileSelected, selectedFile, onClearFile, error, setError }) {
  const [isDragOver, setIsDragOver] = useState(false);
  const fileInputRef = useRef(null);

  const acceptedExtension = mode === 'word-to-pdf' ? '.docx' : '.pdf';
  const expectedFormatName = mode === 'word-to-pdf' ? 'Word document (.docx)' : 'PDF document (.pdf)';

  const validateAndSelectFile = (file) => {
    setError(null);
    if (!file) return;

    // Check size limit: 10MB
    const MAX_SIZE = 10 * 1024 * 1024;
    if (file.size > MAX_SIZE) {
      setError(`File size exceeds the 10MB limit (${(file.size / (1024 * 1024)).toFixed(1)}MB). Please select a smaller file.`);
      return;
    }

    // Check format extension
    const fileName = file.name.toLowerCase();
    if (mode === 'word-to-pdf' && !fileName.endsWith('.docx')) {
      setError('Invalid file format. Only .docx Word files are supported in Word to PDF mode.');
      return;
    }
    if (mode === 'pdf-to-word' && !fileName.endsWith('.pdf')) {
      setError('Invalid file format. Only .pdf files are supported in PDF to Word mode.');
      return;
    }

    onFileSelected(file);
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragOver(true);
  };

  const handleDragLeave = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragOver(false);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragOver(false);

    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      validateAndSelectFile(e.dataTransfer.files[0]);
    }
  };

  const handleFileChange = (e) => {
    if (e.target.files && e.target.files.length > 0) {
      validateAndSelectFile(e.target.files[0]);
    }
  };

  const formatFileSize = (bytes) => {
    if (bytes < 1024) return bytes + ' B';
    if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + ' KB';
    return (bytes / (1024 * 1024)).toFixed(2) + ' MB';
  };

  return (
    <div style={{ margin: '1rem 0' }}>
      <input
        type="file"
        ref={fileInputRef}
        onChange={handleFileChange}
        accept={acceptedExtension}
        style={{ display: 'none' }}
        id="file-upload-input"
      />

      {error && (
        <div className="animate-fade-in" style={{
          backgroundColor: 'var(--error-light)',
          color: 'var(--error)',
          padding: '0.9rem 1.25rem',
          borderRadius: 'var(--radius-md)',
          marginBottom: '1rem',
          display: 'flex',
          alignItems: 'center',
          gap: '0.75rem',
          border: '1px solid rgba(239, 68, 68, 0.3)',
          fontSize: '0.9rem'
        }}>
          <AlertTriangle size={20} style={{ flexShrink: 0 }} />
          <div style={{ flex: 1 }}>{error}</div>
          <button
            onClick={() => setError(null)}
            style={{ background: 'none', border: 'none', color: 'var(--error)', cursor: 'pointer', padding: '2px' }}
          >
            <X size={16} />
          </button>
        </div>
      )}

      {!selectedFile ? (
        <div
          className={`dropzone ${isDragOver ? 'active' : ''}`}
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
          onClick={() => fileInputRef.current?.click()}
          tabIndex={0}
          role="button"
          aria-label={`Upload ${expectedFormatName}`}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              fileInputRef.current?.click();
            }
          }}
        >
          <div style={{
            width: '64px',
            height: '64px',
            borderRadius: 'var(--radius-full)',
            backgroundColor: isDragOver ? 'var(--primary)' : 'var(--primary-light)',
            color: isDragOver ? '#ffffff' : 'var(--primary)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            margin: '0 auto 1.25rem auto',
            transition: 'var(--transition)'
          }}>
            <UploadCloud size={32} />
          </div>

          <h3 style={{ fontSize: '1.15rem', fontWeight: 600, color: 'var(--text-main)', marginBottom: '0.5rem' }}>
            Drag & drop your {expectedFormatName} here
          </h3>

          <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)', marginBottom: '1.25rem' }}>
            or click to browse from your computer (Maximum 10MB)
          </p>

          <button className="btn btn-outline" type="button">
            Choose File
          </button>
        </div>
      ) : (
        <div className="card animate-fade-in" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '1rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', overflow: 'hidden' }}>
            <div style={{
              width: '48px',
              height: '48px',
              borderRadius: 'var(--radius-md)',
              backgroundColor: 'var(--primary-light)',
              color: 'var(--primary)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              flexShrink: 0
            }}>
              <File size={24} />
            </div>

            <div style={{ overflow: 'hidden' }}>
              <div style={{
                fontWeight: 600,
                color: 'var(--text-main)',
                fontSize: '0.95rem',
                whiteSpace: 'nowrap',
                overflow: 'hidden',
                textOverflow: 'ellipsis',
                maxWidth: '400px'
              }}>
                {selectedFile.name}
              </div>
              <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '0.5rem', marginTop: '0.2rem' }}>
                <span>{formatFileSize(selectedFile.size)}</span>
                <span>•</span>
                <span style={{ color: 'var(--success)', display: 'inline-flex', alignItems: 'center', gap: '0.2rem' }}>
                  <CheckCircle2 size={12} /> Ready for conversion
                </span>
              </div>
            </div>
          </div>

          <button
            onClick={onClearFile}
            className="btn btn-secondary"
            style={{ padding: '0.5rem', borderRadius: 'var(--radius-full)' }}
            title="Remove file"
            aria-label="Remove file"
          >
            <X size={18} />
          </button>
        </div>
      )}
    </div>
  );
}
