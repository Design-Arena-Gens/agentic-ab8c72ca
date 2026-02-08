import Link from "next/link";
import { readState } from "@/lib/data";
import { format, formatDistanceToNow } from "date-fns";
import {
  BarChart3,
  BrainCircuit,
  CheckCircle2,
  Film,
  Rocket,
} from "lucide-react";
import { toggleChecklist } from "./actions";

function formatNumber(value: number) {
  return new Intl.NumberFormat("en-IN", {
    notation: "compact",
    maximumFractionDigits: 1,
  }).format(value);
}

export default async function DashboardPage() {
  const state = await readState();
  const { channel, videos, ideas, automation } = state;

  const latestVideo = videos[0];
  const uploadEvents = automation.contentCalendar.upcomingEvents
    .filter((event) => ["upload", "livestream"].includes(event.type.toLowerCase()))
    .slice(0, 4);

  const pipelineStats = {
    ideation: ideas.filter((idea) => idea.status === "new" || idea.status === "in-research")
      .length,
    approved: ideas.filter((idea) => idea.status === "approved").length,
    production: videos.filter((video) => video.production.status !== "complete").length,
    scheduled: videos.filter((video) => video.distribution.status === "scheduled").length,
  };

  return (
    <div className="flex flex-col gap-8">
      <section className="grid gap-4 md:grid-cols-4">
        <div className="rounded-2xl border border-white/5 bg-white/5 p-5 shadow-lg shadow-cyan-500/10">
          <p className="text-xs uppercase tracking-[0.35em] text-slate-400">
            Subscribers
          </p>
          <p className="mt-3 text-3xl font-semibold text-white">
            {formatNumber(channel.metrics.subscribers)}
          </p>
          <p className="mt-2 text-xs text-cyan-300">
            लक्ष्य: {formatNumber(channel.goals.subscriberTarget)}
          </p>
        </div>
        <div className="rounded-2xl border border-white/5 bg-white/5 p-5 shadow-lg shadow-cyan-500/10">
          <p className="text-xs uppercase tracking-[0.35em] text-slate-400">
            Watch Hours
          </p>
          <p className="mt-3 text-3xl font-semibold text-white">
            {formatNumber(channel.metrics.watchHours)}
          </p>
          <p className="mt-2 text-xs text-slate-400">
            {channel.metrics.engagementRate * 100}% engagement
          </p>
        </div>
        <div className="rounded-2xl border border-white/5 bg-gradient-to-br from-cyan-500/30 to-purple-500/20 p-5 shadow-lg shadow-purple-500/10">
          <p className="text-xs uppercase tracking-[0.35em] text-slate-100">
            Monthly Revenue
          </p>
          <p className="mt-3 text-3xl font-semibold text-white">
            ₹{formatNumber(channel.metrics.monthlyRevenue)}
          </p>
          <p className="mt-2 text-xs text-slate-200">
            Target ₹{formatNumber(channel.goals.monthlyRevenueTarget)}
          </p>
        </div>
        <div className="rounded-2xl border border-white/5 bg-white/5 p-5 shadow-lg shadow-cyan-500/10">
          <p className="text-xs uppercase tracking-[0.35em] text-slate-400">
            Retention
          </p>
          <p className="mt-3 text-3xl font-semibold text-white">
            {(channel.metrics.retentionRate * 100).toFixed(1)}%
          </p>
          <p className="mt-2 text-xs text-slate-400">
            Hindi automation content performing
          </p>
        </div>
      </section>

      <section className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
        <div className="rounded-3xl border border-white/5 bg-slate-950/70 p-6 shadow-xl shadow-blue-500/10">
          <div className="flex items-center justify-between gap-4">
            <div>
              <p className="text-xs uppercase tracking-[0.35em] text-slate-400">
                Content Pipeline
              </p>
              <h3 className="mt-2 text-xl font-semibold text-white">
                Fully agentic Hindi YouTube workflow
              </h3>
            </div>
            <Link
              href="/ideas"
              className="rounded-full border border-cyan-400/40 px-4 py-1.5 text-xs uppercase tracking-[0.3em] text-cyan-200 transition hover:border-cyan-200 hover:text-white"
            >
              View
            </Link>
          </div>

          <div className="mt-6 grid gap-4 md:grid-cols-4">
            {[
              {
                icon: BrainCircuit,
                label: "Ideation",
                value: pipelineStats.ideation,
                tone: "from-cyan-500/20 to-cyan-500/0",
              },
              {
                icon: CheckCircle2,
                label: "Greenlit",
                value: pipelineStats.approved,
                tone: "from-emerald-500/20 to-teal-500/0",
              },
              {
                icon: Film,
                label: "Production",
                value: pipelineStats.production,
                tone: "from-purple-500/20 to-indigo-500/0",
              },
              {
                icon: Rocket,
                label: "Scheduled",
                value: pipelineStats.scheduled,
                tone: "from-orange-500/20 to-rose-500/0",
              },
            ].map((item) => (
              <div
                key={item.label}
                className={`rounded-2xl border border-white/5 bg-gradient-to-b ${item.tone} p-4`}
              >
                <item.icon className="h-5 w-5 text-cyan-300" />
                <p className="mt-3 text-3xl font-semibold text-white">
                  {item.value}
                </p>
                <p className="text-xs uppercase tracking-[0.3em] text-slate-400">
                  {item.label}
                </p>
              </div>
            ))}
          </div>

          {latestVideo && (
            <div className="mt-8 grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
              <div className="rounded-2xl border border-white/5 bg-white/5 p-5">
                <p className="text-xs uppercase tracking-[0.35em] text-slate-400">
                  Featured Script
                </p>
                <h4 className="mt-2 text-lg font-semibold text-white">
                  {latestVideo.script.hook}
                </h4>
                <div className="mt-4 space-y-4 text-sm text-slate-300">
                  {latestVideo.script.sections.map((section) => (
                    <div key={section.title}>
                      <p className="text-xs uppercase tracking-[0.35em] text-cyan-300">
                        {section.title}
                      </p>
                      <ul className="mt-2 space-y-1 text-slate-300">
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

              <div className="rounded-2xl border border-white/5 bg-slate-900/70 p-5 backdrop-blur">
                <p className="text-xs uppercase tracking-[0.35em] text-slate-400">
                  Launch Checklist
                </p>
                <p className="mt-2 text-sm text-slate-300">
                  Publish window •{" "}
                  {format(new Date(latestVideo.distribution.publishDate), "MMM d HH:mm")}
                </p>
                <div className="mt-4 space-y-3">
                  {latestVideo.distribution.checklist.map((item, index) => (
                    <form
                      key={item.label}
                      action={toggleChecklist}
                      className="flex items-center justify-between gap-3 rounded-xl border border-white/5 bg-white/5 px-4 py-3"
                    >
                      <input type="hidden" name="videoId" value={latestVideo.id} />
                      <input type="hidden" name="index" value={index} />
                      <p className="text-sm text-slate-200">{item.label}</p>
                      <button
                        type="submit"
                        className={`flex h-8 w-8 items-center justify-center rounded-full border ${
                          item.completed
                            ? "border-emerald-400/60 bg-emerald-500/30 text-emerald-200"
                            : "border-white/10 bg-white/5 text-slate-200"
                        } transition`}
                        aria-label={item.completed ? "Mark incomplete" : "Mark complete"}
                      >
                        <CheckCircle2 className="h-4 w-4" />
                      </button>
                    </form>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>

        <div className="flex flex-col gap-4">
          <div className="rounded-3xl border border-white/5 bg-slate-950/70 p-6 shadow-xl shadow-cyan-500/10">
            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="text-xs uppercase tracking-[0.35em] text-slate-400">
                  Upcoming Deployments
                </p>
                <h3 className="mt-2 text-xl font-semibold text-white">
                  Content calendar · {automation.contentCalendar.timezone}
                </h3>
              </div>
              <Link
                href="/automation"
                className="rounded-full border border-white/10 px-3 py-1 text-xs uppercase tracking-[0.3em] text-slate-400 transition hover:border-cyan-300 hover:text-white"
              >
                Automations
              </Link>
            </div>
            <div className="mt-5 space-y-4">
              {uploadEvents.map((event) => (
                <div
                  key={event.id}
                  className="flex items-center justify-between rounded-2xl border border-white/5 bg-white/5 px-4 py-3"
                >
                  <div>
                    <p className="text-sm font-medium text-white">{event.title}</p>
                    <p className="text-xs text-slate-400">
                      {event.type} •{" "}
                      {format(new Date(event.scheduledFor), "EEE, MMM d HH:mm")}
                    </p>
                  </div>
                  <span className="text-xs uppercase tracking-[0.3em] text-cyan-300">
                    {formatDistanceToNow(new Date(event.scheduledFor), { addSuffix: true })}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-3xl border border-white/5 bg-gradient-to-br from-slate-900/80 to-slate-950/90 p-6 shadow-xl shadow-blue-500/10">
            <div className="flex items-center gap-3 text-cyan-300">
              <BarChart3 className="h-5 w-5" />
              <p className="text-xs uppercase tracking-[0.35em]">Agent Telemetry</p>
            </div>
            <h3 className="mt-3 text-lg font-semibold text-white">
              Auto-generated performance brief
            </h3>
            <p className="mt-2 text-sm text-slate-300">
              Automation agents recommend 3 uploads this week with focus on{" "}
              <span className="text-cyan-200">workflow tutorials</span> and{" "}
              <span className="text-cyan-200">Hindi dubbing breakdowns</span>. Revenue on
              track at{" "}
              <span className="text-emerald-300">
                ₹{formatNumber(channel.metrics.monthlyRevenue)}
              </span>{" "}
              with potential +18% uplift if shorts syndication goes live.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
