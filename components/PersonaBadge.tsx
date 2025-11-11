import { memo } from "react";
import { SparklesIcon } from "@heroicons/react/24/outline";

function PersonaBadge() {
  return (
    <div className="inline-flex items-center gap-3 rounded-full border border-slate-700/60 bg-night-800/80 px-5 py-2 shadow-depth backdrop-blur">
      <SparklesIcon className="h-5 w-5 text-ember-500" />
      <div className="text-sm tracking-wide text-slate-300">
        <span className="font-semibold text-slate-100">Logician</span>
        <span className="mx-2 text-slate-600">•</span>
        <span>INTP | Analytical | Innovative | Curious</span>
      </div>
    </div>
  );
}

export default memo(PersonaBadge);
