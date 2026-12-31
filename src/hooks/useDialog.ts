import { useEffect, useRef } from 'react';

let openDialogs = 0;
let previousOverflow = '';
/** Open dialogs in opening order; only the last one reacts to Escape. */
const stack: symbol[] = [];

/**
 * Shared behaviour for modals and drawers:
 *  - Escape closes only the topmost dialog (stacked dialogs close one at a time)
 *  - page scroll is locked while any dialog is open (stack-safe)
 *  - focus moves into the dialog and returns to the opener on close
 *
 * Call it before any early `return null`, since hooks must run on every render.
 */
export function useDialog(open: boolean, onClose: () => void): void {
  const closeRef = useRef(onClose);
  closeRef.current = onClose;

  useEffect(() => {
    if (!open) return;

    const opener = document.activeElement as HTMLElement | null;
    if (openDialogs === 0) {
      previousOverflow = document.body.style.overflow;
      document.body.style.overflow = 'hidden';
    }
    openDialogs += 1;
    const id = Symbol('dialog');
    stack.push(id);

    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape' || e.defaultPrevented) return;
      if (stack[stack.length - 1] !== id) return;
      e.preventDefault();
      closeRef.current();
    };
    window.addEventListener('keydown', onKey);

    // Focus the first control inside the newest dialog.
    const raf = requestAnimationFrame(() => {
      const dialogs = document.querySelectorAll<HTMLElement>('[role="dialog"]');
      const top = dialogs[dialogs.length - 1];
      if (top && !top.contains(document.activeElement)) {
        top.querySelector<HTMLElement>('input, select, textarea, button, [href], [tabindex]:not([tabindex="-1"])')?.focus({ preventScroll: true });
      }
    });

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('keydown', onKey);
      const at = stack.indexOf(id);
      if (at !== -1) stack.splice(at, 1);
      openDialogs = Math.max(0, openDialogs - 1);
      if (openDialogs === 0) document.body.style.overflow = previousOverflow;
      opener?.focus?.({ preventScroll: true });
    };
  }, [open]);
}
