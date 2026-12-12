"use client";

import { useState } from "react";
import { CheckCircle2, ShieldX } from "lucide-react";
import { copy } from "@/content/site";
import { packetCases, reportChecks, vlans } from "@/content/network";
import { useLanguage } from "@/components/SiteShell";
import { NextProject, ProjectHero, ScrollScene } from "@/components/ProjectLayout";
import { NetworkTopology } from "@/components/NetworkTopology";
import { MediaLightbox, type MediaItem } from "@/components/MediaLightbox";

const media = "/media/internship/";
const figures: MediaItem[] = [
  { image: media + "topology.webp", alt: copy("Topologie d’origine", "Original topology"), caption: copy("Rapport final, p. 13", "Final report, p. 13") },
  { image: media + "switch.webp", alt: copy("Configuration du switch et du trunk", "Switch and trunk configuration"), caption: copy("Rapport final, p. 15", "Final report, p. 15") },
  { image: media + "router.webp", alt: copy("Interfaces du routeur", "Router interfaces"), caption: copy("Rapport final, p. 16", "Final report, p. 16") },
  ...["admin", "cctv", "reception"].map((name, index) => {
    const n = 19 + index;
    return { image: media + name + ".webp", alt: copy(`Tests Packet Tracer · p. ${n}`, `Packet Tracer tests · p. ${n}`), caption: copy(`Rapport final, p. ${n}`, `Final report, p. ${n}`) };
  }),
];

function PacketFlowReplay({ openImage }: { openImage: (index: number) => void }) {
  const { language } = useLanguage();
  const [active, setActive] = useState(0);
  const [replayKey, setReplayKey] = useState(0);
  const entry = packetCases[active];
  return <div className="packet-player">
    <div className="chip-row">{packetCases.map((item, index) => <button key={index} className="chip" aria-pressed={index === active} onClick={() => { setActive(index); setReplayKey((value) => value + 1); }}>{item.name[language]}</button>)}</div>
    <NetworkTopology packet={entry} replayKey={replayKey} />
    <div className="packet-evidence">
      <div>
        <div className={`test-result ${entry.pass ? "pass" : "deny"}`} aria-live="polite">
          {entry.pass ? <CheckCircle2 size={20} /> : <ShieldX size={20} />}
          {entry.pass ? copy("Trafic autorisé", "Traffic allowed")[language] : copy("Trafic bloqué par le routeur", "Traffic blocked by the router")[language]}
        </div>
        <p>{entry.note[language]}</p>
        <button className="chip" onClick={() => setReplayKey((value) => value + 1)}>{copy("Rejouer le test", "Replay test")[language]}</button>
      </div>
      <button className="image-button" onClick={() => openImage(entry.page - 16)} aria-label={copy("Agrandir la preuve du rapport", "Enlarge the report evidence")[language]}>
        <img src={media + entry.image + ".webp"} alt={copy(`Capture du rapport final, page ${entry.page}`, `Final report screenshot, page ${entry.page}`)[language]} loading="lazy" />
      </button>
    </div>
  </div>;
}

export default function Internship() {
  const { language } = useLanguage();
  const [vlanId, setVlanId] = useState("10");
  const [lightbox, setLightbox] = useState<number | null>(null);
  const vlan = vlans.find(({ id }) => vlanId === id) ?? vlans[0];
  return <>
    <ProjectHero slug="internship" label={copy("Akram Info · Marrakech, Maroc", "Akram Info · Marrakech, Morocco")}
      title={copy("Infrastructure réseau", "Network infrastructure")} lead={copy("Conception et sécurisation d’une infrastructure segmentée dans Cisco Packet Tracer.", "Designing and securing a segmented network in Cisco Packet Tracer.")}
      image={media + "topology.webp"} alt={figures[0].alt} />
    <ScrollScene title={copy("Six semaines chez Akram Info", "Six weeks at Akram Info")}
      description={copy("Du 25 mai au 4 juillet 2026 à Marrakech. J’ai analysé les besoins, conçu le réseau, configuré une maquette Cisco Packet Tracer et vérifié les échanges documentés.", "From 25 May to 4 July 2026 in Marrakech. I analysed requirements, designed the network, configured a Cisco Packet Tracer lab, and verified the documented flows.")}>
      <div className="fact-strip"><div><strong>5</strong><span>VLAN</span></div><div><strong>6</strong><span>{copy("Terminaux simulés", "Simulated endpoints")[language]}</span></div><div><strong>802.1Q</strong><span>Trunk</span></div><div><strong>9</strong><span>{copy("Tests documentés", "Documented tests")[language]}</span></div></div>
    </ScrollScene>
    <ScrollScene label={copy("Topologie · rapport p. 13", "Topology · report p. 13")} title={copy("Du routeur aux postes", "From router to endpoints")}
      description={copy("Le Cisco 2911 route les cinq réseaux via un seul trunk. Le switch Cisco 2960 relie les postes et le serveur aux VLAN.", "A Cisco 2911 routes the five networks through one trunk. A Cisco 2960 connects clients and the server to their VLANs.")} className="reveal-network">
      <NetworkTopology selected={vlanId} onSelect={setVlanId} />
      <button className="chip original-topology" onClick={() => setLightbox(0)}>{copy("Voir la topologie du rapport", "View the source topology")[language]}</button>
    </ScrollScene>
    <ScrollScene title={copy("Cinq segments réseau", "Five network segments")}
      description={copy("Chaque VLAN isole une fonction. Le routeur assure le routage inter-VLAN et applique des ACL sur les interfaces concernées.", "Each VLAN isolates a function. The router handles inter-VLAN routing and applies ACLs at the relevant interfaces.")}>
      <div className="vlan-panel">
        <div className="vlan-buttons">{vlans.map((network) => <button key={network.id} type="button" className="chip" aria-pressed={network.id === vlanId} onClick={() => setVlanId(network.id)}>
          <span className="status-dot" style={{ background: network.color }} /> VLAN {network.id}<span>{network.name[language]}</span>
        </button>)}</div>
        <dl aria-live="polite">
          <div><dt>{copy("Fonction", "Role")[language]}</dt><dd>{vlan.name[language]}</dd></div>
          <div><dt>{copy("Sous-réseau", "Subnet")[language]}</dt><dd>10.0.{vlan.id}.0/24</dd></div>
          <div><dt>{copy("Passerelle", "Gateway")[language]}</dt><dd>10.0.{vlan.id}.1</dd></div>
          <div><dt>{copy("Ports d’accès", "Access ports")[language]}</dt><dd>{vlan.ports}</dd></div>
        </dl>
      </div>
    </ScrollScene>
    <ScrollScene label={copy("Reconstitution · Cisco Packet Tracer", "Reconstruction · Cisco Packet Tracer")}
      title={copy("Suivre un paquet", "Trace a packet")}
      description={copy("Rejouez des tests réussis ou bloqués à partir des captures du rapport. Les trajets illustrent les résultats observés dans la maquette.", "Replay allowed and blocked tests from the report screenshots. The paths illustrate the results observed in the lab.")}>
      <PacketFlowReplay openImage={setLightbox} />
    </ScrollScene>
    <ScrollScene title={copy("Validation de la maquette", "Lab validation")}
      description={copy("Le tableau du rapport final documente neuf vérifications portant sur DHCP, DNS, le routage et les règles de filtrage.", "The final report documents nine checks covering DHCP, DNS, routing, and ACL filtering.")}>
      <div className="validation-grid">
        <ul className="check-list">{reportChecks.map((check) => <li key={check.en}><CheckCircle2 size={16} />{check[language]}</li>)}</ul>
        <div className="validation-images">{figures.slice(1, 3).map((figure, index) => <button className="image-button" key={figure.image} onClick={() => setLightbox(index + 1)} aria-label={figure.alt[language]}><img src={figure.image} alt={figure.alt[language]} loading="lazy" /></button>)}</div>
      </div>
      <a className="chip evidence-link" href={media + "packet-tracer-excerpt.pdf"} download>{copy("Télécharger l’extrait technique", "Download technical excerpt")[language]}</a>
    </ScrollScene>
    <MediaLightbox items={figures} active={lightbox} onChange={setLightbox} />
    <NextProject current="internship" />
  </>;
}
