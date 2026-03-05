import { useStore } from '../store';
import { clsx } from 'clsx';

type Section = 'colors' | 'typography' | 'spacing' | 'radius' | 'shadows' | 'components';

const SECTIONS: { key: Section; label: string }[] = [
  { key: 'colors',     label: 'Colors' },
  { key: 'typography', label: 'Type' },
  { key: 'spacing',    label: 'Space' },
  { key: 'radius',     label: 'Radius' },
  { key: 'shadows',    label: 'Shadow' },
  { key: 'components', label: 'Components' },
];

export function SectionToggles() {
  const sections      = useStore((s) => s.sections);
  const toggleSection = useStore((s) => s.toggleSection);

  return (
    <div className="flex flex-wrap gap-1.5 px-3 py-2 border-b border-surface-border bg-surface-bg shrink-0">
      {SECTIONS.map(({ key, label }) => (
        <button
          key={key}
          onClick={() => toggleSection(key)}
          className={clsx(
            'px-2 py-0.5 rounded text-2xs font-medium transition-all',
            sections[key]
              ? 'bg-brand-600/20 text-brand-400 border border-brand-500/40'
              : 'bg-surface-card text-zinc-500 border border-surface-border hover:text-zinc-300 hover:border-zinc-600',
          )}
        >
          {label}
        </button>
      ))}
    </div>
  );
}
