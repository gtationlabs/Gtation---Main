"use client";

import { useEffect, useRef } from "react";

/** Syncs a native <dialog> with React state. Native modal dialogs give us focus trapping,
 *  Esc-to-close and focus return for free. */
export function useModalDialog(open: boolean) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);
  return ref;
}
