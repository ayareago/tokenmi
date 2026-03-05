import { useEffect } from 'react';
import { UIBridge }  from './bridge';
import { useStore }  from './store';

import { PluginHeader }      from './components/PluginHeader';
import { SectionToggles }    from './components/SectionToggles';
import { TabNav }            from './components/TabNav';
import { ExportBar }         from './components/ExportBar';
import { WarningPanel }      from './components/WarningPanel';
import { SplashScreen }      from './components/SplashScreen';
import { DetectionProgress } from './components/DetectionProgress';
import { ErrorScreen }       from './components/ErrorScreen';

import { ColorPreview }   from './components/preview/ColorPreview';
import { TypePreview }    from './components/preview/TypePreview';
import { SpacingPreview } from './components/preview/SpacingPreview';
import { ShadowPreview }  from './components/preview/ShadowPreview';
import { RadiusPreview }  from './components/preview/RadiusPreview';
import { ComponentList }  from './components/preview/ComponentList';

export function App() {
  const status              = useStore((s) => s.status);
  const activeTab           = useStore((s) => s.activeTab);
  const setDesignSystem     = useStore((s) => s.setDesignSystem);
  const setStatus           = useStore((s) => s.setStatus);
  const setDetectionStage   = useStore((s) => s.setDetectionStage);
  const setSpacingCandidates = useStore((s) => s.setSpacingCandidates);
  const handleSpacingFrameReady = useStore((s) => s.handleSpacingFrameReady);

  useEffect(() => {
    const cleanup = UIBridge.listen((msg) => {
      switch (msg.type) {
        case 'DETECTION_COMPLETE':
          setDesignSystem(msg.payload);
          setStatus('ready');
          break;

        case 'DETECTION_PROGRESS':
          setDetectionStage(msg.payload.stage);
          break;

        case 'DETECTION_ERROR':
          setStatus('error', msg.payload.message);
          break;

        case 'SPACING_FRAME_OPTIONS':
          setSpacingCandidates(msg.payload.candidates);
          break;

        case 'SPACING_FRAME_READY':
          handleSpacingFrameReady(msg.payload);
          break;
      }
    });
    return cleanup;
  }, [setDesignSystem, setStatus, setDetectionStage, setSpacingCandidates, handleSpacingFrameReady]);

  return (
    <div className="flex flex-col h-screen w-full bg-surface-bg overflow-hidden">
      <PluginHeader />

      {status === 'idle' && (
        <div className="flex-1">
          <SplashScreen />
        </div>
      )}

      {status === 'detecting' && (
        <div className="flex-1">
          <DetectionProgress />
        </div>
      )}

      {status === 'error' && (
        <div className="flex-1">
          <ErrorScreen />
        </div>
      )}

      {status === 'ready' && (
        <>
          <SectionToggles />
          <TabNav />
          <div className="flex-1 overflow-y-auto">
            {activeTab === 'colors'     && <ColorPreview />}
            {activeTab === 'typography' && <TypePreview />}
            {activeTab === 'spacing'    && <SpacingPreview />}
            {activeTab === 'shadows'    && <ShadowPreview />}
            {activeTab === 'radius'     && <RadiusPreview />}
            {activeTab === 'components' && <ComponentList />}
          </div>
          <WarningPanel />
        </>
      )}

      <ExportBar />
    </div>
  );
}
