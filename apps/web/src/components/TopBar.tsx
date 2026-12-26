import { useId, useState } from "react";
import { Bell, Menu, Search, X } from "lucide-react";

import type { Section } from "../sections";

interface TopBarProps {
  section: Section;
  onOpenNav: () => void;
}

export function TopBar({ section, onOpenNav }: TopBarProps) {
  const searchId = useId();
  const [noticesOpen, setNoticesOpen] = useState(false);

  return (
    <header className="border-b border-line bg-navy-950">
      <div className="flex items-center gap-3 px-4 py-3 lg:px-6">
        <button
          type="button"
          className="inline-flex size-9 items-center justify-center border border-line text-ink lg:hidden"
          onClick={onOpenNav}
          aria-label="Open navigation"
        >
          <Menu aria-hidden="true" className="size-4" />
        </button>

        <div className="min-w-0 flex-1">
          <p className="truncate font-mono text-[11px] tracking-wide text-faint uppercase">
            ChainFlux / NovaMart / {section.title}
          </p>
          <h1 className="truncate text-base font-medium text-ink">{section.title}</h1>
        </div>

        <form role="search" className="hidden min-w-0 md:block md:w-72" onSubmit={(event) => event.preventDefault()}>
          <label htmlFor={searchId} className="sr-only">
            Search
          </label>
          <div className="flex items-center gap-2 border border-line bg-navy-900 px-3 py-2 text-faint">
            <Search aria-hidden="true" className="size-4" />
            <input
              id={searchId}
              disabled
              placeholder="Search is not available yet"
              className="w-full bg-transparent text-sm text-muted placeholder:text-faint disabled:cursor-not-allowed"
            />
          </div>
        </form>

        <div className="relative">
          <button
            type="button"
            aria-expanded={noticesOpen}
            aria-controls="notification-panel"
            onClick={() => setNoticesOpen((open) => !open)}
            className="inline-flex size-9 items-center justify-center border border-line text-ink hover:border-accent"
            aria-label="Notifications"
          >
            <Bell aria-hidden="true" className="size-4" />
          </button>
          {noticesOpen ? (
            <div
              id="notification-panel"
              className="absolute right-0 z-20 mt-2 w-72 border border-line bg-navy-900 p-3 shadow-none"
            >
              <div className="flex items-start justify-between gap-3">
                <p className="text-sm font-medium text-ink">Notifications</p>
                <button
                  type="button"
                  aria-label="Close notifications"
                  onClick={() => setNoticesOpen(false)}
                  className="text-muted hover:text-ink"
                >
                  <X aria-hidden="true" className="size-4" />
                </button>
              </div>
              <p className="mt-2 text-sm leading-6 text-muted">
                No notification source is connected. ChainFlux will not show placeholder alerts.
              </p>
            </div>
          ) : null}
        </div>

        <div className="hidden text-right sm:block">
          <p className="text-sm text-ink">Not signed in</p>
          <p className="text-xs text-faint">Authentication is not implemented</p>
        </div>
      </div>
    </header>
  );
}
