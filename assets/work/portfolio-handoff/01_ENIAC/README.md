# ENIAC portfolio handoff

ENIAC is Yassir Ait Ali’s Raspberry Pi desk assistant. Start with [PROJECT_INFO.md](PROJECT_INFO.md), then check [ASSET_MANIFEST.json](ASSET_MANIFEST.json) for provenance, verification, dependencies and publication scope.

| Use | Path |
| --- | --- |
| Native CAD and component references | 3D/Source/ |
| Three-part enclosure GLB and measured transforms | 3D/Web/ENIAC_Enclosure_Preview.glb, COMPONENTS.json, EXPLODED_VIEW.json |
| Face textures, UI cues and music animation | 3D/Textures/, Videos/ |
| Bench photo and CAD visuals | Photos/, Renders/ |
| Hardware interfaces and enclosure references | Schematics/ |
| Software diagrams and interactive graph data | Architecture/ |
| Technical evidence | Documentation/SOURCE_EVIDENCE.md |
| Scroll scenes and machine-readable cues | ANIMATION_STORYBOARD.md, Animation/SCENES.json |

Load the GLB by exact node name. Use root-space translations and attach hotspots in node-local coordinates. Reverse the sequence to reassemble. Use the architecture JSON for interactive transitions and matching SVGs as static views. The runtime evidence comes from local v2.7 code, including changes beyond the checked-in snapshot.

The enclosure preview uses neutral authored swatches. The electronics explosion, as-built colours and complete product hero need as-built CAD and appearance confirmation. See [MISSING_ASSETS.md](MISSING_ASSETS.md).

## Newer Fusion V3 design

Use the [V3 CAD GLB](3D/Web/ENIAC_V3_CAD_With_References.glb) for native enclosure tessellation and a separate hidden fit-reference scene. The matching STEP covers the visible V3 enclosure. See [V3 fit references](Documentation/V3_FIT_REFERENCES.md) before enabling any hidden geometry.

## November 8 CAD reference

Use the [November 8 GLB](3D/Web/ENIAC_Nov08_Registered_Assembly.glb) and [pose data](3D/Web/ENIAC_Nov08_Exploded_View.json) for a separate historical electronics view. Fusion confirms positioned Pi, LCD and speaker occurrences. Those parts were hidden in the saved document and are included in the web model for inspection. Keep this model separate from the most recent enclosure geometry.
