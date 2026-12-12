import { copy } from "./site";

export const nodes = [
  { id: "router", label: "R1-Gateway", model: "Cisco 2911", x: 50, y: 13, kind: "router" },
  { id: "switch", label: "SW1-Core", model: "Cisco 2960", x: 50, y: 41, kind: "switch" },
  { id: "admin", label: "Admin-PC", model: "10", x: 9, y: 76, kind: "pc" },
  { id: "mgt1", label: "Management-PC1", model: "20", x: 25.5, y: 76, kind: "pc" },
  { id: "mgt2", label: "Management-PC2", model: "20", x: 42, y: 76, kind: "pc" },
  { id: "cctv", label: "CCTV-PC1", model: "30", x: 58, y: 76, kind: "pc" },
  { id: "reception", label: "Accueil-PC", model: "40", x: 74.5, y: 76, kind: "pc" },
  { id: "server", label: "SRV1-DHCP-DNS", model: "50", x: 91, y: 76, kind: "server" },
] as const;
export type NodeId = typeof nodes[number]["id"];
export const edges: { source: NodeId; target: NodeId; label: string }[] = [
  { source: "router", target: "switch", label: "Gi0/1 · 802.1Q" },
  { source: "switch", target: "admin", label: "Fa0/1" },
  { source: "switch", target: "mgt1", label: "Fa0/2" },
  { source: "switch", target: "mgt2", label: "Fa0/3" },
  { source: "switch", target: "cctv", label: "Fa0/4" },
  { source: "switch", target: "reception", label: "Fa0/5" },
  { source: "switch", target: "server", label: "Fa0/6" },
];
export const vlans = [
  { id: "10", name: copy("Administration", "Administration"), color: "#b88cff", ports: "Fa0/1" },
  { id: "20", name: copy("Management", "Management"), color: "#81b8ff", ports: "Fa0/2–3" },
  { id: "30", name: copy("Vidéoprotection", "CCTV"), color: "#f6b279", ports: "Fa0/4" },
  { id: "40", name: copy("Accueil", "Reception"), color: "#75d7a8", ports: "Fa0/5" },
  { id: "50", name: copy("Serveur", "Server"), color: "#efe693", ports: "Fa0/6" },
] as const;

export const packetCases = [
  { name: copy("Admin → serveur", "Admin → server"), start: "admin", end: "server", pass: true, image: "admin", page: 19, note: copy("Le poste Admin reçoit des réponses du serveur 10.0.50.10. Le test par nom DNS fonctionne aussi.", "The Admin PC receives replies from server 10.0.50.10. The DNS-name test also succeeds.") },
  { name: copy("CCTV → serveur", "CCTV → server"), start: "cctv", end: "server", pass: true, image: "cctv", page: 20, note: copy("Le poste CCTV atteint le serveur qui représente le service NVR dans la maquette.", "The CCTV PC reaches the server representing the NVR service in the lab.") },
  { name: copy("CCTV → Admin", "CCTV → Admin"), start: "cctv", end: "admin", pass: false, image: "cctv", page: 20, note: copy("La passerelle 10.0.30.1 signale que l’hôte Admin est inaccessible.", "Gateway 10.0.30.1 reports the Admin host as unreachable.") },
  { name: copy("Accueil → serveur", "Reception → server"), start: "reception", end: "server", pass: true, image: "reception", page: 21, note: copy("Le poste Accueil atteint le serveur 10.0.50.10.", "The Reception PC reaches server 10.0.50.10.") },
  { name: copy("Accueil → Admin", "Reception → Admin"), start: "reception", end: "admin", pass: false, image: "reception", page: 21, note: copy("La passerelle 10.0.40.1 signale que l’hôte Admin est inaccessible.", "Gateway 10.0.40.1 reports the Admin host as unreachable.") },
] as const;

export const reportChecks = [
  copy("Admin reçoit une adresse via DHCP", "Admin receives an address via DHCP"),
  copy("Admin atteint le serveur", "Admin reaches the server"),
  copy("Admin ne peut pas atteindre Management", "Admin is blocked from Management"),
  copy("CCTV atteint le serveur", "CCTV reaches the server"),
  copy("CCTV ne peut pas atteindre Management", "CCTV is blocked from Management"),
  copy("Accueil atteint le serveur", "Reception reaches the server"),
  copy("Accueil ne peut pas atteindre Admin", "Reception is blocked from Admin"),
  copy("Management peut joindre les autres VLAN", "Management reaches the other VLANs"),
  copy("Le nom DNS du laboratoire est résolu", "The lab DNS name resolves"),
];
