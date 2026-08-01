# Contributing

Thank you for improving the simulator. Keep changes focused and preserve the boundary between official facts and modeled assumptions.

## Setup

```bash
npm ci
npm run dev
```

Before opening a pull request:

```bash
npm run check
```

## Data contributions

- Link the official event or Wiki page for confirmed facts.
- Include sample size and source for community probability estimates.
- Mark GJN values and item weights as editable estimates.
- Do not add copied audio or local game-client files.
- Run both data generators only when necessary and review generated diffs.

## Interface contributions

- Update PT-BR and EN strings together.
- Keep English as the fresh-install and full-reset default unless a product decision explicitly changes it.
- Give every new button a concise tooltip, `title` and accessible name.
- Test both Simple and Full views at desktop and mobile widths.
- Preserve keyboard focus and the distinction between top prize and actual drop.

## Pull requests

Describe behavior changes, source changes, tests run, screenshots for visual work and any residual data uncertainty. Commit the reproducible `work/*.mjs` data scripts, but do not include generated `dist`, scratch files, downloaded research images, server logs, `node_modules`, or personal audio.
