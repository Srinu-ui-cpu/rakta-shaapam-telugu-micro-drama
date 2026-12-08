# Verification

Checked on 8 December 2026 using installed Chromium on this Windows machine.

## Passed

- Node story test: 60-second duration, bounds, ordered fracture/injury/blood/seal/smoke/possession states and subtitle cue bounds.
- Browser pixel determinism: 14 timestamps rendered forward and backward produce identical canvas data.
- Playback advances on the audio clock. Pause stops the audio clock. Restart resets it.
- Seek bar updates both picture and audio. A discovered seek reset bug was reproduced and fixed before publishing.
- Mute changes the audio state. Subtitle toggle changes the rendered canvas.
- 390×844 mobile layout has no horizontal overflow.
- No JavaScript page errors in the integration run.
- Standalone HTML embeds a 60-second soundtrack; playback advances with browser networking disabled after the page is loaded.
- A complete 60-second browser export produced a playable VP9/Opus WebM with picture and sound. The export download and recovery link were observed.
- Independent read-only source/still review found no must-fix issues after correcting the injury close-up. The reviewer confirmed visible shard, injury, smoke convergence and red-eyed possession.

## Media delivery

The MP4 is rendered independently, frame by frame, from 1,800 calls to `seek(frame / 30)` and mixed with the original recorded soundtrack. This avoids duplicated motion frames caused by a slow live recorder. It uses 1920×1080 H.264 video and 48 kHz AAC audio.

Full-file decoding verified 60.00 seconds, 1,800 frames at 30 fps and both video/audio streams without a decode error. Audio measurement: −14.2 LUFS integrated, 6.5 LU loudness range, −1.5 dBFS true peak. A nine-shot contact sheet was extracted from the encoded MP4 and visually checked for story continuity, visible injury, blood path, smoke and the ending.

GitHub Pages deployment completed successfully. The published page loaded with zero console errors/warnings; its 60-second soundtrack played and paused correctly. GitHub Actions story checks also passed.

## Practical limits

This test browser recorded only 414 distinct frames in its initial live 60-second export. Direct full-raster drawing checks took approximately 32–83 ms per frame after caching glow textures, depending on the shot. These software-rendered measurements do not establish hardware-accelerated playback performance on the user's device. The export requests 30 fps, but cannot guarantee it on slow devices; use the offline renderer or supplied MP4 for smooth output.

The visuals are stylized procedural illustration. No lip sync or photorealistic rig is provided. Telugu glyph rendering depends on a system Telugu font. Pronunciation and acting have not had a native-speaker listening review. Speech durations and audio levels were measured; human listening quality is not claimed. No Safari, Firefox or physical mobile-device run was performed.
