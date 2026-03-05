import JSZip from 'jszip';
import type { DesignSystem } from '../../shared/types';
import type { Preset }       from '../store';
import { slugify }           from '../../shared/utils';
import { formatJSON }        from '../formatters/json';
import { formatCSS }         from '../formatters/css';
import { formatTailwind }    from '../formatters/tailwind';
import { renderPromptContext } from '../formatters/prompt/render';
import { renderReadme }      from '../formatters/readme';

export async function buildZip(ds: DesignSystem, preset: Preset): Promise<Blob> {
  const zip  = new JSZip();

  const formatters = [
    () => formatJSON(ds),
    () => formatCSS(ds),
    () => formatTailwind(ds),
    () => renderPromptContext(ds, preset),
  ];

  for (const fn of formatters) {
    try {
      const result = fn();
      if (!result.valid) {
        console.warn(`[Tokenmi] Skipping ${result.filename} — validation failed`);
        continue;
      }
      zip.file(result.filename, result.content);
    } catch (e) {
      console.warn(`[Tokenmi] Formatter error:`, e);
    }
  }

  zip.file('README.md', renderReadme(ds, preset));

  return zip.generateAsync({
    type:               'blob',
    compression:        'DEFLATE',
    compressionOptions: { level: 6 },
  });
}

export function downloadBlob(blob: Blob, filename: string): void {
  const url = URL.createObjectURL(blob);
  const a   = document.createElement('a');
  a.href     = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}

export function buildZipFilename(ds: DesignSystem): string {
  return `${slugify(ds.meta.figmaFileName)}-design-tokens.zip`;
}
