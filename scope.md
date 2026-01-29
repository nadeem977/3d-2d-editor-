# Product Designer Tool - Project Scope & Implementation Plan

## 📋 Project Overview

A comprehensive **Product Designer Tool** built with React + Vite that enables users to:
- Design products in 2D (shapes, text, images)
- Preview designs in real-time 3D
- Set product dimensions
- Export designs as PNG and JSON

---

## 🎯 Core Features

### 1. Product Selection
- Choose from predefined products (T-shirt, Polo Shirt, Box, Bottle)
- Each product has specific dimensions and 3D model

### 2. 2D Design Editor
- **Shapes**: Rectangles, circles, custom paths
- **Text**: Multiple fonts, sizes, colors
- **Images/Logos**: Upload and place images
- **Manipulation**: Drag, resize, rotate, change colors
- **Layers**: Z-index management

### 3. 3D Preview
- Real-time texture mapping from 2D canvas to 3D model
- Interactive controls: rotate, zoom, pan
- Dimension display
- Material preview

### 4. Dimension System
- Set product dimensions (width, height, depth)
- Define print area boundaries
- Scale canvas and 3D model proportionally

### 5. Export Functionality
- **PNG Export**: High-resolution texture for 3D and printing
- **JSON Export**: Save design state for later editing

---

## 📦 Technology Stack & Libraries

### Core Framework
- **React 19.2.0** - UI library
- **Vite 7.2.4** - Build tool and dev server

### 2D Editor
- **`fabric`** (v5.x) - Canvas manipulation library
  - **Why**: Industry-standard for interactive canvas editing
  - **Contribution**: Handles object creation, manipulation, events, serialization
  - **Alternatives**: Konva.js (less mature), Paper.js (more complex)

- **`react-color`** (v2.x) - Color picker component
  - **Why**: Beautiful, accessible color picker with multiple formats
  - **Contribution**: Provides color selection UI (RGB, HEX, HSL)
  - **Alternatives**: Native input[type="color"] (limited), custom solution (time-consuming)

### 3D Viewer
- **`three`** (v0.160.x) - 3D graphics library
  - **Why**: Industry-standard WebGL library
  - **Contribution**: Core 3D rendering engine

- **`@react-three/fiber`** (v8.x) - React renderer for Three.js
  - **Why**: Declarative React API for Three.js
  - **Contribution**: Makes 3D scene management React-friendly
  - **Alternatives**: Direct Three.js (imperative, harder to manage)

- **`@react-three/drei`** (v9.x) - Useful helpers for R3F
  - **Why**: Pre-built components (OrbitControls, Text, etc.)
  - **Contribution**: Accelerates 3D development
  - **Includes**: OrbitControls, Text, Environment, etc.

### State Management

#### **Recommendation: Zustand** ✅

**Why Zustand over Redux Toolkit?**

| Aspect | Zustand | Redux Toolkit |
|--------|---------|--------------|
| **Bundle Size** | ~1KB | ~15KB+ |
| **Boilerplate** | Minimal | Moderate |
| **Learning Curve** | Easy | Moderate |
| **Performance** | Excellent | Excellent |
| **DevTools** | Basic | Excellent |
| **TypeScript** | Native | Excellent |
| **Best For** | Medium apps | Large enterprise apps |

**For this project, Zustand is better because:**
1. **Simpler API**: Less boilerplate, faster development
2. **Smaller bundle**: Important for a frontend-only tool
3. **Sufficient complexity**: Our state isn't complex enough to need Redux
4. **Real-time updates**: Zustand's reactivity works great for canvas ↔ 3D sync
5. **Easy integration**: Works seamlessly with Fabric.js and Three.js

**When to use Redux Toolkit instead:**
- If you need time-travel debugging
- If state logic becomes very complex
- If you need middleware ecosystem (sagas, thunks)
- If team is already Redux-experienced

**Library:**
- **`zustand`** (v4.x) - Lightweight state management
  - **Why**: Minimal, performant, TypeScript-friendly
  - **Contribution**: Global state for design, product selection, dimensions

### UI / Styling
- **`tailwindcss`** (v3.x) - Utility-first CSS framework
  - **Why**: Fast development, consistent design, responsive utilities
  - **Contribution**: Rapid UI building, responsive layouts
  - **Setup**: Requires PostCSS config

- **`@headlessui/react`** (v2.x) - Unstyled accessible components
  - **Why**: Accessible, unstyled components (modals, dropdowns, tabs)
  - **Contribution**: Professional UI components without styling constraints
  - **Alternatives**: Radix UI (more components, larger bundle)

### File Export / Utilities
- **`file-saver`** (v2.x) - Client-side file saving
  - **Why**: Cross-browser file download solution
  - **Contribution**: Handles PNG and JSON downloads

- **`uuid`** (v9.x) - Unique ID generation
  - **Why**: Generate unique IDs for canvas objects
  - **Contribution**: Track objects in state and JSON export

### Additional Utilities
- **`@types/three`** - TypeScript types for Three.js
- **`@types/file-saver`** - TypeScript types for file-saver

---

## 📁 Professional Folder Structure

```
3d/
├── public/
│   ├── models/              # 3D model files (GLB/GLTF)
│   │   ├── tshirt.glb
│   │   ├── polo.glb
│   │   ├── box.glb
│   │   └── bottle.glb
│   └── fonts/               # Custom fonts (if needed)
│
├── src/
│   ├── components/
│   │   ├── common/          # Reusable UI components
│   │   │   ├── Button/
│   │   │   ├── Modal/
│   │   │   ├── Panel/
│   │   │   └── Tooltip/
│   │   │
│   │   ├── editor/          # 2D Editor components
│   │   │   ├── CanvasEditor/
│   │   │   │   ├── CanvasEditor.jsx
│   │   │   │   └── CanvasEditor.module.css
│   │   │   ├── Toolbar/
│   │   │   │   ├── Toolbar.jsx
│   │   │   │   ├── ShapeToolbar.jsx
│   │   │   │   ├── TextToolbar.jsx
│   │   │   │   └── ImageToolbar.jsx
│   │   │   ├── PropertiesPanel/
│   │   │   │   └── PropertiesPanel.jsx
│   │   │   └── LayerPanel/
│   │   │       └── LayerPanel.jsx
│   │   │
│   │   ├── viewer/          # 3D Viewer components
│   │   │   ├── Viewer3D/
│   │   │   │   ├── Viewer3D.jsx
│   │   │   │   └── Viewer3D.module.css
│   │   │   ├── ProductModel/
│   │   │   │   └── ProductModel.jsx
│   │   │   └── Controls/
│   │   │       └── ViewerControls.jsx
│   │   │
│   │   ├── product/         # Product selection
│   │   │   ├── ProductSelector/
│   │   │   │   └── ProductSelector.jsx
│   │   │   └── ProductCard/
│   │   │       └── ProductCard.jsx
│   │   │
│   │   └── dimensions/     # Dimension management
│   │       ├── DimensionPanel/
│   │       │   └── DimensionPanel.jsx
│   │       └── DimensionInput/
│   │           └── DimensionInput.jsx
│   │
│   ├── store/              # Zustand stores
│   │   ├── useDesignStore.js
│   │   ├── useProductStore.js
│   │   └── useDimensionStore.js
│   │
│   ├── hooks/              # Custom React hooks
│   │   ├── useFabricCanvas.js
│   │   ├── useThreeScene.js
│   │   ├── useTextureMapping.js
│   │   └── useExport.js
│   │
│   ├── utils/              # Utility functions
│   │   ├── fabricHelpers.js
│   │   ├── threeHelpers.js
│   │   ├── exportHelpers.js
│   │   ├── dimensionHelpers.js
│   │   └── constants.js
│   │
│   ├── config/             # Configuration files
│   │   ├── products.js     # Product definitions
│   │   └── defaultDesigns.js
│   │
│   ├── styles/             # Global styles
│   │   ├── globals.css
│   │   └── tailwind.css
│   │
│   ├── App.jsx             # Main app component
│   ├── main.jsx            # Entry point
│   └── index.css           # Base styles
│
├── .gitignore
├── package.json
├── vite.config.js
├── tailwind.config.js
├── postcss.config.js
└── README.md
```

**Why this structure?**
- **Feature-based grouping**: Components organized by feature (editor, viewer, product)
- **Separation of concerns**: Store, hooks, utils are separate
- **Scalability**: Easy to add new features
- **Maintainability**: Clear file locations

---

## 🔄 2D → 3D Workflow

### Overview
The workflow synchronizes the 2D Fabric.js canvas with a 3D Three.js scene through texture mapping.

### Step-by-Step Flow

```
1. User designs on 2D Canvas (Fabric.js)
   ↓
2. Canvas state stored in Zustand store
   ↓
3. Canvas rendered to Image/Canvas element
   ↓
4. Image converted to Three.js Texture
   ↓
5. Texture applied to 3D model's material
   ↓
6. Three.js renders updated 3D scene
```

### Technical Implementation

1. **Canvas to Image Conversion**
   ```javascript
   // When canvas changes, convert to image
   const canvasDataURL = fabricCanvas.toDataURL({
     format: 'png',
     quality: 1.0,
     multiplier: 2 // For high-res export
   });
   ```

2. **Image to Texture**
   ```javascript
   // Load image and create texture
   const textureLoader = new THREE.TextureLoader();
   const texture = textureLoader.load(canvasDataURL);
   texture.flipY = false; // Important for correct orientation
   ```

3. **Apply to 3D Model**
   ```javascript
   // Update material
   model.material.map = texture;
   model.material.needsUpdate = true;
   ```

4. **Real-time Updates**
   - Listen to Fabric.js object:modified events
   - Debounce updates (300ms) to prevent performance issues
   - Update Zustand store → trigger 3D re-render

### UV Mapping Considerations
- Each 3D model needs proper UV coordinates
- Models should be unwrapped for flat texture mapping
- Consider using GLB/GLTF models with pre-baked UVs

---

## 🚀 Step-by-Step Implementation Plan

### Phase 1: Project Setup (Day 1)
1. ✅ Install all dependencies
2. ✅ Configure Tailwind CSS
3. ✅ Set up folder structure
4. ✅ Create basic layout components

### Phase 2: State Management (Day 1-2)
1. Set up Zustand stores
2. Define state structure
3. Create actions/reducers
4. Test state flow

### Phase 3: Product Selection (Day 2)
1. Create product definitions
2. Build ProductSelector component
3. Integrate with store
4. Add product switching logic

### Phase 4: 2D Editor - Core (Day 3-4)
1. Set up Fabric.js canvas
2. Implement basic shapes (rectangle, circle)
3. Add text tool
4. Add image upload
5. Implement drag/resize/rotate

### Phase 5: 2D Editor - Advanced (Day 4-5)
1. Properties panel (color, size, rotation)
2. Layer management
3. Undo/redo functionality
4. Toolbar UI

### Phase 6: Dimension System (Day 5)
1. Dimension input components
2. Canvas scaling logic
3. Print area boundaries
4. Validation

### Phase 7: 3D Viewer - Setup (Day 6)
1. Set up React Three Fiber scene
2. Load 3D models (GLB/GLTF)
3. Basic camera and lighting
4. OrbitControls integration

### Phase 8: 2D → 3D Integration (Day 6-7)
1. Canvas to texture conversion
2. Real-time texture updates
3. Texture mapping to models
4. Performance optimization (debouncing)

### Phase 9: Export Functionality (Day 7)
1. PNG export (high-res canvas)
2. JSON export (design state)
3. Import JSON functionality
4. File download handling

### Phase 10: Polish & Optimization (Day 8)
1. Responsive design
2. Error handling
3. Loading states
4. Performance optimization
5. UI/UX improvements

---

## 📝 Installation Commands

### Core Dependencies
```bash
npm install fabric react-color three @react-three/fiber @react-three/drei zustand tailwindcss @headlessui/react file-saver uuid
```

### Dev Dependencies
```bash
npm install -D @types/three @types/file-saver @types/uuid autoprefixer postcss
```

### Tailwind CSS Setup
```bash
npx tailwindcss init -p
```

---

## 🎨 Best Practices

### 1. Performance Optimization
- **Debounce canvas updates**: Don't update 3D on every mouse move
- **Canvas resolution**: Use multiplier for export, lower for preview
- **Three.js optimization**: 
  - Reuse textures when possible
  - Dispose unused geometries/materials
  - Use `useFrame` efficiently
- **React optimization**:
  - Memoize expensive components
  - Use `React.memo` for canvas/viewer components
  - Lazy load 3D viewer if needed

### 2. Scaling & Dimensions
- **Unit system**: Use millimeters (mm) as base unit
- **Canvas scaling**: Scale canvas based on product dimensions
- **DPI consideration**: 300 DPI for print, 72 DPI for screen
- **Aspect ratio**: Maintain product aspect ratio in canvas

### 3. Real-time Updates
- **Event-driven**: Use Fabric.js events (object:modified, object:added)
- **Store updates**: Update Zustand store on canvas changes
- **Selective updates**: Only update changed objects
- **Debouncing**: 300ms debounce for texture updates

### 4. Responsive UI
- **Breakpoints**: Mobile, tablet, desktop layouts
- **Canvas size**: Responsive canvas container
- **3D viewer**: Adjustable size, fullscreen option
- **Toolbar**: Collapsible on mobile

### 5. Code Organization
- **Custom hooks**: Encapsulate Fabric/Three.js logic
- **Utility functions**: Reusable helpers
- **Constants**: Centralize magic numbers
- **Type safety**: Use PropTypes or TypeScript (future)

### 6. Error Handling
- **Image loading**: Handle failed image loads
- **3D model loading**: Show loading states, error messages
- **Export errors**: Validate before export
- **Browser compatibility**: Feature detection

---

## 💻 Minimal Starter Code Examples

### 1. Zustand Store (useDesignStore.js)
```javascript
import { create } from 'zustand';

export const useDesignStore = create((set, get) => ({
  canvas: null,
  objects: [],
  selectedObject: null,
  
  setCanvas: (canvas) => set({ canvas }),
  
  addObject: (object) => set((state) => ({
    objects: [...state.objects, object]
  })),
  
  updateObject: (id, updates) => set((state) => ({
    objects: state.objects.map(obj => 
      obj.id === id ? { ...obj, ...updates } : obj
    )
  })),
  
  deleteObject: (id) => set((state) => ({
    objects: state.objects.filter(obj => obj.id !== id)
  })),
  
  setSelectedObject: (id) => set({ selectedObject: id }),
}));
```

### 2. Fabric Canvas Hook (useFabricCanvas.js)
```javascript
import { useEffect, useRef } from 'react';
import { fabric } from 'fabric';
import { useDesignStore } from '../store/useDesignStore';

export const useFabricCanvas = (containerRef) => {
  const canvasRef = useRef(null);
  const { setCanvas, addObject } = useDesignStore();

  useEffect(() => {
    if (!containerRef.current) return;

    const canvas = new fabric.Canvas(containerRef.current, {
      width: 800,
      height: 600,
      backgroundColor: '#ffffff',
    });

    canvasRef.current = canvas;
    setCanvas(canvas);

    // Listen to object events
    canvas.on('object:added', (e) => {
      addObject(e.target);
    });

    canvas.on('object:modified', () => {
      // Trigger 3D update
      const event = new CustomEvent('canvas:updated');
      window.dispatchEvent(event);
    });

    return () => {
      canvas.dispose();
    };
  }, [containerRef, setCanvas, addObject]);

  return canvasRef;
};
```

### 3. 3D Viewer Component (Viewer3D.jsx)
```javascript
import { Canvas } from '@react-three/fiber';
import { OrbitControls, Environment } from '@react-three/drei';
import { ProductModel } from './ProductModel';
import { useDesignStore } from '../../store/useDesignStore';

export const Viewer3D = () => {
  const { canvas } = useDesignStore();

  return (
    <div className="w-full h-full bg-gray-900">
      <Canvas camera={{ position: [0, 0, 5] }}>
        <ambientLight intensity={0.5} />
        <directionalLight position={[10, 10, 5]} intensity={1} />
        <ProductModel canvas={canvas} />
        <OrbitControls enableDamping dampingFactor={0.05} />
        <Environment preset="studio" />
      </Canvas>
    </div>
  );
};
```

### 4. Product Model Component (ProductModel.jsx)
```javascript
import { useGLTF } from '@react-three/drei';
import { useEffect, useMemo } from 'react';
import * as THREE from 'three';
import { useDesignStore } from '../../store/useDesignStore';

export const ProductModel = ({ modelPath }) => {
  const { scene } = useGLTF(modelPath);
  const { canvas } = useDesignStore();

  useEffect(() => {
    if (!canvas || !scene) return;

    // Convert canvas to texture
    const dataURL = canvas.toDataURL({ format: 'png', multiplier: 2 });
    const textureLoader = new THREE.TextureLoader();
    
    textureLoader.load(dataURL, (texture) => {
      texture.flipY = false;
      
      // Apply texture to model
      scene.traverse((child) => {
        if (child.isMesh) {
          child.material.map = texture;
          child.material.needsUpdate = true;
        }
      });
    });

    // Listen for canvas updates
    const handleUpdate = () => {
      const newDataURL = canvas.toDataURL({ format: 'png', multiplier: 2 });
      textureLoader.load(newDataURL, (texture) => {
        texture.flipY = false;
        scene.traverse((child) => {
          if (child.isMesh) {
            child.material.map = texture;
            child.material.needsUpdate = true;
          }
        });
      });
    };

    window.addEventListener('canvas:updated', handleUpdate);
    return () => window.removeEventListener('canvas:updated', handleUpdate);
  }, [canvas, scene]);

  return <primitive object={scene} />;
};
```

### 5. Dimension Panel (DimensionPanel.jsx)
```javascript
import { useDimensionStore } from '../../store/useDimensionStore';

export const DimensionPanel = () => {
  const { width, height, depth, setWidth, setHeight, setDepth } = useDimensionStore();

  return (
    <div className="p-4 bg-white rounded-lg shadow">
      <h3 className="text-lg font-semibold mb-4">Dimensions</h3>
      <div className="space-y-3">
        <div>
          <label className="block text-sm font-medium mb-1">Width (mm)</label>
          <input
            type="number"
            value={width}
            onChange={(e) => setWidth(Number(e.target.value))}
            className="w-full px-3 py-2 border rounded"
          />
        </div>
        <div>
          <label className="block text-sm font-medium mb-1">Height (mm)</label>
          <input
            type="number"
            value={height}
            onChange={(e) => setHeight(Number(e.target.value))}
            className="w-full px-3 py-2 border rounded"
          />
        </div>
        <div>
          <label className="block text-sm font-medium mb-1">Depth (mm)</label>
          <input
            type="number"
            value={depth}
            onChange={(e) => setDepth(Number(e.target.value))}
            className="w-full px-3 py-2 border rounded"
          />
        </div>
      </div>
    </div>
  );
};
```

---

## ❓ Clarifying Questions

Before we proceed with implementation, I need clarification on:

### 1. **3D Models**
   - **Q**: Do you have existing 3D models (GLB/GLTF) for the products? (answer: no I dont have any model we)
   - **Q**: If not, should we create simple placeholder models or use primitive shapes (BoxGeometry, etc.)?  (answer: just use best things)
   - **Q**: What level of detail is needed? (Simple shapes vs. detailed models)  (answer: its on you )

### 2. **Print Area**
   - **Q**: Should the print area be visually indicated on the 2D canvas?  (answer:YES )
   - **Q**: Should objects outside the print area be restricted or just warned?  (answer: I'm not sure about it )
   - **Q**: Different print areas for different products?   (answer:it's all on you )


### 4. **Image Upload**
   - **Q**: Should images be uploaded from local files only, (answer: YES)
   - **Q**: Should images be resized automatically to fit?  (answer:YES )

### 6. **Product Definitions**
   - **Q**: What are the default dimensions for each product type?   (answer:I'm not sure about it )
   - **Q**: Should users be able to create custom products?   (answer: YES)

### 7. **UI/UX Preferences**
   - **Q**: Split view (2D + 3D side-by-side) or tabbed view?   (answer: tabbed view)
   - **Q**: Should 3D viewer be optional/collapsible?    (answer:collapsible)
   - **Q**: Any specific color scheme/branding? (answer: just make modren)

---

 

## 🎓 Learning Resources

### Fabric.js
- [Official Docs](http://fabricjs.com/docs/)
- [Fabric.js Tutorial](http://fabricjs.com/articles/)

### React Three Fiber
- [R3F Docs](https://docs.pmnd.rs/react-three-fiber/getting-started/introduction)
- [Drei Examples](https://github.com/pmndrs/drei)

### Zustand
- [Zustand Docs](https://zustand-demo.pmnd.rs/)

### Three.js
- [Three.js Docs](https://threejs.org/docs/)

---

## ✅ Next Steps

1. **Review this scope document**
2. **Answer clarifying questions**
3. **Confirm technology choices** (especially Zustand vs Redux)
4. **Provide 3D models** (if available) or confirm placeholder approach
5. **Start Phase 1**: Project setup and dependency installation

---

**Ready to proceed once you've reviewed and answered the questions!** 🚀
