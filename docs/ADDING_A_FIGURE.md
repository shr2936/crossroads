# Adding a figure

1. Copy `src/figures/_template.ts` to `src/figures/<id>.ts`. It is picked up automatically.
2. Fill it in (schema below).
3. Run `npm run validate` and fix every message.
4. Play it (`npm run dev`), following history once and leaving it once.

## Schema

Full types are in `src/types.ts`.

| Field | Meaning |
| --- | --- |
| `id`, `order` | URL name; position in the gallery |
| `name`, `role`, `period`, `tagline`, `accent` | Card text and colour (keep it dark: white text sits on it) |
| `art` | `salt`, `cell`, `ocean`, `radar`, `court`, `track`, `generic` (add new scenes in `src/art.ts` and `types.ts`) |
| `intro`, `afterwards` | Lists of claims |
| `meters` | `{ id, label, start }`, 0-100 |
| `considerations` | `{ id, label }`, the reasons players can choose |
| `start`, `nodes` | The story graph |
| `sources` | `id: { title, publisher, url }`; every one must be cited |

**Claim**: `doc(text, ...sourceIds)`, `debated(text, ...sourceIds)` or `spec(text)`.

**Decision node**: `short`, `date`, `title`, `situation`, 2-4 `options` (`id`, `label`, `next`, `effects`, `outcome`), `whys` (at least two consideration ids), and `actual` (`option`, `why`, `account`). Leave `actual` out for a "what if" scene.

**Ending node**: `short`, `date`, `title`, `historical`, `summary`.

## Rules the validator enforces

- No missing or unreachable nodes, no cycles; every path reaches an ending.
- Following the `actual` options gives at least 3 decisions and the single `historical: true` ending.
- Historical text is documented or debated, with sources. What-if scenes, non-historical outcomes and other endings are speculative.

## Writing rules it cannot enforce

- Describe a situation only as the person could have known it.
- Read the source before citing it. Quote only words you have checked.
- Keep counterfactuals plausible and modest.
- A what-if path may rejoin history (the game shows a notice), so write historical scenes to stand on their own.
- Present contested politics fairly, and be respectful of people and their descendants.
