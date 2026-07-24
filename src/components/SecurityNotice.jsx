import React from 'react';
import { Lock, Cpu, Trash2, ShieldCheck } from 'lucide-react';

// ponytail: security notice highlighting zero server storage & privacy assurance
export default function SecurityNotice() {
  const features = [
    {
      icon: <Lock size={22} color="var(--primary)" />,
      title: 'Zero-Storage Policy',
      description: 'Your documents are never uploaded to any remote server or stored in any cloud storage.'
    },
    {
      icon: <Cpu size={22} color="var(--primary)" />,
      title: '100% Client-Side Engine',
      description: 'All parsing, rendering, and file building happens strictly inside your local browser.'
    },
    {
      icon: <Trash2 size={22} color="var(--primary)" />,
      title: 'Instant RAM Disposal',
      description: 'Temporary document buffers are automatically purged from browser memory upon resetting or closing the tab.'
    },
    {
      icon: <ShieldCheck size={22} color="var(--primary)" />,
      title: 'GDPR & HIPAA Compliant',
      description: 'Because no confidential document data leaves your device, compliance is guaranteed by design.'
    }
  ];

  return (
    <div style={{ marginTop: '3.5rem', marginBottom: '2rem' }}>
      <div style={{ textAlign: 'center', marginBottom: '1.75rem' }}>
        <h3 style={{ fontSize: '1.25rem', fontWeight: 700, color: 'var(--text-main)' }}>
          Why DocConvert Privacy Standard?
        </h3>
        <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)', marginTop: '0.25rem' }}>
          Built with privacy-first engineering so sensitive files stay completely private on your computer.
        </p>
      </div>

      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(230px, 1fr))',
        gap: '1.25rem'
      }}>
        {features.map((item, idx) => (
          <div key={idx} className="card" style={{ padding: '1.35rem' }}>
            <div style={{
              width: '42px',
              height: '42px',
              borderRadius: 'var(--radius-md)',
              backgroundColor: 'var(--primary-light)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              marginBottom: '0.9rem'
            }}>
              {item.icon}
            </div>

            <h4 style={{ fontSize: '0.95rem', fontWeight: 600, color: 'var(--text-main)', marginBottom: '0.35rem' }}>
              {item.title}
            </h4>

            <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', lineHeight: '1.45' }}>
              {item.description}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
