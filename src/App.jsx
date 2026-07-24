import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import ModeSelector from './components/ModeSelector';
import DropZone from './components/DropZone';
import ProgressIndicator from './components/ProgressIndicator';
import ResultView from './components/ResultView';
import SecurityNotice from './components/SecurityNotice';
import Footer from './components/Footer';
import { convertDocxToPdf, convertPdfToDocx } from './utils/converter';
import { Play, X, Key } from 'lucide-react';

// ponytail: single central App component managing state & conversion flow
export default function App() {
  const [theme, setTheme] = useState('light');
  const [mode, setMode] = useState('word-to-pdf'); // 'word-to-pdf' | 'pdf-to-word'
  const [selectedFile, setSelectedFile] = useState(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [progress, setProgress] = useState(0);
  const [statusMessage, setStatusMessage] = useState('');
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);
  const [showShortcutsModal, setShowShortcutsModal] = useState(false);

  // Sync theme attribute to <html> element
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  // Reset file selection when mode changes
  const handleModeChange = (newMode) => {
    setMode(newMode);
    setSelectedFile(null);
    setResult(null);
    setError(null);
  };

  const toggleTheme = () => {
    setTheme(prev => (prev === 'light' ? 'dark' : 'light'));
  };

  const handleStartConversion = async () => {
    if (!selectedFile) return;

    setIsProcessing(true);
    setProgress(5);
    setStatusMessage('Initializing converter engine...');
    setError(null);
    setResult(null);

    try {
      let output;
      if (mode === 'word-to-pdf') {
        output = await convertDocxToPdf(selectedFile, (pct, msg) => {
          setProgress(pct);
          setStatusMessage(msg);
        });
      } else {
        output = await convertPdfToDocx(selectedFile, (pct, msg) => {
          setProgress(pct);
          setStatusMessage(msg);
        });
      }

      setResult(output);
    } catch (err) {
      console.error(err);
      setError(err.message || 'An error occurred during conversion.');
    } finally {
      setIsProcessing(false);
    }
  };

  const handleReset = () => {
    if (result?.previewUrl) {
      URL.revokeObjectURL(result.previewUrl);
    }
    setSelectedFile(null);
    setResult(null);
    setError(null);
    setProgress(0);
    setStatusMessage('');
  };

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <Header theme={theme} toggleTheme={toggleTheme} />

      <main className="container" style={{ flex: 1, padding: '2rem 1.5rem' }}>
        {/* Hero Section */}
        <div style={{ textAlign: 'center', maxWidth: '750px', margin: '0 auto 1.5rem auto' }}>
          <h1 style={{
            fontSize: '2.4rem',
            fontWeight: 800,
            letterSpacing: '-0.03em',
            color: 'var(--text-main)',
            marginBottom: '0.75rem',
            lineHeight: 1.2
          }}>
            Convert <span style={{ color: 'var(--primary)' }}>Word</span> & <span style={{ color: 'var(--primary)' }}>PDF</span> Documents Instantly
          </h1>

          <p style={{ fontSize: '1rem', color: 'var(--text-muted)' }}>
            No uploads, no file logs, and no server storage. Everything runs 100% locally inside your web browser.
          </p>
        </div>

        {/* Mode Selector Tabs */}
        <ModeSelector mode={mode} setMode={handleModeChange} disabled={isProcessing} />

        {/* Main Work Area */}
        <div style={{ maxWidth: '850px', margin: '0 auto' }}>
          {!isProcessing && !result && (
            <>
              <DropZone
                mode={mode}
                onFileSelected={setSelectedFile}
                selectedFile={selectedFile}
                onClearFile={() => setSelectedFile(null)}
                error={error}
                setError={setError}
              />

              {selectedFile && (
                <div className="animate-fade-in" style={{ textAlign: 'center', marginTop: '1.25rem' }}>
                  <button
                    onClick={handleStartConversion}
                    className="btn btn-primary"
                    style={{
                      padding: '0.9rem 2.5rem',
                      fontSize: '1.05rem',
                      borderRadius: 'var(--radius-md)',
                      width: '100%',
                      maxWidth: '320px'
                    }}
                  >
                    <Play size={18} /> Convert Now
                  </button>
                </div>
              )}
            </>
          )}

          {isProcessing && (
            <ProgressIndicator
              progress={progress}
              statusMessage={statusMessage}
              onCancel={() => {
                setIsProcessing(false);
                setError('Conversion cancelled by user.');
              }}
            />
          )}

          {!isProcessing && result && (
            <ResultView result={result} mode={mode} onReset={handleReset} />
          )}

          {/* Privacy & Security Explanation */}
          <SecurityNotice />
        </div>
      </main>

      <Footer onOpenShortcuts={() => setShowShortcutsModal(true)} />

      {/* Keyboard Shortcuts Modal */}
      {showShortcutsModal && (
        <div style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          backgroundColor: 'rgba(0, 0, 0, 0.5)',
          backdropFilter: 'blur(4px)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 100,
          padding: '1rem'
        }}>
          <div className="card animate-fade-in" style={{ maxWidth: '420px', width: '100%', padding: '1.75rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1rem' }}>
              <h3 style={{ fontSize: '1.1rem', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <Key size={18} color="var(--primary)" /> Keyboard Shortcuts
              </h3>
              <button
                onClick={() => setShowShortcutsModal(false)}
                style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-muted)' }}
              >
                <X size={18} />
              </button>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', fontSize: '0.85rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid var(--border)', paddingBottom: '0.5rem' }}>
                <span>Select file dialog</span>
                <kbd style={{ background: 'var(--bg-subtle)', padding: '2px 6px', borderRadius: '4px', border: '1px solid var(--border)', fontFamily: 'var(--font-mono)' }}>Enter / Space</kbd>
              </div>

              <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid var(--border)', paddingBottom: '0.5rem' }}>
                <span>Drag and drop target</span>
                <kbd style={{ background: 'var(--bg-subtle)', padding: '2px 6px', borderRadius: '4px', border: '1px solid var(--border)', fontFamily: 'var(--font-mono)' }}>Drag over zone</kbd>
              </div>

              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span>Close modal</span>
                <kbd style={{ background: 'var(--bg-subtle)', padding: '2px 6px', borderRadius: '4px', border: '1px solid var(--border)', fontFamily: 'var(--font-mono)' }}>Esc</kbd>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
