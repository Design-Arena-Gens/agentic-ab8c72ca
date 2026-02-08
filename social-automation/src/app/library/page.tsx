import { readState } from "@/lib/data";
import { format } from "date-fns";
import {
  AudioLines,
  FileText,
  FolderOpen,
  Image as ImageIcon,
  Layers,
} from "lucide-react";

export default async function AssetLibraryPage() {
  const state = await readState();
  const assets = state.videos.flatMap((video) => {
    const baseLabel = video.slug.replace(/-/g, " ");
    return [
      {
        id: `${video.id}-script`,
        type: "Script",
        icon: FileText,
        status: "approved",
        owner: "Script Agent",
        updatedAt: video.script.sections.length
          ? video.script.sections[0].title
          : "Script ready",
        meta: `${video.script.sections.length} sections`,
        time: video.distribution.publishDate,
      },
      {
        id: `${video.id}-voiceover`,
        type: "Voiceover",
        icon: AudioLines,
        status: video.production.assetStatus.voiceover,
        owner: "Hindi Voice Agent",
        updatedAt: video.production.assetStatus.voiceover,
        meta: "Cloned founder voice - Hinglish",
        time: video.distribution.publishDate,
      },
      {
        id: `${video.id}-broll`,
        type: "B-roll",
        icon: ImageIcon,
        status: video.production.assetStatus.broll,
        owner: "B-roll Generator",
        updatedAt: video.production.assetStatus.broll,
        meta: `${video.production.shotPlan.length} planned clips`,
        time: video.distribution.publishDate,
      },
    ].map((item) => ({
      ...item,
      video: baseLabel,
    }));
  });

  return (
    <div className="flex flex-col gap-8">
      <section className="rounded-3xl border border-white/5 bg-slate-950/70 p-6 shadow-xl shadow-blue-500/15">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-xs uppercase tracking-[0.35em] text-slate-400">
              Asset Vault
            </p>
            <h2 className="mt-3 text-2xl font-semibold text-white">
              Every automation artifact in one synced library
            </h2>
            <p className="mt-2 max-w-3xl text-sm text-slate-300">
              Scripts, voiceovers, b-roll aur metadata har video ke liye automatically
              organise hote hain. Sab kuch restoration friendly format me store hota hai.
            </p>
          </div>
          <div className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-slate-200">
            <p className="text-xs uppercase tracking-[0.3em] text-cyan-300">
              Total Assets
            </p>
            <p>{assets.length} managed by agent network</p>
          </div>
        </div>
      </section>

      <section className="rounded-3xl border border-white/5 bg-slate-950/70 p-6 shadow-lg shadow-cyan-500/15">
        <div className="flex items-center gap-3 text-cyan-200">
          <FolderOpen className="h-5 w-5" />
          <h3 className="text-lg font-semibold text-white">Recently generated assets</h3>
        </div>

        <div className="mt-4 grid gap-4 lg:grid-cols-3">
          {assets.map((asset) => {
            const Icon = asset.icon;
            return (
              <article
                key={asset.id}
                className="rounded-2xl border border-white/5 bg-white/5 p-4 text-sm text-slate-200"
              >
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <span className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-slate-900/60">
                      <Icon className="h-5 w-5 text-cyan-200" />
                    </span>
                    <div>
                      <p className="text-sm font-semibold text-white">{asset.type}</p>
                      <p className="text-xs uppercase tracking-[0.3em] text-slate-400">
                        {asset.video}
                      </p>
                    </div>
                  </div>
                  <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs uppercase tracking-[0.3em] text-cyan-200">
                    {asset.status}
                  </span>
                </div>
                <p className="mt-4 text-xs text-slate-400">{asset.meta}</p>
                <p className="mt-2 text-xs text-slate-500">
                  Owner: {asset.owner} · {format(new Date(asset.time), "MMM d, HH:mm")}
                </p>
              </article>
            );
          })}
        </div>
      </section>

      <section className="rounded-3xl border border-white/5 bg-slate-950/70 p-6 shadow-lg shadow-purple-500/15">
        <div className="flex items-center gap-3 text-cyan-200">
          <Layers className="h-5 w-5" />
          <h3 className="text-lg font-semibold text-white">Clip breakdown</h3>
        </div>
        <div className="mt-4 space-y-3 text-sm text-slate-300">
          {state.videos.map((video) => (
            <div
              key={`${video.id}-timeline`}
              className="rounded-2xl border border-white/5 bg-white/5 p-4"
            >
              <p className="text-sm font-semibold text-white">
                {video.slug.replace(/-/g, " ")}
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                {video.production.shotPlan.map((shot) => (
                  <span
                    key={shot.label}
                    className="rounded-full border border-white/10 bg-slate-900/60 px-3 py-1 text-xs text-slate-200"
                  >
                    {shot.label} · {shot.duration}s
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
