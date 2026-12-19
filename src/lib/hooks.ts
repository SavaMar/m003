import { useSyncExternalStore } from "react";

const noop = () => () => {};

/** false during SSR + first hydration pass, true afterwards — for client-only values (dates, localStorage…) */
export const useHydrated = () => useSyncExternalStore(noop, () => true, () => false);

/** live `prefers-reduced-motion` */
export function useReducedMotion() {
  return useSyncExternalStore(
    (cb) => {
      const mq = matchMedia("(prefers-reduced-motion: reduce)");
      mq.addEventListener("change", cb);
      return () => mq.removeEventListener("change", cb);
    },
    () => matchMedia("(prefers-reduced-motion: reduce)").matches,
    () => false,
  );
}
