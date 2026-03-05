export interface ClipboardResult {
  success:          boolean;
  fallbackContent?: string;
}

export async function copyToClipboard(content: string): Promise<ClipboardResult> {
  // Primary path: Clipboard API
  if (navigator.clipboard?.writeText) {
    try {
      await navigator.clipboard.writeText(content);
      return { success: true };
    } catch {
      // Fall through to legacy method
    }
  }

  // Fallback: execCommand (works in Figma's sandboxed iframe)
  try {
    const textarea          = document.createElement('textarea');
    textarea.value          = content;
    textarea.style.cssText  = 'position:fixed;opacity:0;pointer-events:none';
    document.body.appendChild(textarea);
    textarea.select();
    const ok = document.execCommand('copy');
    document.body.removeChild(textarea);
    if (ok) return { success: true };
  } catch {
    // ignore
  }

  // Final fallback: show the text to the user in a modal
  return { success: false, fallbackContent: content };
}
