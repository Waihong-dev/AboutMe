# Assets Directory

This directory is for storing static assets like images, icons, or 3D models.

## Usage

- **Images**: Place any project screenshots, logos, or images here
- **3D Models**: Add GLB/GLTF files here for custom 3D models in the hero section
- **Icons**: Custom SVG icons can be stored here

## Example: Adding a 3D Model

1. Export your model as a `.glb` or `.gltf` file
2. Place it in this directory (e.g., `laptop.glb`)
3. Update `src/components/Hero3D.jsx`:

```javascript
import { useGLTF } from '@react-three/drei';

const Laptop = () => {
  const { scene } = useGLTF('/assets/laptop.glb');
  return <primitive object={scene} />;
};
```

## Current Setup

The portfolio currently uses procedurally generated 3D geometry, so this directory may be empty. Feel free to add custom assets as needed!

