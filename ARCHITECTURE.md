# Astroverse · Architecture

## 2027-01-02 - Marisol, trails and residents

A common terrain survey drives the coastline, map, tyres and foot placement. The water mesh uses moving swells and shallows along the strand. Shoulder height comes from the dressed skeleton and excludes hair. Shared pose data, GPU skinning, distance-based detail and visible skeleton updates keep the nearby cast responsive in reflection passes.

## Move selection and reactions

Each on-foot direction pair occupies one of sixteen ranges. The first range preserves the original movement codes. Cycling sends the selected index and both directions together. Each side computes its own arm, foot, face and head animation from the same count. Transitions start on local selection or receipt. The booth uses the current movement connection without an extra media stream or a change to account storage.

## Shared movement

The game derives a common eight-count from existing service timestamps. On foot, two unused vehicle attitude values carry dance intent and stick direction. An ordinary walk remains the zero pair. Vehicle attitude, position, appearance and voice use the same contract as before. A missed update ages out the pose. The stage lighting uses the same visual rhythm without sampling audio.

This tree contains a browser distribution with separate entry points. Serve it under the `/astroverse/` prefix to keep absolute paths valid.

| Entry | Follow the files | Responsibility |
| --- | --- | --- |
| Tour | `index.html`, `estates/index.html`, `estates/app.js`, `estates/plans.json` | Property discovery, tours and shared assets |
| World | `play/index.html`, `play/engine.js`, `media` | Arrival, engine loading and runtime assets |
| Creator and coast | `estates/editor.html`, `estates/editor.js`, `estates/coast.html`, `estates/coast.js` | Specialized estate experiences |
| Purpose and eligibility | `about.html`, `about.css` | Public explanation, entry links and voting rules |

## Runtime boundaries

The editable game and build tools live in a separate authoring workspace. Its `src/arrival.js` loads before `src/main.js`, and `tools/build-guest.mjs` emits the public files under the configured prefix. Restore the reviewed asset set and publishable service settings there before building. The published checkout is a distribution.

- The player starts with the arrival scene and engine. The secondary views and cabinet art are separate images. Verdant, the apartment desktop and the arcade use on-demand same-origin text payloads. The game checks the expected byte count and SHA-256 before opening them. A failed load offers retry or a return to the same place. The payloads have no standalone play route.
- The title directory, game and Estates use the same inventory of 48 homes, 32 maker spaces and 80 businesses. Only a complete signed-in service snapshot unlocks availability on the title screen. Selection leads to review, and a successful claim still requires the service.
- Resident positions and nearby text use the authenticated lobby. Optional voice uses direct browser audio links. Distance determines volume, and camera heading determines stereo position. A separate action is required to enable a microphone. The speaker indicator uses temporary local audio levels.
- A direct driving, circuit, flight or garage link waits for the wallet before selecting a vehicle. A valid selection wins. If only one car is owned, the game can use it. Multiple choices open the showroom when selection is required. A flight conversion belongs to a specific vehicle.
- Guest progress and creator drafts stay in browser storage scoped to the origin. The portable preview binds only to loopback and checks an inventory of extracted assets. It can coexist with a previous preview on another port.

The static client references external services. Separate local tour and loading behavior from account, ownership, communication and vote enforcement. Verify those contracts with their authoritative service owners in an isolated environment.
