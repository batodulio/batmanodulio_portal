import { BatIcon } from "./BatIcon";
import { Skyline } from "./Skyline";
import { profile } from "../data/profile";

export function Footer() {
  return (
    <footer className="band-a relative overflow-hidden">
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 text-fg opacity-60" aria-hidden>
        <Skyline className="h-full w-full" />
      </div>
      <div className="relative mx-auto flex w-full max-w-4xl flex-col items-start gap-2 px-5 py-6 sm:flex-row sm:items-center sm:justify-between sm:px-10">
        <p className="flex items-center gap-2.5 text-[13px] text-muted">
          <BatIcon className="w-5 text-signal" />© {new Date().getFullYear()} {profile.name} · {profile.location}
        </p>
        <a
          href={profile.linkedin}
          target="_blank"
          rel="noreferrer"
          className="text-[13px] font-medium text-signal transition-opacity hover:opacity-75"
        >
          LinkedIn ↗
        </a>
      </div>
    </footer>
  );
}
