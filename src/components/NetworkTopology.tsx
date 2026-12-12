"use client";

import { Laptop, Network, Router, Server } from "lucide-react";
import { copy } from "@/content/site";
import { edges, nodes, vlans, type NodeId } from "@/content/network";
import { useLanguage } from "./SiteShell";

const glyph = { router: Router, switch: Network, pc: Laptop, server: Server };
const coords = (id: NodeId) => {
  const node = nodes.find((point) => point.id === id)!;
  return `${node.x * 10} ${node.y * 3.75}`;
};

export function NetworkTopology({ selected, onSelect, packet, replayKey = 0 }: {
  selected?: string; onSelect?: (value: string) => void; packet?: { start: NodeId; end: NodeId; pass: boolean }; replayKey?: number;
}) {
  const { language } = useLanguage();
  const route: NodeId[] = packet ? [packet.start, "switch", "router", ...(packet.pass ? ["switch", packet.end] as const : [])] : [];
  const path = route.map((id, i) => (i === 0 ? "M " : "L ") + coords(id)).join(" ");
  return <div className="network-board" aria-label={copy("Topologie Cisco Packet Tracer", "Cisco Packet Tracer topology")[language]}>
    <svg viewBox="0 0 1000 375" preserveAspectRatio="none" aria-hidden="true">
      {edges.map(({ source, target }) => <path key={target} d={`M ${coords(source)} L ${coords(target)}`} className={selected === nodes.find(({id}) => id === target)?.model ? "network-selected" : ""} />)}
      {packet && <>
        <path d={path} className={`packet-route ${packet.pass ? "pass" : "deny"}`} />
        <circle key={replayKey} className={`packet-dot ${packet.pass ? "pass" : "deny"}`} r="8" cx={0} cy={0}>
          <animateMotion dur="2.1s" path={path} fill="freeze" />
        </circle>
      </>}
    </svg>
    {nodes.map((node) => {
      const Icon = glyph[node.kind];
      const vlan = vlans.find(({ id }) => id === node.model);
      const classes = ["network-node", route.includes(node.id) ? "in-path" : "", selected === vlan?.id && vlan ? "is-selected" : "", packet && !packet.pass && node.id === "router" ? "decision" : ""].join(" ");
      const style = { left: node.x + "%", top: node.y + "%", color: vlan?.color };
      const label = <><span className="network-glyph"><Icon size={22} strokeWidth={1.65} /></span><strong>{node.label}</strong><small>{vlan ? `VLAN ${vlan.id}` : node.model}</small></>;
      return onSelect && vlan
        ? <button className={classes} key={node.id} style={style} onClick={() => onSelect(vlan.id)} aria-pressed={selected === vlan.id}>{label}</button>
        : <div className={classes} key={node.id} style={style}>{label}</div>;
    })}
    <span className="trunk-label">802.1Q</span>
  </div>;
}
