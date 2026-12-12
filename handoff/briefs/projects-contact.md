# Phase 2B — Projects, Experiences and Contact

## 1. Objective and scope

The homepage hero is approved, and the project cover assets have been prepared.

We are now completing the homepage by implementing:

- The scroll-driven transition from the hero to the projects section.
- The interactive five-panel project accordion.
- The transition from projects to contact.
- The final cinematic contact section.
- Responsive behaviour and animation testing.

The homepage must feel like one continuous, immersive experience, not a collection of independent website sections.

This is an engineering portfolio intended for recruiters and engineering schools, not a commercial website intended to attract clients.

**Do not develop or redesign the individual project pages during this phase.**

## 2. Preserve the approved hero

The current homepage hero is approved.

Do not change its:

- Background.
- Portrait.
- Typography.
- Text content.
- Composition.
- Colour grading.
- Navigation appearance.
- Opening animation.

You may modify the hero's animation wrappers and positioning only where necessary to implement the scroll-driven transition.

The first viewport must continue to display only the hero.

The project section must not be visible until the visitor starts scrolling.

## 3. Asset integration

The prepared visual assets are located in:

`assets/backgounds/`

Note that the directory is spelled `backgounds`, not `backgrounds`.

Read:

`assets/backgounds/ASSET_MANIFEST.json`

Use the documented focal points, image positioning, safe typography zones and independent image layers.

Available assets:

- ENIAC/collapsed.webp
- ENIAC/expanded.webp
- BLEU/collapsed.webp
- BLEU/expanded.webp
- Stage/collapsed.webp
- Stage/expanded.webp
- Web/collapsed.webp
- Web/expanded.webp
- Erasmus/collapsed.webp
- Erasmus/expanded.webp
- Erasmus/group-photo.webp
- Erasmus/logo.svg
- Contact/background.webp

Use the prepared assets. Do not generate alternative imagery or replace the approved artistic direction.

Copy only the necessary optimized assets into the public website directory. Do not include production masters, Blender projects or archival files in the website bundle.

## 4. Visual continuity

Maintain the approved visual identity:

- Forest green: #192F25
- Warm beige: #D5C4A8
- Cream typography: #F3DFC0
- Black: #0D0D0D
- Fredoka display typography.
- Satoshi body typography.
- Restrained golden lighting accents.
- Photographic textures.
- Cinematic composition.

The projects section should continue the deep green atmosphere of the hero.

Avoid conventional cards, boxed sections, dashboard layouts, visible borders and generic landing-page design.

The golden curved divider is a recurring visual element connecting the homepage sections.

## 5. Hero-to-projects scroll animation

### Animation names

- Pinned Parallax Reveal.
- Scroll-driven Curved Curtain Reveal.
- Staggered Panel Unfold.

Use GSAP Timeline and ScrollTrigger.

This is a genuine scroll-controlled sequence. Do not replace it with basic intersection-observer fade-ins.

### Initial state

The visitor sees the approved full-screen hero.

The golden curved line remains near the bottom of the composition.

No project content is visible.

### First part of the scroll

- The hero remains temporarily pinned.
- The portrait, text and background move at subtly different speeds.
- The text gradually moves upward.
- The scroll indicator disappears.
- The photographic composition maintains its depth.

### Middle of the scroll

- The golden curved divider rises naturally.
- A curved masking layer progressively reveals the forest green projects section underneath.
- The hero gradually disappears behind the curved transition.
- The golden line remains attached to the moving boundary.

The golden divider must feel like the continuation of the existing hero decoration, not a newly added horizontal separator.

Use an animated SVG path, clipping mask or equivalent technique to achieve a smooth curved boundary.

### Final part of the scroll

- The projects heading emerges through a masked typography reveal.
- The five project panels unfold sequentially.
- ENIAC settles into its default expanded state.
- The remaining four panels settle into their collapsed states.
- The projects section becomes fully visible.

Use a scrubbed ScrollTrigger timeline with an appropriate scroll distance, initially around one viewport height.

Adjust the distance after browser testing.

### Animation requirements

- Smooth and fully reversible.
- Scroll position controls animation progress.
- No sliders.
- No visible animation controls.
- No abrupt opacity changes.
- No white flashes.
- No artificial loading screens.
- No hard scroll locking.
- No excessive empty scrolling distance.
- No sudden transition between different backgrounds.

The effect should feel like moving between two scenes in a continuous cinematic composition.

## 6. Projects and experiences section

### Section title

French:

Projets & expériences.

English:

Projects & experiences.

Use expressive editorial typography consistent with the homepage hero.

Do not introduce a generic section introduction or excessive explanatory text.

### Desktop layout

Create five tall vertical image panels arranged side by side, occupying nearly the full available page width.

Project order:

1. ENIAC
2. BLEU
3. Stage
4. Développement web
5. Erasmus+

The panels should be:

- Nearly edge to edge.
- Separated by minimal gaps.
- Without visible card borders.
- Photographic and immersive.
- Tall enough to make their imagery the dominant element.

Avoid large surrounding margins, excessive padding and unnecessary containers.

### Default state

ENIAC is expanded.

The four remaining projects are collapsed.

Suggested starting proportions:

- Expanded panel: approximately 44% of available width.
- Each collapsed panel: approximately 14%.

These are initial proportions, not rigid requirements. Adjust them visually to achieve a balanced composition and readable collapsed titles.

## 7. Accordion interaction

### Core behaviour

When hovering over BLEU, Stage, Web or Erasmus+:

- The hovered panel expands smoothly.
- ENIAC contracts to the same size as the other collapsed panels.
- All other panels remain collapsed.
- Only one panel is expanded at any given moment.
- The total accordion width remains constant.

When the cursor leaves the complete accordion, smoothly return to ENIAC as the default expanded project.

Do not reset ENIAC when the cursor moves through the small gaps between panels.

### Animation names

- GSAP Flex Accordion Animation.
- Smooth Layout Morph.
- Responsive Image Reframing.
- Crossfade Image Transition.
- Masked Typography Reveal.
- Staggered Content Reveal.

### Panel width animation

Animate the panel widths or flex-basis values using GSAP.

Suggested duration:

0.8 seconds.

Suggested easing:

`power3.inOut`

All panels must expand and contract simultaneously.

The animation must remain smooth when the visitor rapidly moves between projects.

Cancel or redirect previous animations from their current progress rather than resetting them abruptly.

### Image animation

Each panel has prepared collapsed and expanded cover images.

Use overlapping image layers with synchronized opacity, scale and positioning animations.

As the panel expands:

- The narrow composition progressively transitions into its wider composition.
- The image fills the entire panel.
- The subject remains visually recognizable.
- The image must not stretch or distort.
- No empty areas should appear.
- The image transition must match the panel width animation.

Use the focal points and object-position values from the asset manifest.

Do not switch images instantly when the hover state changes.

Preload the optimized cover images before the accordion becomes interactive to avoid flickering.

### Typography animation

Collapsed state:

- Display the project name vertically.
- Keep it clearly readable.
- Do not display the full description.

Expanded state:

- The vertical title disappears through a masked animation.
- The horizontal title emerges smoothly.
- The description appears underneath the title.
- Relevant technical keywords may appear below the description where appropriate.

The expanded content belongs at the bottom of the image.

Use a subtle dark gradient overlay where necessary to maintain text contrast.

Do not place the description inside a separate card or coloured container.

Suggested timing:

- Panel expansion: 0–0.8 seconds.
- Vertical title disappearance: 0–0.2 seconds.
- Image composition transition: 0.1–0.65 seconds.
- Horizontal title reveal: 0.35–0.75 seconds.
- Description reveal: 0.45–0.85 seconds.

The timing should feel coordinated rather than like several disconnected animations.

### Navigation

Each project panel must remain clickable.

Eventually, clicking will open its dedicated project page through a Shared Element Morph transition.

For this phase, preserve the existing routes and prepare the necessary navigation hooks.

Do not redesign the destination pages.

Do not add large buttons, square plus icons or unnecessary calls to action.

A small understated arrow may indicate that the project can be opened.

## 8. Final project content

All content must support French and English.

Use the existing language-switching system.

### ENIAC

Title:

ENIAC

French subtitle:

AI Desk Robot

French description:

Assistant vocal intelligent développé sur Raspberry Pi, avec écran LCD SPI et boîtier conçu en 3D.

English subtitle:

AI Desk Robot

English description:

An intelligent voice assistant built on Raspberry Pi, featuring an SPI LCD display and a custom-designed 3D enclosure.

Keywords:

Raspberry Pi · Python · SPI · 3D Design

Use the prepared photorealistic ENIAC render.

The BMO inspiration from Adventure Time will be explained later on the dedicated project page, not on the homepage.

### BLEU

Title:

BLEU

French subtitle:

NASA Space Apps Challenge

French description:

Développement en équipe, lors d’un hackathon de 48 heures, d’une application de suivi de la santé des astronautes.

English subtitle:

NASA Space Apps Challenge

English description:

A team-developed astronaut healthcare monitoring application built during a 48-hour hackathon.

Keywords:

48h Hackathon · AI · Healthcare

Use the prepared original octopus mascot composition.

Do not introduce claims about completed offline deployment, model fine-tuning or clinical validation.

### Stage

Title:

Stage

French subtitle:

Infrastructure réseau

French description:

Conception et simulation d’une infrastructure réseau sécurisée pour un nouveau site d’Akram Info.

English title:

Internship

English subtitle:

Network Infrastructure

English description:

Design and simulation of a secure network infrastructure for a new Akram Info site.

Keywords:

Cisco · VLAN · DHCP · DNS · ACL

Use the prepared network topology imagery.

The final internship report is the technical authority.

The project involved a Cisco Packet Tracer simulation with five VLANs.

Do not introduce pfSense, Docker, VirtualBox or a physical production deployment.

Do not develop an interactive network simulator. The dedicated internship page will be a simpler presentation of the actual work.

### Développement web

French title:

Développement web

French description:

Création de deux sites web pour des agences touristiques à Marrakech, présentant leurs services, circuits, activités et coordonnées.

English title:

Web Development

English description:

Development of two websites for tourism agencies in Marrakech, presenting their services, tours, activities and contact information.

Use the prepared dual-website composition featuring:

https://oussaidtourisme.com/

https://www.merrakechytours.com/

The dedicated page will eventually display actual website screenshots and links to the live websites.

Do not implement that page during this phase.

### Erasmus+

Title:

Erasmus+

French subtitle:

Expérience internationale

French description:

Deux semaines à Berlin autour du changement climatique, du storytelling et de la collaboration interculturelle.

English subtitle:

International Experience

English description:

Two weeks in Berlin exploring climate change, storytelling and intercultural collaboration.

Use the original group photograph and official Erasmus+ logo.

In the collapsed state:

- Show the Erasmus+ logo prominently.
- Keep the group photograph softly blurred and darkened in the background.

During expansion:

- Gradually reveal the clear group photograph.
- Reduce and reposition the logo.
- Preserve the original participants and image composition.

Use independent photograph and logo layers where appropriate.

The eventual 3D spiral photo gallery belongs to the dedicated Erasmus page. Do not implement it yet.

## 9. Projects-to-contact transition

### Animation names

- Golden Arc Transition.
- Curved Section Reveal.
- Masked Typography Reveal.
- Ambient Background Parallax.

Continue the same golden curved divider introduced in the hero-to-projects transition.

As the visitor scrolls beyond the projects:

- The accordion gradually leaves the viewport.
- The golden curved boundary becomes visible.
- The photographic contact background emerges underneath.
- The project section and contact section blend into one another.
- The contact heading appears through a masked typography reveal.

The divider must maintain the same visual character, golden illumination and curvature as the previous transition.

Do not introduce a conventional rectangular footer boundary.

The transition must be smooth and reversible.

Use GSAP ScrollTrigger and scrubbed animation where appropriate.

## 10. Contact section

### Visual direction

Use:

`assets/backgounds/Contact/background.webp`

The photographic background consists of dark forest green architectural curves, subtle surface textures and soft cinematic lighting.

Use it as a full-bleed background.

The contact section should feel like the closing scene of the homepage.

Maintain visual continuity with the approved hero.

Do not repeat my portrait.

### Layout

Use large cream-coloured typography on the left.

Allow the photographic curves to remain visible on the right.

Use a restrained editorial layout inspired by the approved “Let's Talk” reference.

The contact information should be integrated directly into the composition.

Do not use:

- Contact cards.
- Boxed contact forms.
- Separate rectangular containers.
- Commercial call-to-action banners.
- Service offers.
- Availability badges.
- Sales-oriented language.

### French content

Main title:

Contact.

Secondary text:

Au plaisir d’échanger avec vous.

Contact labels:

- Email
- Téléphone
- LinkedIn
- GitHub
- CV

### English content

Main title:

Contact.

Secondary text:

I look forward to hearing from you.

Contact labels:

- Email
- Phone
- LinkedIn
- GitHub
- CV

### Contact details

Email:

aitaliyassir55@gmail.com

Phone:

+33 7 80 53 10 02

LinkedIn:

https://www.linkedin.com/in/yassir-aitali/

GitHub:

https://github.com/YASSIR-5

CV:

Use the existing CV PDF from the personal assets.

### Functionality

- Email opens the visitor's email application.
- Telephone uses a tel: link.
- LinkedIn and GitHub open in new tabs.
- CV opens the existing PDF in the browser in a new tab.
- The Contact link in the hero navigation smoothly scrolls to the contact section.
- The CV link in the hero navigation opens the same PDF.

Use subtle animated underlines or arrow movement for hover feedback.

### Bottom details

Include a minimal copyright line:

© Yassir Ait Ali

Include a small Return to top / Retour en haut control.

The return-to-top interaction should smoothly navigate back to the hero without replaying the complete first-visit opening animation.

Do not create a separate footer block.

## 11. Mobile and tablet behaviour

Preserve the visual identity across screen sizes.

Desktop:

Five side-by-side vertical accordion panels.

Mobile:

Five vertically stacked horizontal panels, using tap-to-expand behaviour.

Requirements:

- Only one project expanded at a time.
- ENIAC expanded initially.
- Tapping another project smoothly expands it.
- Titles and descriptions remain readable.
- No dependence on hover.
- A clear way to open the selected project.
- No horizontal overflow.
- Appropriate image compositions and focal points.

Simplify complex pinning and parallax effects on smaller devices where necessary.

Preserve the curved golden transitions in a lighter form.

The contact section must remain photographic and integrated rather than becoming a stack of contact cards.

## 12. Performance and accessibility

Use:

- GSAP.
- ScrollTrigger.
- CSS transforms.
- CSS clipping and masking.
- Optimized WebP assets.
- Responsive image loading.

Do not introduce additional animation libraries unnecessarily.

Requirements:

- Avoid unnecessary component re-renders during scrolling.
- Avoid layout shifts.
- Prevent image loading flashes.
- Clean up GSAP timelines and ScrollTriggers.
- Recalculate animation boundaries when viewport dimensions change.
- Support keyboard navigation and focus states.
- Support prefers-reduced-motion.
- Preserve readable text contrast.
- Preserve native scrolling.
- Avoid hard scroll locking.
- Do not autoplay audio.
- Do not load heavy 3D models on the homepage.

The homepage must feel smooth and responsive even though it contains cinematic animations.

## 13. Mandatory visual testing

Use the frontend design skill if available.

Do not consider the work complete merely because the implementation compiles.

Open the running website in the browser and inspect the actual rendered result.

Use Playwright or available browser tools.

Test the following:

1. Initial hero viewport.
2. First-visit opening animation.
3. Hero-to-projects transition at multiple scroll positions.
4. Fully revealed projects section.
5. ENIAC default expanded state.
6. BLEU expanded state.
7. Stage expanded state.
8. Web expanded state.
9. Erasmus expanded state.
10. Rapid hovering across several panels.
11. Reverse scrolling.
12. Projects-to-contact transition.
13. Complete contact section.
14. Contact navigation.
15. CV PDF opening.
16. French and English language switching.
17. Mobile and tablet layouts.
18. Reduced-motion mode.

Capture screenshots of all five expanded project states and the completed contact section.

Record a short screen capture demonstrating the complete homepage scrolling experience and accordion animation.

Evaluate visual quality, not just functionality.

If an animation looks sudden, generic or disconnected from the approved hero, improve it before presenting the result.

## 14. Acceptance criteria

The homepage is complete only when:

- The approved hero remains visually unchanged.
- The first viewport contains only the hero.
- The golden curved transition connects the hero to the projects section.
- All five project panels use their prepared cover assets.
- ENIAC is expanded by default.
- Hovering over any other project expands it smoothly.
- All remaining panels contract simultaneously.
- Images transition smoothly between their narrow and wide compositions.
- Horizontal project titles and descriptions appear at the bottom of expanded panels.
- The contact section continues the photographic and golden visual identity.
- No separate commercial footer is introduced.
- All contact links and the CV work.
- Both languages work.
- Mobile interactions work.
- Scroll animations are reversible.
- The homepage feels like one continuous cinematic portfolio experience.

## 15. Final delivery

Complete the homepage only.

Present:

- The running local website.
- Desktop and mobile screenshots.
- All five expanded panel states.
- A screen recording of the scrolling and hover animations.
- A short summary of the implementation.
- Any remaining technical or visual limitations.

Commit and push the completed homepage implementation to the existing GitHub repository.

Stop after completing this phase.

Wait for my visual approval before developing or redesigning any individual project page.