import { useEffect, useMemo } from "react";
import { useGLTF } from "@react-three/drei";
import { useProductStore } from "../../store/useProductStore";
import { products } from "../../config/products";
import { useFabricTexture } from "../../hooks/useFabricTexture";

const FallbackModel = ({ productId }) => {
  const geometryProps = useMemo(() => {
    switch (productId) {
      case "bottle":
        return { type: "cylinder", args: [0.6, 0.6, 2.2, 32] };
      case "box":
        return { type: "box", args: [2, 2, 2] };
      case "polo":
      case "tshirt":
      default:
        return { type: "box", args: [2.2, 2.6, 0.4] };
    }
  }, [productId]);

  if (geometryProps.type === "cylinder") {
    return (
      <mesh>
        <cylinderGeometry args={geometryProps.args} />
        <meshStandardMaterial color="#e2e8f0" />
      </mesh>
    );
  }

  return (
    <mesh>
      <boxGeometry args={geometryProps.args} />
      <meshStandardMaterial color="#e2e8f0" />
    </mesh>
  );
};

export const ProductModel = () => {
  const { selectedProductId } = useProductStore();
  const selected = products.find((product) => product.id === selectedProductId) ?? products[0];
  const texture = useFabricTexture();

  const { scene } = useGLTF(selected.modelPath);

  useEffect(() => {
    if (!scene || !texture) return;
    scene.traverse((child) => {
      if (child.isMesh) {
        child.material.map = texture;
        child.material.needsUpdate = true;
      }
    });
  }, [scene, texture]);

  return <primitive object={scene} scale={1.2} />;
};

export const ProductFallback = () => {
  const { selectedProductId } = useProductStore();
  return <FallbackModel productId={selectedProductId} />;
};

products.forEach((product) => {
  if (product.modelPath) {
    useGLTF.preload(product.modelPath);
  }
});
