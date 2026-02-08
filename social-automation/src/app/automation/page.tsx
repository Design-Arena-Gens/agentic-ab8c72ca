import { readState } from "@/lib/data";
import { updateAutomationConfig } from "@/app/actions";
import { formatDistanceToNow, format } from "date-fns";
import {
  Calendar,
  Cpu,
  ServerCog,
  Workflow,
} from "lucide-react";

const WEEKDAYS = [
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
  "Sunday",
];

export default async function AutomationPage() {
  const state = await readState();
  const { youtube, contentCalendar, pipelines } = state.automation;

  return (
    <div className="flex flex-col gap-8">
      <section className="rounded-3xl border border-white/5 bg-slate-950/70 p-6 shadow-xl shadow-blue-500/15">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-xs uppercase tracking-[0.35em] text-slate-400">
              Automation Control Tower
            </p>
            <h2 className="mt-3 text-2xl font-semibold text-white">
              Set the guardrails, agents execute everything else
            </h2>
            <p className="mt-2 max-w-3xl text-sm text-slate-300">
              यहाँ से YouTube Data API, metadata templating, और distribution agents
              operate karte hain. Hindi-first voice tuning aur localisation bhi yahi set hota hai.
            </p>
          </div>
          <div className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-slate-200">
            <p className="text-xs uppercase tracking-[0.3em] text-cyan-300">
              Default Template
            </p>
            <p>{youtube.autoDescriptionTemplate.slice(0, 60)}...</p>
          </div>
        </div>
      </section>

      <section className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
        <form
          action={updateAutomationConfig}
          className="rounded-3xl border border-white/5 bg-slate-950/70 p-6 shadow-lg shadow-cyan-500/15"
        >
          <div className="flex items-center gap-3 text-cyan-200">
            <ServerCog className="h-6 w-6" />
            <div>
              <h3 className="text-lg font-semibold text-white">YouTube Upload Agent</h3>
              <p className="text-sm text-slate-400">
                Credentials pre-configured · schedules align with IST prime time
              </p>
            </div>
          </div>

          <div className="mt-5 grid gap-5 lg:grid-cols-2">
            <label className="flex flex-col gap-2 text-xs uppercase tracking-[0.3em] text-slate-400">
              Default Visibility
              <select
                name="defaultVisibility"
                defaultValue={youtube.defaultVisibility}
                className="rounded-xl border border-white/10 bg-slate-900/60 px-3 py-2 text-sm text-white outline-none focus:border-cyan-300/60 focus:ring-2 focus:ring-cyan-400/30"
              >
                <option value="public">Public</option>
                <option value="unlisted">Unlisted</option>
                <option value="private">Private</option>
              </select>
            </label>

            <label className="flex flex-col gap-2 text-xs uppercase tracking-[0.3em] text-slate-400">
              Publish Delay (minutes)
              <input
                type="number"
                name="publishDelayMinutes"
                defaultValue={youtube.publishDelayMinutes}
                className="rounded-xl border border-white/10 bg-slate-900/60 px-3 py-2 text-sm text-white outline-none focus:border-cyan-300/60 focus:ring-2 focus:ring-cyan-400/30"
              />
            </label>

            <label className="lg:col-span-2 flex flex-col gap-2 text-xs uppercase tracking-[0.3em] text-slate-400">
              Default Tags
              <input
                type="text"
                name="defaultTags"
                defaultValue={youtube.defaultTags.join(", ")}
                placeholder="automation, hindi, ai tools"
                className="rounded-xl border border-white/10 bg-slate-900/60 px-3 py-2 text-sm text-white outline-none focus:border-cyan-300/60 focus:ring-2 focus:ring-cyan-400/30"
              />
            </label>
          </div>

          <div className="mt-6 rounded-2xl border border-white/5 bg-slate-900/60 p-4">
            <p className="text-xs uppercase tracking-[0.3em] text-cyan-300">
              Upload Window
            </p>
            <div className="mt-4 grid gap-4 lg:grid-cols-[1fr_1fr]">
              <div className="flex flex-wrap gap-2">
                {WEEKDAYS.map((day) => {
                  const active = youtube.uploadWindow.days.includes(day);
                  return (
                    <label
                      key={day}
                      className={`flex items-center gap-2 rounded-full border px-3 py-1 text-xs uppercase tracking-[0.3em] ${
                        active
                          ? "border-cyan-300/50 bg-cyan-400/15 text-cyan-100"
                          : "border-white/10 bg-white/5 text-slate-300"
                      }`}
                    >
                      <input
                        type="checkbox"
                        name="uploadDays"
                        value={day}
                        defaultChecked={active}
                        className="hidden"
                      />
                      {day.slice(0, 3)}
                    </label>
                  );
                })}
              </div>
              <label className="flex flex-col gap-2 text-xs uppercase tracking-[0.3em] text-slate-400">
                Drop Time (IST)
                <input
                  type="time"
                  name="uploadTime"
                  defaultValue={youtube.uploadWindow.time}
                  className="rounded-xl border border-white/10 bg-slate-900/60 px-3 py-2 text-sm text-white outline-none focus:border-cyan-300/60 focus:ring-2 focus:ring-cyan-400/30"
                />
              </label>
            </div>
          </div>

          <button
            type="submit"
            className="mt-6 flex items-center justify-center gap-2 rounded-xl border border-cyan-400/40 bg-cyan-400/15 px-4 py-2 text-sm uppercase tracking-[0.3em] text-cyan-100 transition hover:border-cyan-200 hover:bg-cyan-400/25 hover:text-white"
          >
            <Cpu className="h-4 w-4" />
            Sync Agent Configuration
          </button>
        </form>

        <div className="flex flex-col gap-5">
          <div className="rounded-3xl border border-white/5 bg-slate-950/70 p-6 shadow-lg shadow-blue-500/15">
            <div className="flex items-center gap-3 text-cyan-200">
              <Calendar className="h-5 w-5" />
              <p className="text-xs uppercase tracking-[0.3em]">Upcoming Events</p>
            </div>
            <ul className="mt-4 space-y-3 text-sm text-slate-200">
              {contentCalendar.upcomingEvents.map((event) => (
                <li
                  key={event.id}
                  className="flex items-center justify-between rounded-xl border border-white/5 bg-white/5 px-4 py-3"
                >
                  <div>
                    <p className="font-semibold text-white">{event.title}</p>
                    <p className="text-xs text-slate-400">
                      {event.type} • {format(new Date(event.scheduledFor), "EEE, MMM d HH:mm")}
                    </p>
                  </div>
                  <span className="text-xs uppercase tracking-[0.3em] text-cyan-300">
                    {formatDistanceToNow(new Date(event.scheduledFor), { addSuffix: true })}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-3xl border border-white/5 bg-gradient-to-br from-slate-900/80 to-slate-950/90 p-6 shadow-lg shadow-purple-500/15">
            <div className="flex items-center gap-3 text-cyan-200">
              <Workflow className="h-5 w-5" />
              <p className="text-xs uppercase tracking-[0.3em]">Pipelines</p>
            </div>
            <div className="mt-4 space-y-4">
              {pipelines.map((pipeline) => (
                <div
                  key={pipeline.id}
                  className="rounded-2xl border border-white/5 bg-white/5 p-4"
                >
                  <div className="flex items-center justify-between gap-4">
                    <div>
                      <p className="text-sm font-semibold text-white">{pipeline.name}</p>
                      <p className="text-xs text-slate-400">
                        Status:{" "}
                        <span className="text-cyan-200">{pipeline.status}</span>
                      </p>
                    </div>
                  </div>
                  <ul className="mt-3 list-outside list-disc space-y-1 pl-5 text-sm text-slate-300">
                    {pipeline.steps.map((step) => (
                      <li key={step}>{step}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
