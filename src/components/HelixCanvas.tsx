"use client";

import { Canvas, useFrame, useLoader } from "@react-three/fiber";
import { Suspense, useEffect, useMemo, useRef } from "react";
import { Color, Group, MathUtils, SRGBColorSpace, TextureLoader } from "three";
import type { GalleryPhoto } from "@/content/erasmus";

const step = Math.PI * 0.62;
const pitch = 1.53;
const radius = 3;
type Props = { items: GalleryPhoto[]; position: number; running: boolean; onSelect: (index: number) => void; onReady: () => void };

function Photos({ items, position, onSelect, onReady }: Props) {
  const sources = useMemo(() => items.map(({ image }) => image), [items]);
  const textures = useLoader(TextureLoader, sources);
  const orbit = useRef<Group>(null);
  const currentY = useRef(0);
  useEffect(() => {
    textures.forEach((texture) => { texture.colorSpace = SRGBColorSpace; texture.needsUpdate = true; });
    onReady();
    return () => {
      textures.forEach((texture) => texture.dispose());
      useLoader.clear(TextureLoader, sources);
    };
  }, [textures, sources, onReady]);

  useFrame(({ camera, size }, dt) => {
    if (!orbit.current) return;
    const alpha = Math.min(1, dt * 7);
    orbit.current.rotation.y = MathUtils.lerp(orbit.current.rotation.y, -position * step, alpha);
    currentY.current = MathUtils.lerp(currentY.current, position * pitch, alpha);
    const range = size.width < 630 ? 8.6 : 8;
    camera.position.set(0, currentY.current + 0.26, range);
    camera.lookAt(0, currentY.current, radius * 0.42);
  });

  return <group ref={orbit}>
    {items.map((photo, index) => {
      const angle = index * step;
      return <group key={photo.id} position={[Math.sin(angle) * radius, index * pitch, Math.cos(angle) * radius]} rotation={[0, angle, 0]}>
        <mesh position={[0, 0, -0.035]}><boxGeometry args={[3.55, 3.55, 0.055]} /><meshBasicMaterial color="#eae0ca" /></mesh>
        <mesh onClick={(event) => { event.stopPropagation(); onSelect(index); }}>
          <planeGeometry args={[3.36, 3.36]} />
          <meshBasicMaterial map={textures[index]} toneMapped={false} color={new Color("#ffffff")} />
        </mesh>
        <mesh position={[0, 0, -0.07]} rotation={[0, Math.PI, 0]} onClick={(event) => { event.stopPropagation(); onSelect(index); }}>
          <planeGeometry args={[3.36, 3.36]} />
          <meshBasicMaterial map={textures[index]} toneMapped={false} color="#9e8873" />
        </mesh>
      </group>;
    })}
  </group>;
}

export default function HelixCanvas(props: Props) {
  return <Canvas aria-hidden="true" frameloop={props.running ? "always" : "demand"} dpr={[1, 1.5]} camera={{ fov: 47, position: [0, 0, 8], near: 0.1, far: 45 }}
    gl={{ alpha: true, antialias: true, powerPreference: "high-performance" }}>
    <fog attach="fog" args={["#31251d", 9.5, 15]} />
    <Suspense fallback={null}><Photos {...props} /></Suspense>
  </Canvas>;
}
