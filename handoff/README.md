# Portfolio handoff

The site runs as a static Next.js export. The current branch contains the approved homepage, its project accordion and scroll curtains, and the latest dedicated ENIAC page. The other project routes are available in the existing export. Run `npm ci`, `npm run build`, and `npm run preview` to open a production-style preview. The preview serves `out/` on port 4173 by default. Local testing used port 3037.

## Start here

- [ENIAC brief](briefs/eniac.md) contains the six scenes and the required browser checks. The latest direction uses live rendered 3D matched to the homepage cover and shows only the robot and its attached components in real prototype photos.
- [Homepage hero brief](briefs/homepage-hero.md) and [Projects and Contact brief](briefs/projects-contact.md) document the approved homepage layouts.
- [Asset audit](../ASSET_AUDIT.md) is the original inventory and technical evidence audit. Some paths describe archival files held locally.
- [Homepage QA](homepage/design-qa.md) describes the last completed homepage verification. The evidence folder includes browser recordings and the cropped, side-by-side motion reference.
- [ENIAC implementation handoff](eniac/README.md) records the model provenance, verified behavior, and the remaining browser issue.

## Asset locations

| Location | Use |
|---|---|
| [public/media](../public/media) | Media actually served by the portfolio, including the current ENIAC GLB and the approved site covers |
| [assets/backgounds](../assets/backgounds) | Approved homepage source artwork, ENIAC Blender scene, original STEP tessellation, image masters and cover manifest |
| [assets/work/portfolio-handoff/01_ENIAC](../assets/work/portfolio-handoff/01_ENIAC) | Native Fusion, STEP and STL sources, original web exports, appearance and pose records, faces, and documentation |
| [handoff/eniac](eniac) | The three original photo inputs, current mesh export working files, and browser evidence |
| [assets/02_BLEU](../assets/02_BLEU) | Technical brief, capture set, synthetic datasets, diagrams, branding, silent demo media, and source credits |
| [assets/Stage](../assets/Stage) | Final internship report for the documented Packet Tracer simulation |
| [assets/Personel](../assets/Personel) | Personal source photo and approved homepage visual reference |

The runtime copy of the CV is [already in public media](../public/media/home/yassir-ait-ali-cv.pdf). The handoff leaves archival duplicates, local tool environments, the BLEU soundtrack masters and standalone team portrait crops in local storage. The original desktop capture contains chat interface content. Cropped motion-reference frames and browser recordings are in [homepage evidence](homepage/evidence).
