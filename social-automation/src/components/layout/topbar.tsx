import { Bell, Bolt, CloudUpload } from 'lucide-react';
import Image from 'next/image';

export function Topbar() {
  return (
    <header className="flex items-center justify-between gap-4 border-b border-white/5 bg-slate-950/60 px-6 py-4 backdrop-blur">
      <div>
        <p className="text-xs uppercase tracking-[0.35em] text-slate-400">
          Creator Command Center
        </p>
        <h2 className="mt-2 text-2xl font-semibold text-white">
          Social Media Automation HQ
        </h2>
      </div>

      <div className="flex items-center gap-3">
        <button
          type="button"
          className="flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-slate-100 transition hover:border-cyan-400/50 hover:text-white"
        >
          <Bolt className="h-4 w-4 text-cyan-300" />
          Trigger Agents
        </button>
        <button
          type="button"
          className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/5 text-slate-200 transition hover:border-cyan-400/40 hover:text-white"
        >
          <CloudUpload className="h-5 w-5" />
        </button>
        <button
          type="button"
          className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/5 text-slate-200 transition hover:border-cyan-400/40 hover:text-white"
        >
          <Bell className="h-5 w-5" />
        </button>
        <Image
          src="https://avatars.dicebear.com/api/avataaars/youtube-automation.svg"
          alt="Automation Operator"
          width={40}
          height={40}
          className="rounded-full border border-white/10"
        />
      </div>
    </header>
  );
}
