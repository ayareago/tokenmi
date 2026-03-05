import { useState } from 'react';
import { useStore }  from '../store';
import { copyToClipboard }               from '../export/clipboard';
import { buildZip, downloadBlob, buildZipFilename } from '../export/zip';
import { renderPromptContext }           from '../formatters/prompt/render';

type CopyState = 'idle' | 'copied' | 'error';

export function ExportBar() {
  const preset       = useStore((s) => s.selectedPreset);
  const ds           = useStore((s) => s.getFilteredSystem());
  const status       = useStore((s) => s.status);
  const markExported = useStore((s) => s.markExported);

  const [copyState, setCopyState] = useState<CopyState>('idle');
  const [fallback,  setFallback]  = useState<string | null>(null);
  const [zipping,   setZipping]   = useState(false);

  if (status !== 'ready' || !ds) return null;

  async function handleCopy() {
    if (!ds) return;
    const { content } = renderPromptContext(ds, preset);
    const res = await copyToClipboard(content);
    if (res.success) {
      setCopyState('copied');
      markExported('clipboard');
      setTimeout(() => setCopyState('idle'), 2000);
    } else {
      setCopyState('error');
      setFallback(res.fallbackContent ?? null);
    }
  }

  async function handleDownloadZip() {
    if (!ds) return;
    setZipping(true);
    try {
      const blob = await buildZip(ds, preset);
      downloadBlob(blob, buildZipFilename(ds));
      markExported('zip');
    } finally {
      setZipping(false);
    }
  }

  return (
    <>
      {/* Clipboard fallback modal */}
      {copyState === 'error' && fallback && (
        <div className="fixed inset-0 z-50 flex items-end bg-black/60 backdrop-blur-sm">
          <div className="w-full bg-surface-card border-t border-surface-border rounded-t-xl shadow-2xl">
            <div className="flex items-center justify-between px-4 py-3 border-b border-surface-border">
              <span className="text-xs font-medium text-zinc-200">Copy manually</span>
              <button
                onClick={() => { setCopyState('idle'); setFallback(null); }}
                className="text-zinc-500 hover:text-zinc-300 text-sm transition-colors"
              >
                ✕
              </button>
            </div>
            <textarea
              readOnly
              value={fallback}
              className="w-full h-48 p-4 text-2xs font-mono bg-transparent text-zinc-300 resize-none focus:outline-none"
              onFocus={(e) => e.target.select()}
            />
          </div>
        </div>
      )}

      <div className="shrink-0 border-t border-surface-border p-2.5 bg-surface-bg flex gap-2">
        <button
          onClick={handleCopy}
          className="flex-1 text-xs font-medium py-2 rounded-lg bg-brand-600 hover:bg-brand-500 text-white transition-colors shadow-md shadow-brand-500/20"
        >
          {copyState === 'copied' ? '✓ Copied!' : 'Copy Context'}
        </button>
        <button
          onClick={handleDownloadZip}
          disabled={zipping}
          className="text-xs font-medium px-3.5 py-2 rounded-lg border border-surface-border text-zinc-400 hover:text-zinc-200 hover:border-zinc-600 transition-colors disabled:opacity-40"
        >
          {zipping ? '…' : '↓ .zip'}
        </button>
      </div>
    </>
  );
}
