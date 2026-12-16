# Publish the Avocado AI and SenseL videos

## Purpose and user-visible outcome

Visitors can play the team interview and the FinTech Taipei 2026 booth video in the Resources page in either language. The `#videos` link opens the video section directly.

## Context and boundaries

The publication owner supplied both clips for the public Avocado AI Portal. Both site locales share the same media files. The portal uses a GitHub Pages static export.

## Progress

- [x] 2026-12-16 Verified the event context, compressed both clips, and integrated the video section.
- [x] 2026-12-16 Passed the repository checks, both builds, and local playback and seeking from the static export.
- [x] 2026-12-16 Published both locales and verified the public video URLs.

## Surprises & Discoveries

The exhibition filename includes `2K`, but the supplied file is 1280 × 720. The team interview was 3840 × 2160 with an approximately 49 Mb/s video track.

## Decision Log

- Exported browser-compatible H.264 MP4s with the original audio and full runtimes. The team interview uses 1080p and the booth clip retains its source 720p resolution.
- Used lightweight poster frames and native controls with preloading disabled to keep initial page traffic small.

## Implementation plan

Store the media and posters in `public/videos/`. Put localized titles and summaries in `src/content/site-content.json` and render the players in `ResourcesDetail`. Record the publication request in the claims ledger.

## Validation and acceptance

Run `npm run check`, `npm run build`, and `npm run build:pages`. Confirm both exported locales include the two players. Verify the public video responses, byte-range seeking, and playback once GitHub Pages deploys the update.

## Rollback and recovery

Revert the video publication commit to remove the section and files from the next Pages deployment.

## Outcomes & Retrospective

The two MP4s total 50.2 MB. Browser checks passed locally and on the public site at 390 px in Traditional Chinese and 1280 px in English. Both videos played and supported mid-clip seeking. The initial page load made zero MP4 requests. The public video URLs returned HTTP 206 for byte-range requests. [GitHub Pages deployment](https://github.com/AvocadoAI-Lab/AvocadoAI-Lab.github.io/actions/runs/49739985204)
