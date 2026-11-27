import React from "react";
import { UPDATE_LOG } from "../../data/updateLog";

interface UpdateLogViewProps {
  appVersion: string;
  isLightMode: boolean;
}

export const UpdateLogView: React.FC<UpdateLogViewProps> = ({ appVersion, isLightMode }) => {
  const strong = isLightMode ? "text-neutral-900" : "text-white";
  const body = isLightMode ? "text-neutral-700" : "text-zinc-300";
  const muted = isLightMode ? "text-neutral-500" : "text-zinc-500";
  const card = isLightMode ? "bg-white/80 border-black/[0.07]" : "bg-white/[0.04] border-white/[0.08]";

  return (
    <div className="flex flex-col gap-3 pb-4">
      <ol className="flex flex-col gap-3">
        {UPDATE_LOG.map((entry) => (
          <li key={`${entry.date}-${entry.title}`} className={`rounded-[14px] border px-4 py-3.5 ${card}`}>
            <div className="flex items-baseline justify-between gap-3">
              <h3 className={`text-[14px] font-semibold ${strong}`}>{entry.title}</h3>
              <time dateTime={entry.date} className={`text-[11px] shrink-0 ${muted}`}>
                {entry.date}
              </time>
            </div>
            <ul className={`mt-2 list-disc pl-4 flex flex-col gap-1 text-[12.5px] leading-snug ${body}`}>
              {entry.changes.map((change) => (
                <li key={change}>{change}</li>
              ))}
            </ul>
          </li>
        ))}
      </ol>
      <p className={`px-1 text-[11px] ${muted}`}>
        Personal build based on Gili {appVersion ? `v${appVersion} ` : ""}by faiz.
      </p>
    </div>
  );
};
