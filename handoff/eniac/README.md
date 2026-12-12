# ENIAC project handoff

The route is `/eniac/`. The page uses a pinned GSAP ScrollTrigger sequence to drive the render-to-3D handoff, disassembly, component annotation, and reassembly. The voice scene uses the project’s actual LCD expressions. Version 02 is described as planned.

## Model and photographs

- `public/media/eniac/eniac-v3-showcase.glb` uses the rounded V3 enclosure from the V3 Fusion STEP and the Pi, LCD, and speaker fit references from the same V3 CAD export. The reduced STEP tessellation retains analytic surface normals. The assembled pivots match the V3 GLB exactly for all six exported groups.
- The GLB is 2,095,932 bytes with 87,394 triangles. [Model verification](evidence/model-verification.json) records the six native pivots and mesh extents. The photographed prototype establishes the exterior form and physical LCD. Its installed electronics positions and microphone mount remain unconfirmed. The rendering labels the electronics as Fusion fit references. The disassembly path is editorial and has no physical clearance certification.
- The 3D model is rendered live in the browser. The loading and reduced-motion views use the original homepage product render. The [three original photos](prototype-originals) match the final user-supplied photos byte for byte. The page uses WebP crops masked with individual SVG silhouettes to show the original robot pixels.
- [Export working files](model-source) include the intermediate STEP tessellation and scripts used to build the GLB. The tessellation script references the local OpenCascade runtime from the previous cover render. A working OpenCascade installation and the checked-in STEP are sufficient to adapt that path on another machine.

## Browser checks

- The production build and TypeScript check passed. The pinned assembly was rendered and checked at 1440 × 900 in Chrome and at 390 × 844 in phone emulation. Forward and reverse captures show the changing component positions and annotations. The final desktop and phone walkthroughs were recorded against the latest export.
- French and English content were exercised. With desktop Chrome's shared-element transitions active, the Liquid Glass back arrow restored the homepage at the saved 900 px scroll position, including the `#projects` location and the selected ENIAC panel, after opening the project and using its scroll cue. Reduced-motion mode displayed the static component descriptions. The project repository and the four project links are present.
- The circular cue passed with a desktop click and a phone tap. After the cue, a desktop mouse wheel moved the pinned assembly to 45% progress and scrolling back returned it to 22%. Emulated touch swipes reached 42% and returned to 23%. At each stop, the label and the active WebGL frame agreed. [Native-input measurements](evidence/native-input.json)

[Desktop walkthrough](evidence/eniac-desktop-walkthrough.webm) · [Phone walkthrough](evidence/eniac-mobile-walkthrough.webm) · [Exploded display](evidence/desktop-screen.png) · [Phone assembly](evidence/mobile-pi.png) · [Original-photo silhouettes](evidence/desktop-prototype.png)
