// Everything the app does or will do, grouped like its views. Written from
// PRODUCT.md in the app repository (§5 Views, §6 Releases): add a feature here
// only when the brief has it, and label it with the release that brings it.
// Everything here ships in the first release, 0.1.0.

export type ReleaseTag = "0.1";

export interface Feature {
  title: string;
  text: string;
  release: ReleaseTag;
}

export interface FeatureGroup {
  id: string;
  icon: string;
  title: string;
  lead: string;
  items: Feature[];
}

export const FEATURE_GROUPS: FeatureGroup[] = [
  {
    id: "overview",
    icon: "overview",
    title: "Overview",
    lead: "How your PC started, in seconds Windows measured, and the few things worth a look.",
    items: [
      {
        title: "Last boot time, measured by Windows",
        text: "Read from Windows' own boot log (the Diagnostics-Performance events 100 and 101). Reading that log needs one administrator prompt, once; CalmBoot remembers the answer.",
        release: "0.1",
      },
      {
        title: "What is running now that started with Windows",
        text: "Each item with the memory it uses right now and the processor time it used since you signed in, read from Windows when you look.",
        release: "0.1",
      },
      {
        title: "Quick wins",
        text: "Broken entries and updaters that are safe to pause, shown first, with what pausing them changes.",
        release: "0.1",
      },
      {
        title: "Before and after",
        text: "Boot times are kept per boot, so the Overview can show the boots before and after your changes, as Windows measured them. A saving in seconds is only stated when Windows measured it.",
        release: "0.1",
      },
      {
        title: "Items that came back",
        text: "A quick win of its own: what you paused and an update switched back on, with one click to pause it again.",
        release: "0.1",
      },
    ],
  },
  {
    id: "startup",
    icon: "list",
    title: "Startup & background",
    lead: "One list for everything that starts with Windows or runs in the background, whatever the mechanism.",
    items: [
      {
        title: "Every mechanism in one list",
        text: "Run keys, Startup folders, Store (packaged) apps, scheduled tasks and services, side by side. Microsoft's own items are shown like everyone else's and judged by the same rules.",
        release: "0.1",
      },
      {
        title: "Plain words on every row",
        text: "Icon, friendly name, maker and a one-line explanation from the built-in knowledge base. No row shows only an exe name or a registry path; the technical details live in a drawer.",
        release: "0.1",
      },
      {
        title: "Safety labels",
        text: "Safe, Caution or System critical. System-critical items (security software, input, display and audio drivers) cannot be paused from the main list, and the toggle says why.",
        release: "0.1",
      },
      {
        title: "Signatures and file details",
        text: "Who signed each program, its version and description, and whether the file still exists at all.",
        release: "0.1",
      },
      {
        title: "Filters",
        text: "Starts at sign-in, Runs in background, Updaters, Broken, Not signed, Microsoft and Hidden by Windows.",
        release: "0.1",
      },
      {
        title: "Pause and restore",
        text: "Pause is the default action, never delete. Each change is recorded with the exact previous state, and several changes are applied with one administrator prompt, not one per item.",
        release: "0.1",
      },
      {
        title: "Delay",
        text: "A third state next to Active and Paused: the app starts a minute or two after sign-in, through a task CalmBoot creates and removes again on undo.",
        release: "0.1",
      },
      {
        title: "Did it stay paused?",
        text: "After the next sign-in, CalmBoot checks that what you paused really stayed paused. When an app started anyway through its own setting, it says so and tells you where that setting is.",
        release: "0.1",
      },
      {
        title: "Came back after an update",
        text: "CalmBoot remembers what you paused and tells you when an update put it back, with one click to pause it again. The Came back filter lists them.",
        release: "0.1",
      },
      {
        title: "Quiet preset",
        text: "Proposes the safe items that have a measured cost. You review the list; it is applied as one change you can undo.",
        release: "0.1",
      },
      {
        title: "Wakes your PC",
        text: "A mark on scheduled tasks that are allowed to wake the computer from sleep, a common cause of a laptop battery drained overnight.",
        release: "0.1",
      },
    ],
  },
  {
    id: "running",
    icon: "gauge",
    title: "Running now",
    lead: "What uses your PC at this moment, grouped by app instead of by process, measured live every two seconds.",
    items: [
      {
        title: "One row per app",
        text: "Chrome's thirty processes are one row. WebView2 and console helpers count for the app that started them, and Windows' own processes get plain names, such as \"Desktop Window Manager: draws your windows\".",
        release: "0.1",
      },
      {
        title: "Shares you can trust",
        text: "Processor as a share of all cores, memory as the private working set Task Manager shows and as a share of installed memory, disk reads and writes per second. All read from Windows in one call, every two seconds.",
        release: "0.1",
      },
      {
        title: "Where the memory is",
        text: "One bar splits installed memory into apps, Windows, system and available, with a plain note: available memory Windows uses as cache is not wasted, and there is nothing to \"free up\".",
        release: "0.1",
      },
      {
        title: "Pause at start-up, from the app that uses it",
        text: "Apps that started with Windows are marked; one click pauses their startup entry, recorded and undoable like every other change.",
        release: "0.1",
      },
    ],
  },
  {
    id: "apps",
    icon: "apps",
    title: "Apps",
    lead: "Installed desktop and Store apps, and a clean uninstall that keeps a way back.",
    items: [
      {
        title: "Installed apps",
        text: "Desktop and Store apps with their size and, where Windows knows it, when you last used them.",
        release: "0.1",
      },
      {
        title: "Clean uninstall",
        text: "Through the app's own official uninstaller, then a look for leftovers. Only high-confidence leftovers are offered, and they go to a quarantine for 30 days, never deleted on the first click.",
        release: "0.1",
      },
      {
        title: "Batch uninstall",
        text: "Several apps in a row, with quiet switches where the installer offers them.",
        release: "0.1",
      },
      {
        title: "Store apps, for your user only",
        text: "Removing a Store app removes it for your account only, and says how to get it back from the Microsoft Store. Apps provisioned for all users are left alone.",
        release: "0.1",
      },
    ],
  },
  {
    id: "context-menu",
    icon: "menu2",
    title: "Right-click menu",
    lead: "A slow right-click menu is usually one badly written add-on. Find it by name.",
    items: [
      {
        title: "Every third-party handler",
        text: "The Explorer right-click handlers installed by other programs, each with its name and maker instead of a class ID.",
        release: "0.1",
      },
      {
        title: "Pause and restore",
        text: "A paused handler is added to Windows' own list of blocked shell extensions; restoring it removes it from that list. Both are recorded in the history.",
        release: "0.1",
      },
    ],
  },
  {
    id: "history",
    icon: "history",
    title: "History & undo",
    lead: "Every change is a transaction with the exact previous state. Weeks later, you can still go back.",
    items: [
      {
        title: "Every change, recorded",
        text: "What changed, when, and what it was before, kept on your PC.",
        release: "0.1",
      },
      {
        title: "Undo per change",
        text: "Any change can be undone on its own, also long after you made it.",
        release: "0.1",
      },
      {
        title: "Revert everything since…",
        text: "Pick a moment; every change made after it is undone, newest first.",
        release: "0.1",
      },
      {
        title: "Quarantine",
        text: "Leftovers from clean uninstalls, kept for 30 days and restorable from here.",
        release: "0.1",
      },
    ],
  },
  {
    id: "settings",
    icon: "settings",
    title: "Settings",
    lead: "A few choices, and nothing that runs behind your back.",
    items: [
      {
        title: "English and Romanian",
        text: "Both from the first release, built so that more languages can be added.",
        release: "0.1",
      },
      {
        title: "Report export",
        text: "What starts, what you changed and what Windows measured, as Markdown or JSON: easy to send to whoever looks after your PC.",
        release: "0.1",
      },
      {
        title: "Guard (off by default)",
        text: "When you switch it on: watches the Run keys for changes, checks tasks and services at sign-in, and shows a Windows notification with Keep and Pause. It is the only part of CalmBoot that runs when the window is closed.",
        release: "0.1",
      },
      {
        title: "Keep it paused",
        text: "A per-item policy the Guard applies by itself: if an update switches the item back on, it is paused again and the change is recorded.",
        release: "0.1",
      },
    ],
  },
  {
    id: "cli",
    icon: "terminal",
    title: "Command line",
    lead: "calmboot-cli, for scripts and for whoever looks after the family's PCs.",
    items: [
      {
        title: "List, pause, restore",
        text: "The same list, the same knowledge base and the same history as the app.",
        release: "0.1",
      },
      {
        title: "History and reports as JSON",
        text: "Read the history and a full report as JSON, to compare PCs or keep a record.",
        release: "0.1",
      },
    ],
  },
];

/** What every release brings, as PRODUCT.md §6 states it. */
