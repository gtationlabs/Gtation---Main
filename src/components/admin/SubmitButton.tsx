"use client";

import {
  Children,
  isValidElement,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { useFormStatus } from "react-dom";
import { Check, LoaderCircle } from "lucide-react";

/**
 * Submit button with built-in feedback for every admin form:
 * while the server action runs it shows a spinner with a
 * "Saving…"-style label and stays disabled (no double submits);
 * when the action finishes it flashes a green tick + "Saved"
 * for a moment, then returns to its normal label.
 *
 * Server action signatures are untouched — pending state comes
 * from useFormStatus. Actions that redirect on validation error
 * reload the page, so no tick shows there (the error banner
 * covers that case).
 *
 * pendingMode:
 * - "label" (default): spinner + pending label, tick + success label
 * - "icon": spinner/tick replace the icon (icon-only delete/move)
 * - "dim": children unchanged, just disabled + faded (toggle switches)
 */

const PENDING_WORDS: Record<string, string> = {
  save: "Saving",
  add: "Adding",
  publish: "Publishing",
  post: "Posting",
  send: "Sending",
  delete: "Deleting",
  update: "Updating",
  create: "Creating",
  change: "Changing",
  sign: "Signing in",
  subscribe: "Subscribing",
};

const SUCCESS_WORDS: Record<string, string> = {
  save: "Saved",
  add: "Added",
  publish: "Published",
  post: "Posted",
  send: "Sent",
  delete: "Deleted",
  update: "Updated",
  create: "Created",
  change: "Changed",
  sign: "Signed in",
  subscribe: "Subscribed",
};

/** Collect the plain-text parts of the button label (icons skipped). */
function labelText(children: ReactNode): string {
  let text = "";
  Children.forEach(children, (child) => {
    if (typeof child === "string" || typeof child === "number") {
      text += ` ${child}`;
    } else if (isValidElement(child)) {
      const props = child.props as { children?: ReactNode };
      if (props.children) text += ` ${labelText(props.children)}`;
    }
  });
  return text.replace(/\s+/g, " ").trim();
}

function derivePendingLabel(label: string): string {
  const [first, ...rest] = label.split(" ");
  const gerund = PENDING_WORDS[first?.toLowerCase() ?? ""];
  if (!gerund) return "Working…";
  // "Save changes" -> "Saving changes…", "Publish" -> "Publishing…"
  const tail = first?.toLowerCase() === "sign" ? "" : rest.join(" ");
  return tail ? `${gerund} ${tail}…` : `${gerund}…`;
}

function deriveSuccessLabel(label: string): string {
  const first = label.split(" ")[0]?.toLowerCase() ?? "";
  return SUCCESS_WORDS[first] ?? "Done";
}

export function SubmitButton({
  children,
  className = "",
  name,
  value,
  ariaLabel,
  disabled,
  pendingLabel,
  successLabel,
  pendingMode = "label",
  iconClassName = "h-4 w-4",
  role,
  ariaChecked,
}: {
  children: ReactNode;
  className?: string;
  name?: string;
  value?: string;
  ariaLabel?: string;
  disabled?: boolean;
  pendingLabel?: string;
  successLabel?: string;
  pendingMode?: "label" | "icon" | "dim";
  iconClassName?: string;
  role?: string;
  ariaChecked?: boolean;
}) {
  const { pending, data } = useFormStatus();
  const [showSuccess, setShowSuccess] = useState(false);
  const wasPending = useRef(false);

  // When a form has several submit buttons (blog Publish / Save
  // draft), only the clicked one — matched by name+value in the
  // submitted form data — shows the pending/success state.
  const mine =
    pending && (!name || (data !== null && data.get(name) === value));

  useEffect(() => {
    if (mine) {
      wasPending.current = true;
      setShowSuccess(false);
      return;
    }
    if (!pending && wasPending.current) {
      wasPending.current = false;
      if (pendingMode !== "dim") {
        setShowSuccess(true);
        const timer = setTimeout(() => setShowSuccess(false), 1600);
        return () => clearTimeout(timer);
      }
    }
  }, [mine, pending, pendingMode]);

  const label = labelText(children);
  const busy = mine;
  const success = showSuccess && !pending;

  let content: ReactNode = children;
  if (pendingMode === "label") {
    if (busy) {
      content = (
        <>
          <LoaderCircle
            aria-hidden
            className={`${iconClassName} shrink-0 animate-spin`}
          />
          {pendingLabel ?? derivePendingLabel(label)}
        </>
      );
    } else if (success) {
      content = (
        <>
          <Check
            aria-hidden
            className={`${iconClassName} shrink-0 text-lime-700`}
          />
          {successLabel ?? deriveSuccessLabel(label)}
        </>
      );
    }
  } else if (pendingMode === "icon") {
    if (busy) {
      content = (
        <LoaderCircle
          aria-hidden
          className={`${iconClassName} animate-spin`}
        />
      );
    } else if (success) {
      content = (
        <Check aria-hidden className={`${iconClassName} text-lime-700`} />
      );
    }
  }

  return (
    <button
      type="submit"
      name={name}
      value={value}
      role={role}
      aria-checked={ariaChecked}
      aria-label={
        busy && pendingMode !== "label"
          ? (pendingLabel ?? derivePendingLabel(label || ariaLabel || ""))
          : ariaLabel
      }
      aria-busy={busy || undefined}
      disabled={disabled || busy}
      className={`${className} ${busy ? "cursor-wait opacity-70" : ""}`.trim()}
    >
      {content}
    </button>
  );
}
