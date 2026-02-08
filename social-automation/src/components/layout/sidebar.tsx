'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  BrainCircuit,
  CalendarCheck,
  Film,
  Gauge,
  Library,
  Settings,
} from 'lucide-react';
import clsx from 'clsx';

const navItems = [
  { href: '/', label: 'Command Center', icon: Gauge },
  { href: '/ideas', label: 'Ideas Lab', icon: BrainCircuit },
  { href: '/production', label: 'Production', icon: Film },
  { href: '/automation', label: 'Automation', icon: CalendarCheck },
  { href: '/library', label: 'Asset Library', icon: Library },
  { href: '/settings', label: 'Channel Ops', icon: Settings },
];

export function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="hidden w-64 flex-shrink-0 border-r border-white/5 bg-slate-950/80 backdrop-blur lg:flex">
      <div className="flex h-full w-full flex-col gap-6 p-6">
        <div>
          <p className="text-xs uppercase tracking-[0.35em] text-slate-400">
            Creator OS
          </p>
          <h1 className="mt-2 text-xl font-semibold text-white">
            Agentic Automation
          </h1>
        </div>

        <nav className="flex flex-1 flex-col gap-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            const selected = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={clsx(
                  'group flex items-center gap-3 rounded-lg px-3 py-2 text-sm transition-colors',
                  selected
                    ? 'bg-white/10 text-white'
                    : 'text-slate-300 hover:bg-white/5 hover:text-white',
                )}
              >
                <Icon className="h-4 w-4 shrink-0 text-slate-400 group-hover:text-cyan-400" />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>

        <div className="rounded-xl border border-white/5 bg-gradient-to-br from-white/5 to-white/0 p-4">
          <p className="text-xs font-semibold uppercase tracking-wide text-cyan-300">
            Next Upload
          </p>
          <p className="mt-1 text-sm text-slate-300">
            Hindi Automation Deep Dive
          </p>
          <p className="mt-2 text-xs text-slate-500">ETA • 12 June • 6:30pm</p>
        </div>
      </div>
    </aside>
  );
}
