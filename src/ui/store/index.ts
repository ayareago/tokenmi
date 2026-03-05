import { create } from 'zustand';
import type { DesignSystem, SpacingFrameCandidate, SpacingToken } from '../../shared/types';
import type { ExtractionStage } from '../../shared/messages';

export type Preset    = 'v0' | 'lovable' | 'bolt' | 'generic';
export type Tab       = 'colors' | 'typography' | 'spacing' | 'radius' | 'shadows' | 'components';
export type AppStatus = 'idle' | 'detecting' | 'ready' | 'error' | 'exporting';

interface EnabledSections {
  colors:     boolean;
  typography: boolean;
  spacing:    boolean;
  radius:     boolean;
  shadows:    boolean;
  opacity:    boolean;
  components: boolean;
}

interface AppState {
  // Core data
  designSystem:     DesignSystem | null;
  status:           AppStatus;
  errorMessage:     string | null;
  detectionStage:   ExtractionStage | null;

  // Spacing frame flow
  spacingCandidates: SpacingFrameCandidate[];

  // UI state
  activeTab:        Tab;
  selectedPreset:   Preset;
  sections:         EnabledSections;
  searchQuery:      string;

  // Export state
  lastExportAt:     Date | null;
  exportFormat:     'clipboard' | 'zip' | null;

  // Actions
  setDesignSystem:       (ds: DesignSystem) => void;
  setStatus:             (s: AppStatus, msg?: string) => void;
  setDetectionStage:     (stage: ExtractionStage) => void;
  setPreset:             (p: Preset) => void;
  setTab:                (t: Tab) => void;
  toggleSection:         (section: keyof EnabledSections) => void;
  setSearchQuery:        (q: string) => void;
  markExported:          (format: 'clipboard' | 'zip') => void;
  setSpacingCandidates:  (candidates: SpacingFrameCandidate[]) => void;
  handleSpacingFrameReady: (payload: { frameId: string; name: string; tokens: SpacingToken[] }) => void;

  // Derived
  getFilteredSystem: () => DesignSystem | null;
  getWarningCount:   () => number;
  hasSpacing:        () => boolean;
}

export const useStore = create<AppState>((set, get) => ({
  // ── Initial state ────────────────────────────────────────────────────────

  designSystem:      null,
  status:            'idle',
  errorMessage:      null,
  detectionStage:    null,
  spacingCandidates: [],
  activeTab:         'colors',
  selectedPreset:    'generic',
  searchQuery:       '',
  lastExportAt:      null,
  exportFormat:      null,

  sections: {
    colors:     true,
    typography: true,
    spacing:    true,
    radius:     true,
    shadows:    true,
    opacity:    true,
    components: true,
  },

  // ── Actions ──────────────────────────────────────────────────────────────

  setDesignSystem: (ds) =>
    set({ designSystem: ds, status: 'ready', errorMessage: null }),

  setStatus: (s, msg) =>
    set({ status: s, errorMessage: msg ?? null }),

  setDetectionStage: (stage) =>
    set({ detectionStage: stage }),

  setPreset: (p) => set({ selectedPreset: p }),

  setTab: (t) => set({ activeTab: t }),

  toggleSection: (section) =>
    set((state) => ({
      sections: {
        ...state.sections,
        [section]: !state.sections[section],
      },
    })),

  setSearchQuery: (q) => set({ searchQuery: q }),

  markExported: (format) =>
    set({ lastExportAt: new Date(), exportFormat: format }),

  setSpacingCandidates: (candidates) =>
    set({ spacingCandidates: candidates }),

  handleSpacingFrameReady: ({ tokens }) =>
    set((state) => ({
      designSystem: state.designSystem
        ? { ...state.designSystem, spacing: tokens }
        : null,
      spacingCandidates: [],
    })),

  // ── Derived ──────────────────────────────────────────────────────────────

  getFilteredSystem: () => {
    const { designSystem, sections } = get();
    if (!designSystem) return null;
    return {
      ...designSystem,
      colors:     sections.colors     ? designSystem.colors     : [],
      typography: sections.typography ? designSystem.typography : [],
      spacing:    sections.spacing    ? designSystem.spacing     : [],
      radius:     sections.radius     ? designSystem.radius      : [],
      shadows:    sections.shadows    ? designSystem.shadows     : [],
      opacity:    sections.opacity    ? designSystem.opacity     : [],
      components: sections.components ? designSystem.components : [],
    };
  },

  getWarningCount: () => get().designSystem?.warnings.length ?? 0,

  hasSpacing: () => (get().designSystem?.spacing.length ?? 0) > 0,
}));
