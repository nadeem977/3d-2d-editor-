import { useEffect, useState } from "react";
import * as THREE from "three";
import { useDesignStore } from "../store/useDesignStore";

export const useFabricTexture = () => {
  const canvas = useDesignStore((state) => state.canvas);
  const [texture, setTexture] = useState(null);

  useEffect(() => {
    if (!canvas) return undefined;
    const fabricCanvas = canvas.lowerCanvasEl;
    if (!fabricCanvas) return undefined;

    const nextTexture = new THREE.CanvasTexture(fabricCanvas);
    nextTexture.flipY = false;
    nextTexture.colorSpace = THREE.SRGBColorSpace;
    setTexture(nextTexture);

    const markTextureDirty = () => {
      nextTexture.needsUpdate = true;
    };

    canvas.on("after:render", markTextureDirty);

    return () => {
      canvas.off("after:render", markTextureDirty);
      nextTexture.dispose();
    };
  }, [canvas]);

  return texture;
};
