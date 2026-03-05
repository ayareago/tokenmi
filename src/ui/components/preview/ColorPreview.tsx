import { useStore } from '../../store';

export function ColorPreview() {
  const ds       = useStore((s) => s.designSystem);
  const sections = useStore((s) => s.sections);

  if (!sections.colors)      return <Disabled label="Colors" />;
  if (!ds?.colors.length)    return <Empty label="No color styles found" />;

  return (
    <div className="p-3 grid grid-cols-2 gap-2">
      {ds.colors.map((color) => (
        <div key={color.figmaId} className="group">
          {/* Swatch */}
          <div
            className="h-11 w-full rounded-lg border border-white/5"
            style={{
              background: color.cssGradient ?? color.hex ?? '#333',
              opacity:    color.type === 'solid' ? 1 : undefined,
            }}
          />
          {/* Meta */}
          <div className="mt-1.5 px-0.5">
            <p className="text-2xs font-medium text-zinc-300 truncate" title={color.name}>
              {color.name}
            </p>
            <p className="text-2xs text-zinc-600 font-mono">
              {color.hex ?? 'gradient'}
              {color.opacity < 1 && (
                <span className="ml-1 text-zinc-700">{Math.round(color.opacity * 100)}%</span>
              )}
            </p>
            {color.warning && (
              <p className="text-2xs text-amber-500 mt-0.5 truncate">⚠ {color.warning}</p>
            )}
          </div>
        </div>
      ))}
    </div>
  );
}

function Disabled({ label }: { label: string }) {
  return (
    <div className="flex items-center justify-center h-24 text-xs text-zinc-600">
      {label} section disabled
    </div>
  );
}

function Empty({ label }: { label: string }) {
  return (
    <div className="flex items-center justify-center h-24 text-xs text-zinc-600">{label}</div>
  );
}
