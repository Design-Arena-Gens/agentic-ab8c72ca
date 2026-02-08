import { readState } from "@/lib/data";
import { updateChannelProfile } from "@/app/actions";
import { MonitorPlay, Target, Users } from "lucide-react";

export default async function SettingsPage() {
  const state = await readState();
  const { channel } = state;

  return (
    <div className="flex flex-col gap-8">
      <section className="rounded-3xl border border-white/5 bg-slate-950/70 p-6 shadow-xl shadow-blue-500/15">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-xs uppercase tracking-[0.35em] text-slate-400">
              Channel Operations
            </p>
            <h2 className="mt-3 text-2xl font-semibold text-white">
              High-level guardrails for the entire automation stack
            </h2>
            <p className="mt-2 max-w-3xl text-sm text-slate-300">
              यहाँ se brand voice, category focus aur audience positioning define hota
              hai. Ye data agents ko guidance deta hai jab bhi script ya creative generate hota hai.
            </p>
          </div>
          <div className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-slate-200">
            <p className="text-xs uppercase tracking-[0.3em] text-cyan-300">
              Voice & Tone
            </p>
            <p>{channel.branding.tone}</p>
          </div>
        </div>
      </section>

      <section className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
        <form
          action={updateChannelProfile}
          className="rounded-3xl border border-white/5 bg-slate-950/70 p-6 shadow-lg shadow-cyan-500/15"
        >
          <div className="flex items-center gap-3 text-cyan-200">
            <Target className="h-6 w-6" />
            <div>
              <h3 className="text-lg font-semibold text-white">Brand Blueprint</h3>
              <p className="text-sm text-slate-400">
                Update karta hi agents ko instantly naye prompts mil jate hain.
              </p>
            </div>
          </div>

          <div className="mt-6 space-y-4">
            <label className="flex flex-col gap-2 text-xs uppercase tracking-[0.3em] text-slate-400">
              Tagline
              <input
                type="text"
                name="tagline"
                defaultValue={channel.tagline}
                className="rounded-xl border border-white/10 bg-slate-900/60 px-3 py-2 text-sm text-white outline-none focus:border-cyan-300/60 focus:ring-2 focus:ring-cyan-400/30"
              />
            </label>
            <label className="flex flex-col gap-2 text-xs uppercase tracking-[0.3em] text-slate-400">
              Target Audience
              <input
                type="text"
                name="targetAudience"
                defaultValue={channel.targetAudience}
                className="rounded-xl border border-white/10 bg-slate-900/60 px-3 py-2 text-sm text-white outline-none focus:border-cyan-300/60 focus:ring-2 focus:ring-cyan-400/30"
              />
            </label>
            <label className="flex flex-col gap-2 text-xs uppercase tracking-[0.3em] text-slate-400">
              Category
              <input
                type="text"
                name="category"
                defaultValue={channel.category}
                className="rounded-xl border border-white/10 bg-slate-900/60 px-3 py-2 text-sm text-white outline-none focus:border-cyan-300/60 focus:ring-2 focus:ring-cyan-400/30"
              />
            </label>
          </div>

          <div className="mt-6 grid gap-4 lg:grid-cols-3">
            <label className="flex flex-col gap-2 text-xs uppercase tracking-[0.3em] text-slate-400">
              Subscriber Target
              <input
                type="number"
                name="subscriberTarget"
                defaultValue={channel.goals.subscriberTarget}
                className="rounded-xl border border-white/10 bg-slate-900/60 px-3 py-2 text-sm text-white outline-none focus:border-cyan-300/60 focus:ring-2 focus:ring-cyan-400/30"
              />
            </label>
            <label className="flex flex-col gap-2 text-xs uppercase tracking-[0.3em] text-slate-400">
              Monthly Revenue Target
              <input
                type="number"
                name="monthlyRevenueTarget"
                defaultValue={channel.goals.monthlyRevenueTarget}
                className="rounded-xl border border-white/10 bg-slate-900/60 px-3 py-2 text-sm text-white outline-none focus:border-cyan-300/60 focus:ring-2 focus:ring-cyan-400/30"
              />
            </label>
            <label className="flex flex-col gap-2 text-xs uppercase tracking-[0.3em] text-slate-400">
              Upload Cadence / week
              <input
                type="number"
                name="uploadCadencePerWeek"
                defaultValue={channel.goals.uploadCadencePerWeek}
                className="rounded-xl border border-white/10 bg-slate-900/60 px-3 py-2 text-sm text-white outline-none focus:border-cyan-300/60 focus:ring-2 focus:ring-cyan-400/30"
              />
            </label>
          </div>

          <button
            type="submit"
            className="mt-6 flex items-center justify-center gap-2 rounded-xl border border-cyan-400/40 bg-cyan-400/15 px-4 py-2 text-sm uppercase tracking-[0.3em] text-cyan-100 transition hover:border-cyan-200 hover:bg-cyan-400/25 hover:text-white"
          >
            <Users className="h-4 w-4" />
            Save Profile
          </button>
        </form>

        <aside className="space-y-5">
          <div className="rounded-3xl border border-white/5 bg-slate-950/70 p-6 shadow-lg shadow-blue-500/15">
            <div className="flex items-center gap-3 text-cyan-200">
              <MonitorPlay className="h-5 w-5" />
              <p className="text-xs uppercase tracking-[0.3em]">Channel Snapshot</p>
            </div>
            <ul className="mt-4 space-y-3 text-sm text-slate-200">
              <li className="flex items-center justify-between rounded-xl border border-white/5 bg-white/5 px-4 py-2">
                <span>Language</span>
                <span className="text-cyan-200">{channel.language}</span>
              </li>
              <li className="flex items-center justify-between rounded-xl border border-white/5 bg-white/5 px-4 py-2">
                <span>Primary Color</span>
                <span className="flex items-center gap-2 text-cyan-200">
                  {channel.branding.primaryColor}
                  <span
                    className="h-4 w-4 rounded-full"
                    style={{ backgroundColor: channel.branding.primaryColor }}
                  />
                </span>
              </li>
              <li className="flex items-center justify-between rounded-xl border border-white/5 bg-white/5 px-4 py-2">
                <span>Secondary Color</span>
                <span className="flex items-center gap-2 text-cyan-200">
                  {channel.branding.secondaryColor}
                  <span
                    className="h-4 w-4 rounded-full"
                    style={{ backgroundColor: channel.branding.secondaryColor }}
                  />
                </span>
              </li>
            </ul>
          </div>

          <div className="rounded-3xl border border-white/5 bg-gradient-to-br from-slate-900/80 to-slate-950/90 p-6 shadow-lg shadow-purple-500/15">
            <p className="text-xs uppercase tracking-[0.3em] text-cyan-200">
              Agent Notes
            </p>
            <p className="mt-3 text-sm text-slate-300">
              Script agent emphasises Hindi hooks with Hinglish call-to-actions. Growth agent
              focusing on automation audiences between tier-1 aur tier-2 creators.
            </p>
          </div>
        </aside>
      </section>
    </div>
  );
}
