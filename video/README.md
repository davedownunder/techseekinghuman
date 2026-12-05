# Tech Seeking Human: video edits (Remotion)

Code-based edits of episode footage, rendered with [Remotion](https://www.remotion.dev/).
Kept separate from the Next.js site: this folder has its own `package.json`.

## Current composition

`HomeAssistantShort`: the vertical (1080×1920) YouTube Short of the
"Claude voice on Apple Watch controls my Home Assistant" demo. It has:

- a cold-open hook (the gym lights turning purple), with a branded title card
- jump cuts with dead air removed
- word-by-word captions: your words highlight in brand blue, and Claude's lines are orange with a `CLAUDE` label
- a 2-second "Tech Seeking Human / Subscribe for more" end card

## How it's built

1. **Working copy of the footage.** iPhone footage is 4K HDR (HLG) HEVC, which Chromium can't render reliably.
   Make an SDR H.264 working copy and put it in `public/`. That folder is git-ignored.
   ```sh
   ffmpeg -i IMG_0495.MOV -map 0:v:0 -map 0:a:0 \
     -vf "zscale=w=1080:h=1920:t=linear:npl=100,format=gbrpf32le,zscale=p=bt709,tonemap=hable:desat=0,zscale=t=bt709:m=bt709:r=tv,format=yuv420p" \
     -c:v libx264 -crf 18 -g 30 -c:a aac -b:a 192k -movflags +faststart public/ha_1080.mp4
   ```
2. **Word timings.** Transcribe with faster-whisper (`small.en`, `word_timestamps=True`) and save to `edits/<name>-words.json`.
   Level the audio first (`dynaudnorm`) so quiet speech from the watch speaker gets picked up.
3. **Cut list.** `edits/<name>.json` holds:
   - the source-time segments to keep, in output order (`"tag": "hook"` marks the cold open)
   - the time ranges where Claude is speaking
   - transcript fixes
4. **Build data.** This writes `src/data.json`, which the composition reads:
   ```sh
   python3 scripts/build_edl.py edits/ha-short.json edits/ha-words.json src/data.json
   ```
5. **Preview and render.**
   ```sh
   npm run studio
   npx remotion render src/index.ts HomeAssistantShort out/short-raw.mp4 --crf=18
   ```
6. **Audio finish.** First lift Claude's lines, using the volume filter that `build_edl.py` writes from the speaker ranges. Then even out the levels and normalise loudness for YouTube:
   ```sh
   ffmpeg -i out/short-raw.mp4 -c:v copy \
     -af "highpass=f=80,$(cat src/data.claude-boost.txt),dynaudnorm=f=200:g=11:m=10:p=0.9,loudnorm=I=-14:TP=-1.5:LRA=11" \
     -c:a aac -b:a 192k out/short.mp4
   ```

Shaky handheld sections can be stabilised with vid.stab into a separate clip. Map it in the cut list's `sources` with its start `offset`, and point segments at it with `"src"`:
```sh
ffmpeg -ss 124 -to 163 -i public/ha_1080.mp4 -vf vidstabdetect=shakiness=8:accuracy=15:result=gym.trf -f null -
ffmpeg -ss 124 -to 163 -i public/ha_1080.mp4 -vf "vidstabtransform=input=gym.trf:smoothing=20:zoom=10,unsharp=5:5:0.6" \
  -c:v libx264 -crf 18 -g 30 -c:a aac public/ha_gym_stab.mp4
```

Fonts are Inter Display and DejaVu Sans Mono, both loaded from the system. Brand colours are in `src/brand.ts`.

Licensing: Remotion is free for individuals and for companies with up to 3 people. Larger companies need a company license.
