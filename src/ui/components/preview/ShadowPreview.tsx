import { useStore } from '../../store';

export function ShadowPreview() {
  const ds       = useStore((s) => s.designSystem);
  const sections = useStore((s) => s.sections);

  if (!sections.shadows)   return <Disabled />;
  if (!ds?.shadows.length) return <Empty />;

  return (
    <div className="p-3 space-y-2">
      {ds.shadows.map((s) => (
        <div
          key={s.figmaId}
          className="bg-surface-card border border-surface-border rounded-lg p-3 hover:border-zinc-600 transition-colors"
        >
          {/* Preview — dark bg so shadows are visible */}
          <div className="flex items-center justify-center py-3 mb-2.5">
            <div
              className="w-10 h-10 rounded-lg bg-zinc-800"
              style={{ boxShadow: s.cssComposite }}
            />
          </div>
          <p className="text-2xs font-medium text-zinc-300 truncate">{s.name}</p>
          <p className="text-2xs text-zinc-600 font-mono mt-0.5 break-all leading-relaxed">
            {s.cssComposite}
          </p>
        </div>
      ))}
    </div>
  );
}

const Disabled = () => (
  <div className="flex items-center justify-center h-24 text-xs text-zinc-600">Shadows section disabled</div>
);
const Empty = () => (
  <div className="flex items-center justify-center h-24 text-xs text-zinc-600">No effect styles found</div>
);
