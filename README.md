# Crossroads

A text-led historical role-play. Pick a real person, face the choices they faced with only what they knew then, say why you chose, and see what they did and what might have happened otherwise. Every run ends in a conclusion with a map of your path against history.

A static site: no accounts, keys, server or AI chat. Progress is saved in your browser.

![Choose a figure](docs/screenshots/home.png)

| Figure | Moment | Decisions on the historical road |
| --- | --- | --- |
| Mahatma Gandhi | Salt March, 1930-31 | 3 |
| Nelson Mandela | Rivonia 1964 to talks, 1985 | 4 |
| John F. Kennedy | Cuban Missile Crisis, 1962 | 3 |
| Stanislav Petrov | False alarm, 1983 | 3 |
| Justice H. R. Khanna | ADM Jabalpur, 1976-77 | 3 |
| Jesse Owens | Berlin Olympics, 1935-36 | 3 |

## Run it

Needs Node 18 or later (developed on 21.7.1).

```sh
npm install
npm run dev          # http://localhost:8190
npm run build        # type-check and build into dist/
npm run preview      # http://localhost:8191
npm test             # unit tests, including the story validator
npx playwright install chromium
npm run test:e2e     # plays to endings, desktop and phone sizes
```

To publish, upload `dist/` to any static host. Paths are relative, so a sub-folder works.

## Screens

| A decision | What they did |
| --- | --- |
| ![Decision](docs/screenshots/decision.png) | ![Reveal](docs/screenshots/reveal.png) |

| Conclusion and branch map | On a phone |
| --- | --- |
| ![Conclusion](docs/screenshots/conclusion.png) | <img src="docs/screenshots/phone.png" width="300" alt="Phone view"> |

Regenerate with `npm run build && node scripts/screenshots.mjs`.

## How facts are handled

- Each statement is labelled **Documented**, **Historians debate** or **Speculative**.
- Documented and debated statements must cite a source; the validator enforces this.
- Anything that did not happen is Speculative, also enforced.
- The single "consideration" attributed to a figure, the meters and the second-person scene text are game devices that simplify real people.
- The validator checks that a source is attached, not that it supports the sentence. Many citations are to Wikipedia or general web pages; have someone check each claim against stronger sources before publishing.

## Architecture

```mermaid
flowchart LR
  subgraph data["src/figures/*.ts"]
    F[one file per figure]
  end
  F --> I[figures/index.ts<br/>auto-discovery]
  I --> M[main.ts<br/>screens]
  I --> T[unit tests]
  T --> V[validate.ts]
  M --> E[engine.ts<br/>replay saved steps]
  M --> A[art.ts<br/>SVG illustrations]
  M --> B[map.ts<br/>branch map]
  B --> E
  M <--> S[(localStorage)]
```

State is never stored directly. The save holds only your list of choices, and the engine replays it, so a changed story file cannot leave you in an impossible state.

To add a figure, see [docs/ADDING_A_FIGURE.md](docs/ADDING_A_FIGURE.md).

## Licence

MIT, see [LICENSE](LICENSE).
