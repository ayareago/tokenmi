import { useStore } from '../../store';

export function RadiusPreview() {
  const ds       = useStore((s) => s.designSystem);
  const sections = useStore((s) => s.sections);

  if (!sections.radius)   return <Disabled />;
  if (!ds?.radius.length) return <Empty />;

  return (
    <div className="p-3 grid grid-cols-3 gap-3">
      {ds.radius.map((r) => (
        <div key={r.figmaId} className="flex flex-col items-center gap-2">
          <div
            className="w-12 h-12 bg-brand-600/15 border border-brand-500/25"
            style={{ borderRadius: `${r.valuePx}px` }}
          />
          <div className="text-center w-full">
            <p
              className="text-2xs font-medium text-zinc-400 truncate"
              title={r.name}
            >
              {r.name}
            </p>
            <p className="text-2xs text-zinc-600 font-mono">{r.valuePx}px</p>
          </div>
        </div>
      ))}
    </div>
  );
}

const Disabled = () => (
  <div className="flex items-center justify-center h-24 text-xs text-zinc-600">Radius section disabled</div>
);
const Empty = () => (
  <div className="flex flex-col items-center justify-center h-32 text-center px-5 gap-1.5">
    <p className="text-xs text-zinc-500">No radius tokens found.</p>
    <p className="text-2xs text-zinc-600 leading-relaxed">
      Create components named "radius/sm", "rounded-md", etc.
    </p>
  </div>
);
