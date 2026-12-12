# ENIAC — Interactive Engineering Project Showcase

## 1. Objective

Build the dedicated ENIAC project page for my engineering portfolio.

ENIAC is the flagship project of the portfolio. Its presentation should feel like an Apple product experience combined with an Awwwards-level interactive engineering showcase.

The visitor should discover the robot, understand why I built it, explore its physical components through an interactive 3D assembly, and finally see the real functional prototype.

Do not create a traditional project case study with repetitive sections, cards and technical dashboards.

Tell the story visually through scrolling.

## 2. Existing project and assets

You already have access to:

- The existing portfolio codebase.
- Original ENIAC source code.
- Fusion 360 models.
- STEP and GLB exports.
- Individual component models.
- Real prototype photographs.
- Technical documentation.
- Rendered ENIAC images.
- Software architecture and robot expressions.
- The ENIAC GitHub repository.

Inspect these assets before developing the page.

Use the actual robot design and components. Do not generate imaginary hardware or substitute generic robot models.

Reuse the existing technical information where accurate, but remove unnecessary technical complexity from the current page.

## 3. Global design system

The page must remain visually consistent with the approved homepage.

### Colours

- Forest green: `#192F25`
- Warm beige: `#D5C4A8`
- Cream: `#F3DFC0`
- White: `#FFFFFF`
- Black: `#0D0D0D`
- Gold accents consistent with the homepage.

### Typography

- Headings: Fredoka.
- Body: Satoshi.
- Occasional italic serif typography for editorial emphasis.
- Large, expressive headlines.
- Clear visual hierarchy.
- Short, readable paragraphs.

### Art direction

- Cinematic lighting.
- Full-bleed compositions.
- Subtle shadows.
- Generous negative space.
- Asymmetric editorial layouts.
- Premium product photography.
- Smooth transitions between scenes.

Avoid:

- Generic UI cards.
- Repetitive rounded containers.
- Excessive technology badges.
- Dashboard-style layouts.
- Decorative gradients without purpose.
- Standard fade-in animations applied to everything.
- Long technical reports.
- Visible animation sliders.

The experience should feel like one continuous presentation rather than independent rectangular website sections.

## 4. Navigation

Do not add a traditional navigation bar.

The only primary navigation control should be a floating back arrow in the upper-left corner.

Use an Apple-inspired Liquid Glass treatment:

- Translucent surface.
- Background blur.
- Subtle reflective border.
- Soft lighting.
- Smooth hover and press feedback.

The button must remain accessible throughout the experience.

Returning home should restore the previous scroll position and selected project.

Where supported, use a shared-element transition between the ENIAC homepage cover and the project introduction.

---

# Scene 01 — Introducing ENIAC

## Visual composition

Create a fullscreen introduction using the existing ENIAC landscape render and its original visual environment.

Maintain the dark forest-green atmosphere and cinematic lighting.

Position ENIAC prominently on one side of the screen and the editorial text on the other.

Do not simply place the image inside a rectangular container.

Integrate the image into the overall scene.

## Content — French

### ENIAC.

**Un assistant intelligent, conçu de zéro.**

ENIAC est un robot de bureau interactif que j’ai développé pour explorer les systèmes embarqués, l’électronique et l’intelligence artificielle à travers un projet personnel.

Inspiré de BMO, le personnage d’Adventure Time, ENIAC combine un assistant vocal, un écran expressif et un boîtier conçu sur mesure.

Mon objectif était de comprendre comment ces différentes technologies peuvent fonctionner ensemble pour donner vie à un objet interactif.

## Content — English

### ENIAC.

**An intelligent assistant, built from scratch.**

ENIAC is an interactive desktop robot I developed to explore embedded systems, electronics and artificial intelligence through a personal engineering project.

Inspired by BMO from Adventure Time, ENIAC combines a voice assistant, an expressive display and a custom-designed enclosure.

My goal was to understand how these technologies could work together to bring an interactive object to life.

## Entrance animation

- Reveal the background smoothly.
- Reveal ENIAC as the main visual subject.
- Animate the typography using masked text reveals.
- Introduce the description with a subtle stagger.
- Add a minimal scroll indicator.

Keep the entrance elegant and relatively short.

---

# Scene 02 — Discovering the engineering

## Concept

This is the most important experience on the page.

Create a scroll-driven, interactive 3D exploded view of the actual ENIAC robot.

The experience should communicate how ENIAC was designed and assembled, not merely display a rotating 3D model.

## Technology

Use the existing project stack where appropriate:

- Next.js.
- React.
- Three.js.
- React Three Fiber.
- GSAP.
- ScrollTrigger.
- GLB/GLTF assets.

Reuse existing components only when they satisfy the requirements.

## Initial state

As the visitor scrolls beyond the introduction:

- Transition smoothly from the rendered ENIAC image to the actual 3D model.
- Present ENIAC fully assembled.
- Match the previous scene's lighting, colours and composition as closely as possible.
- Pin the engineering scene while scrolling controls the assembly animation.

The transition between the rendered image and the 3D model must not feel like switching to an unrelated section.

## Animation sequence

### Phase A — Assembled robot

ENIAC is initially presented as a complete product.

A minimal heading introduces its engineering architecture.

French:

**Pensé dans les moindres détails.**

English:

**Designed down to the details.**

### Phase B — Progressive disassembly

As the visitor scrolls, progressively separate the robot into its physical components.

The movements must be synchronized, deliberate and mechanically understandable.

Use the original assembled transforms and verified exploded positions from the project assets.

Components must not randomly float or intersect each other.

### Phase C — Component discovery

Continue scrolling to discover individual components.

Each component should become the visual focus of its own moment.

Use:

- Smooth camera movements.
- Subtle component highlighting.
- Thin editorial annotation lines.
- Component names.
- Short descriptions.
- Explanations of their functions and design choices.

Position annotations dynamically so they remain readable without obstructing the model.

Do not use floating rectangular information cards.

## Components and content

### Raspberry Pi 3 A+

French:

**Le cerveau d’ENIAC.**

Le Raspberry Pi centralise le traitement des données, la gestion des interactions vocales, la communication avec les services d’intelligence artificielle et le pilotage des périphériques.

English:

**The brain of ENIAC.**

The Raspberry Pi centralizes data processing, voice interactions, communication with AI services and peripheral control.

### LCD ILI9341 — 2.8"

French:

**Un écran pour donner vie au robot.**

L’écran LCD communique avec le Raspberry Pi via le protocole SPI. Il permet d’afficher les expressions d’ENIAC et de représenter ses différents états de fonctionnement.

English:

**A display that brings the robot to life.**

The LCD communicates with the Raspberry Pi through SPI, displaying ENIAC’s expressions and representing its different operating states.

### Microphone

French:

**L’écoute.**

Le microphone permet de capturer la voix de l’utilisateur et constitue le point d’entrée des interactions vocales.

English:

**Listening.**

The microphone captures the user's voice and acts as the entry point for voice interactions.

### Speaker

French:

**La voix d’ENIAC.**

Le haut-parleur restitue les réponses vocales et permet une interaction naturelle avec l’utilisateur.

English:

**ENIAC's voice.**

The speaker delivers spoken responses and enables natural interaction with the user.

### Custom enclosure

French:

**Un boîtier conçu sur mesure.**

Modélisé avec Fusion 360, le boîtier a été conçu pour intégrer les composants électroniques tout en conservant une identité visuelle inspirée de BMO.

English:

**A custom-designed enclosure.**

Modelled with Fusion 360, the enclosure was designed to accommodate the electronic components while preserving a visual identity inspired by BMO.

### Other physical components

Inspect the available CAD files, photographs and documentation to identify any additional physical components.

Only include components confirmed by the actual project evidence.

For every component, explain:

1. What it is.
2. What it does.
3. Why it was selected, when that information is documented.

Do not invent personal design motivations, component specifications, materials or model numbers.

If a particular selection reason is unavailable, explain its technical role instead.

## Phase D — Reassembly

After presenting the components:

- Gradually return every component to its original assembled position.
- Return the camera to a complete product view.
- Reassemble the enclosure.
- Restore the robot's original appearance.

French heading:

**Des composants à un système complet.**

English heading:

**From individual components to a complete system.**

The final assembled model must match its initial geometry and positioning.

## Scroll behaviour

The entire experience must be controlled by normal scrolling.

Requirements:

- Reversible animation.
- Continuous interpolation.
- No visible sliders.
- No next/previous component buttons.
- No forced scrolling.
- No sudden camera jumps.
- No abrupt component teleportation.
- No unnecessary automatic rotation.
- No artificial loading interruptions between components.

Use a scrubbed GSAP ScrollTrigger timeline.

Scrolling backwards must reconstruct the previous states accurately.

---

# Scene 03 — Intelligence and interaction

Briefly explain how ENIAC operates as a complete system.

Do not turn this scene into a software architecture dashboard.

Use a minimal animated visual sequence showing:

**Voice input → Speech recognition → AI processing → Voice response**

Integrate actual ENIAC facial expressions from the available project assets to illustrate its operating states.

French:

**Bien plus qu’un simple boîtier.**

Développé en Python, ENIAC combine la reconnaissance vocale, les services d’intelligence artificielle et la synthèse vocale pour interagir avec son utilisateur.

Son écran affiche différentes expressions selon son état de fonctionnement, donnant une dimension plus expressive aux interactions.

English:

**More than just an enclosure.**

Developed in Python, ENIAC combines speech recognition, artificial intelligence services and text-to-speech to interact with its user.

Its display shows different expressions according to its operating state, making interactions more expressive.

Use actual software behaviour from the source code.

Do not describe ENIAC as completely offline or imply that a large language model runs locally if the implementation relies on Groq services.

Keep this scene short and visually integrated into the product presentation.

---

# Scene 04 — From concept to reality

## Version 01

Transition from the digital engineering model to photographs of the actual physical robot.

French:

**Du concept à la réalité.**

ENIAC — Version 01

Un premier prototype fonctionnel réunissant la conception 3D, l’électronique, la programmation et l’intelligence artificielle.

English:

**From concept to reality.**

ENIAC — Version 01

A functional first prototype bringing together 3D design, electronics, programming and artificial intelligence.

## Photography

Use the three main real ENIAC photographs available in the project assets.

Present them using a premium editorial photographic composition.

Possible composition:

- One dominant photograph.
- Two complementary photographs.
- Subtle scroll-driven parallax.
- Smooth masked image reveals.

Do not use generic photo cards or a conventional image grid.

These are photographs of the real prototype and must remain authentic.

---

# Scene 05 — The next generation

## Version 02

Present the next planned version of ENIAC.

French:

**La suite reste à construire.**

ENIAC — Version 02

La prochaine version intégrera un boîtier repensé et une caméra, afin d’explorer de nouvelles possibilités autour de la vision par ordinateur, notamment la détection d’objets et la reconnaissance d’images.

**Prochainement.**

English:

**The next chapter is yet to be built.**

ENIAC — Version 02

The next version will feature a redesigned enclosure and a camera to explore new possibilities in computer vision, including object detection and image recognition.

**Coming soon.**

Keep this section minimal and forward-looking.

Do not invent a finished V2 design or create a render suggesting that it already exists.

Clearly distinguish planned features from implemented features.

Add a discreet link to the actual ENIAC GitHub repository.

---

# Scene 06 — Explore other projects

Finish the page with navigation to the four remaining projects:

- BLEU.
- Stage.
- Développement web.
- Erasmus+.

Reuse the existing homepage cover assets.

Present them through a compact editorial image navigation composition.

Include only the project names and imagery.

Clicking a project opens its dedicated page.

Maintain the same visual identity and smooth interaction style as the homepage.

---

# Technical accuracy and asset management

The ENIAC assets include multiple hardware and enclosure revisions.

Before building the exploded assembly:

- Identify which CAD model corresponds to the physical Version 01 prototype.
- Inspect the available assembly transforms.
- Inspect the separate component meshes.
- Verify component orientations and scale.
- Verify the enclosure geometry against actual photographs.
- Distinguish historical assemblies from the final physical prototype.

Pay particular attention to:

- `ENIAC_Enclosure_Preview.glb`
- `EXPLODED_VIEW.json`
- `ENIAC_Nov08_Registered_Assembly.glb`
- `ENIAC_V3_CAD_With_References.glb`

Do not combine incompatible revisions simply because their models are available.

If additional web-ready meshes are necessary, derive them from the original CAD assets.

Do not manually approximate the physical assembly without verifying it.

# Responsive behaviour

## Desktop

Deliver the complete cinematic 3D scroll experience.

Use the available viewport intelligently and maintain a comfortable balance between the robot and editorial annotations.

## Mobile

Preserve the same narrative and visual identity.

Adapt:

- Camera framing.
- Model size.
- Annotation positioning.
- Typography.
- Scroll distance.

The mobile experience should remain interactive where performance permits.

Do not simply remove the main 3D experience on mobile.

## Reduced motion

Provide an accessible alternative that presents the assembled model, components and explanations without requiring complex motion.

# Performance

- Lazy-load the interactive 3D experience.
- Preload the critical hero assets.
- Optimize textures and model geometry.
- Avoid excessive rendering resolution.
- Dispose of unused Three.js resources.
- Provide an authentic render as a loading fallback.
- Prevent layout shifts.
- Avoid loading every large asset during the initial page request.
- Maintain smooth interaction on ordinary laptops and smartphones.

# Mandatory browser verification

Do not consider the page complete merely because the build succeeds.

Test the actual rendered experience in a browser.

Verify:

1. Entrance animation.
2. Hero-to-3D transition.
3. Fully assembled model.
4. Intermediate exploded states.
5. Component positions and annotations.
6. Reassembly.
7. Reverse scrolling.
8. Mobile layout.
9. Reduced-motion mode.
10. French and English content.
11. Liquid Glass back button.
12. Homepage scroll restoration.
13. GitHub link.
14. Other project navigation.
15. Console errors and performance.

Record the complete scrolling experience.

Capture intermediate screenshots of the exploded assembly.

Verify desktop and mobile separately. Do not assume that a working mobile animation proves the desktop version works.

# Implementation boundaries

- Work on ENIAC only.
- Preserve the approved homepage.
- Do not redesign the global design system.
- Do not modify the other project pages.
- Do not introduce unsupported technical claims.
- Do not replace real assets with AI-generated substitutes.
- Commit and push the verified implementation to GitHub.

The final result must feel like discovering a real engineering product, not reading a student project report.

Prioritize visual storytelling, technical authenticity and exceptional motion quality.