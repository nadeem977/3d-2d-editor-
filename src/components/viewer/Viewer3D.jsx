import React, { Suspense } from "react";
import { Canvas } from "@react-three/fiber";
import { Environment, OrbitControls } from "@react-three/drei";
import { Panel } from "../common/Panel";
import { ProductFallback, ProductModel } from "./ProductModel";

class ModelErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback;
    }
    return this.props.children;
  }
}

export const Viewer3D = () => {
  return (
    <Panel title="3D Preview">
      <div className="h-[320px] rounded-lg border border-slate-200 bg-slate-100">
        <Canvas camera={{ position: [0, 0, 5], fov: 45 }}>
          <ambientLight intensity={0.6} />
          <directionalLight position={[5, 5, 5]} intensity={1} />
          <Suspense fallback={<ProductFallback />}>
            <ModelErrorBoundary fallback={<ProductFallback />}>
              <ProductModel />
            </ModelErrorBoundary>
          </Suspense>
          <OrbitControls enablePan enableZoom />
          <Environment preset="studio" />
        </Canvas>
      </div>
    </Panel>
  );
};
