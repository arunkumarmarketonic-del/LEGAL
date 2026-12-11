import React, { useEffect, useState } from 'react';

interface BciNoticeStripProps {
  disclaimerText: string;
  onNavigate: (path: string) => void;
}

const STORAGE_KEY = 'vidhi_bci_acknowledged_v1';

export const BciNoticeStrip: React.FC<BciNoticeStripProps> = ({ disclaimerText, onNavigate }) => {
  const [acknowledged, setAcknowledged] = useState<boolean>(true);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      setAcknowledged(saved === 'true');
    } catch {
      setAcknowledged(false);
    }
  }, []);

  const handleAcknowledge = () => {
    try {
      window.localStorage.setItem(STORAGE_KEY, 'true');
    } catch {
      // Ignore storage failures in restricted contexts
    }
    setAcknowledged(true);
  };

  if (acknowledged) return null;

  return (
    <div
      role="region"
      aria-label="Bar Council of India Rule 36 Informational Disclosure"
      className="bg-[#202A35] text-slate-200 border-b border-slate-700/60"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-3">
        <p className="text-xs leading-relaxed text-slate-300 max-w-4xl">
          <strong className="text-[#B99A5B] font-semibold">Bar Council of India Notice:</strong>{' '}
          {disclaimerText}{' '}
          <button
            type="button"
            onClick={() => onNavigate('/access-disclaimer')}
            className="text-white underline underline-offset-4 hover:text-[#B99A5B] transition-colors"
          >
            Read Website Access Disclaimer
          </button>
        </p>
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={handleAcknowledge}
            className="px-4 py-1.5 text-xs font-medium bg-[#B99A5B] text-[#101F35] hover:bg-[#cbb077] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            I Acknowledge &amp; Continue
          </button>
        </div>
      </div>
    </div>
  );
};
