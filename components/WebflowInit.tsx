"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

export default function WebflowInit() {
  const pathname = usePathname();

  useEffect(() => {
    // Webflow interactions only describe the home page's elements; running
    // them elsewhere throws inside Webflow's script.
    if (pathname !== "/") return;
    // Timeout added to ensure DOM nodes are fully rendered by React
    const timeoutId = setTimeout(() => {
      if (typeof window !== "undefined" && (window as any).Webflow) {
        (window as any).Webflow.destroy();
        (window as any).Webflow.ready();
        (window as any).Webflow.require("ix2")?.init();
        (window as any).Webflow.require("slider")?.redraw();
        (window as any).Webflow.require("slider")?.ready();
      }
    }, 100);

    return () => clearTimeout(timeoutId);
  }, [pathname]); // Re-initialize whenever the path changes

  return null;
}
