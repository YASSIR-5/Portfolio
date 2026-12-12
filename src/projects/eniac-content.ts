import { copy } from "@/content/site";

export const eniacMedia = "/media/eniac/";
export const eniacCover = "/media/home/eniac/expanded.webp";
export const eniacRepository = "https://github.com/YASSIR-5/Eniac-desk-robot";

export const introduction = [
  copy("ENIAC est un robot de bureau interactif que j’ai développé pour explorer les systèmes embarqués, l’électronique et l’intelligence artificielle à travers un projet personnel.",
    "ENIAC is an interactive desktop robot I developed to explore embedded systems, electronics and artificial intelligence through a personal engineering project."),
  copy("Inspiré de BMO, le personnage d’Adventure Time, ENIAC combine un assistant vocal, un écran expressif et un boîtier conçu sur mesure.",
    "Inspired by BMO from Adventure Time, ENIAC combines a voice assistant, an expressive display and a custom-designed enclosure."),
  copy("Mon objectif était de comprendre comment ces différentes technologies peuvent fonctionner ensemble pour donner vie à un objet interactif.",
    "My goal was to understand how these technologies could work together to bring an interactive object to life."),
];

export const components = {
  enclosure: {
    name: copy("Boîtier sur mesure", "Custom enclosure"),
    heading: copy("Un boîtier conçu sur mesure.", "A custom-designed enclosure."),
    text: copy("Modélisé avec Fusion 360, le boîtier intègre l’électronique dans une silhouette inspirée de BMO. La coque, le panneau arrière et le berceau inférieur se séparent pour dégager l’accès.",
      "Modelled in Fusion 360, the enclosure houses the electronics in a BMO-inspired silhouette. The shell, rear panel and bottom tray separate to give access."),
    node: "main_body",
  },
  screen: {
    name: copy("LCD ILI9341 · 2,8 pouces", "LCD ILI9341 · 2.8 inches"),
    heading: copy("Un écran pour donner vie au robot.", "A display that brings the robot to life."),
    text: copy("Relié au Raspberry Pi par SPI, l’écran affiche les expressions d’ENIAC et rend visibles les différents états du robot.",
      "Connected to the Raspberry Pi over SPI, the display shows ENIAC’s expressions and makes its operating states visible."),
    node: "glass_1",
  },
  pi: {
    name: copy("Raspberry Pi 3 Model A+", "Raspberry Pi 3 Model A+"),
    heading: copy("Le cerveau d’ENIAC.", "The brain of ENIAC."),
    text: copy("Le Raspberry Pi coordonne la capture audio, les échanges avec les services d’intelligence artificielle et le pilotage des périphériques.",
      "The Raspberry Pi coordinates audio capture, communication with AI services and control of the peripherals."),
    node: "raspberry_pi_reference",
  },
  speaker: {
    name: copy("Haut-parleur", "Speaker"),
    heading: copy("La voix d’ENIAC.", "ENIAC’s voice."),
    text: copy("Le haut-parleur restitue les réponses vocales. La vue CAO présente la référence utilisée pour étudier son intégration.",
      "The speaker plays spoken responses. The CAD view shows the reference used to study how it fits."),
    node: "speaker_reference",
  },
  mic: {
    name: copy("Microphone USB", "USB microphone"),
    heading: copy("L’écoute.", "Listening."),
    text: copy("Le microphone capte la voix de l’utilisateur. Les fichiers CAO disponibles documentent le boîtier et les autres composants. L’emplacement du microphone reste à confirmer.",
      "The microphone captures the user’s voice. The available CAD documents the enclosure and the other components. The microphone’s mounting position is still to be confirmed."),
    node: null,
  },
} as const;

export const moments = [
  { at: 0, id: "assembled" },
  { at: .13, id: "enclosure" },
  { at: .414, id: "screen" },
  { at: .525, id: "pi" },
  { at: .637, id: "speaker" },
  { at: .745, id: "mic" },
  { at: .84, id: "return" },
] as const;

export type Moment = typeof moments[number]["id"];

export function activeMoment(progress: number): Moment {
  return moments.findLast(({ at }) => progress >= at)?.id ?? "assembled";
}

export type Vector = [number, number, number];
export const assemblyParts: { node: string; from: number; to: number; move: Vector; path?: Vector }[] = [
  { node: "rear_panel", from: .105, to: .192, move: [0, 0, -.071] },
  { node: "main_body", from: .174, to: .27, move: [0, .081, 0], path: [0, .019, -.014] },
  { node: "bottom_tray", from: .231, to: .31, move: [0, -.056, 0] },
  { node: "lcd_legacy_reference", from: .288, to: .384, move: [0, .018, .075] },
  { node: "raspberry_pi_reference", from: .313, to: .407, move: [.087, .016, .012] },
  { node: "speaker_reference", from: .325, to: .414, move: [-.075, .029, -.023], path: [-.025, 0, -.034] },
];

const reveal = { position: [.204, .133, .353] as Vector, target: [0, .032, 0] as Vector, fov: 29 };
export const viewpoints = [
  { at: 0, ...reveal },
  { at: .1, ...reveal },
  { at: .36, position: [.225, .176, .48], target: [0, .04, 0], fov: 35 },
  { at: .48, position: [.164, .135, .448], target: [0, .042, .027], fov: 33 },
  { at: .595, position: [.294, .184, .407], target: [.029, .042, -.005], fov: 34 },
  { at: .715, position: [-.19, .19, .467], target: [-.019, .064, -.02], fov: 34 },
  { at: .84, position: [.185, .19, .495], target: [0, .044, -.009], fov: 35 },
  { at: .995, ...reveal },
] satisfies { at: number; position: Vector; target: Vector; fov: number }[];

export const voiceSteps = [
  { label: copy("Entrée vocale", "Voice input"), face: "Listening.png" },
  { label: copy("Reconnaissance vocale", "Speech recognition"), face: "thinkingA.png" },
  { label: copy("Traitement IA", "AI processing"), face: "thinkingB.png" },
  { label: copy("Réponse vocale", "Voice response"), face: "SpeakingA.png" },
];

// Outlines follow the original screenshots. Clip the pixels in the browser so
// the prototype, display, print lines and wiring stay photographic.
function clipPhoto(width: number, height: number, x: number, y: number, outline: number[][]) {
  const points = outline.map(([left, top]) => [(left - x) / width, (top - y) / height]);
  const n = points.length;
  const blend = (a: number[], b: number[]) => a.map((v, i) => v * .79 + b[i] * .21);
  const coord = (a: number[]) => a.map((v) => v.toFixed(5)).join(" ");
  return points.map((current, i) => {
    const incoming = blend(current, points[(i + n - 1) % n]);
    const outgoing = blend(current, points[(i + 1) % n]);
    return `${i === 0 ? "M" : "L"}${coord(incoming)}Q${coord(current)} ${coord(outgoing)}`;
  }).join("") + "Z";
}

export const prototypePhotos = [
  {
    file: "prototype-front.webp", width: 928, height: 1077,
    alt: copy("Vue de face du prototype vert allumé", "Front view of the powered green prototype"),
    clip: clipPhoto(928, 1077, 9, 253, [[45,665],[53,602],[83,558],[123,529],[168,500],[220,465],[268,432],[303,420],[710,414],[747,428],[774,449],[804,488],[828,529],[851,593],[865,650],[866,691],[858,739],[838,784],[802,820],[754,843],[704,856],[673,858],[667,889],[625,886],[626,858],[281,851],[279,876],[242,876],[237,847],[204,843],[165,835],[126,818],[91,786],[64,745],[48,698]]),
  },
  {
    file: "prototype-open.webp", width: 914, height: 649,
    alt: copy("Prototype ouvert avec écran et câblage visibles", "Opened prototype with its display and wiring in view"),
    clip: clipPhoto(914, 649, 16, 584, [[76,1104],[80,954],[82,865],[143,864],[150,852],[171,841],[195,822],[221,801],[260,774],[295,753],[328,748],[367,762],[411,798],[625,779],[645,793],[657,819],[689,850],[773,962],[760,987],[716,1015],[650,1044],[647,1075],[608,1084],[596,1056],[280,1121],[275,1152],[236,1159],[229,1134],[169,1135],[118,1121]]),
  },
  {
    file: "prototype-music.webp", width: 836, height: 664,
    alt: copy("Prototype affichant des notes de musique", "Prototype displaying its music notes expression"),
    clip: clipPhoto(836, 664, 56, 454, [[115,795],[132,744],[152,691],[171,634],[202,597],[229,579],[274,568],[534,554],[583,551],[616,563],[641,581],[660,610],[675,659],[687,713],[696,771],[695,819],[680,856],[647,888],[606,907],[564,926],[568,949],[546,952],[538,931],[289,934],[288,950],[259,950],[253,932],[220,930],[187,919],[158,900],[133,873],[119,840]]),
  },
];
