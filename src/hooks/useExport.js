import { saveAs } from "file-saver";
import { useDesignStore } from "../store/useDesignStore";
import { useProductStore } from "../store/useProductStore";
import { useDimensionStore } from "../store/useDimensionStore";

const togglePrintArea = (canvas, visible) => {
  if (!canvas) return;
  const printArea = canvas.getObjects().find((obj) => obj.name === "print-area");
  if (printArea) {
    printArea.visible = visible;
    canvas.requestRenderAll();
  }
};

export const useExport = () => {
  const canvas = useDesignStore((state) => state.canvas);
  const selectedProductId = useProductStore((state) => state.selectedProductId);
  const { width, height, depth, printAreaWidth, printAreaHeight } =
    useDimensionStore();

  const exportPNG = async () => {
    if (!canvas) return;
    togglePrintArea(canvas, false);
    const dataUrl = canvas.toDataURL({ format: "png", multiplier: 2 });
    togglePrintArea(canvas, true);

    const response = await fetch(dataUrl);
    const blob = await response.blob();
    saveAs(blob, `design-${selectedProductId || "product"}.png`);
  };

  const exportJSON = () => {
    if (!canvas) return;
    const json = canvas.toJSON(["id", "name"]);
    const payload = {
      productId: selectedProductId,
      dimensions: { width, height, depth, printAreaWidth, printAreaHeight },
      canvas: json,
      exportedAt: new Date().toISOString(),
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], {
      type: "application/json",
    });
    saveAs(blob, `design-${selectedProductId || "product"}.json`);
  };

  return { exportPNG, exportJSON };
};
