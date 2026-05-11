import { type RefObject, useEffect, useRef } from "react";

export type OnLongPressOptions = {
  delay?: number;
  distanceThreshold?: number;
};

export type OnLongPressParams<T extends HTMLElement> = {
  ref: RefObject<T>;
  handler: (evt: PointerEvent) => void;
  options?: OnLongPressOptions;
};

export const useOnLongPress = <T extends HTMLElement>({
  ref,
  handler,
  options,
}: OnLongPressParams<T>) => {
  const delay = options?.delay ?? 400;
  const distanceThreshold = options?.distanceThreshold ?? 10;
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const element = ref.current;
    const posStart = {
      x: 0,
      y: 0,
    };
    if (!element) return;

    const pointerDownHandler = (evt: PointerEvent) => {
      posStart.x = evt.x;
      posStart.y = evt.y;
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
        timeoutRef.current = null;
      }

      timeoutRef.current = setTimeout(() => {
        handler(evt);
        timeoutRef.current = null;
      }, delay);

      element.addEventListener("pointerup", pointerUpHandler, {
        once: true,
      });

      element.addEventListener("mousemove", pointerMove);
      element.addEventListener("pointercancel", pointerUpHandler, {
        once: true,
      });
    };

    const pointerMove = (evt: MouseEvent) => {};

    const pointerUpHandler = () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
        timeoutRef.current = null;
      }
    };

    element.addEventListener("pointerdown", pointerDownHandler);

    return () => {
      pointerUpHandler();
      element.removeEventListener("pointerup", pointerUpHandler);
      element.removeEventListener("pointercancel", pointerUpHandler);
      element.removeEventListener("pointerdown", pointerDownHandler);
    };
  }, [ref, delay, handler]);
};
