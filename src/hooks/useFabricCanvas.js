import { useEffect, useRef } from "react";
import * as fabric from "fabric";
import { useDesignStore } from "../store/useDesignStore";
import { useDimensionStore } from "../store/useDimensionStore";

export const useFabricCanvas = ({ canvasRef, containerRef }) => {
  const setCanvas = useDesignStore((state) => state.setCanvas);
  const setSelectedObjectId = useDesignStore((state) => state.setSelectedObjectId);
  const { printAreaWidth, printAreaHeight } = useDimensionStore();
  const initializedRef = useRef(false);

  useEffect(() => {
    if (!canvasRef.current || !containerRef.current) return;
    if (initializedRef.current) return; // Prevent double initialization

    // Check if canvas element already has a fabric instance
    if (canvasRef.current.__canvas) {
      canvasRef.current.__canvas.dispose();
    }

    // Also dispose any canvas in the store
    const storeCanvas = useDesignStore.getState().canvas;
    if (storeCanvas && storeCanvas !== null) {
      try {
        storeCanvas.dispose();
      } catch (e) {
        // Canvas might already be disposed
      }
      setCanvas(null);
    }

    const canvas = new fabric.Canvas(canvasRef.current, {
      width: containerRef.current.clientWidth,
      height: containerRef.current.clientHeight,
      backgroundColor: "#ffffff",
      preserveObjectStacking: true,
    });

    setCanvas(canvas);
    initializedRef.current = true;

    const drawPrintArea = () => {
      const { width, height } = canvas;
      if (!width || !height) return;
      const padding = 32;
      const maxWidth = Math.max(width - padding * 2, 100);
      const maxHeight = Math.max(height - padding * 2, 100);
      const scale = Math.min(maxWidth / printAreaWidth, maxHeight / printAreaHeight);
      const areaWidth = printAreaWidth * scale;
      const areaHeight = printAreaHeight * scale;
      const left = (width - areaWidth) / 2;
      const top = (height - areaHeight) / 2;

      const existing = canvas.getObjects().find((obj) => obj.name === "print-area");
      if (existing) {
        existing.set({ left, top, width: areaWidth, height: areaHeight });
        existing.setCoords();
        canvas.sendObjectToBack(existing);
        return;
      }

      const rect = new fabric.Rect({
        left,
        top,
        width: areaWidth,
        height: areaHeight,
        fill: "transparent",
        stroke: "#94a3b8",
        strokeWidth: 1,
        strokeDashArray: [8, 6],
        selectable: false,
        evented: false,
        name: "print-area",
      });
      canvas.add(rect);
      canvas.sendObjectToBack(rect);
    };

    const resizeCanvas = () => {
      if (!containerRef.current) return;
      const { clientWidth, clientHeight } = containerRef.current;
      canvas.setWidth(clientWidth);
      canvas.setHeight(clientHeight);
      drawPrintArea();
      canvas.requestRenderAll();
    };

    const resizeObserver = new ResizeObserver(resizeCanvas);
    resizeObserver.observe(containerRef.current);

    const updateSelection = () => {
      const active = canvas.getActiveObject();
      setSelectedObjectId(active?.id ?? null);
    };

    canvas.on("selection:created", updateSelection);
    canvas.on("selection:updated", updateSelection);
    canvas.on("selection:cleared", () => setSelectedObjectId(null));

    drawPrintArea();

    return () => {
      initializedRef.current = false;
      resizeObserver.disconnect();
      canvas.off("selection:created", updateSelection);
      canvas.off("selection:updated", updateSelection);
      canvas.off("selection:cleared");
      try {
        canvas.dispose();
      } catch (e) {
        // Canvas might already be disposed
      }
      setCanvas(null);
    };
  }, [canvasRef, containerRef, setCanvas, setSelectedObjectId, printAreaWidth, printAreaHeight]);
};
