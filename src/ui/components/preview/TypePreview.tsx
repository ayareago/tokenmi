import type { CSSProperties } from 'react';
import { useStore } from '../../store';

export function TypePreview() {
  const ds       = useStore((s) => s.designSystem);
  const sections = useStore((s) => s.sections);

  if (!sections.typography)  return <Disabled />;
  if (!ds?.typography.length) return <Empty />;

  return (
    <div className="p-3 space-y-2">
      {ds.typography.map((t) => (
        <div
          key={t.figmaId}
          className="bg-surface-card border border-surface-border rounded-lg p-3 hover:border-zinc-600 transition-colors"
        >
          {/* Sample — cap size at 28px so it fits in the card */}
          <p
            className="text-zinc-100 truncate mb-2"
            style={{
              fontFamily:    `'${t.fontFamily}', sans-serif`,
              fontSize:      `${Math.min(t.fontSizePx, 28)}px`,
              fontWeight:     t.fontWeight,
              lineHeight:     t.lineHeightUnitless ?? 1.3,
              letterSpacing:  t.letterSpacingEm ? `${t.letterSpacingEm}em` : undefined,
              textTransform:  t.textTransform as CSSProperties['textTransform'],
            }}
          >
            Aa
          </p>
          {/* Meta row */}
          <div className="flex items-center justify-between">
            <p className="text-2xs text-zinc-400 truncate font-medium" title={t.name}>{t.name}</p>
            <p className="text-2xs text-zinc-600 font-mono shrink-0 ml-2">
              {t.fontSizePx}px · {t.fontWeight}
            </p>
          </div>
          <p className="text-2xs text-zinc-600 mt-0.5">{t.fontFamily}</p>
        </div>
      ))}
    </div>
  );
}

const Disabled = () => (
  <div className="flex items-center justify-center h-24 text-xs text-zinc-600">Typography section disabled</div>
);
const Empty = () => (
  <div className="flex items-center justify-center h-24 text-xs text-zinc-600">No text styles found</div>
);
