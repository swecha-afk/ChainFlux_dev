import type { Section } from "../sections";
import { HealthPanel } from "./HealthPanel";

export function SectionView({ section }: { section: Section }) {
  return (
    <div className="mx-auto grid max-w-6xl gap-6 xl:grid-cols-[minmax(0,1.4fr)_minmax(18rem,0.8fr)]">
      <article className="border border-line bg-navy-900">
        <div className="border-b border-line px-5 py-4">
          <p className="font-mono text-[11px] tracking-[0.14em] text-cyan uppercase">Implementation status</p>
          <p className="mt-2 text-sm text-warning">{section.status}</p>
        </div>
        <div className="px-5 py-5">
          <h2 className="text-lg font-medium text-ink">{section.title}</h2>
          <p className="mt-3 max-w-3xl text-sm leading-7 text-muted">{section.purpose}</p>
        </div>
      </article>
      {section.id === "command-center" ? <HealthPanel /> : <PendingScope section={section} />}
    </div>
  );
}

function PendingScope({ section }: { section: Section }) {
  return (
    <aside className="border border-line bg-navy-950 px-5 py-4">
      <h2 className="text-sm font-medium text-ink">What is intentionally absent</h2>
      <ul className="mt-3 space-y-2 text-sm leading-6 text-muted">
        <li>No sample metrics for {section.title}.</li>
        <li>No charts, scores, or recommended actions.</li>
        <li>The page will stay empty of numbers until an engine returns tested results.</li>
      </ul>
    </aside>
  );
}
