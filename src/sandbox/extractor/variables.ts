import type { VariableCollection, VariableToken, VariableValue } from '../../shared/types';

export async function extractVariables(): Promise<VariableCollection[]> {
  try {
    const rawCollections = await figma.variables.getLocalVariableCollectionsAsync();

    return Promise.all(
      rawCollections.map(async (col) => {
        const variables = await Promise.all(
          col.variableIds.map((id) => figma.variables.getVariableByIdAsync(id)),
        );

        const tokens: VariableToken[] = variables
          .filter((v): v is Variable => v !== null)
          .map((v) => ({
            id:           v.id,
            name:         v.name,
            resolvedType: v.resolvedType as VariableToken['resolvedType'],
            valuesByMode: resolveAllModes(v, col.modes),
            scopes:       v.scopes as string[],
            alias:        getAlias(v),
          }));

        return {
          id:        col.id,
          name:      col.name,
          modes:     col.modes,
          variables: tokens,
        };
      }),
    );
  } catch {
    // Variables API unavailable or file uses no variables — silent fallback
    return [];
  }
}

function resolveAllModes(
  variable: Variable,
  modes: { name: string; modeId: string }[],
): Record<string, VariableValue> {
  return Object.fromEntries(
    modes.map((mode) => [
      mode.name,
      variable.valuesByMode[mode.modeId] as VariableValue,
    ]),
  );
}

function getAlias(variable: Variable): string | null {
  const firstValue = Object.values(variable.valuesByMode)[0];
  if (
    firstValue &&
    typeof firstValue === 'object' &&
    'type' in firstValue &&
    (firstValue as { type: string }).type === 'VARIABLE_ALIAS'
  ) {
    return (firstValue as VariableAlias).id;
  }
  return null;
}
