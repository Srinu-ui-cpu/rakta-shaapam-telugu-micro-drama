# రక్త శాపం — The Blood Curse

A complete 60-second Telugu horror micro-drama, animated with HTML, CSS, JavaScript and Canvas 2D. No paid generation API or runtime dependency is required.

[Watch the live film](https://srinu-ui-cpu.github.io/rakta-shaapam-telugu-micro-drama/) · [Download MP4 and standalone source](https://github.com/Srinu-ui-cpu/rakta-shaapam-telugu-micro-drama/releases/tag/v1.0.0)

## Watch

Open `index.html` with `soundtrack.mp3` beside it. For reliable browser export, serve this folder with `python -m http.server 8000`, then open `http://localhost:8000`. The standalone HTML embeds the soundtrack and can be opened directly offline.

Press Play. Pause, restart, scrub, mute and toggle Telugu subtitles using the controls below the film. Space toggles playback when the page background has keyboard focus.

## Video export

In current Chrome or Edge, press Export video. It restarts the complete film and records the 1920×1080 canvas plus the recorded Telugu soundtrack in real time. Keep the tab visible for 60 seconds. The download is WebM (VP9/Opus or VP8/Opus), with MP4 used only when the browser supports it. Stop export saves a partial clip. A Save exported video link remains available if automatic downloading is blocked. Hiding the tab pauses playback and finalizes an active export as a partial clip.

The supplied `rakta-shaapam.mp4` is the portable H.264/AAC version, rendered frame by frame at 30 fps. Browser recording can drop frames on slower devices. All captions and titles are drawn into the video itself. Videos are supplied separately from the source ZIP and are available as GitHub release downloads.

## Story and timeline

| Time | Visible action |
| --- | --- |
| 00–07 | Storm over the village and closed mountain goldmine |
| 07–14 | Lightning strikes; the stone fractures and glows red |
| 14–23 | Shiva notices the light and walks to the cave |
| 23–30 | Shiva raises a hammer, anticipates and strikes the stone |
| 30–35 | A shard flies toward his leg; injury and droplets |
| 35–42 | Blood runs along a floor crack and activates the magic seal |
| 42–50 | Dark smoke rises from the seal |
| 50–58 | Smoke converges on Shiva; his eyes turn red; the entity speaks |
| 58–60 | Closing title |

## Fixed voices and soundtrack

The film uses prerecorded Telugu neural speech rather than `speechSynthesis`, so playback and export never change voices according to the browser. Narrator: `te-IN-ShrutiNeural`. Shiva: `te-IN-MohanNeural`. Entity: the same Mohan identity at a lower pitch. Score, rain and timed impacts were synthesized for this project. No third-party music samples are included. Voice generation requires network access if you rerun the optional build script; normal playback works offline.

`STORY` inside `index.html` is the single timeline for subtitles and visual states. The audio mix uses those same measured cue slots. `seek(t)`, `DUR`, `FPS`, `CUES` and the `READY` promise are exposed for deterministic capture. Playback uses the audio element as its clock.

## Editing and checks

All visual code is readable inside `index.html`. The optional `tools/make_audio.py` recreates the soundtrack (`pip install edge-tts imageio-ffmpeg`). `node --test tests/story.test.cjs` checks causal order and timeline bounds. See `VERIFICATION.md` for actual browser and media checks.

To render a smooth MP4 independently of playback performance: install ffmpeg and run `npm install playwright`, `npx playwright install chromium`, then `node tools/render.cjs`. This renders all 1,800 frames from `seek(t)` and mixes the original soundtrack. The film needs no installed packages for ordinary playback.

## Visual limits

This is original illustrated procedural animation, not photorealistic live action or a fully rigged 3D production. It uses a consistent drawn character with articulated limbs, stylized injury and smoke, camera reframing, rain and lighting. No lip sync is implemented. Telugu pronunciation uses the fixed neural voices; native-speaker performance review has not been performed. There are no external image assets or fonts; Telugu glyphs require a system Telugu font such as Nirmala UI or Noto Sans Telugu.
