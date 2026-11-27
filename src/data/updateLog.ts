// History of this personal build, newest first. Add an entry with every change.

export interface UpdateLogEntry {
  date: string; // YYYY-MM-DD
  title: string;
  changes: string[];
}

export const UPDATE_LOG: UpdateLogEntry[] = [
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
