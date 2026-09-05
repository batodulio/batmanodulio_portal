import { useCallback, useEffect, useRef, useState } from "react";

export const RAIL_MIN = 200;
export const RAIL_MAX = 380;
export const RAIL_DEFAULT = 240;
/** Icon-only width when collapsed. */
export const RAIL_COLLAPSED = 68;

const KEY = "rail";

type Stored = { width: number; collapsed: boolean };

function clamp(width: number) {
  return Math.min(RAIL_MAX, Math.max(RAIL_MIN, Math.round(width)));
}

/** Reads the saved rail state. Storage can throw (private mode), so guard it. */
function load(): Stored {
  try {
    const raw = localStorage.getItem(KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<Stored>;
      return {
        width: clamp(typeof parsed.width === "number" ? parsed.width : RAIL_DEFAULT),
        collapsed: parsed.collapsed === true,
      };
    }
  } catch {
    /* fall through to the default */
  }
  return { width: RAIL_DEFAULT, collapsed: false };
}

/**
 * Width and collapsed state for the sidebar, persisted per browser, plus the
 * pointer handlers for the drag-to-resize edge.
 */
export function useRail() {
  const [{ width, collapsed }, setState] = useState<Stored>(load);
  const [dragging, setDragging] = useState(false);
  const frame = useRef(0);

  useEffect(() => {
    try {
      localStorage.setItem(KEY, JSON.stringify({ width, collapsed }));
    } catch {
      /* not persisting is fine */
    }
  }, [width, collapsed]);

  useEffect(() => () => cancelAnimationFrame(frame.current), []);

  const toggle = useCallback(() => setState((s) => ({ ...s, collapsed: !s.collapsed })), []);

  const startResize = useCallback((e: React.PointerEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.currentTarget.setPointerCapture(e.pointerId);
    setDragging(true);
  }, []);

  const onResize = useCallback(
    (e: React.PointerEvent<HTMLDivElement>) => {
      if (!dragging) return;
      // Coalesce to one update per frame; pointermove fires far faster.
      cancelAnimationFrame(frame.current);
      const next = clamp(e.clientX);
      frame.current = requestAnimationFrame(() => setState((s) => ({ ...s, width: next })));
    },
    [dragging],
  );

  const endResize = useCallback((e: React.PointerEvent<HTMLDivElement>) => {
    e.currentTarget.releasePointerCapture(e.pointerId);
    setDragging(false);
  }, []);

  /** Arrow keys nudge the width so the handle works without a pointer. */
  const nudge = useCallback((e: React.KeyboardEvent<HTMLDivElement>) => {
    const step = e.shiftKey ? 32 : 8;
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      setState((s) => ({ ...s, width: clamp(s.width - step) }));
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      setState((s) => ({ ...s, width: clamp(s.width + step) }));
    }
  }, []);

  return {
    width: collapsed ? RAIL_COLLAPSED : width,
    rawWidth: width,
    collapsed,
    dragging,
    toggle,
    startResize,
    onResize,
    endResize,
    nudge,
  };
}
