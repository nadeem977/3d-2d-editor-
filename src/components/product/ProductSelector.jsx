import { Panel } from "../common/Panel";
import { useEffect } from "react";
import { useProductStore } from "../../store/useProductStore";
import { useDimensionStore } from "../../store/useDimensionStore";

export const ProductSelector = () => {
  const { products, selectedProductId, setSelectedProductId } = useProductStore();
  const setDimensions = useDimensionStore((state) => state.setDimensions);

  const selectedProduct = products.find(
    (product) => product.id === selectedProductId
  );

  useEffect(() => {
    if (!selectedProduct) return;
    setDimensions({
      width: selectedProduct.dimensions.width,
      height: selectedProduct.dimensions.height,
      depth: selectedProduct.dimensions.depth,
      printAreaWidth: selectedProduct.printArea.width,
      printAreaHeight: selectedProduct.printArea.height,
    });
  }, [selectedProduct, setDimensions]);

  return (
    <Panel title="Product">
      <div className="space-y-2">
        {products.map((product) => (
          <button
            key={product.id}
            type="button"
            onClick={() => setSelectedProductId(product.id)}
            className={`flex w-full items-center justify-between rounded-md border px-3 py-2 text-left text-sm transition ${
              selectedProductId === product.id
                ? "border-indigo-500 bg-indigo-50 text-indigo-700"
                : "border-slate-200 bg-white text-slate-700 hover:border-indigo-300"
            }`}
          >
            <span>{product.name}</span>
            <span className="text-xs text-slate-400">{product.id}</span>
          </button>
        ))}
      </div>
      {selectedProduct ? (
        <p className="mt-3 text-xs text-slate-500">
          Size: {selectedProduct.dimensions.width}×{selectedProduct.dimensions.height}
          mm • Print: {selectedProduct.printArea.width}×{selectedProduct.printArea.height}
          mm
        </p>
      ) : null}
    </Panel>
  );
};
