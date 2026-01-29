import { CanvasEditor } from "../editor/CanvasEditor";
import { Toolbar } from "../editor/Toolbar";
import { DimensionPanel } from "../dimensions/DimensionPanel";
import { ProductSelector } from "../product/ProductSelector";
import { Viewer3D } from "../viewer/Viewer3D";

export const AppShell = () => {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <header className="border-b border-slate-200 bg-white px-6 py-4">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-indigo-500">
              Product Designer
            </p>
            <h1 className="text-lg font-semibold">2D Designer + 3D Preview</h1>
          </div>
          <div className="text-xs text-slate-500">
            Fabric.js • React Three Fiber • Tailwind
          </div>
        </div>
      </header>

      <main className="grid flex-1 grid-cols-1 gap-6 p-4 lg:grid-cols-[280px_minmax(0,1fr)_360px]">
        <aside className="flex flex-col gap-4">
          <ProductSelector />
          <Toolbar />
        </aside>

        <section className="min-h-[520px]">
          <CanvasEditor />
        </section>

        <aside className="flex flex-col gap-4">
          <Viewer3D />
          <DimensionPanel />
        </aside>
      </main>
    </div>
  );
};
