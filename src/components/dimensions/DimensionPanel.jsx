import { Panel } from "../common/Panel";
import { useDimensionStore } from "../../store/useDimensionStore";

export const DimensionPanel = () => {
  const {
    width,
    height,
    depth,
    printAreaWidth,
    printAreaHeight,
    setWidth,
    setHeight,
    setDepth,
    setPrintAreaWidth,
    setPrintAreaHeight,
  } = useDimensionStore();

  return (
    <Panel title="Dimensions">
      <div className="grid gap-3 text-sm text-slate-600">
        <label className="grid gap-1">
          <span className="text-xs font-semibold text-slate-500">Width (mm)</span>
          <input
            type="number"
            min={10}
            value={width}
            onChange={(event) => setWidth(Number(event.target.value))}
            className="rounded-md border border-slate-200 px-3 py-2 text-sm focus:border-indigo-400 focus:outline-none"
          />
        </label>
        <label className="grid gap-1">
          <span className="text-xs font-semibold text-slate-500">Height (mm)</span>
          <input
            type="number"
            min={10}
            value={height}
            onChange={(event) => setHeight(Number(event.target.value))}
            className="rounded-md border border-slate-200 px-3 py-2 text-sm focus:border-indigo-400 focus:outline-none"
          />
        </label>
        <label className="grid gap-1">
          <span className="text-xs font-semibold text-slate-500">Depth (mm)</span>
          <input
            type="number"
            min={0}
            value={depth}
            onChange={(event) => setDepth(Number(event.target.value))}
            className="rounded-md border border-slate-200 px-3 py-2 text-sm focus:border-indigo-400 focus:outline-none"
          />
        </label>
        <div className="grid gap-2 rounded-lg border border-slate-200 bg-slate-50 p-3">
          <span className="text-xs font-semibold text-slate-500">Print Area (mm)</span>
          <div className="grid grid-cols-2 gap-2">
            <input
              type="number"
              min={10}
              value={printAreaWidth}
              onChange={(event) => setPrintAreaWidth(Number(event.target.value))}
              className="rounded-md border border-slate-200 px-2 py-2 text-sm focus:border-indigo-400 focus:outline-none"
              placeholder="Width"
            />
            <input
              type="number"
              min={10}
              value={printAreaHeight}
              onChange={(event) => setPrintAreaHeight(Number(event.target.value))}
              className="rounded-md border border-slate-200 px-2 py-2 text-sm focus:border-indigo-400 focus:outline-none"
              placeholder="Height"
            />
          </div>
        </div>
      </div>
      <p className="mt-3 text-xs text-slate-500">
        Print area updates draw the dashed guide on the canvas.
      </p>
    </Panel>
  );
};
