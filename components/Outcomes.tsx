import { outcomes } from "@/lib/data";

export default function Outcomes() {
  return (
    <section className="relative py-20">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(247,102,44,0.18),transparent_60%)]" />
      <div className="relative mx-auto max-w-5xl px-6 sm:px-12">
        <div className="max-w-2xl">
          <p className="text-sm uppercase tracking-[0.3em] text-slate-500">Enduring Outcomes</p>
          <h2 className="mt-3 text-3xl font-semibold text-slate-50">
            Anchor your mission in durable value for people, profit, and continuity.
          </h2>
        </div>
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {outcomes.map((outcome) => (
            <article key={outcome.title} className="flex flex-col gap-4 rounded-2xl border border-slate-700/60 bg-night-900/70 p-8">
              <h3 className="text-lg font-semibold text-slate-100">{outcome.title}</h3>
              <p className="text-sm uppercase tracking-[0.2em] text-ember-500">{outcome.metric}</p>
              <p className="text-sm text-slate-300">{outcome.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
