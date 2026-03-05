import { useStore } from '../store';
import type { Tab } from '../store';
import { clsx } from 'clsx';

const TABS: { key: Tab; label: string }[] = [
  { key: 'colors',     label: 'Colors' },
  { key: 'typography', label: 'Type' },
  { key: 'spacing',    label: 'Space' },
  { key: 'radius',     label: 'Radius' },
  { key: 'shadows',    label: 'Shadows' },
  { key: 'components', label: 'Components' },
];

export function TabNav() {
  const activeTab = useStore((s) => s.activeTab);
  const setTab    = useStore((s) => s.setTab);

  return (
    <div className="flex overflow-x-auto border-b border-surface-border bg-surface-bg no-scrollbar shrink-0">
      {TABS.map(({ key, label }) => (
        <button
          key={key}
          onClick={() => setTab(key)}
          className={clsx(
            'flex-shrink-0 px-3 py-2.5 text-xs font-medium whitespace-nowrap transition-colors relative',
            activeTab === key
              ? 'text-brand-400'
              : 'text-zinc-500 hover:text-zinc-300',
          )}
        >
          {label}
          {/* Active indicator bar */}
          {activeTab === key && (
            <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-brand-500 rounded-t-full" />
          )}
        </button>
      ))}
    </div>
  );
}
