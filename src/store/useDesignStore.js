import { create } from "zustand";
import * as fabric from "fabric";
import { v4 as uuidv4 } from "uuid";

const defaultFill = "#4f46e5";
const defaultStroke = "#0f172a";

export const useDesignStore = create((set, get) => ({
  canvas: null,
  selectedObjectId: null,
  fillColor: defaultFill,
  strokeColor: defaultStroke,
  setCanvas: (canvas) => set({ canvas }),
  setSelectedObjectId: (selectedObjectId) => set({ selectedObjectId }),
  setFillColor: (fillColor) => {
    set({ fillColor });
    const canvas = get().canvas;
    const active = canvas?.getActiveObject();
    if (active) {
      active.set("fill", fillColor);
      canvas.requestRenderAll();
    }
  },
  setStrokeColor: (strokeColor) => {
    set({ strokeColor });
    const canvas = get().canvas;
    const active = canvas?.getActiveObject();
    if (active) {
      active.set("stroke", strokeColor);
      canvas.requestRenderAll();
    }
  },
  addRectangle: () => {
    const canvas = get().canvas;
    if (!canvas) return;
    const rect = new fabric.Rect({
      left: 80,
      top: 80,
      width: 160,
      height: 120,
      fill: get().fillColor,
      stroke: get().strokeColor,
      strokeWidth: 2,
      rx: 4,
      ry: 4,
      objectCaching: false,
    });
    rect.set("id", uuidv4());
    canvas.add(rect);
    canvas.setActiveObject(rect);
    canvas.requestRenderAll();
  },
  addCircle: () => {
    const canvas = get().canvas;
    if (!canvas) return;
    const circle = new fabric.Circle({
      left: 100,
      top: 120,
      radius: 60,
      fill: get().fillColor,
      stroke: get().strokeColor,
      strokeWidth: 2,
      objectCaching: false,
    });
    circle.set("id", uuidv4());
    canvas.add(circle);
    canvas.setActiveObject(circle);
    canvas.requestRenderAll();
  },
  addText: (text = "Your Text") => {
    const canvas = get().canvas;
    if (!canvas) return;
    const textbox = new fabric.Textbox(text, {
      left: 90,
      top: 90,
      fontSize: 32,
      fontFamily: "Inter, Arial, sans-serif",
      fill: get().fillColor,
      objectCaching: false,
    });
    textbox.set("id", uuidv4());
    canvas.add(textbox);
    canvas.setActiveObject(textbox);
    canvas.requestRenderAll();
  },
  addImageFromFile: (file) => {
    const canvas = get().canvas;
    if (!canvas || !file) return;
    const reader = new FileReader();
    reader.onload = (event) => {
      const imageUrl = event.target?.result;
      if (!imageUrl) return;
      fabric.Image.fromURL(
        imageUrl,
        (img) => {
          img.set({
            left: 120,
            top: 120,
            scaleX: 0.5,
            scaleY: 0.5,
            objectCaching: false,
          });
          img.set("id", uuidv4());
          canvas.add(img);
          canvas.setActiveObject(img);
          canvas.requestRenderAll();
        },
        { crossOrigin: "anonymous" }
      );
    };
    reader.readAsDataURL(file);
  },
  deleteSelected: () => {
    const canvas = get().canvas;
    if (!canvas) return;
    const activeObjects = canvas.getActiveObjects();
    if (!activeObjects.length) return;
    activeObjects.forEach((obj) => canvas.remove(obj));
    canvas.discardActiveObject();
    canvas.requestRenderAll();
  },
}));
