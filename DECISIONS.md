# Astroverse · Decisions

## 2026-12-27 · Baseline review

These notes describe the design observed at `68ae1c084a62`. The date records this review. Where an original rationale is unknown, the tradeoffs below are maintenance guidance.

- Guest exploration makes the work discoverable before someone creates an account. Preserve the guest route when adding resident features.
- The public rules in `about.html` describe an active qualifying property for voting. A starter apartment alone does not qualify. Each resident can revise one vote per question before closing. The community tally and the deciding tally have different eligibility windows. The deciding tally describes continuous ownership for more than 30 days at closing. Check the current round and any advisory exception before changing copy.
- Keep the game, purpose page and property tour directly reachable. A loader or renderer failure should leave a visitor with a useful way back.
