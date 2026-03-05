import type { Preset } from '../../../store';
import type { PresetConfig } from './types';
import { genericPreset } from './generic';
import { v0Preset }      from './v0';
import { lovablePreset } from './lovable';
import { boltPreset }    from './bolt';

export const PRESETS: Record<Preset, PresetConfig> = {
  generic:  genericPreset,
  v0:       v0Preset,
  lovable:  lovablePreset,
  bolt:     boltPreset,
};

export type { PresetConfig };
