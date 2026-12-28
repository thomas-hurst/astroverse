# Astroverse · Architecture

This tree contains a browser distribution with separate entry points. Serve it under the `/astroverse/` prefix to keep absolute paths valid.

| Entry | Follow the files | Responsibility |
| --- | --- | --- |
| Tour | `index.html`, `estates/index.html`, `estates/app.js`, `estates/plans.json` | Property discovery, tours and shared assets |
| World | `play/index.html`, `play/engine.js`, `media` | Arrival, engine loading and runtime assets |
| Creator and coast | `estates/editor.html`, `estates/editor.js`, `estates/coast.html`, `estates/coast.js` | Specialized estate experiences |
| Purpose and eligibility | `about.html`, `about.css` | Public explanation, entry links and voting rules |

The static client references external services. Separate local tour and loading behavior from account, ownership, communication and vote enforcement. Verify those contracts with their authoritative service owners in an isolated environment.
