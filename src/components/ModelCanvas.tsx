"use client";

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useEffect, useRef, useState, type RefObject } from "react";
import { Box3, MathUtils, Mesh, PerspectiveCamera, Vector3, type Object3D } from "three";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";

export type Vec = number[];
export type ModelPart = { node: string; translationM: Vec; hotspotLocalM?: Vec | null };
export type CameraPose = { position: Vec; target: Vec; verticalFovDeg: number };

type SceneProps = {
  source: string;
  parts: ModelPart[];
  reveal: CameraPose;
  exploded: CameraPose;
  focusCamera?: CameraPose;
  progress: number;
  selected: string | null;
  hero?: boolean;
  animate: boolean;
  running: boolean;
  markers: RefObject<Map<string, HTMLButtonElement>>;
  onReady: (ready: boolean) => void;
};

const ease = (n: number) => {
  const x = MathUtils.clamp(n, 0, 1);
  return x * x * (3 - 2 * x);
};
const vector = (coords: Vec) => new Vector3(coords[0], coords[1], coords[2]);

function dispose(object: Object3D) {
  const geometries = new Set<Mesh["geometry"]>();
  const materials = new Set<Exclude<Mesh["material"], unknown[]>>();
  object.traverse((child) => {
    if (!(child instanceof Mesh)) return;
    geometries.add(child.geometry);
    for (const material of Array.isArray(child.material) ? child.material : [child.material]) materials.add(material);
  });
  geometries.forEach((geometry) => geometry.dispose());
  materials.forEach((material) => material.dispose());
}

function Scene({ source, parts, reveal, exploded, focusCamera, progress, selected, hero, animate, markers, onReady }: SceneProps) {
  const [object, setObject] = useState<Object3D | null>(null);
  const props = useRef({ progress, selected, animate });
  props.current = { progress, selected, animate };
  const initial = useRef(new Map<string, { node: Object3D; origin: Vector3 }>());
  const look = useRef(vector(reveal.target));
  const position = useRef(new Vector3());
  const point = useRef(new Vector3());
  const target = useRef(new Vector3());
  const offset = useRef(new Vector3());
  const { gl, size, camera } = useThree();

  useEffect(() => {
    let owned: Object3D[] = [];
    let cancelled = false;
    const loader = new GLTFLoader();
    loader.load(source, (result) => {
      if (cancelled) {
        result.scenes.forEach(dispose);
        return;
      }
      owned = result.scenes;
      initial.current = new Map(parts.flatMap(({ node: name }) => {
        const node = result.scene.getObjectByName(name);
        return node ? [[name, { node, origin: node.position.clone() }]] : [];
      }));
      setObject(result.scene);
      if (hero) {
        const bounds = new Box3().setFromObject(result.scene);
        look.current.copy(bounds.getCenter(new Vector3()));
      }
      onReady(true);
    }, undefined, () => { if (!cancelled) onReady(false); });
    return () => {
      cancelled = true;
      owned.forEach(dispose);
    };
  }, [source, parts, onReady, hero]);

  useEffect(() => {
    const canvas = gl.domElement;
    const lost = () => onReady(false);
    canvas.addEventListener("webglcontextlost", lost);
    return () => canvas.removeEventListener("webglcontextlost", lost);
  }, [gl, onReady]);

  useFrame(({ clock }, dt) => {
    if (!object) return;
    const { progress: progressValue, selected: selection, animate: animated } = props.current;
    const amount = progressValue <= 0.65 ? ease(progressValue / 0.43) : ease((1 - progressValue) / 0.35);
    const alpha = animated ? Math.min(dt * 9, 1) : 1;
    const aspect = size.width / size.height;
    const focus = focusCamera && selection ? focusCamera : null;
    const revealPosition = vector(reveal.position);
    const revealTarget = vector(reveal.target);
    if (hero && animated) {
      const elapsed = clock.getElapsedTime();
      revealPosition.x += Math.sin(elapsed * 0.48) * 0.045;
      revealPosition.y += Math.sin(elapsed * 0.38) * 0.011;
    }
    position.current.copy(revealPosition).lerp(vector(focus?.position ?? exploded.position), amount);
    target.current.copy(revealTarget).lerp(vector(focus?.target ?? exploded.target), amount);
    if (aspect < 1.15) position.current.sub(target.current).multiplyScalar(Math.min(1.65, 1 + (1.15 - aspect) * 0.7)).add(target.current);
    camera.position.lerp(position.current, alpha);
    look.current.lerp(target.current, alpha);
    camera.lookAt(look.current);
    const perspective = camera as PerspectiveCamera;
    const fov = MathUtils.lerp(reveal.verticalFovDeg, focus?.verticalFovDeg ?? exploded.verticalFovDeg, amount);
    if (Math.abs(perspective.fov - fov) > 0.01) {
      perspective.fov = fov;
      perspective.updateProjectionMatrix();
    }
    parts.forEach((part, index) => {
      const item = initial.current.get(part.node);
      if (!item) return;
      const delay = Math.min(index * 0.08, 0.36);
      const shift = ease((amount - delay) / (1 - delay));
      // Exported independently moving groups are children of an untransformed glTF root.
      item.node.position.copy(item.origin).add(offset.current.fromArray(part.translationM).multiplyScalar(shift));
    });
    object.updateMatrixWorld(true);
    camera.updateMatrixWorld();
    parts.forEach((part) => {
      const marker = markers.current.get(part.node);
      const node = initial.current.get(part.node)?.node;
      if (!marker || !node || !part.hotspotLocalM) return;
      node.localToWorld(point.current.fromArray(part.hotspotLocalM)).project(camera);
      marker.style.left = `${(point.current.x * 0.5 + 0.5) * 100}%`;
      marker.style.top = `${(0.5 - point.current.y * 0.5) * 100}%`;
    });
  });
  return object ? <primitive object={object} dispose={null} /> : null;
}

export default function ModelCanvas(props: SceneProps) {
  return <Canvas aria-hidden="true" frameloop={props.running ? "always" : "demand"} dpr={[1, 1.55]} camera={{ position: props.reveal.position as [number, number, number], fov: props.reveal.verticalFovDeg, near: 0.005, far: 4 }}
    gl={{ alpha: true, antialias: true, powerPreference: "high-performance" }}>
    <hemisphereLight args={["#d2f3dd", "#485748", 2.45]} />
    <directionalLight color="#f0fae9" position={[0.35, 0.63, 0.55]} intensity={3.1} />
    <directionalLight color="#a6e2ce" position={[-0.4, 0.15, -0.5]} intensity={2.15} />
    <Scene {...props} />
  </Canvas>;
}
