// Questions and answers, grouped by topic: /faq/ shows them all, the home page
// a few. Each answer is one or more paragraphs of plain text. Keep every claim
// in step with PRODUCT.md in the app repository.

export interface FaqGroup {
  id: string;
  title: string;
  items: [question: string, answer: string[]][];
}

export const FAQ_GROUPS: FaqGroup[] = [
  {
    id: "basics",
    title: "The basics",
    items: [
      [
        "What is CalmBoot?",
        [
          "A Windows app that shows everything that starts with Windows or runs in the background, in one list and in plain words. For each item it says what it is, what pausing it changes and what it really costs, measured by Windows. Every change you make can be undone.",
        ],
      ],
      [
        "Is it free?",
        [
          "Yes. There is no paid version, no trial, no account and no ads. It is open source under the GNU AGPL, version 3 or later, and the code is on GitHub.",
        ],
      ],
      [
        "Is it out yet?",
        [
          "Yes. Version 0.1.0 came out on 17 December 2026, for Windows 10 and 11 on x64 and ARM64. The download page has the installer and a portable zip, each signed by Software Hive S.R.L.",
        ],
      ],
      [
        "Which Windows does it run on?",
        [
          "Windows 10 version 22H2 and Windows 11, on x64 and ARM64 PCs. It uses WebView2, which is part of Windows 11 and of most up-to-date Windows 10 PCs.",
        ],
      ],
      [
        "Which languages does it speak?",
        ["English and Romanian from the first release. It is built so that more languages can be added."],
      ],
    ],
  },
  {
    id: "safety",
    title: "Safety",
    items: [
      [
        "Is it safe?",
        [
          "CalmBoot pauses, it does not delete. Every change is recorded with the exact state before it, and any change can be undone on its own, also weeks later.",
          "Each item carries a safety label from the built-in knowledge base: Safe, Caution or System critical. System-critical items, such as security software and the drivers for your keyboard, mouse, display and sound, cannot be paused from the main list at all.",
          "It also leaves alone what tools of this kind often touch: it does not clean the registry, does not boost memory and does not update drivers.",
        ],
      ],
      [
        "What does Pause do exactly?",
        [
          "It uses the switch Windows itself uses for each kind of item, and records the previous state in the history:",
          "Programs started from a Run key or the Startup folder are turned off with Windows' own StartupApproved flags, exactly as Task Manager's Startup tab does. The entry itself stays where it is.",
          "Scheduled tasks are disabled. Services are set to start manually, so Windows can still start them when something needs them. Store apps' startup tasks are switched off, like the switch in Windows Settings, Apps, Startup. Right-click handlers are added to Windows' list of blocked shell extensions.",
          "Restore puts back the exact previous state, from the history.",
        ],
      ],
      [
        "What if I pause something I need?",
        [
          "Restore it from the list or from History, and it is as it was. Nothing was deleted. Items whose pausing has a cost you might notice are labelled Caution, with the cost in one sentence: for example, the extra buttons of a mouse that stop working until you restore its helper.",
        ],
      ],
      [
        "Why does it need administrator rights sometimes?",
        [
          "Reading needs none, with one exception: Windows' boot log, where the boot times come from. CalmBoot asks once for it and then remembers.",
          "Changing items that belong to the whole PC (services, most scheduled tasks, Run keys for all users) needs administrator rights. CalmBoot collects your changes and asks once per batch, never once per item.",
        ],
      ],
      [
        "It said an app came back. Why do apps do that?",
        [
          "Many apps put their startup entry back when they update or repair themselves; Adobe's update task and service are a well-known example. Others start through their own setting even when the Windows entry is off. CalmBoot checks after the next sign-in that a paused item stayed paused, and when it did not, it tells you why and where the app's own setting is.",
        ],
      ],
    ],
  },
  {
    id: "performance",
    title: "Speed and measurements",
    items: [
      [
        "Will it slow my PC down?",
        [
          "No. Nothing of CalmBoot runs when its window is closed: no tray icon, no service, no scheduled task. The only exception is the Startup Guard, which is off unless you switch it on.",
        ],
      ],
      [
        "Where do the numbers come from?",
        [
          "Boot times come from Windows' own boot measurements, the Diagnostics-Performance events 100 and 101, in seconds. Memory is the memory in use when you look, and processor time is the time used since you signed in, both read from Windows. Every number says where it comes from.",
          "When Windows has not measured something, CalmBoot says so. It does not turn a guess into a label like High or Medium.",
        ],
      ],
      [
        "How much faster will my PC start?",
        [
          "It depends on what starts on your PC, and CalmBoot will not guess. When Windows measured how much an item slowed a boot, the saving is shown in seconds. Otherwise CalmBoot counts the items and the memory they use. After your changes, the next boots are measured by Windows too.",
        ],
      ],
      [
        "Does it have a game mode or a RAM booster?",
        [
          "No. Stopping background apps for a while gains almost nothing measurable on a modern PC, and freeing memory by force only makes Windows load it again. CalmBoot shows no score, no health percentage and no count of issues found either.",
        ],
      ],
    ],
  },
  {
    id: "compare",
    title: "Compared with other tools",
    items: [
      [
        "How is it different from the Startup apps list in Windows?",
        [
          "Windows' own list shows Run keys, the Startup folder and Store apps, but not scheduled tasks or services, which is where much of today's background activity lives. In one test it listed 33 items on a PC where 294 things really started. Its impact label is a rough High, Medium or Low, often Not measured; CalmBoot shows seconds measured by Windows, and plain words for every item.",
        ],
      ],
      [
        "How is it different from expert startup tools?",
        [
          "Expert tools for IT professionals see everything, down to drivers and codecs, and show it as registry paths and file names, which many people find intimidating. CalmBoot covers the places where everyday programs start (Run keys, Startup folders, Store apps, scheduled tasks, services and right-click handlers) and explains each item in plain words, with a safety label, its measured cost and an undo.",
        ],
      ],
      [
        "How is it different from uninstaller apps?",
        [
          "Uninstallers that hunt for leftovers often scan deeply and delete what they find, registry entries included, and some people worry about what goes with it. CalmBoot's Apps view runs each app's own uninstaller, offers only high-confidence leftovers and moves them to a quarantine for 30 days instead of deleting them. It never cleans the registry.",
        ],
      ],
      [
        "How is it different from PC cleaner and optimizer apps?",
        [
          "Many of them sell a feeling: a boost button, a health score, a count of issues found. Some leave their own maker's apps out of the list. CalmBoot shows every item, its maker's included, judges them all by the same rules, and has no boost button and no score.",
        ],
      ],
    ],
  },
  {
    id: "privacy",
    title: "Privacy and updates",
    items: [
      [
        "Does it send anything anywhere?",
        [
          "No. There is no telemetry, no crash reports and no account. Your list, your history and your settings stay on your PC. The only request CalmBoot makes is a daily check for a new version, which carries only its version number; you can turn it off in Settings.",
        ],
      ],
      [
        "How do I get updates?",
        [
          "Once a day CalmBoot looks at calmboot.com/latest.json and, when a new version is out, shows a note with a link to the download page. It never downloads or installs anything by itself. Updates come as a new installer, or through winget.",
        ],
      ],
      [
        "Where do the explanations come from?",
        [
          "From a knowledge base of plain text files in the app's repository, one per category, reviewed through pull requests and built into the app. Each item is also on this site, in the startup library. If one is wrong or missing, an issue or a pull request on GitHub fixes it for everyone.",
        ],
      ],
    ],
  },
];
