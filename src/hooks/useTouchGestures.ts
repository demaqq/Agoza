/**
 * useTouchGestures — swipe-right and long-press for cards (touch and mouse).
 *
 * Rules that keep it from fighting normal interaction:
 *  - gestures never start on interactive children (buttons, links, inputs), so tapping
 *    a card's bookmark or "Make offer" button doesn't also count as a card gesture
 *  - vertical movement means the user is scrolling: the gesture is cancelled
 *  - any movement cancels the pending long-press
 *  - after a swipe or long-press, the click that the browser fires next is swallowed,
 *    so the card's own onClick (open details) doesn't fire as well
 *
 * Positions on touchend come from `changedTouches` (`touches` is empty by then).
 */

import { useCallback, useRef, useState } from 'react';

interface UseTouchGesturesOptions {
  threshold?: number;
  longPressDelay?: number;
  onSwipeRight?: () => void;
  onLongPress?: () => void;
  /** Called for a plain tap. Leave unset when the element already has onClick. */
  onTap?: () => void;
  enableMouseDrag?: boolean;
}

interface GestureState {
  isDragging: boolean;
  deltaX: number;
  direction: 'left' | 'right' | 'none';
}

const INTERACTIVE = 'button, a, input, select, textarea, label, [role="button"], [data-no-gesture]';
const MOVE_TOLERANCE = 10;

type AnyPointerEvent = React.TouchEvent | React.MouseEvent;

function point(e: AnyPointerEvent, phase: 'start' | 'move' | 'end') {
  if ('touches' in e) {
    const t = phase === 'end' ? e.changedTouches?.[0] : e.touches?.[0];
    return { x: t?.clientX ?? 0, y: t?.clientY ?? 0 };
  }
  return { x: e.clientX, y: e.clientY };
}

export function useTouchGestures({
  threshold = 75,
  longPressDelay = 420,
  onSwipeRight,
  onLongPress,
  onTap,
  enableMouseDrag = false,
}: UseTouchGesturesOptions): { gestureState: GestureState; bind: Record<string, (e: any) => void> } {
  const [gestureState, setGestureState] = useState<GestureState>({ isDragging: false, deltaX: 0, direction: 'none' });
  const origin = useRef<{ x: number; y: number } | null>(null);
  const longPressTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const longPressFired = useRef(false);
  const suppressClick = useRef(false);
  const suppressTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Swallow the click that follows a swipe or long-press. Touch devices often send no click
  // at all, so the flag expires on its own and can't eat the user's next real tap.
  const armSuppress = () => {
    suppressClick.current = true;
    if (suppressTimer.current) clearTimeout(suppressTimer.current);
    suppressTimer.current = setTimeout(() => {
      suppressClick.current = false;
    }, 400);
  };

  const clearTimer = () => {
    if (longPressTimer.current) {
      clearTimeout(longPressTimer.current);
      longPressTimer.current = null;
    }
  };

  const reset = () => {
    clearTimer();
    origin.current = null;
    setGestureState({ isDragging: false, deltaX: 0, direction: 'none' });
  };

  const start = useCallback(
    (e: AnyPointerEvent) => {
      if ('button' in e && e.button !== 0) return; // only primary mouse button
      const target = e.target as HTMLElement;
      const host = e.currentTarget as HTMLElement;
      const interactive = target.closest(INTERACTIVE);
      if (interactive && interactive !== host && host.contains(interactive)) return;

      origin.current = point(e, 'start');
      longPressFired.current = false;
      suppressClick.current = false;
      setGestureState({ isDragging: true, deltaX: 0, direction: 'none' });
      if (onLongPress) {
        longPressTimer.current = setTimeout(() => {
          longPressFired.current = true;
          armSuppress();
          setGestureState({ isDragging: false, deltaX: 0, direction: 'none' });
          onLongPress();
        }, longPressDelay);
      }
    },
    [onLongPress, longPressDelay]
  );

  const move = useCallback((e: AnyPointerEvent) => {
    if (!origin.current) return;
    const p = point(e, 'move');
    const dx = p.x - origin.current.x;
    const dy = p.y - origin.current.y;
    if (Math.abs(dx) > MOVE_TOLERANCE || Math.abs(dy) > MOVE_TOLERANCE) clearTimer();
    if (Math.abs(dy) > MOVE_TOLERANCE && Math.abs(dy) > Math.abs(dx)) {
      // Scrolling the page, not swiping the card.
      reset();
      return;
    }
    setGestureState({ isDragging: true, deltaX: dx, direction: dx > 0 ? 'right' : 'left' });
  }, []);

  const end = useCallback(
    (e: AnyPointerEvent) => {
      if (!origin.current) return;
      const p = point(e, 'end');
      const dx = p.x - origin.current.x;
      const dy = p.y - origin.current.y;
      const wasLongPress = longPressFired.current;
      reset();
      if (wasLongPress) return;

      if (dx > threshold && onSwipeRight) {
        armSuppress();
        onSwipeRight();
      } else if (Math.abs(dx) < MOVE_TOLERANCE && Math.abs(dy) < MOVE_TOLERANCE) {
        onTap?.();
      } else if (Math.abs(dx) >= MOVE_TOLERANCE) {
        armSuppress(); // a short drag shouldn't count as a click
      }
    },
    [onSwipeRight, onTap, threshold]
  );

  // Swallow the click the browser sends right after a swipe or long-press.
  const onClickCapture = useCallback((e: React.MouseEvent) => {
    if (suppressClick.current) {
      suppressClick.current = false;
      e.stopPropagation();
      e.preventDefault();
    }
  }, []);

  const cancel = useCallback(() => reset(), []);

  const bind: Record<string, (e: any) => void> = {
    onTouchStart: start,
    onTouchMove: move,
    onTouchEnd: end,
    onTouchCancel: cancel,
    onClickCapture,
    ...(enableMouseDrag ? { onMouseDown: start, onMouseMove: move, onMouseUp: end, onMouseLeave: cancel } : {}),
  };

  return { gestureState, bind };
}
