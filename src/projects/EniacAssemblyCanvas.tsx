"use client";

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useEffect, useMemo, useRef, useState, type RefObject } from "react";
import {
  Box3, BufferAttribute, CanvasTexture, MathUtils, Mesh, MeshBasicMaterial, MeshStandardMaterial, PerspectiveCamera,
  SRGBColorSpace, TextureLoader, Vector3, type Group, type Material, type Object3D, type Texture,
} from "three";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
import { activeMoment, assemblyParts, components, eniacMedia, viewpoints } from "./eniac-content";

type Props = {
  frame: RefObject<number>;
  redraw: RefObject<(() => void) | null>;
  leader: RefObject<SVGPathElement | null>;
  point: RefObject<SVGCircleElement | null>;
  onLoad: (ready: boolean) => void;
};

const smooth = (from: number, to: number, amount: number) => MathUtils.smoothstep(amount, from, to);
const makeVector = (values: number[]) => new Vector3(values[0], values[1], values[2]);

function release(object: Object3D) {
  const geometries = new Set<Mesh["geometry"]>();
  const materials = new Set<Material>();
  object.traverse((child) => {
    if (!(child instanceof Mesh)) return;
    geometries.add(child.geometry);
    for (const material of Array.isArray(child.material) ? child.material : [child.material]) materials.add(material);
  });
  geometries.forEach((value) => value.dispose());
  materials.forEach((value) => value.dispose());
}

function lightTheDisplay(object: Group, sprite: Texture) {
  // Use the surface of the documented glass occurrence. The STEP/GLB
  // dimensions and the placement of the LCD board remain intact.
  const glass = object.getObjectByName("lcd_legacy_reference__body1_36");
  if (!(glass instanceof Mesh)) return;
  const geometry = glass.geometry;
  geometry.computeBoundingBox();
  const bounds = geometry.boundingBox;
  if (!bounds) return;
  const position = geometry.getAttribute("position");
  const uv = new Float32Array(position.count * 2);
  for (let vertex = 0; vertex < position.count; vertex++) {
    uv[vertex * 2] = (position.getX(vertex) - bounds.min.x) / (bounds.max.x - bounds.min.x);
    uv[vertex * 2 + 1] = (position.getY(vertex) - bounds.min.y) / (bounds.max.y - bounds.min.y);
  }
  geometry.setAttribute("uv", new BufferAttribute(uv, 2));
  sprite.colorSpace = SRGBColorSpace;
  sprite.anisotropy = 4;
  const previous = glass.material;
  glass.material = new MeshStandardMaterial({ color: "#b7d2df", map: sprite, roughness: .34,
    emissive: "#c5e0ff", emissiveMap: sprite, emissiveIntensity: .62 });
  return previous;
}

function Assembly({ frame, redraw, leader, point, onLoad }: Props) {
  const [object, setObject] = useState<Group | null>(null);
  const posed = useRef<{ node: Object3D; origin: Vector3; bounds: Box3 }[]>([]);
  const anchors = useRef(new Map<string, Object3D>());
  const look = useMemo(() => new Vector3(), []);
  const destination = useMemo(() => new Vector3(), []);
  const position = useMemo(() => new Vector3(), []);
  const projected = useMemo(() => new Vector3(), []);
  const offset = useMemo(() => new Vector3(), []);
  const movedBounds = useMemo(() => new Box3(), []);
  const { invalidate, gl, size, camera } = useThree();

  useEffect(() => {
    let active = true;
    let owned: Group | undefined;
    let face: Texture | undefined;
    let originalGlass: Material | Material[] | undefined;
    const abort = new AbortController();
    const resource = `${eniacMedia}eniac-v3-showcase.glb`;
    const canvas = gl.domElement;
    const lostContext = () => { if (active) onLoad(false); };
    canvas.addEventListener("webglcontextlost", lostContext);
    redraw.current = invalidate;
    void (async () => {
      try {
        const response = await fetch(resource, { signal: abort.signal });
        if (!response.ok) throw Error("ENIAC assembly unavailable");
        const gltf = await new GLTFLoader().parseAsync(await response.arrayBuffer(), eniacMedia);
        owned = gltf.scene;
        if (!active) {
          release(owned);
          owned = undefined;
          return;
        }
        try {
          face = await new TextureLoader().loadAsync(`${eniacMedia}faces/Idle.png`);
        } catch { /* The CAD still renders if the expression fails to load. */ }
        if (!active) { face?.dispose(); return; }
        if (face) originalGlass = lightTheDisplay(owned, face);
        posed.current = assemblyParts.map(({ node }) => {
          const part = owned!.getObjectByName(node);
          if (!part) throw Error(`Missing V3 occurrence ${node}`);
          return { node: part, origin: part.position.clone(), bounds: new Box3().setFromObject(part) };
        });
        anchors.current = new Map(Object.values(components).flatMap(({ node: name }) => {
          const part = name && owned!.getObjectByName(name);
          return part && name ? [[name, part]] : [];
        }));
        setObject(owned);
        onLoad(true);
        invalidate();
      } catch {
        if (active) onLoad(false);
      }
    })();
    return () => {
      active = false;
      abort.abort();
      redraw.current = null;
      canvas.removeEventListener("webglcontextlost", lostContext);
      if (owned) release(owned);
      for (const value of (Array.isArray(originalGlass) ? originalGlass : [originalGlass])) value?.dispose();
      face?.dispose();
    };
  }, [gl, invalidate, onLoad, redraw]);

  useFrame(() => {
    const progress = frame.current;
    if (!object) return;
    // Reassembly applies the very same motion curves in the opposite order.
    const explosion = progress < .84 ? progress : .414 * (1 - smooth(.84, .995, progress));
    posed.current.forEach(({ node, origin }, i) => {
      const { from, to, move, path } = assemblyParts[i];
      const amount = smooth(from, to, explosion);
      const middle = Math.sin(Math.PI * amount);
      node.position.set(
        origin.x + move[0] * amount + (path?.[0] ?? 0) * middle,
        origin.y + move[1] * amount + (path?.[1] ?? 0) * middle,
        origin.z + move[2] * amount + (path?.[2] ?? 0) * middle,
      );
    });

    const next = viewpoints.findIndex(({ at }) => at > progress);
    const last = viewpoints.at(-1)!;
    const before = next > 0 ? viewpoints[next - 1] : last;
    const after = next > 0 ? viewpoints[next] : last;
    const amount = next > 0 ? smooth(before.at, after.at, progress) : 1;
    look.fromArray(before.target).lerp(destination.fromArray(after.target), amount);
    position.fromArray(before.position).lerp(destination.fromArray(after.position), amount);
    const aspect = size.width / size.height;
    if (aspect < 1) position.sub(look).multiplyScalar(Math.min(1.48, 1 + (1 - aspect) * .86)).add(look);
    camera.position.copy(position);
    camera.lookAt(look);
    const lens = camera as PerspectiveCamera;
    lens.fov = MathUtils.lerp(before.fov, after.fov, amount);
    const matchPoster = 1 - smooth(.09, .27, progress) + smooth(.87, .995, progress);
    lens.setViewOffset(size.width, size.height, -size.width * .041 * matchPoster,
      size.height * (aspect < 1 ? .042 : .064) * matchPoster, size.width, size.height);
    camera.updateMatrixWorld();
    if (aspect < 1 && explosion > .15) {
      // Check the projected CAD bounds rather than choosing a phone zoom by
      // device name. Separate bounds avoid framing empty corners of the assembly.
      for (let attempt = 0; attempt < 3; attempt++) {
        let extent = .91;
        for (const { node, origin, bounds } of posed.current) {
          movedBounds.copy(bounds).translate(offset.copy(node.position).sub(origin));
          for (const x of [movedBounds.min.x, movedBounds.max.x]) {
            for (const y of [movedBounds.min.y, movedBounds.max.y]) {
              for (const z of [movedBounds.min.z, movedBounds.max.z]) {
                projected.set(x, y, z).project(camera);
                extent = Math.max(extent, Math.abs(projected.x), Math.abs(projected.y));
              }
            }
          }
        }
        if (extent <= .92) break;
        const fit = MathUtils.lerp(1, Math.min(1.37, extent / .90), smooth(.15, .235, explosion));
        camera.position.sub(look).multiplyScalar(fit).add(look);
        camera.updateMatrixWorld();
      }
    }
    object.updateMatrixWorld(true);

    const selection = activeMoment(progress);
    gl.domElement.dataset.assemblyMoment = selection;
    const component = selection !== "assembled" && selection !== "return" ? components[selection] : null;
    const target = component?.node && anchors.current.get(component.node);
    if (!leader.current || !point.current) return;
    if (!target) {
      leader.current.setAttribute("d", "");
      point.current.setAttribute("opacity", "0");
      return;
    }
    target.getWorldPosition(projected).project(camera);
    const x = (projected.x / 2 + .5) * 1000;
    const y = (.5 - projected.y / 2) * 1000;
    const narrow = aspect < 1;
    const startX = narrow ? 125 : 8;
    const startY = narrow ? 1060 : 626;
    const elbow = MathUtils.lerp(startX, x, .58);
    leader.current.setAttribute("d", `M${startX} ${startY} H${elbow} L${x.toFixed(1)} ${y.toFixed(1)}`);
    point.current.setAttribute("cx", x.toFixed(1));
    point.current.setAttribute("cy", y.toFixed(1));
    point.current.setAttribute("opacity", "1");
  });
  return object ? <primitive object={object} dispose={null} /> : null;
}

function GroundShadow({ frame }: Pick<Props, "frame">) {
  const surface = useRef<MeshBasicMaterial>(null);
  const texture = useMemo(() => {
    const canvas = document.createElement("canvas");
    canvas.width = canvas.height = 128;
    const ctx = canvas.getContext("2d");
    if (ctx) {
      const falloff = ctx.createRadialGradient(64, 64, 8, 64, 64, 61);
      falloff.addColorStop(0, "#020704db");
      falloff.addColorStop(.52, "#02070491");
      falloff.addColorStop(1, "#02070400");
      ctx.fillStyle = falloff;
      ctx.fillRect(0, 0, 128, 128);
    }
    return new CanvasTexture(canvas);
  }, []);
  useEffect(() => () => texture.dispose(), [texture]);
  useFrame(() => {
    if (surface.current) surface.current.opacity = 1 - .84 * smooth(.14, .35, frame.current) + .84 * smooth(.85, .995, frame.current);
  });
  return <mesh position={[0, -.003, 0]} rotation-x={-Math.PI / 2}>
    <planeGeometry args={[.235, .167]} />
    <meshBasicMaterial ref={surface} map={texture} transparent depthWrite={false} />
  </mesh>;
}

export default function EniacAssemblyCanvas(props: Props) {
  return <Canvas aria-hidden="true" frameloop="demand" dpr={[1, 1.5]}
    camera={{ position: makeVector(viewpoints[0].position), fov: 29, near: .005, far: 4 }}
    gl={{ alpha: true, antialias: true, powerPreference: "high-performance" }}
    fallback={null}>
    <hemisphereLight args={["#dcebd0", "#243a2c", 1.55]} />
    <directionalLight color="#ffe9c2" position={[.14, .29, .21]} intensity={3.5} />
    <directionalLight color="#b4d2a3" position={[.28, .17, -.22]} intensity={2.25} />
    <directionalLight color="#cadce0" position={[-.24, .08, .27]} intensity={.68} />
    <GroundShadow frame={props.frame} />
    <Assembly {...props} />
  </Canvas>;
}
