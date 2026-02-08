import { readState } from "@/lib/data";
import { markAssetReady, rescheduleVideo } from "@/app/actions";
import { format } from "date-fns";
import { CalendarClock, Clapperboard, Waves } from "lucide-react";

function isoToLocalInput(value: string) {
  const date = new Date(value);
  const tzOffset = date.getTimezoneOffset() * 60000;
  return new Date(date.getTime() - tzOffset).toISOString().slice(0, 16);
}

export default async function ProductionPage() {
  const state = await readState();
  const videos = state.videos;

  return (
    <div className="flex flex-col gap-8">
      <section className="rounded-3xl border border-white/5 bg-slate-950/70 p-6 shadow-xl shadow-blue-500/10">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-xs uppercase tracking-[0.35em] text-slate-400">
              Production War-Room
            </p>
            <h2 className="mt-3 text-2xl font-semibold text-white">
              Automate script to upload in one command chain
            </h2>
            <p className="mt-2 max-w-3xl text-sm text-slate-300">
              Shot plan, voiceover, captions aur metadata sab agentic pipelines ke
              through sync hote hain. Assets ready hone par final render auto-upload hoga.
            </p>
          </div>
          <div className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-slate-200">
            <p className="text-xs uppercase tracking-[0.3em] text-cyan-300">
              Automation Mode
            </p>
            <p>Render bot: {videos.length ? videos[0].production.owner : "Automation"}</p>
          </div>
        </div>
      </section>

      {videos.map((video) => (
        <article
          key={video.id}
          className="rounded-3xl border border-white/5 bg-slate-950/70 p-6 shadow-lg shadow-cyan-500/15"
        >
          <header className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="text-xs uppercase tracking-[0.35em] text-slate-500">
                Production Package
              </p>
              <h3 className="mt-2 text-xl font-semibold text-white">
                {video.slug.replace(/-/g, " ")}
              </h3>
            </div>
            <span className="rounded-full border border-white/20 bg-white/10 px-3 py-1 text-xs uppercase tracking-[0.3em] text-slate-300">
              {video.production.status}
            </span>
          </header>

          <div className="mt-6 grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
            <section className="space-y-4">
              <div className="rounded-2xl border border-white/5 bg-white/5 p-5">
                <h4 className="text-sm font-semibold text-white">
                  Script Overview
                </h4>
                <p className="mt-3 text-sm text-slate-200">{video.script.hook}</p>

                <div className="mt-4 space-y-4">
                  {video.script.sections.map((section) => (
                    <div key={section.title}>
                      <p className="text-xs uppercase tracking-[0.3em] text-cyan-300">
                        {section.title}
                      </p>
                      <ul className="mt-2 space-y-1 text-sm text-slate-300">
                        {section.bullets.map((bullet) => (
                          <li key={bullet} className="flex items-start gap-2">
                            <span className="mt-1 h-1.5 w-1.5 rounded-full bg-cyan-400" />
                            <span>{bullet}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>

              <div className="rounded-2xl border border-white/5 bg-white/5 p-5">
                <div className="flex items-center gap-3 text-cyan-200">
                  <Clapperboard className="h-5 w-5" />
                  <p className="text-xs uppercase tracking-[0.3em]">Shot Plan</p>
                </div>
                <ul className="mt-4 space-y-3 text-sm text-slate-200">
                  {video.production.shotPlan.map((shot) => (
                    <li
                      key={shot.label}
                      className="flex items-center justify-between rounded-xl border border-white/5 bg-slate-900/60 px-4 py-3"
                    >
                      <div>
                        <p className="font-medium text-white">{shot.label}</p>
                        <p className="text-xs text-slate-400">{shot.asset}</p>
                      </div>
                      <span className="text-xs uppercase tracking-[0.2em] text-cyan-300">
                        {shot.duration}s
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </section>

            <aside className="space-y-5">
              <div className="rounded-2xl border border-white/5 bg-gradient-to-br from-slate-900/80 to-slate-950/90 p-5">
                <div className="flex items-center gap-3 text-cyan-200">
                  <Waves className="h-5 w-5" />
                  <p className="text-xs uppercase tracking-[0.3em]">Assets</p>
                </div>
                <div className="mt-4 space-y-3 text-sm text-slate-200">
                  {(
                    [
                      ["voiceover", "Voiceover"],
                      ["broll", "B-roll"],
                      ["caption", "Captions"],
                    ] as const
                  ).map(([key, label]) => (
                    <form
                      key={key}
                      action={markAssetReady}
                      className="flex items-center justify-between rounded-xl border border-white/5 bg-white/5 px-4 py-2.5"
                    >
                      <input type="hidden" name="videoId" value={video.id} />
                      <input type="hidden" name="asset" value={key} />
                      <div>
                        <p className="font-medium text-white">{label}</p>
                        <p className="text-xs text-slate-400">
                          Status: {video.production.assetStatus[key]}
                        </p>
                      </div>
                      <button
                        type="submit"
                        className="rounded-full border border-emerald-400/40 bg-emerald-400/10 px-3 py-1 text-xs uppercase tracking-[0.3em] text-emerald-200 transition hover:border-emerald-200 hover:text-white"
                      >
                        Mark Ready
                      </button>
                    </form>
                  ))}
                </div>
              </div>

              <div className="rounded-2xl border border-white/5 bg-white/5 p-5">
                <div className="flex items-center gap-3 text-cyan-200">
                  <CalendarClock className="h-5 w-5" />
                  <p className="text-xs uppercase tracking-[0.3em]">Distribution</p>
                </div>
                <p className="mt-4 text-sm text-slate-300">
                  Publish window:{" "}
                  <span className="font-semibold text-white">
                    {format(new Date(video.distribution.publishDate), "EEE, MMM d HH:mm")}
                  </span>
                </p>

                <form action={rescheduleVideo} className="mt-4 space-y-3 text-sm">
                  <input type="hidden" name="videoId" value={video.id} />
                  <label className="flex flex-col gap-1 text-xs uppercase tracking-[0.3em] text-slate-400">
                    Publish At
                    <input
                      type="datetime-local"
                      name="publishDate"
                      defaultValue={isoToLocalInput(video.distribution.publishDate)}
                      className="rounded-xl border border-white/10 bg-slate-900/60 px-3 py-2 text-sm text-white outline-none focus:border-cyan-300/60 focus:ring-2 focus:ring-cyan-400/30"
                    />
                  </label>
                  <label className="flex flex-col gap-1 text-xs uppercase tracking-[0.3em] text-slate-400">
                    Visibility
                    <select
                      name="visibility"
                      defaultValue={
                        video.distribution.platforms.find(
                          (platform) => platform.name.toLowerCase() === "youtube",
                        )?.visibility ?? "public"
                      }
                      className="rounded-xl border border-white/10 bg-slate-900/60 px-3 py-2 text-sm text-white outline-none focus:border-cyan-300/60 focus:ring-2 focus:ring-cyan-400/30"
                    >
                      <option value="public">Public</option>
                      <option value="unlisted">Unlisted</option>
                      <option value="private">Private</option>
                    </select>
                  </label>
                  <button
                    type="submit"
                    className="w-full rounded-xl border border-cyan-400/40 bg-cyan-400/15 px-4 py-2 text-xs uppercase tracking-[0.3em] text-cyan-100 transition hover:border-cyan-200 hover:bg-cyan-400/25 hover:text-white"
                  >
                    Update Schedule
                  </button>
                </form>
              </div>
            </aside>
          </div>
        </article>
      ))}
    </div>
  );
}
