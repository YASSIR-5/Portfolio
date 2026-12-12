# Portfolio Redesign — Phase 1: Homepage Hero

## 1. Change of development strategy

The first version of the portfolio did not achieve the expected visual quality, immersion or animation.

We are changing our development approach.

From now on, we will work section by section. Each section must be implemented, visually tested and approved by me before moving to the next one.

The existing project assets, technical documentation and project information remain valid. However, the previous visual implementation is no longer the design reference.

For this phase, work exclusively on the homepage hero and its opening animation.

Do not redesign the project pages, ENIAC assembly, BLEU experience, internship visualization or Erasmus gallery yet.

## 2. Approved visual reference

I have attached the exact visual design I want for the homepage.

This is not a mood board or a general inspiration image. It is the approved visual target.

Reproduce it as faithfully as possible, including:

- Background composition.
- Cinematic lighting.
- Portrait placement and scale.
- Typography.
- Colour treatment.
- Decorative engineering illustrations.
- Negative space.
- Navigation positioning.
- Scroll indicator.
- Overall atmosphere.

Do not reinterpret it into a conventional website layout.

Use the frontend design skill if available.

## 3. Background and art direction

The background is an essential part of the design.

Reproduce the exact atmosphere from the reference:

- Deep forest green architectural wall.
- Subtle natural wall texture.
- Warm sunlight entering diagonally from the upper left.
- Soft architectural shadows.
- Subtle vegetation along the left edge.
- Vintage oscilloscope and electronic components in the lower-left foreground.
- Fine electronic circuit illustrations on the right.
- Warm golden highlights.
- Subtle film grain.
- Cinematic depth and lighting.
- Curved golden light detail near the bottom.

The result must feel like a carefully art-directed photograph, not a CSS gradient.

Use image editing or image generation capabilities to prepare a clean background asset from the approved reference if necessary.

Do not generate an unrelated background.

Remove the baked-in typography, navigation, portrait and UI elements from the background asset so that they can be implemented as independent website layers.

Preserve the composition, lighting and atmosphere when preparing these assets.

Do not use the complete reference screenshot as a static website background.

## 4. Portrait

Use my attached original photograph as the identity reference.

The portrait must:

- Occupy approximately the right half of the viewport.
- Match the positioning and proportions in the approved design.
- Have its original blue-grey studio background removed.
- Blend naturally into the cinematic green environment.
- Have warm, natural colour grading consistent with the background lighting.
- Extend towards the bottom of the viewport.
- Preserve my actual facial features, glasses, hairstyle and identity.

Do not place the portrait inside a card, circular frame or visible rectangular image container.

Prepare the portrait as an independent transparent image layer so it can be animated separately.

## 5. Hero content

### French

Full name, displayed across two lines:

Yassir  
Ait Ali.

Specialization label:

ÉLECTRONIQUE · SYSTÈMES EMBARQUÉS · INTELLIGENCE ARTIFICIELLE

Main statement:

Construire pour comprendre.

Description:

J’aime comprendre comment les systèmes fonctionnent, puis mettre mes idées à l’épreuve en construisant mes propres projets, de l’électronique aux systèmes embarqués et à l’intelligence artificielle.

### English

Yassir  
Ait Ali.

ELECTRONICS · EMBEDDED SYSTEMS · ARTIFICIAL INTELLIGENCE

Build to understand.

I enjoy understanding how systems work and putting my ideas to the test by building my own projects, from electronics and embedded systems to artificial intelligence.

### Content restrictions

Do not mention BTS CIEL, a specific school, an apprenticeship date or a specific degree in the hero.

The introduction should remain relevant as my education and career evolve.

Do not add promotional badges, availability labels or additional text.

## 6. Typography

Use Fredoka for the full name and main statement.

Use Satoshi for descriptions, navigation and technical labels.

The word "pour" in "Construire pour comprendre" must use an elegant italic serif typeface matching the reference.

Apply the same treatment to "to" in the English version.

The full name should be large, expressive and visually dominant.

Use the muted green punctuation accent after my name, exactly as shown in the reference.

Match the reference's typography proportions rather than introducing arbitrary heading sizes.

## 7. Colour system

Primary colours:

- Deep forest green: #192F25
- Warm beige: #D5C4A8
- White: #FFFFFF
- Black: #0D0D0D

Use additional muted greens, cream and warm golden highlights sampled from the approved reference.

The hero must have a rich photographic colour treatment rather than flat blocks of colour.

## 8. Navigation

The navigation must contain only:

Contact     CV     FR / EN

Position it in the upper-right corner with generous horizontal spacing.

Requirements:

- Transparent background.
- Text-only navigation.
- No navigation container.
- No borders around the navigation.
- No logo.
- No monogram.
- No name in the upper-left corner.
- Subtle underline for the active language.
- Smooth, understated hover animations.

The upper-left corner should remain visually empty except for the subtle decorative graphics present in the reference.

Preserve the existing contact, language switching and CV functionality, but do not publish the outdated CV without approval.

## 9. Viewport composition

The hero must occupy the entire initial viewport.

Use 100svh or an appropriate responsive equivalent.

When the website initially opens, the visitor must see only the hero.

No project accordion, project cards, section headings or other page content should be visible below it.

Desktop composition:

- Left: name, specialization label, statement and introduction.
- Right: large integrated portrait.
- Top right: minimal navigation.
- Bottom centre: scroll indicator.
- Background: full-bleed cinematic scene.

Remove the animation-structure information panel from the original concept.

Do not add conventional website buttons or unnecessary interface elements.

## 10. First-visit opening animation

Implement a coordinated cinematic entrance using GSAP Timeline.

The animation must have a deliberate sequence. Do not assign independent random fade-in animations to every element.

### Animation 1 — Cinematic Mask Reveal

Timing: 0–0.7 seconds.

Reveal the background using a full-screen clipping mask.

Add a subtle scale transition from approximately 1.04 to 1.

The effect should feel like the opening shot of a cinematic film.

### Animation 2 — Portrait Mask Reveal

Timing: 0.3–1.2 seconds.

Reveal the portrait progressively through a soft directional mask.

Combine it with a subtle vertical translation and opacity transition.

Avoid dramatic movement or facial distortion.

### Animation 3 — Staggered Line Reveal

Timing: 0.6–1.4 seconds.

Reveal "Yassir" and "Ait Ali." independently, line by line.

Use overflow-hidden wrappers and vertical translation.

The text should emerge from behind an invisible mask rather than simply appearing.

Use a short stagger between lines.

### Animation 4 — Editorial Text Reveal

Timing: 1.0–1.6 seconds.

Reveal the specialization label, main statement and description in sequence.

Combine subtle upward motion and opacity.

Preserve the visual hierarchy.

### Animation 5 — Navigation Fade Reveal

Timing: 1.3–1.8 seconds.

Reveal Contact, CV and FR / EN with a subtle stagger.

### Animation 6 — Scroll Cue Reveal

Timing: 1.5–1.9 seconds.

Reveal the circular downward arrow and scroll instruction.

After the introduction finishes, use a very subtle repeating vertical movement on the arrow.

### Animation constraints

- GSAP Timeline.
- CSS clip-path or mask-image where appropriate.
- Transform-based animations.
- Smooth power3.out or power4.out easing.
- Approximately two seconds total.
- No loading percentage.
- No artificial loading screen.
- No bouncing elements.
- No generic spinning effects.
- No sound.
- No layout shifts.

Play the complete entrance only on the first visit per browser session.

When returning from a project page, use a shorter transition.

Respect prefers-reduced-motion.

## 11. Scroll transition

Implement the foundation of the transition from the homepage hero to the existing project section.

Animation names:

- Pinned Parallax Reveal.
- Scroll-driven Curtain Reveal.

Use GSAP ScrollTrigger with a scrubbed timeline.

The scroll position must directly control the animation progress.

### Beginning

The visitor sees the full hero composition.

### During scrolling

- The name and introduction gradually move upward.
- The portrait moves at a slightly different speed.
- The background has subtle independent parallax.
- The scroll indicator disappears.
- A smooth curtain-like transition starts revealing the next section from below.

### End

The hero transitions naturally into the existing project section.

The animation must be reversible when scrolling upward.

Do not use hard scroll locking, abrupt section snapping or sudden opacity changes.

Do not redesign the project accordion in this phase. Its final design and Staggered Panel Unfold animation will be handled in the next phase.

## 12. Responsive design

Preserve the reference composition on desktop.

On mobile:

- Adapt the portrait and text placement deliberately.
- Maintain the cinematic background.
- Ensure all text remains readable.
- Keep the navigation minimal.
- Avoid horizontal overflow.
- Simplify complex animations where necessary.
- Do not merely shrink the desktop composition.

## 13. Implementation requirements

Use the existing project codebase and preserve unrelated project pages.

Recommended animation tools:

- GSAP.
- ScrollTrigger.
- CSS masks.
- CSS clip-path.
- CSS transforms.

Use independently animated layers for:

- Background.
- Portrait.
- Foreground elements.
- Decorative circuit graphics.
- Name.
- Specialization label.
- Statement.
- Description.
- Navigation.
- Scroll indicator.

Optimize the photographic assets for web delivery without visibly degrading their quality.

Preload the critical hero assets to prevent blank frames during the opening animation.

Use semantic HTML for all text and navigation. Do not bake readable content into images.

## 14. Mandatory visual quality verification

Do not consider the task complete simply because the code compiles.

Open the actual website in the browser.

Use Playwright or available browser tools to inspect:

- Initial desktop viewport.
- Completed opening animation.
- Intermediate animation frames.
- Scroll transition progress.
- Mobile composition.
- Typography.
- Image positioning.
- Visual similarity to the approved reference.

Capture screenshots at different viewport sizes.

Compare the completed hero against my attached design reference.

Iterate on the implementation until the composition, lighting, typography and visual hierarchy closely match the reference.

If an essential asset cannot be reproduced faithfully, identify the limitation rather than silently replacing it with a generic alternative.

## 15. Acceptance criteria

The phase is complete only when:

- The homepage closely matches the approved visual reference.
- The background retains the exact approved artistic direction.
- My portrait is naturally integrated into the scene.
- My name is the dominant typographic element.
- There is no branding in the upper-left corner.
- Navigation consists only of Contact, CV and FR / EN.
- No project panels appear on initial load.
- The cinematic entrance animation works.
- The scroll-driven transition is smooth and reversible.
- The design feels immersive rather than like a conventional landing page.
- Existing project pages remain intact.

Stop after completing Phase 1.

Present the result for my visual approval before starting any other section.