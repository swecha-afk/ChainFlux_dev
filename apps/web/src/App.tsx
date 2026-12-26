import { useEffect, useState } from "react";

import { SectionView } from "./components/SectionView";
import { Sidebar } from "./components/Sidebar";
import { TopBar } from "./components/TopBar";
import { getSection, isSectionId, sectionFromHash, type SectionId } from "./sections";

export function App() {
  const [sectionId, setSectionId] = useState<SectionId>(() =>
    sectionFromHash(window.location.hash),
  );
  const [navOpen, setNavOpen] = useState(false);

  useEffect(() => {
    const hash = window.location.hash.replace(/^#/, "");
    if (!isSectionId(hash)) {
      window.location.replace("#command-center");
    }

    const onHashChange = () => {
      setSectionId(sectionFromHash(window.location.hash));
      setNavOpen(false);
    };
    window.addEventListener("hashchange", onHashChange);
    return () => window.removeEventListener("hashchange", onHashChange);
  }, []);

  const section = getSection(sectionId);

  useEffect(() => {
    document.title = `${section.title} · ChainFlux`;
  }, [section.title]);

  return (
    <div className="flex min-h-screen bg-navy-950 text-ink">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:z-50 focus:bg-navy-800 focus:px-3 focus:py-2"
      >
        Skip to content
      </a>

      {navOpen ? (
        <button
          type="button"
          aria-label="Close navigation"
          className="fixed inset-0 z-30 bg-navy-950/70 lg:hidden"
          onClick={() => setNavOpen(false)}
        />
      ) : null}

      <aside
        className={`fixed inset-y-0 left-0 z-40 w-72 border-r border-line transition-transform lg:static lg:translate-x-0 ${
          navOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <Sidebar activeId={section.id} onNavigate={() => setNavOpen(false)} />
      </aside>

      <div className="flex min-w-0 flex-1 flex-col">
        <TopBar section={section} onOpenNav={() => setNavOpen(true)} />
        <main id="main" className="flex-1 px-4 py-6 lg:px-6">
          <SectionView section={section} />
        </main>
      </div>
    </div>
  );
}
