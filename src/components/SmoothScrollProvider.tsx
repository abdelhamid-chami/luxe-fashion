"use client";

import { useEffect, useRef, ReactNode } from "react";

export default function SmoothScrollProvider({ children }: { children: ReactNode }) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Add smooth scroll behavior
    document.documentElement.style.scrollBehavior = "smooth";
    
    return () => {
      document.documentElement.style.scrollBehavior = "";
    };
  }, []);

  return (
    <div ref={containerRef} className="flex flex-col min-h-screen">
      {children}
    </div>
  );
}
