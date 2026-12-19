"use client";

import { usePathname } from "next/navigation";
import type { MouseEvent } from "react";

/** Click handler for links to "/": when already on the home page, scroll to the top (and drop any #hash)
 *  instead of letting Next navigate, which can land mid-page. */
export function useHomeClick() {
  const path = usePathname();
  return (e: MouseEvent) => {
    if (path !== "/" || e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
    e.preventDefault();
    history.replaceState(null, "", "/");
    scrollTo({ top: 0, behavior: "smooth" });
  };
}
