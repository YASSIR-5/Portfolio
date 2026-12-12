"use client";

import { ArrowUpRight } from "lucide-react";
import { useRef } from "react";
import { ShowcaseBack, ShowcaseCue, ShowcaseProjects } from "@/components/ProjectShowcaseNav";
import { projectTransitionRules } from "@/components/project-return";
import { useLanguage } from "@/components/SiteShell";
import { useShowcaseMotion } from "@/components/useShowcaseMotion";
import { copy } from "@/content/site";
import "./internship.css";

const media = "/media/internship/";
const vlanNames = [
  ["10", "ADMIN"],
  ["20", "MANAGEMENT"],
  ["30", "CCTV"],
  ["40", "ACCUEIL"],
  ["50", "SERVER"],
] as const;

const results = [
  { image: "admin", title: copy("Administration", "Administration"), width: 1030, height: 1013,
    text: copy("Le poste reçoit sa configuration par DHCP et joint le serveur par son adresse IP ou par le nom résolu par DNS.", "The workstation receives its configuration over DHCP and reaches the server by IP address or by its DNS name.") },
  { image: "cctv", title: copy("Vidéoprotection", "CCTV"), width: 1028, height: 1030,
    text: copy("Le poste CCTV atteint le serveur qui représente le service NVR. Les ACL bloquent l’accès aux postes utilisateurs.", "The CCTV workstation reaches the server representing the NVR service. ACLs block access to user workstations.") },
  { image: "reception", title: copy("Accueil", "Reception"), width: 1031, height: 1023,
    text: copy("Le poste d’accueil atteint le serveur, tandis que le trafic vers le poste Admin est refusé.", "The reception workstation reaches the server, while traffic to the Admin workstation is blocked.") },
];

export default function Internship() {
  const { language } = useLanguage();
  const route = useRef<HTMLDivElement>(null);
  useShowcaseMotion(route);
  return <div className="stage-story" ref={route}>
    <style>{projectTransitionRules}</style>
    <ShowcaseBack />
    <section className="stage-hero" aria-labelledby="stage-title" data-showcase-hero>
      <div className="stage-hero__art" data-hero-art aria-hidden="true">
        <img src="/media/home/stage/expanded.webp" alt="" width={2560} height={1440} fetchPriority="high" />
      </div>
      <div className="stage-hero__copy">
        <p className="stage-kicker stage-mask"><span data-masked>Akram Info · Marrakech</span></p>
        <h1 className="stage-mask" id="stage-title"><span data-masked>{copy("Infrastructure réseau.", "Network infrastructure.")[language]}</span></h1>
        <p className="stage-hero__lead stage-mask"><span data-masked>{copy("Conception et simulation d’une infrastructure réseau sécurisée destinée à un nouveau site de l’entreprise.", "Design and simulation of a secure network infrastructure for a new company site.")[language]}</span></p>
        <p className="stage-hero__date stage-mask"><span data-masked>
          {language === "fr" ? <><time dateTime="2026-05-25">25 mai</time> – <time dateTime="2026-07-04">4 juillet 2026</time></> :
            <><time dateTime="2026-05-25">25 May</time> – <time dateTime="2026-07-04">4 July 2026</time></>}
        </span></p>
      </div>
      <div className="stage-hero__cue" data-hero-cue>
        <ShowcaseCue target="stage-company" label={copy("Découvrir le stage", "Explore the internship")} className="stage-cue" />
      </div>
    </section>

    <section className="stage-company" id="stage-company" aria-labelledby="stage-company-title" data-reveal-scene>
      <div className="stage-copy">
        <h2 className="stage-mask" id="stage-company-title"><span data-masked>Akram Info.</span></h2>
        <p>{copy("Akram Info est une entreprise de services informatiques à Marrakech. Elle vend et répare du matériel informatique et téléphonique, et assure aussi sa distribution en gros.", "Akram Info is an IT services company in Marrakech. It sells and repairs computer and phone equipment and distributes it wholesale.")[language]}</p>
        <p>{copy("J’ai effectué mon stage dans un nouveau dépôt consacré à la réparation et à la distribution, où j’ai observé la gestion des stocks, la préparation des commandes et le travail en atelier.", "I interned at a new site dedicated to repairs and distribution, where I observed inventory management, order preparation and workshop operations.")[language]}</p>
      </div>
      <figure className="stage-company__photos">
        <div><img data-photo-drift src={media + "akram-info-workspace.webp"} width={1170} height={868} loading="lazy" decoding="async" alt={copy("Espace de travail et rayonnages de matériel informatique chez Akram Info", "Workspace and shelves of computer equipment at Akram Info")[language]} /></div>
        <div><img data-photo-drift src={media + "akram-info-interior.webp"} width={710} height={900} loading="lazy" decoding="async" alt={copy("Intérieur du local d’activité d’Akram Info", "Interior of the Akram Info premises")[language]} /></div>
      </figure>
    </section>

    <section className="stage-assignment" aria-labelledby="stage-assignment-title" data-reveal-scene>
      <div className="stage-copy">
        <p className="stage-kicker">{copy("La mission", "The assignment")[language]}</p>
        <h2 className="stage-mask" id="stage-assignment-title"><span data-masked>{copy("Concevoir une infrastructure fiable.", "Designing a reliable infrastructure.")[language]}</span></h2>
      </div>
      <div className="stage-copy stage-assignment__details">
        <p>{copy("Au départ, un routeur et un switch reliaient les postes du dépôt. Les équipements d’administration, de direction, d’accueil et de vidéoprotection partageaient le même réseau.", "The site initially connected its devices through a router and a switch. Administration, management, reception and CCTV shared the same network.")[language]}</p>
        <p>{copy("Ma mission était de concevoir et de tester dans Cisco Packet Tracer une architecture qui sépare ces usages, centralise DHCP et DNS et limite les communications entre zones aux besoins du dépôt.", "My assignment was to design and test a Cisco Packet Tracer model that separated these uses, centralized DHCP and DNS, and limited traffic between zones to what the site needed.")[language]}</p>
      </div>
    </section>

    <section className="stage-architecture" aria-labelledby="stage-architecture-title" data-reveal-scene>
      <div className="stage-copy">
        <h2 className="stage-mask" id="stage-architecture-title"><span data-masked>{copy("Une architecture structurée.", "A structured architecture.")[language]}</span></h2>
        <p>{copy("Un switch Cisco 2960 relie les équipements à leur VLAN. Un trunk 802.1Q transporte les cinq VLAN vers un routeur Cisco 2911 qui assure le routage inter-VLAN. Le VLAN 50 héberge le serveur DHCP et DNS de la maquette.", "A Cisco 2960 switch connects each device to its VLAN. An 802.1Q trunk carries the five VLANs to a Cisco 2911 router for inter-VLAN routing. VLAN 50 hosts the simulation’s DHCP and DNS server.")[language]}</p>
      </div>
      <figure className="stage-architecture__diagram">
        <img src={media + "topology.webp"} width={1009} height={702} loading="lazy" decoding="async" alt={copy("Topologie Cisco Packet Tracer avec un routeur, un switch, cinq postes clients et un serveur", "Cisco Packet Tracer topology with a router, a switch, five workstations and a server")[language]} />
        <figcaption>
          <span>{copy("Topologie de la maquette Cisco Packet Tracer", "Cisco Packet Tracer lab topology")[language]}</span>
          <a target="_blank" rel="noreferrer" href={media + "topology.webp"}>{copy("Agrandir le schéma", "View full-size diagram")[language]} <ArrowUpRight size={14} aria-hidden="true" /></a>
        </figcaption>
      </figure>
      <div className="stage-architecture__addresses">
        <table>
          <caption>{copy("Plan d’adressage de la maquette", "Simulation addressing plan")[language]}</caption>
          <thead><tr><th scope="col">VLAN</th><th scope="col">{copy("Zone", "Zone")[language]}</th><th scope="col">{copy("Sous-réseau", "Subnet")[language]}</th><th scope="col">{copy("Passerelle", "Gateway")[language]}</th></tr></thead>
          <tbody>{vlanNames.map(([id, name]) =>
            <tr key={id}><th scope="row">{id}</th><td>{name}</td><td>10.0.{id}.0/24</td><td>10.0.{id}.1</td></tr>)}</tbody>
        </table>
      </div>
    </section>

    <section className="stage-configuration" aria-labelledby="stage-configuration-title" data-reveal-scene>
      <div className="stage-copy">
        <h2 className="stage-mask" id="stage-configuration-title"><span data-masked>{copy("De la conception à la configuration.", "From design to configuration.")[language]}</span></h2>
        <p>{copy("J’ai créé les VLAN et rattaché les ports du switch à leurs zones. Sur le routeur, une sous-interface par VLAN fournit la passerelle sur le même lien physique, selon la méthode router-on-a-stick.", "I created the VLANs and assigned the switch ports to their zones. On the router, one subinterface per VLAN provides its gateway over the same physical connection using router-on-a-stick.")[language]}</p>
        <p>{copy("DHCP attribue les paramètres réseau aux postes clients et DNS résout le nom interne de la maquette. Les ACL appliquées en entrée contrôlent les échanges des VLAN ADMIN, CCTV et ACCUEIL. Le management peut joindre les autres zones pour la supervision.", "DHCP assigns network settings to the workstations and DNS resolves the lab’s internal name. Inbound ACLs control traffic from the ADMIN, CCTV and ACCUEIL VLANs. Management can reach other zones for supervision.")[language]}</p>
      </div>
      <div className="stage-configuration__evidence">
        <figure>
          <img src={media + "switch.webp"} width={998} height={772} loading="lazy" decoding="async" alt={copy("Sortie Cisco montrant les ports des cinq VLAN et le trunk 802.1Q actif", "Cisco output showing ports for five VLANs and an active 802.1Q trunk")[language]} />
          <figcaption>SW1-Core · {copy("VLAN et trunk", "VLANs and trunk")[language]}</figcaption>
        </figure>
        <figure>
          <img src={media + "router.webp"} width={1005} height={318} loading="lazy" decoding="async" alt={copy("Sortie Cisco montrant les cinq sous-interfaces actives du routeur", "Cisco output showing five active router subinterfaces")[language]} />
          <figcaption>R1-Gateway · {copy("Sous-interfaces", "Subinterfaces")[language]}</figcaption>
        </figure>
      </div>
    </section>

    <section className="stage-results" aria-labelledby="stage-results-title" data-reveal-scene>
      <div className="stage-copy">
        <h2 className="stage-mask" id="stage-results-title"><span data-masked>{copy("Vérifier le fonctionnement.", "Verifying the system.")[language]}</span></h2>
        <p>{copy("Dans Packet Tracer, j’ai vérifié l’attribution des adresses par DHCP, la résolution DNS et le routage avec des pings. Les tests ont contrôlé les deux cas, les échanges autorisés et ceux qui devaient être bloqués.", "In Packet Tracer, I checked DHCP address assignment, DNS resolution and routing with pings. The tests covered both traffic that should pass and traffic that should be blocked.")[language]}</p>
      </div>
      <div className="stage-results__evidence">
        {results.map(({ image, title, text, width, height }) => <figure key={image}>
          <img src={media + image + ".webp"} alt={copy("Capture des tests simulés depuis le poste ", "Simulated tests from the workstation ")[language] + title[language]} width={width} height={height} loading="lazy" decoding="async" />
          <figcaption><h3>{title[language]}</h3><p>{text[language]}</p></figcaption>
        </figure>)}
      </div>
    </section>

    <section className="stage-reflection" aria-labelledby="stage-reflection-title" data-reveal-scene>
      <div className="stage-copy">
        <h2 className="stage-mask" id="stage-reflection-title"><span data-masked>{copy("De la théorie à la pratique.", "From theory to practice.")[language]}</span></h2>
        <p>{copy("Ce stage m’a permis de mettre en pratique mes connaissances en réseaux informatiques, en configuration d’équipements Cisco et en sécurisation d’une infrastructure. J’ai également développé une démarche de conception, de documentation et de validation technique.", "This internship allowed me to apply my knowledge of computer networks, Cisco equipment configuration and infrastructure security. I also developed a structured approach to technical design, documentation and validation.")[language]}</p>
      </div>
    </section>

    <ShowcaseProjects current="internship" />
  </div>;
}
