import type { Section, SectionId } from "../sections";
import { sections } from "../sections";

interface SidebarProps {
  activeId: SectionId;
  onNavigate: () => void;
}

export function Sidebar({ activeId, onNavigate }: SidebarProps) {
  return (
    <div className="flex h-full flex-col bg-navy-900">
      <div className="border-b border-line px-4 py-4">
        <a href="#command-center" onClick={onNavigate} className="block">
          <span className="font-mono text-[11px] tracking-[0.16em] text-cyan uppercase">
            ChainFlux
          </span>
          <span className="mt-1 block text-sm text-ink">Predict. Optimise. Orchestrate.</span>
        </a>
      </div>

      <div className="border-b border-line px-4 py-3">
        <p className="font-mono text-[11px] tracking-[0.14em] text-faint uppercase">Workspace</p>
        <p className="mt-1 text-sm font-medium text-ink">NovaMart</p>
        <p className="mt-1 text-xs leading-5 text-muted">
          Fictional demo enterprise. Workspace switching is not implemented.
        </p>
      </div>

      <nav aria-label="Product sections" className="flex-1 overflow-y-auto px-2 py-3">
        <ul className="space-y-1">
          {sections.map((section) => (
            <li key={section.id}>
              <NavLink section={section} active={section.id === activeId} onNavigate={onNavigate} />
            </li>
          ))}
        </ul>
      </nav>
    </div>
  );
}

function NavLink({
  section,
  active,
  onNavigate,
}: {
  section: Section;
  active: boolean;
  onNavigate: () => void;
}) {
  const Icon = section.icon;
  return (
    <a
      href={`#${section.id}`}
      aria-current={active ? "page" : undefined}
      onClick={onNavigate}
      className={`flex items-center gap-3 border-l-2 px-3 py-2 text-sm ${
        active
          ? "border-accent bg-navy-800 text-ink"
          : "border-transparent text-muted hover:bg-navy-850 hover:text-ink"
      }`}
    >
      <Icon aria-hidden="true" className="size-4 shrink-0" />
      <span>{section.title}</span>
    </a>
  );
}
