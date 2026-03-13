import { useState, useRef, useCallback } from 'react';

export const useZoom = () => {
  const [zoomState, setZoomState] = useState({ scale: 1, x: 0, y: 0 });
  const containerRef = useRef<HTMLDivElement>(null);

  const handleZoomReset = useCallback(() => {
    setZoomState({ scale: 1, x: 0, y: 0 });
  }, []);

  const handleWheel = useCallback((e: React.WheelEvent) => {
    const scaleChange = e.deltaY * -0.005;
    setZoomState((prev) => {
      const newScale = Math.min(Math.max(1, prev.scale + scaleChange), 4);
      return { ...prev, scale: newScale };
    });
  }, []);

  return { zoomState, containerRef, handleZoomReset, handleWheel };
};