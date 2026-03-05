import type { ComponentToken, ComponentSetToken, StandaloneComponentToken } from '../../shared/types';

export function extractComponents(): ComponentToken[] {
  const allComponents = figma.root.findAllWithCriteria({ types: ['COMPONENT'] }) as ComponentNode[];
  const setMap        = new Map<string, ComponentSetToken>();

  for (const comp of allComponents) {
    if (comp.parent?.type === 'COMPONENT_SET') {
      const setId = comp.parent.id;

      if (!setMap.has(setId)) {
        const set = comp.parent as ComponentSetNode;
        setMap.set(setId, {
          type:              'set',
          id:                setId,
          name:              set.name,
          figmaId:           setId,
          description:       set.description ?? '',
          variantProperties: (set.variantGroupProperties as Record<string, { values: string[] }>) ?? {},
        });
      }
    }
  }

  const standalones: StandaloneComponentToken[] = allComponents
    .filter((c) => c.parent?.type !== 'COMPONENT_SET')
    .map((c) => ({
      type:        'standalone' as const,
      id:          c.id,
      name:        c.name,
      figmaId:     c.id,
      description: c.description ?? '',
    }));

  return [...Array.from(setMap.values()), ...standalones];
}
