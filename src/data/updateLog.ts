// History of this personal build, newest first. Add an entry with every change.

export interface UpdateLogEntry {
  date: string; // YYYY-MM-DD
  title: string;
  changes: string[];
}

export const UPDATE_LOG: UpdateLogEntry[] = [
  {
    date: "2026-11-29",
    title: "Dock and island no longer vanish",
    changes: [
      "A normal window that is as big as the screen no longer counts as fullscreen, so the taskbar and island stay visible. F11, videos and games still hide them.",
    ],
  },
  {
    date: "2026-11-29",
    title: "Notifications on the island",
    changes: [
      "Fixed notifications arriving late or not at all: this build now checks for new ones every 2 seconds.",
    ],
  },
  {
    date: "2026-11-28",
    title: "Fullscreen hiding and pill mode",
    changes: [
      "The island hides while a fullscreen app, video or F11 browser covers the screen.",
      "Double-tap the island to turn it into a pill that opens on hover. Double-tap again to keep it open; Esc or right-click returns to normal.",
    ],
  },
  {
    date: "2026-11-28",
    title: "Win + number opens apps",
    changes: [
      "Win + 1 to 9 and 0 opens the app in that position on Gili's taskbar; add Shift for a new window.",
    ],
  },
  {
    date: "2026-11-28",
    title: "Apps fit the taskbar",
    changes: [
      "New setting under Taskbar > Behavior: Fit Apps to Taskbar (on by default), so maximized apps no longer go behind the dock.",
    ],
  },
  {
    date: "2026-11-28",
    title: "Update log",
    changes: [
      "Replaced About & News and Support & Donate with this update log.",
    ],
  },
  {
    date: "2026-11-28",
    title: "Made permanent",
    changes: [
      "Turned off official update checks so releases don't replace this build.",
      "This build can start with Windows.",
    ],
  },
  {
    date: "2026-11-28",
    title: "First custom changes",
    changes: [
      "Mini player: added previous, play/pause and next buttons.",
      "Taskbar: added one-click End task to the app right-click menu (no confirmation).",
      "Notch: panels now loop from the last back to the first, and the other way round.",
    ],
  },
];
