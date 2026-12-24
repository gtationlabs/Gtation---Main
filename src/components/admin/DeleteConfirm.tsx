"use client";

import { useEffect } from "react";

/**
 * Delete confirmation for the whole admin panel: any form carrying a
 * data-confirm attribute asks before submitting. Rendered once in
 * the dashboard layout; delete forms just add the attribute, so no
 * screen needs its own client component.
 */
export function DeleteConfirm() {
  useEffect(() => {
    function onSubmit(event: SubmitEvent) {
      const form = event.target;
      if (!(form instanceof HTMLFormElement)) return;
      const message = form.dataset.confirm;
      if (message && !window.confirm(message)) {
        event.preventDefault();
        event.stopPropagation();
      }
    }
    document.addEventListener("submit", onSubmit, true);
    return () => document.removeEventListener("submit", onSubmit, true);
  }, []);

  return null;
}
