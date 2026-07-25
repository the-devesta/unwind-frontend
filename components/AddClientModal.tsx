'use client';

import React, { useState } from 'react';
import { NewClientState } from '@/lib/types';

interface AddClientModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAdd: (newClient: NewClientState) => void;
}

export const AddClientModal: React.FC<AddClientModalProps> = ({ isOpen, onClose, onAdd }) => {
  const [newClient, setNewClient] = useState<NewClientState>({ name: '', company: '' });

  if (!isOpen) return null;

  const handleSubmit = () => {
    onAdd(newClient);
    setNewClient({ name: '', company: '' });
  };

  return (
    <div
      onClick={onClose}
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 100,
        background: 'rgba(6,12,9,.6)',
        backdropFilter: 'blur(4px)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        animation: 'fadeIn .25s both',
      }}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          background: 'var(--bg2)',
          border: '1px solid var(--line)',
          borderRadius: '18px',
          padding: '32px',
          width: '430px',
          boxShadow: '0 40px 90px -30px rgba(0,0,0,.7)',
          animation: 'cardIn .4s cubic-bezier(.34,1.5,.6,1) both',
        }}
      >
        <div className="fr" style={{ fontSize: '25px', fontWeight: 600, marginBottom: '5px' }}>
          Add a client
        </div>
        <div style={{ fontSize: '14px', color: 'var(--sage)', marginBottom: '26px' }}>
          Drops straight into your Lead column.
        </div>

        <label style={{ display: 'block', fontSize: '13px', fontWeight: 600, marginBottom: '8px', color: 'var(--sage)' }}>
          Contact name
        </label>
        <input
          value={newClient.name}
          onChange={(e) => setNewClient((prev) => ({ ...prev, name: e.target.value }))}
          placeholder="Priya Sharma"
          style={{
            width: '100%',
            padding: '14px 16px',
            border: '1px solid var(--line)',
            borderRadius: '11px',
            fontSize: '15px',
            background: 'var(--panel)',
            color: 'var(--text)',
            marginBottom: '18px',
          }}
        />

        <label style={{ display: 'block', fontSize: '13px', fontWeight: 600, marginBottom: '8px', color: 'var(--sage)' }}>
          Company
        </label>
        <input
          value={newClient.company}
          onChange={(e) => setNewClient((prev) => ({ ...prev, company: e.target.value }))}
          placeholder="Bloom Interiors"
          style={{
            width: '100%',
            padding: '14px 16px',
            border: '1px solid var(--line)',
            borderRadius: '11px',
            fontSize: '15px',
            background: 'var(--panel)',
            color: 'var(--text)',
            marginBottom: '28px',
          }}
        />

        <div style={{ display: 'flex', gap: '12px' }}>
          <button
            onClick={onClose}
            style={{
              flex: 'none',
              padding: '14px 22px',
              borderRadius: '11px',
              border: '1px solid var(--line)',
              background: 'transparent',
              color: 'var(--text)',
              fontWeight: 600,
              fontSize: '14px',
              cursor: 'pointer',
            }}
          >
            Cancel
          </button>
          <button
            onClick={handleSubmit}
            style={{
              flex: 1,
              padding: '14px',
              borderRadius: '11px',
              border: 'none',
              background: 'var(--gold)',
              color: 'var(--on-accent)',
              fontWeight: 600,
              fontSize: '14px',
              cursor: 'pointer',
            }}
          >
            Add client
          </button>
        </div>
      </div>
    </div>
  );
};
