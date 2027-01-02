# Astroverse · Handoff

## 2027-01-02 - Marisol, trails and residents

Marisol has coves, dunes and a moving surf line. Follow the dirt shoulders from paved roads to explore the backcountry. Walk into the water to swim and return to the sand to stand. Jump on foot and use the assisted flight arrivals. The character update includes fitted hair, improved foot placement and vehicle transfers.

All 479 automated checks passed in the editable project. The regular build passed a touch swim, ten landing and reboarding checks, and an eight-person synthetic room check. The 1,466 existing Estates files are unchanged. Keep old media paths for clients with cached scripts. The previous distribution is c8c1ca987f7602ed7b10169b7bb88f1ff278961b.

## 2026-12-28 · Sixteen moves at High Tide

The hidden on-foot control advances through ten dances and six full-body reactions. It includes forward and reverse selection, a stop control, keyboard and touch steering, and a shared eight-count. The [beach link](https://thomas-hurst.github.io/astroverse/play/?beach) and account requirements are unchanged. Refresh older tabs to see all sixteen.

The source suite passed 355 automated tests, including 4,624 move and stick combinations. Keyboard and emulated touch covered cycling both ways and walking afterward. Three independent test sessions with isolated accounts checked equal and different moves, a late arrival, a deliberately delayed response, a lost connection and recovery. Actual users on separate networks and physical phones remain untested.

The set contains 1,523 public web files including previous script paths for cached sessions. Check the complete distribution and the Draft & Co routes after deployment. A complete rollback to `3c2d7183c7e1` restores the previous shared dance.

## 2026-12-28 · Shared dancing at High Tide

Signed-in residents in the shared world can see each other's steps and directional moves. The camera makes room for a group near the [DJ booth](https://thomas-hurst.github.io/astroverse/play/?beach). Solo and guest play stay local. No change to accounts, saved characters, claims or voice permissions.

The source suite passed 348 tests. Three isolated browsers using the lobby SQL exercised a late arrival, separate directions, touch input, a connection loss, rejoining and opting out. Checked guest entry, Estates tours, proximity text and optional voice separately. Live signed-in sessions on independent devices remain untested.

The shared camera now leaves room for an outstretched hand in front of the body. A full left and right sweep kept the fingertips in frame across three views at desktop and phone widths. The initial dance release at `55ce7f6ad063` passed all 54 hosted path checks, the public beach controls, the Draft & Co links and a three-person replay using public assets with isolated accounts.

The distribution has 1,516 web files including six previous scripts for cached clients. Check hosted bytes and Draft & Co routes after deployment. Roll back as a complete set to `5a2c6b636a54` if needed.

## 2026-12-28 · Play and Estates

Updated the public distribution from the matching authoring source. The arrival screen and Estates share the inventory and use verified availability for residents. The first visit to each indoor activity now loads its data on demand. Improved nearby chat, directional voice and entry at High Tide. Corrected ownership lookup on vehicle links and the pointed models at the Marisol fireworks stand.

**Local verification.** All 338 automated checks passed. Exercised mobile and desktop layouts, 3D tours, the property-to-street link, account review, both customization tools and creator draft round trips. Interrupted the engine and an activity download, retried, resumed the desktop, and played all five tables inside the arcade. Tested seven vehicle entry cases. The transfer experiment and limitations are in [Future capabilities](FUTURE_CAPABILITIES.md).

Two isolated browsers tested proximity text, generated audio, mic denial, range, mute, reconnection and undelivered drafts. An isolated database covered active ownership, the exact 30-day voting boundary, vote changes, council approval, DJ handoff and credits. No live votes, approvals, property transfers or account changes were needed. Physical phones, live microphones, cross-network audio and a load test remain open.

**Release state.** The candidate contains 1,509 public files. The previous distribution is recoverable from `7f8cebe4e14d`. Use a single complete revision for rollback. Verify hosted bytes and the Draft & Co entry points after a Pages deployment. A successful local test alone does not establish hosted status.

## Local checks

From a parent folder containing the checkout named `astroverse`, serve locally with `python3 -m http.server 4173 --bind 127.0.0.1`. Open [the tour](http://127.0.0.1:4173/astroverse/), [the introduction](http://127.0.0.1:4173/astroverse/about.html) and [the game](http://127.0.0.1:4173/astroverse/play/). Use a clean test profile with external writes disabled. Check the asset paths, a guest tour, touch navigation and a failed engine load.

## Where to resume

Follow [Current limitations](CURRENT_LIMITATIONS.md) for device and independent-network verification. Keep the visitor routes independent from ownership, microphone permission and council approval.

The continuity baseline at `68ae1c084a62` was reviewed on 2026-12-27. See [Decisions](DECISIONS.md) for the previous reasoning and later changes.
