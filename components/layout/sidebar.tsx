"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const navigation = [
  { href: "/", label: "Dashboard" },
  { href: "/meetings", label: "Meetings" },
  { href: "/automation", label: "Automation" },
];

export function Sidebar() {
  const pathname = usePathname();

  return (
    <>
      <div className="panel flex items-center justify-between px-5 py-4 lg:hidden">
        <div>
          <p className="eyebrow">MeetingFlow</p>
          <p className="mt-1 text-lg font-semibold text-slate-950">Automation demo</p>
        </div>
        <nav className="flex flex-wrap justify-end gap-2">
          {navigation.map((item) => {
            const active =
              item.href === "/" ? pathname === item.href : pathname.startsWith(item.href);

            return (
              <Link
                key={item.href}
                href={item.href}
                className={`rounded-full px-4 py-2 text-sm font-medium transition ${
                  active
                    ? "bg-slate-950 text-white"
                    : "border border-slate-200 bg-white text-slate-700"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>
      </div>

      <aside className="sticky top-4 hidden h-[calc(100vh-2rem)] w-72 shrink-0 overflow-hidden rounded-[2rem] bg-slate-950 px-6 py-7 text-white shadow-panel lg:flex lg:flex-col">
        <div>
          <p className="eyebrow !text-slate-400">MeetingFlow</p>
          <h1 className="mt-3 text-2xl font-semibold leading-tight">
            AI follow-up automation demo
          </h1>
          <p className="mt-3 text-sm leading-7 text-slate-300">
            A client-ready prototype inspired by Fireflies-style meeting capture workflows.
          </p>
        </div>

        <nav className="mt-10 space-y-2">
          {navigation.map((item) => {
            const active =
              item.href === "/" ? pathname === item.href : pathname.startsWith(item.href);

            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center rounded-2xl px-4 py-3 text-sm font-medium transition ${
                  active
                    ? "bg-white text-slate-950"
                    : "text-slate-300 hover:bg-white/10 hover:text-white"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="mt-auto rounded-3xl border border-white/10 bg-white/5 p-5">
          <p className="text-sm font-semibold">Automation uptime</p>
          <p className="mt-2 text-4xl font-semibold">98.4%</p>
          <p className="mt-3 text-sm leading-6 text-slate-300">
            Mock workflow health across recording, summarization, task routing, and archive
            steps.
          </p>
        </div>
      </aside>
    </>
  );
}
