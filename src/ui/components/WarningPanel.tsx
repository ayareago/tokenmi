import { useState } from 'react';
import { useStore }  from '../store';
import { clsx }      from 'clsx';

export function WarningPanel() {
  const warnings = useStore((s) => s.designSystem?.warnings ?? []);
  const [open, setOpen] = useState(false);

  if (warnings.length === 0) return null;

  const errors = warnings.filter((w) => w.severity === 'error');
  const warns  = warnings.filter((w) => w.severity === 'warn');

  return (
    <div className="shrink-0 border-t border-surface-border bg-surface-bg">
      {/* Toggle row */}
      <button
        onClick={() => setOpen((o) => !o)}
        className="w-full flex items-center justify-between px-3 py-2 hover:bg-surface-card transition-colors"
      >
        <span className="flex items-center gap-2">
          <span className="text-amber-400 text-xs">⚠</span>
          <span className="text-zinc-400 text-xs">
            {warnings.length} warning{warnings.length !== 1 ? 's' : ''}
          </span>
          {errors.length > 0 && (
            <span className="text-2xs bg-red-950/60 text-red-400 border border-red-500/30 px-1.5 py-0.5 rounded font-medium">
              {errors.length} error{errors.length !== 1 ? 's' : ''}
            </span>
          )}
          {warns.length > 0 && (
            <span className="text-2xs bg-amber-950/40 text-amber-400 border border-amber-500/30 px-1.5 py-0.5 rounded font-medium">
              {warns.length} warn
            </span>
          )}
        </span>
        <span className={clsx('text-zinc-600 text-xs transition-transform', open && 'rotate-180')}>▾</span>
      </button>

      {/* Warning list */}
      {open && (
        <div className="max-h-32 overflow-y-auto px-3 pb-2.5 space-y-1">
          {warnings.map((w, i) => (
            <div
              key={i}
              className={clsx(
                'text-2xs px-2.5 py-1.5 rounded-md border',
                w.severity === 'error'
                  ? 'bg-red-950/40 text-red-300 border-red-500/20'
                  : 'bg-amber-950/30 text-amber-300 border-amber-500/20',
              )}
            >
              <span className="font-medium opacity-70">{w.category}/{w.tokenName}</span>
              <span className="opacity-50 mx-1">—</span>
              {w.message}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
