import type { LucideIcon } from "lucide-react";
import {
  Boxes,
  ClipboardCheck,
  LayoutDashboard,
  ShieldAlert,
  TrendingUp,
  Truck,
  Workflow,
} from "lucide-react";

export const sectionIds = [
  "command-center",
  "demand-intelligence",
  "inventory-intelligence",
  "supplier-intelligence",
  "procurement-studio",
  "risk-simulation",
  "ai-decision-workspace",
] as const;

export type SectionId = (typeof sectionIds)[number];

export interface Section {
  id: SectionId;
  title: string;
  purpose: string;
  status: string;
  icon: LucideIcon;
}

export const sections: readonly Section[] = [
  {
    id: "command-center",
    title: "Command Center",
    purpose:
      "Operational home for outputs that ChainFlux engines have actually computed. No forecasting, inventory, supplier, procurement, or risk engine is connected, so this page does not show operational figures.",
    status: "Shell ready. No engines connected.",
    icon: LayoutDashboard,
  },
  {
    id: "demand-intelligence",
    title: "Demand Intelligence",
    purpose:
      "Will forecast product demand from historical orders and publish model error beside every prediction. The forecasting engine is not implemented.",
    status: "Not implemented.",
    icon: TrendingUp,
  },
  {
    id: "inventory-intelligence",
    title: "Inventory Intelligence",
    purpose:
      "Will calculate stock position, days of cover, and replenishment quantity from inventory records. Those calculations are not implemented.",
    status: "Not implemented.",
    icon: Boxes,
  },
  {
    id: "supplier-intelligence",
    title: "Supplier Intelligence",
    purpose:
      "Will measure supplier delivery performance and estimate delay risk from purchase orders and shipments. Those models are not implemented.",
    status: "Not implemented.",
    icon: Truck,
  },
  {
    id: "procurement-studio",
    title: "Procurement Studio",
    purpose:
      "Will recommend purchase quantities with a mathematical optimiser and will state when a problem is infeasible. Optimisation is not implemented.",
    status: "Not implemented.",
    icon: ClipboardCheck,
  },
  {
    id: "risk-simulation",
    title: "Risk & Simulation Lab",
    purpose:
      "Will trace disruption across the supply network and compare operational scenarios. Network analysis and simulation are not implemented.",
    status: "Not implemented.",
    icon: ShieldAlert,
  },
  {
    id: "ai-decision-workspace",
    title: "AI Decision Workspace",
    purpose:
      "Will call the deterministic engines through an agent workflow and attach the evidence those engines return. No agent is implemented, and this page will not invent recommendations.",
    status: "Not implemented.",
    icon: Workflow,
  },
];

export function isSectionId(value: string): value is SectionId {
  return sectionIds.some((id) => id === value);
}

export function sectionFromHash(hash: string): SectionId {
  const value = hash.replace(/^#/, "");
  return isSectionId(value) ? value : "command-center";
}

export function getSection(id: SectionId): Section {
  const section = sections.find((item) => item.id === id);
  if (!section) {
    throw new Error(`Unknown section: ${id}`);
  }
  return section;
}
