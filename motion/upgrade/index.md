# Upgrade Motion

> **Library note (2026-12, not part of the upstream kit):** this file assumes the `motion` MCP server and, for some tools, Motion+. Without them, or when a call fails, use the fallback for this capability in [../SKILL.md](../SKILL.md) (When a tool or served skill is missing).

"Upgrade Motion", "migrate from framer-motion", "upgrade to Motion 12" and
similar all resolve through documentation search. There is no separate tool.

1. **Read the installed version first.** Check `package.json` for `motion`,
   `framer-motion` or `motion-v` before searching. The guides are written as a
   walk from one version to the next, so the starting point decides which
   sections apply.
2. Call `search-motion-docs` for `upgrade` on the project's platform. For
   React that resolves to `react/react-upgrade-guide`, which includes the
   `## Framer Motion` section and its own version history. For vanilla JS it
   is `js/upgrade-guide`. Coming from GSAP, search `migrate from gsap`.
3. **Read the whole page and follow it in order. Do not summarise it.** Each
   section assumes the previous ones have been applied, so a summary silently
   reorders the migration and breaks it.
4. Swap `framer-motion` imports to `motion/react` and uninstall
   `framer-motion`. They must never both be installed.

> **Library note (2026-12, not part of the upstream kit):** two things the steps above leave implicit, checked against the React guide and npm on 2026-12-05.
>
> - **Order.** The guide lists the newest version first (`15.0`, `14.0`, `13.0`, `12.0`, `"motion/react"`, `11.0`, `10.0`, …) and says to start from the installed major and work upward. "In order" means upward: from `framer-motion` 10 that is `11.0`, then the `"motion/react"` package switch, then `12.0`, `13.0`, `14.0`, `15.0`. Do not read the page top to bottom.
> - **"Never both installed" means direct dependencies.** `motion` itself depends on `framer-motion` (`motion` 15.0.1 → `framer-motion` 15.0.1), so the lockfile keeps it. Make `motion` a direct dependency, remove `framer-motion` from `package.json`, and import only from `motion/react`.
