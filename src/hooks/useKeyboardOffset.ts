"use client";

import { useEffect, useState } from "react";

// Height (px) of the on-screen keyboard, or 0 when it is closed.
export function useKeyboardOffset(): number {
  const [offset, setOffset] = useState(0);

  useEffect(() => {
    const vv = window.visualViewport;
    if (!vv) return;

    function update() {
      const covered = window.innerHeight - vv!.height - vv!.offsetTop;
      // ignore tiny changes (browser toolbars), keep real keyboards only
      setOffset(covered > 80 ? Math.round(covered) : 0);
    }

    update();
    vv.addEventListener("resize", update);
    vv.addEventListener("scroll", update);
    return () => {
      vv.removeEventListener("resize", update);
      vv.removeEventListener("scroll", update);
    };
  }, []);

  return offset;
}