"use client";

import { usePathname } from "next/navigation";
import { useEffect, useState, useRef } from "react";

export default function TopLoader() {
  const pathname = usePathname();
  const [loading, setLoading] = useState(false);
  const [progress, setProgress] = useState(0);
  const timerRef = useRef<NodeJS.Timeout | null>(null);
  const prevPathname = useRef(pathname);

  useEffect(() => {
    if (pathname !== prevPathname.current) {
      // Route changed — run the complete animation
      setLoading(true);
      setProgress(30);

      timerRef.current = setTimeout(() => {
        setProgress(70);
      }, 100);

      const finish = setTimeout(() => {
        setProgress(100);
      }, 250);

      const hide = setTimeout(() => {
        setLoading(false);
        setProgress(0);
      }, 500);

      prevPathname.current = pathname;

      return () => {
        if (timerRef.current) clearTimeout(timerRef.current);
        clearTimeout(finish);
        clearTimeout(hide);
      };
    }
  }, [pathname]);

  if (!loading && progress === 0) return null;

  return (
    <div
      className="fixed top-0 left-0 z-50 h-1 bg-coral"
      style={{
        width: `${progress}%`,
        transition:
          progress === 0
            ? "none"
            : "width 300ms ease-out, opacity 200ms ease-out",
        opacity: progress === 100 ? 0 : 1,
      }}
      role="progressbar"
      aria-valuenow={progress}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-label="Cargando página"
    />
  );
}
