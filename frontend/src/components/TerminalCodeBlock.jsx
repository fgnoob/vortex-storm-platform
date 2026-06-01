import { useState } from 'react';

/**
 * Displays a snippet inside a styled terminal/code window.
 * language: string (display label)
 * code: string
 * filename: string (optional)
 */
export default function TerminalCodeBlock({ code = '', language = 'bash', filename = '' }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch (_) {}
  };

  return (
    <div className="rounded-[18px] overflow-hidden border border-[#16d5e6]/15"
      style={{
        background: 'linear-gradient(160deg,#0d0f1a 70%,#101420)',
        boxShadow: '0 8px 40px rgba(0,0,0,0.6),0 0 24px rgba(22,213,230,0.06)',
      }}>
      {/* Title bar */}
      <div className="flex items-center justify-between px-4 py-3 border-b border-white/5"
        style={{ background: 'rgba(22,213,230,0.04)' }}>
        <div className="flex items-center gap-2">
          <span className="w-3 h-3 rounded-full bg-[#ff7a59]/70" />
          <span className="w-3 h-3 rounded-full bg-yellow-400/50" />
          <span className="w-3 h-3 rounded-full bg-[#16d5e6]/50" />
          {filename && (
            <span className="ml-3 text-white/40 text-xs font-mono">{filename}</span>
          )}
        </div>
        <div className="flex items-center gap-3">
          <span className="text-white/30 text-xs font-mono uppercase tracking-widest">{language}</span>
          <button
            onClick={handleCopy}
            className="text-white/40 hover:text-[#16d5e6] text-xs font-mono transition-colors duration-150 px-2 py-0.5 rounded border border-white/10 hover:border-[#16d5e6]/30"
          >
            {copied ? 'Copied!' : 'Copy'}
          </button>
        </div>
      </div>
      {/* Code body */}
      <div className="overflow-x-auto p-5">
        <pre className="text-[13px] leading-6 font-mono text-white/85 whitespace-pre">
          <code>{code}</code>
        </pre>
      </div>
    </div>
  );
}
