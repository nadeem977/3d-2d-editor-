import { useRef } from "react";
import { SketchPicker } from "react-color";
import { Panel } from "../common/Panel";
import { useDesignStore } from "../../store/useDesignStore";
import { useExport } from "../../hooks/useExport";

const ToolButton = ({ label, onClick }) => {
  return (
    <button
      type="button"
      onClick={onClick}
      className="rounded-md border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-slate-700 shadow-sm transition hover:border-indigo-300 hover:text-indigo-600"
    >
      {label}
    </button>
  );
};

export const Toolbar = () => {
  const fileInputRef = useRef(null);
  const {
    addRectangle,
    addCircle,
    addText,
    addImageFromFile,
    deleteSelected,
    fillColor,
    setFillColor,
  } = useDesignStore();
  const { exportPNG, exportJSON } = useExport();

  const handleImageUpload = (event) => {
    const file = event.target.files?.[0];
    if (!file) return;
    addImageFromFile(file);
    event.target.value = "";
  };

  return (
    <Panel title="Tools">
      <div className="grid grid-cols-2 gap-2">
        <ToolButton label="Rectangle" onClick={addRectangle} />
        <ToolButton label="Circle" onClick={addCircle} />
        <ToolButton label="Text" onClick={() => addText()} />
        <ToolButton label="Image" onClick={() => fileInputRef.current?.click()} />
        <ToolButton label="Delete" onClick={deleteSelected} />
      </div>
      <div className="mt-4 rounded-lg border border-slate-200 bg-slate-50 p-2">
        <p className="mb-2 text-xs font-semibold text-slate-600">Fill Color</p>
        <div className="overflow-hidden rounded-md">
          <SketchPicker
            color={fillColor}
            onChangeComplete={(color) => setFillColor(color.hex)}
          />
        </div>
      </div>
      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        onChange={handleImageUpload}
        className="hidden"
      />
      <div className="mt-4 grid grid-cols-2 gap-2">
        <ToolButton label="Export PNG" onClick={exportPNG} />
        <ToolButton label="Export JSON" onClick={exportJSON} />
      </div>
    </Panel>
  );
};
