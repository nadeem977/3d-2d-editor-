import { useRef } from "react";
import { Panel } from "../common/Panel";
import { useFabricCanvas } from "../../hooks/useFabricCanvas";

export const CanvasEditor = () => {
  const canvasRef = useRef(null);
  const containerRef = useRef(null);

  useFabricCanvas({ canvasRef, containerRef });

  return (
    <Panel title="2D Design Canvas" className="h-full">
      <div
        ref={containerRef}
        className="relative h-[520px] w-full overflow-hidden rounded-lg border border-slate-200 bg-white"
      >
        <canvas ref={canvasRef} className="absolute inset-0" />
      </div>
      <p className="mt-2 text-xs text-slate-500">
        Use the dashed guide to keep artwork inside the print area.
      </p>
    </Panel>
  );
};
