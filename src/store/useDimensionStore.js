import { create } from "zustand";
import { products } from "../config/products";

const fallback = products[0] ?? {
  dimensions: { width: 300, height: 400, depth: 20 },
  printArea: { width: 260, height: 320 },
};

export const useDimensionStore = create((set) => ({
  width: fallback.dimensions.width,
  height: fallback.dimensions.height,
  depth: fallback.dimensions.depth,
  printAreaWidth: fallback.printArea.width,
  printAreaHeight: fallback.printArea.height,
  setDimensions: ({ width, height, depth, printAreaWidth, printAreaHeight }) =>
    set({
      width,
      height,
      depth,
      printAreaWidth,
      printAreaHeight,
    }),
  setWidth: (width) => set({ width }),
  setHeight: (height) => set({ height }),
  setDepth: (depth) => set({ depth }),
  setPrintAreaWidth: (printAreaWidth) => set({ printAreaWidth }),
  setPrintAreaHeight: (printAreaHeight) => set({ printAreaHeight }),
}));
