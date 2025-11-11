import { blueprint } from "@/lib/data";
import { ArrowTrendingUpIcon } from "@heroicons/react/24/outline";

export default function SystemBlueprint() {
  return (
    <section className="relative overflow-hidden py-20">
      <div className="absolute inset-0 bg-[conic-gradient(from_90deg_at_50%_50%,rgba(15,23,42,0.9),rgba(17,25,43,0.4),rgba(11,18,32,0.9))] opacity-80" />
      <div className="absolute inset-0 gradient-grid opacity-10" />
      <div className="relative mx-auto flex max-w-6xl flex-col gap-12 px-6 sm:px-12">
        <div className="flex flex-wrap items-center justify-between gap-6">
          <div>
            <p className="text-sm uppercase tracking-[0.3em] text-slate-500">Blueprint</p>
            <h2 className="mt-3 max-w-xl text-3xl font-semibold text-slate-50">
              A durable lifecycle for building, sustaining, and evolving reliable systems.
            </h2>
          </div>
          <div className="flex items-center gap-3 rounded-full border border-slate-700/60 bg-night-800/70 px-4 py-2 text-sm text-slate-300">
            <ArrowTrendingUpIcon className="h-5 w-5 text-ember-500" />
            Measured momentum over reckless speed
          </div>
        </div>
        <div className="grid gap-6 md:grid-cols-2">
          {blueprint.map((stage) => (
            <article key={stage.id} className="flex flex-col gap-4 rounded-2xl border border-slate-700/60 bg-night-900/60 p-8">
              <div className="flex items-center justify-between text-xs uppercase tracking-[0.4em] text-slate-500">
                <span>{stage.id}</span>
                <span className="text-ember-500">{stage.headline}</span>
              </div>
              <p className="text-lg font-medium text-slate-100">{stage.focus}</p>
              <ul className="text-sm text-slate-300">
                {stage.artifacts.map((artifact) => (
                  <li key={artifact} className="flex items-center gap-3 py-1">
                    <span className="h-1.5 w-1.5 rounded-full bg-ember-500" aria-hidden />
                    {artifact}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
