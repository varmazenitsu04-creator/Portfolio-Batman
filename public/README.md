# Assets to drop in

| File                   | Used by                                           | Notes                                                                                                                                                                                                                      |
| ---------------------- | ------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `resume.pdf`         | Hero "Download Resume" + Contact "Resume" buttons | Path is`person.resume` in [`lib/content.ts`](../lib/content.ts). Until this file exists the buttons 404.                                                                                                                |
| `harshith-varma.png` | About section portrait ✅ in place                | Wired via`next/image` in [`components/about.tsx`](../components/about.tsx); also referenced as `image` in the Person JSON-LD.                                                                                         |
| `work/<slug>.jpg`    | Project row thumbnails                            | One per project slug in`lib/content.ts` (`earths-last-hope`, `laboratory-escape`, `flappy-adventure`, `tower-defense`, `roblox-adventure`). Same swap inside [`components/work.tsx`](../components/work.tsx). |

Everything else (favicon, OG image) is generated at build time from
`app/icon.svg` and `app/opengraph-image.tsx`.
