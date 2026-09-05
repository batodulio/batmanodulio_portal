import { BatIcon } from "./BatIcon";

/**
 * The bat-signal thrown up over the portrait: a disc of light with the emblem
 * silhouetted in it, wings spreading past the photo. Sits behind its sibling
 * content, so the parent needs its own stacking context.
 */
export function BatSignal() {
  return (
    <div className="bat-signal" aria-hidden>
      <BatIcon className="bat-signal-mark" />
    </div>
  );
}
