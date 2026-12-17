import { eniacMedia } from "./eniac-content";

let modelData: Promise<ArrayBuffer> | undefined;

export function loadEniacModel() {
  if (!modelData) {
    modelData = fetch(`${eniacMedia}eniac-v3-showcase.glb`).then((response) => {
      if (!response.ok) throw Error("ENIAC assembly unavailable");
      return response.arrayBuffer();
    }).catch((error: unknown) => {
      modelData = undefined;
      throw error;
    });
  }
  return modelData;
}
