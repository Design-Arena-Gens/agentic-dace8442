import { guidingPrinciples } from "@/lib/data";
import { LightBulbIcon } from "@heroicons/react/24/outline";

export default function Principles() {
  return (
    <section className="relative border-t border-slate-800/60 bg-night-900/70 py-20">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.06),transparent_60%)]" />
      <div className="relative mx-auto grid max-w-5xl gap-10 px-6 sm:grid-cols-3 sm:px-12">
        {guidingPrinciples.map((principle) => (
          <article
            key={principle.title}
            className="flex flex-col gap-4 rounded-2xl border border-slate-700/50 bg-night-800/60 p-8 shadow-depth"
          >
            <div className="flex items-center gap-3 text-slate-400">
              <LightBulbIcon className="h-6 w-6 text-ember-500" />
              <span className="text-xs uppercase tracking-[0.3em] text-slate-500">Principle</span>
            </div>
            <h2 className="text-lg font-semibold text-slate-100">{principle.title}</h2>
            <p className="text-sm italic text-ember-500">{principle.mantra}</p>
            <p className="text-sm leading-relaxed text-slate-300">{principle.description}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
