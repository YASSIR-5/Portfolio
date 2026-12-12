# V3 assembly review

Fusion MCP exported the visible V3 enclosure to STEP and read the complete occurrence tree. The saved design has three active visible enclosure parts: Main Body, Bottom Tray and Back Panel. The reference scene in the V3 GLB holds selected hidden geometry. It includes a Raspberry Pi 3 A+ reference, two LCD fit references plus a legacy panel, a mini speaker, acrylic cap, camera fit model, USB housing and plug clearance geometry. The occurrence inventory also retains draft aids and print-ready mounting references.

Hidden candidates can overlap because the CAD uses them for fit and clearance. Only enable one candidate from a conflicting set. The V3 files establish native CAD placements, not the physical configuration. The build owner should match the exact LCD variant, mic, speaker and audio output board to photos before publication.

- Use the V3 GLB default scene or the indexed enclosure preview for the exterior.
- Use scene 1 of the V3 GLB as reference geometry only. Attach it under the same V3 root or use the supplied origin conversion before testing fit against scene 0.
- Use the separate November 8 scene for the dated electronics cutaway.
- The V3 STEP follows saved CAD visibility. The November 8 all-body STEP includes the positioned Pi, display, speaker and modeled mounts.

See [V3 assembly data](../3D/Web/ENIAC_V3_Assembly_Data.json) for native bounds, visibility, occurrence matrices and per-body appearance names.
