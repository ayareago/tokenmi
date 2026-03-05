import { useStore } from '../store';
import { clsx }     from 'clsx';
import type { ExtractionStage } from '../../shared/messages';

const STAGES: { key: ExtractionStage; label: string }[] = [
  { key: 'colors',     label: 'Colors' },
  { key: 'typography', label: 'Typography' },
  { key: 'spacing',    label: 'Spacing' },
  { key: 'radius',     label: 'Border Radius' },
  { key: 'shadows',    label: 'Shadows' },
  { key: 'opacity',    label: 'Opacity' },
  { key: 'variables',  label: 'Variables' },
  { key: 'components', label: 'Components' },
  { key: 'assembly',   label: 'Assembling' },
];

export function DetectionProgress() {
  const currentStage = useStore((s) => s.detectionStage);
  const currentIndex = STAGES.findIndex((s) => s.key === currentStage);

  return (
    <div className="flex flex-col items-center justify-center h-full px-5 gap-5">

      {/* Spinner + label */}
      <div className="text-center">
        <div className="text-brand-400 text-2xl animate-spin mb-2 inline-block">◌</div>
        <p className="text-zinc-300 text-sm font-medium">Detecting design system…</p>
      </div>

      {/* Stage list */}
      <div className="w-full space-y-1">
        {STAGES.map(({ key, label }, i) => {
          const done    = i < currentIndex;
          const current = i === currentIndex;

          return (
            <div
              key={key}
              className={clsx(
                'flex items-center gap-2.5 px-3 py-1.5 rounded-md text-xs transition-colors',
                done    && 'text-emerald-400',
                current && 'text-brand-300 bg-brand-950/60 animate-pulse font-medium',
                !done && !current && 'text-zinc-600',
              )}
            >
              <span className="w-3.5 text-center shrink-0 font-mono text-xs">
                {done ? '✓' : current ? '›' : '·'}
              </span>
              {label}
            </div>
          );
        })}
      </div>
    </div>
  );
}
