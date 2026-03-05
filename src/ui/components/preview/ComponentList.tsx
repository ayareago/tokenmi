import { useStore } from '../../store';
import type { ComponentToken } from '../../../shared/types';

export function ComponentList() {
  const ds       = useStore((s) => s.designSystem);
  const sections = useStore((s) => s.sections);

  if (!sections.components)    return <Disabled />;
  if (!ds?.components.length)  return <Empty />;

  return (
    <div className="p-3 space-y-2">
      {ds.components.map((comp) => (
        <ComponentRow key={comp.figmaId} comp={comp} />
      ))}
    </div>
  );
}

function ComponentRow({ comp }: { comp: ComponentToken }) {
  if (comp.type === 'set') {
    const props = Object.entries(comp.variantProperties);
    return (
      <div className="bg-surface-card border border-surface-border rounded-lg p-3 hover:border-zinc-600 transition-colors">
        {/* Header */}
        <div className="flex items-start justify-between gap-2 mb-2">
          <p className="text-xs font-medium text-zinc-200">{comp.name}</p>
          <span className="text-2xs text-zinc-600 bg-surface-elevated px-1.5 py-0.5 rounded shrink-0">set</span>
        </div>
        {comp.description && (
          <p className="text-2xs text-zinc-500 mb-2 leading-relaxed">{comp.description}</p>
        )}
        {/* Variant properties */}
        {props.length > 0 && (
          <div className="space-y-1.5">
            {props.map(([prop, def]) => (
              <div key={prop} className="flex items-start gap-2">
                <span className="text-2xs text-zinc-500 font-medium shrink-0 mt-0.5">{prop}</span>
                <div className="flex flex-wrap gap-1">
                  {def.values.map((v) => (
                    <span
                      key={v}
                      className="text-2xs bg-surface-elevated text-zinc-400 border border-surface-border px-1.5 py-0.5 rounded"
                    >
                      {v}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="flex items-center gap-2.5 px-3 py-2 bg-surface-card border border-surface-border rounded-lg hover:border-zinc-600 transition-colors">
      <div className="w-1.5 h-1.5 rounded-full bg-brand-500/60 shrink-0" />
      <div className="min-w-0">
        <p className="text-xs text-zinc-300 truncate">{comp.name}</p>
        {comp.description && (
          <p className="text-2xs text-zinc-600 truncate">{comp.description}</p>
        )}
      </div>
    </div>
  );
}

const Disabled = () => (
  <div className="flex items-center justify-center h-24 text-xs text-zinc-600">Components section disabled</div>
);
const Empty = () => (
  <div className="flex items-center justify-center h-24 text-xs text-zinc-600">No local components found</div>
);
