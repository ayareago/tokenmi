import { useStore }  from '../../store';
import { UIBridge }  from '../../bridge';

const MAX_BAR = 180; // px — max visual bar width

export function SpacingPreview() {
  const ds         = useStore((s) => s.designSystem);
  const sections   = useStore((s) => s.sections);
  const candidates = useStore((s) => s.spacingCandidates);

  if (!sections.spacing) return <Disabled />;

  if (candidates.length > 1 && !ds?.spacing.length) {
    return <SpacingFramePicker candidates={candidates} />;
  }

  if (!ds?.spacing.length) {
    return (
      <div className="flex flex-col items-center justify-center h-36 text-center px-5 gap-2">
        <p className="text-xs text-zinc-500">No spacing tokens found.</p>
        <p className="text-2xs text-zinc-600 leading-relaxed">
          Create a frame named "spacing" with child rectangles whose heights represent spacing values.
        </p>
      </div>
    );
  }

  const maxVal = Math.max(...ds.spacing.map((s) => s.valuePx));

  return (
    <div className="p-3 space-y-1.5">
      {ds.spacing.map((s) => {
        const barWidth = maxVal > 0 ? Math.max((s.valuePx / maxVal) * MAX_BAR, 3) : 3;
        return (
          <div key={s.figmaId} className="flex items-center gap-2.5 group">
            {/* Visual bar */}
            <div
              className="h-3.5 rounded-sm bg-brand-600/30 border border-brand-500/20 shrink-0 group-hover:bg-brand-600/50 transition-colors"
              style={{ width: `${barWidth}px` }}
            />
            {/* Name */}
            <p className="text-2xs text-zinc-400 truncate flex-1 min-w-0" title={s.name}>{s.name}</p>
            {/* Values */}
            <p className="text-2xs text-zinc-600 font-mono whitespace-nowrap shrink-0">
              {s.valuePx}px
            </p>
          </div>
        );
      })}
    </div>
  );
}

function SpacingFramePicker({ candidates }: { candidates: { frameId: string; name: string }[] }) {
  return (
    <div className="p-3 space-y-3">
      <div>
        <p className="text-xs font-medium text-zinc-200">Select spacing frame</p>
        <p className="text-2xs text-zinc-500 mt-0.5">
          Multiple spacing frames found. Pick one to use as your spacing scale.
        </p>
      </div>
      <div className="space-y-1.5">
        {candidates.map((c) => (
          <button
            key={c.frameId}
            onClick={() => UIBridge.setSpacingFrame(c.frameId)}
            className="w-full text-left text-xs px-3 py-2 rounded-lg border border-surface-border text-zinc-300 hover:border-brand-500/60 hover:bg-brand-950/40 hover:text-brand-300 transition-all"
          >
            {c.name}
          </button>
        ))}
      </div>
    </div>
  );
}

const Disabled = () => (
  <div className="flex items-center justify-center h-24 text-xs text-zinc-600">
    Spacing section disabled
  </div>
);
