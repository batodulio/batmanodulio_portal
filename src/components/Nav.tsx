import { ThemeToggle } from "./ThemeToggle";
import { RailTexture } from "./RailTexture";
import { Linkedin, PanelLeft } from "./Icons";
import { RAIL_MIN, RAIL_MAX, type useRail } from "./useRail";
import { profile } from "../data/profile";
import { SECTIONS } from "../App";

type Rail = ReturnType<typeof useRail>;

/**
 * A plain left rail on desktop — collapsible to icons and draggable to any
 * width between 200 and 380px — and a bottom bar on small screens.
 */
export function Nav({ active, rail }: { active: string; rail: Rail }) {
  const { collapsed, rawWidth, dragging, toggle, startResize, onResize, endResize, nudge } = rail;

  return (
    <>
      <aside
        style={{ width: "var(--rail)" }}
        className={`band-a fixed inset-y-0 left-0 z-40 hidden flex-col border-r border-rule lg:flex ${
          dragging ? "" : "transition-[width] duration-200 ease-out"
        }`}
      >
        <a
          href="#home"
          className={`flex items-center ${collapsed ? "justify-center px-2 pt-6 pb-5" : "flex-col px-6 pt-8 pb-6 text-center"}`}
          title={collapsed ? profile.name : undefined}
        >
          <img
            src={`${import.meta.env.BASE_URL}batman-photo-formal.jpg`}
            alt="Batman Odulio"
            className={`rounded-full border-2 border-signal object-cover shadow-[0_2px_10px_rgba(0,0,0,0.3)] ${
              collapsed ? "h-10 w-10" : "h-20 w-20"
            }`}
          />
          {!collapsed && (
            <>
              <span className="mt-3 block font-display text-sm font-bold tracking-tight text-fg">{profile.name}</span>
              <span className="mt-0.5 block text-[11px] text-muted">{profile.role}</span>
            </>
          )}
        </a>

        <nav className={`flex flex-1 flex-col gap-1 ${collapsed ? "px-2" : "px-3"}`}>
          {SECTIONS.map(({ id, label, Icon }) => {
            const isActive = active === id;
            return (
              <a
                key={id}
                href={`#${id}`}
                aria-current={isActive ? "true" : undefined}
                title={collapsed ? label : undefined}
                className={`relative flex items-center rounded-[10px] py-2.5 text-[13px] font-medium transition-colors ${
                  collapsed ? "justify-center px-0" : "gap-3 px-3"
                } ${isActive ? "bg-signal/12 text-signal" : "text-muted hover:bg-fg/5 hover:text-fg"}`}
              >
                {isActive && <span className="absolute top-2 bottom-2 left-0 w-[3px] rounded-full bg-signal" />}
                <Icon className="w-[18px] shrink-0" />
                {!collapsed && label}
              </a>
            );
          })}
        </nav>

        <RailTexture active={active} />

        <div
          className={`flex items-center border-t border-rule py-4 ${
            collapsed ? "flex-col gap-3 px-2" : "justify-between px-4"
          }`}
        >
          {!collapsed && (
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-2 text-xs font-medium text-muted transition-colors hover:text-signal"
            >
              <Linkedin className="w-4" />
              LinkedIn
            </a>
          )}
          <div className={`flex items-center ${collapsed ? "flex-col gap-3" : "gap-2"}`}>
            <ThemeToggle />
            <button
              type="button"
              onClick={toggle}
              aria-expanded={!collapsed}
              aria-label={collapsed ? "Expand the sidebar" : "Collapse the sidebar"}
              title={collapsed ? "Expand the sidebar" : "Collapse the sidebar"}
              className="flex h-8 w-8 items-center justify-center rounded-full border border-rule text-muted transition-colors hover:border-signal hover:text-signal"
            >
              <PanelLeft className={`w-4 ${collapsed ? "rotate-180" : ""}`} />
            </button>
          </div>
        </div>

        {/* Drag the edge to resize; arrow keys nudge it for keyboard users. */}
        {!collapsed && (
          <div
            role="separator"
            aria-orientation="vertical"
            aria-label="Resize the sidebar"
            aria-valuenow={rawWidth}
            aria-valuemin={RAIL_MIN}
            aria-valuemax={RAIL_MAX}
            tabIndex={0}
            onPointerDown={startResize}
            onPointerMove={onResize}
            onPointerUp={endResize}
            onPointerCancel={endResize}
            onKeyDown={nudge}
            className={`absolute inset-y-0 -right-1 w-2 cursor-col-resize touch-none after:absolute after:inset-y-0 after:left-1/2 after:w-[2px] after:-translate-x-1/2 after:transition-colors hover:after:bg-signal focus-visible:after:bg-signal ${
              dragging ? "after:bg-signal" : ""
            }`}
          />
        )}
      </aside>

      {/* Sits above the home indicator on notched phones. */}
      <nav className="band-a fixed inset-x-0 bottom-0 z-40 flex border-t border-rule pb-[env(safe-area-inset-bottom)] lg:hidden">
        {SECTIONS.map(({ id, label, Icon }) => {
          const isActive = active === id;
          return (
            <a
              key={id}
              href={`#${id}`}
              aria-current={isActive ? "true" : undefined}
              className={`flex flex-1 flex-col items-center gap-1 px-1 py-2.5 text-[10px] font-medium transition-colors ${
                isActive ? "text-signal" : "text-muted"
              }`}
            >
              <Icon className="w-[18px]" />
              {label}
            </a>
          );
        })}
      </nav>
    </>
  );
}
