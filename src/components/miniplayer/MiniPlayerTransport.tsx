import React from "react";
import { invoke } from "@tauri-apps/api/core";
import { SkipBack, SkipForward, Play, Pause } from "lucide-react";
import { useTaskbarLang, tx } from "../../services/taskbarI18n";

export interface MiniPlayerTransportProps {
  isPlaying: boolean;
  isDisabled: boolean;
  variant: "bar" | "card";
}

/**
 * Previous / play-pause / next. The mini player window is click-through outside
 * known zones, so any change to size or position here must be mirrored in
 * `is_point_in_transport` (src-tauri/src/miniplayer_window.rs).
 */
export const MiniPlayerTransport: React.FC<MiniPlayerTransportProps> = ({
  isPlaying,
  isDisabled,
  variant,
}) => {
  const lang = useTaskbarLang();
  const isCard = variant === "card";
  const iconSize = isCard ? 16 : 14;

  const send = (action: "prev" | "toggle" | "next") => {
    invoke("smtc_action", { action }).catch(() => {});
  };

  const buttonClass = `${isCard ? "w-8 h-8" : "w-7 h-7"} rounded-full flex items-center justify-center text-white/80 hover:text-white hover:bg-white/15 active:scale-90 transition cursor-pointer disabled:opacity-35 disabled:cursor-default disabled:hover:bg-transparent`;

  return (
    <div
      data-no-drag
      onMouseDown={(e) => e.stopPropagation()}
      onClick={(e) => e.stopPropagation()}
      onDoubleClick={(e) => e.stopPropagation()}
      className={`flex items-center shrink-0 pointer-events-auto ${isCard ? "gap-3" : "gap-0.5"}`}
    >
      <button
        type="button"
        disabled={isDisabled}
        onClick={() => send("prev")}
        className={buttonClass}
        aria-label={tx(lang, "Previous track", "Lagu sebelumnya")}
      >
        <SkipBack size={iconSize} fill="currentColor" />
      </button>
      <button
        type="button"
        disabled={isDisabled}
        onClick={() => send("toggle")}
        className={buttonClass}
        aria-label={isPlaying ? tx(lang, "Pause", "Jeda") : tx(lang, "Play", "Putar")}
      >
        {isPlaying ? (
          <Pause size={iconSize + 2} fill="currentColor" />
        ) : (
          <Play size={iconSize + 2} fill="currentColor" />
        )}
      </button>
      <button
        type="button"
        disabled={isDisabled}
        onClick={() => send("next")}
        className={buttonClass}
        aria-label={tx(lang, "Next track", "Lagu berikutnya")}
      >
        <SkipForward size={iconSize} fill="currentColor" />
      </button>
    </div>
  );
};
