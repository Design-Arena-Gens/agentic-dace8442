import { timeline } from "@/lib/data";

export default function Timeline() {
  return (
    <section className="border-y border-slate-800/60 bg-night-900/70 py-16">
      <div className="mx-auto flex max-w-5xl flex-col gap-10 px-6 sm:px-12">
        <header className="flex flex-col gap-4 text-left">
          <p className="text-sm uppercase tracking-[0.3em] text-slate-500">Trajectory</p>
          <h2 className="text-3xl font-semibold text-slate-50">Progress that compounds into resilience.</h2>
        </header>
        <ol className="grid gap-6 md:grid-cols-3">
          {timeline.map((event) => (
            <li key={event.epoch} className="flex flex-col gap-3 rounded-2xl border border-slate-700/60 bg-night-800/70 p-6">
              <span className="text-xs uppercase tracking-[0.4em] text-slate-500">{event.epoch}</span>
              <span className="text-lg font-semibold text-ember-500">{event.theme}</span>
              <p className="text-sm text-slate-300">{event.detail}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
