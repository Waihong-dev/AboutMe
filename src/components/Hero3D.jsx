import React, { useRef, useState, Suspense } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Points, PointMaterial, Preload, Float, Sphere, MeshDistortMaterial } from "@react-three/drei";
import * as random from "maath/random/dist/maath-random.esm";

const Stars = (props) => {
  const ref = useRef();
  const [sphere] = useState(() => random.inSphere(new Float32Array(5000), { radius: 1.2 }));

  useFrame((state, delta) => {
    if (ref.current) {
      ref.current.rotation.x -= delta / 10;
      ref.current.rotation.y -= delta / 15;
    }
  });

  return (
    <group rotation={[0, 0, Math.PI / 4]}>
      <Points ref={ref} positions={sphere} stride={3} frustumCulled {...props}>
        <PointMaterial
          transparent
          color="#f272c8"
          size={0.002}
          sizeAttenuation={true}
          depthWrite={false}
        />
      </Points>
    </group>
  );
};

const CyberShape = () => {
  const meshRef = useRef();
  
  useFrame((state) => {
    if (meshRef.current) {
      const t = state.clock.getElapsedTime();
      meshRef.current.rotation.x = t * 0.2;
      meshRef.current.rotation.y = t * 0.2;
    }
  });

  return (
    <Float speed={1.5} rotationIntensity={1} floatIntensity={2}>
      <Sphere args={[1, 100, 200]} scale={2.4} ref={meshRef}>
        <MeshDistortMaterial
          color="#915eff"
          attach="material"
          distort={0.5}
          speed={2}
          roughness={0}
          metalness={0.8}
          wireframe
        />
      </Sphere>
    </Float>
  );
};

const CanvasLoader = () => {
  return (
    <div className="flex justify-center items-center w-full h-full">
      <div className="w-10 h-10 border-4 border-neon border-t-transparent rounded-full animate-spin"></div>
    </div>
  );
};

const Hero3D = () => {
  return (
    <div className="w-full h-screen absolute inset-0 z-[-1]">
      <Canvas
        camera={{ position: [0, 0, 1] }}
        gl={{ preserveDrawingBuffer: true }}
      >
        <Suspense fallback={null}>
          <directionalLight position={[0, 0, 5]} intensity={0.5} />
          <ambientLight intensity={0.5} />
          <CyberShape />
          <Stars />
        </Suspense>
        <Preload all />
      </Canvas>
    </div>
  );
};

export default Hero3D;

