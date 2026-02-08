import { addIdea, advanceIdea, spinUpVideo } from "@/app/actions";
import { readState, Idea } from "@/lib/data";
import { BrainCircuit, CheckCircle2, ListPlus } from "lucide-react";

const statusColors: Record<Idea["status"], string> = {
  new: "bg-cyan-500/20 text-cyan-200 border-cyan-400/40",
  "in-research": "bg-blue-500/20 text-blue-200 border-blue-400/40",
  approved: "bg-emerald-500/20 text-emerald-200 border-emerald-400/40",
  "in-production": "bg-purple-500/20 text-purple-200 border-purple-400/40",
  published: "bg-orange-500/20 text-orange-200 border-orange-400/40",
};

export default async function IdeasLabPage() {
  const state = await readState();
  const ideas = state.ideas;

  return (
    <div className="flex flex-col gap-8">
      <section className="rounded-3xl border border-white/5 bg-slate-950/70 p-6 shadow-xl shadow-blue-500/10">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-xs uppercase tracking-[0.35em] text-slate-400">
              Ideas Lab
            </p>
            <h2 className="mt-3 text-2xl font-semibold text-white">
              Generate, score, and launch Hindi-first video concepts
            </h2>
            <p className="mt-2 max-w-3xl text-sm text-slate-300">
              हर concept agentic research aur डेटा insights ke basis par score hota
              hai. एक क्लिक में script aur production pipeline ready kiye jate hain.
            </p>
          </div>
          <div className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-slate-200">
            <p className="text-xs uppercase tracking-[0.3em] text-cyan-300">
              Upload Cadence
            </p>
            <p>
              {state.channel.goals.uploadCadencePerWeek} videos / week ·{" "}
              {state.channel.language}
            </p>
          </div>
        </div>
      </section>

      <section className="rounded-3xl border border-white/5 bg-slate-950/70 p-6 shadow-lg shadow-cyan-500/10">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex items-center gap-3 text-cyan-200">
            <BrainCircuit className="h-6 w-6" />
            <div>
              <h3 className="text-lg font-semibold text-white">
                Add fresh idea to automation queue
              </h3>
              <p className="text-sm text-slate-400">
                Agents auto-score impact, language resonance, aur monetization fit.
              </p>
            </div>
          </div>
        </div>

        <form action={addIdea} className="mt-6 grid gap-4 lg:grid-cols-4">
          <label className="lg:col-span-2">
            <span className="text-xs uppercase tracking-[0.35em] text-slate-400">
              Title (Hindi/English mix ok)
            </span>
            <input
              type="text"
              name="title"
              required
              placeholder={'Example: "YouTube Automation Ka Full Stack Setup"'}
              className="mt-2 w-full rounded-xl border border-white/10 bg-white/5 px-4 py-2.5 text-sm text-white outline-none transition focus:border-cyan-300/60 focus:ring-2 focus:ring-cyan-400/30"
            />
          </label>

          <label className="lg:col-span-2">
            <span className="text-xs uppercase tracking-[0.35em] text-slate-400">
              Keywords (comma separated)
            </span>
            <input
              type="text"
              name="keywords"
              placeholder="automation, hindi voiceover, shorts growth"
              className="mt-2 w-full rounded-xl border border-white/10 bg-white/5 px-4 py-2.5 text-sm text-white outline-none transition focus:border-cyan-300/60 focus:ring-2 focus:ring-cyan-400/30"
            />
          </label>

          <label className="lg:col-span-4">
            <span className="text-xs uppercase tracking-[0.35em] text-slate-400">
              Strategy Outline
            </span>
            <textarea
              name="description"
              rows={3}
              placeholder="Automation process, expected outcome, viewer hook..."
              className="mt-2 w-full rounded-xl border border-white/10 bg-white/5 px-4 py-2.5 text-sm text-white outline-none transition focus:border-cyan-300/60 focus:ring-2 focus:ring-cyan-400/30"
            />
          </label>

          <button
            type="submit"
            className="lg:col-span-4 flex items-center justify-center gap-2 rounded-xl border border-cyan-400/40 bg-cyan-400/10 px-4 py-2.5 text-sm font-medium text-cyan-100 transition hover:border-cyan-200 hover:bg-cyan-400/20 hover:text-white"
          >
            <ListPlus className="h-4 w-4" />
            Queue Idea For Agents
          </button>
        </form>
      </section>

      <section className="grid gap-4 lg:grid-cols-2">
        {ideas.map((idea) => (
          <article
            key={idea.id}
            className="flex flex-col gap-5 rounded-3xl border border-white/5 bg-slate-950/70 p-6 shadow-lg shadow-blue-500/10"
          >
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div className="space-y-2">
                <p className="text-xs uppercase tracking-[0.35em] text-slate-500">
                  Idea Blueprint
                </p>
                <h4 className="text-xl font-semibold text-white">{idea.title}</h4>
              </div>
              <span
                className={`rounded-full border px-3 py-1 text-xs uppercase tracking-[0.35em] ${statusColors[idea.status]}`}
              >
                {idea.status}
              </span>
            </div>

            <p className="text-sm text-slate-300">{idea.description}</p>

            <div className="flex flex-wrap items-center gap-2">
              {idea.keywords.map((keyword) => (
                <span
                  key={keyword}
                  className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-slate-300"
                >
                  #{keyword}
                </span>
              ))}
            </div>

            <div className="flex items-center justify-between rounded-2xl border border-white/5 bg-white/5 px-4 py-3 text-sm text-slate-200">
              <span>
                Value score{" "}
                <span className="font-semibold text-cyan-200">{idea.valueScore}</span>
              </span>
              <span className="text-xs uppercase tracking-[0.3em] text-slate-500">
                Created ·{" "}
                {new Date(idea.createdAt).toLocaleDateString("en-IN", {
                  day: "numeric",
                  month: "short",
                })}
              </span>
            </div>

            <div className="flex flex-wrap gap-3">
              <form action={advanceIdea}>
                <input type="hidden" name="ideaId" value={idea.id} />
                <button
                  type="submit"
                  className="flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs uppercase tracking-[0.3em] text-slate-200 transition hover:border-cyan-300 hover:text-white"
                >
                  Advance Stage
                </button>
              </form>
              <form action={spinUpVideo}>
                <input type="hidden" name="ideaId" value={idea.id} />
                <button
                  type="submit"
                  className="flex items-center gap-2 rounded-full border border-cyan-400/40 bg-cyan-400/15 px-4 py-2 text-xs uppercase tracking-[0.3em] text-cyan-100 transition hover:border-cyan-200 hover:bg-cyan-400/25 hover:text-white"
                >
                  <CheckCircle2 className="h-4 w-4" />
                  Generate Script & Schedule
                </button>
              </form>
            </div>
          </article>
        ))}
      </section>
    </div>
  );
}
