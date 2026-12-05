"""Turn an edit list + word timings into src/data.json for the Remotion composition.

Also writes src/data.claude-boost.txt: an ffmpeg volume filter that lifts Claude's lines.

Usage: python3 scripts/build_edl.py edits/ha-short.json edits/ha-words.json src/data.json
"""
import json, re, sys

edl = json.load(open(sys.argv[1]))
words = json.load(open(sys.argv[2])) + edl.get("extraWords", [])
words.sort(key=lambda w: w["s"])
fps = edl["fps"]
fixes = edl.get("fixes", {})

def fix(w):
    raw = w["w"].strip()
    key = f"{raw}@{w['s']}"
    if key in fixes:
        return fixes[key]
    core = re.sub(r"[^\w']", "", raw)
    if raw in fixes:
        return fixes[raw]
    if core in fixes:
        return raw.replace(core, fixes[core])
    return raw

def speaker(t):
    return "claude" if any(a <= t < b for a, b in edl["claudeRanges"]) else "dave"

segs, out_words, cursor = [], [], 0
for seg in edl["segments"]:
    src = edl["sources"][seg.get("src", "main")]
    f0, f1 = round(seg["s"] * fps), round(seg["e"] * fps)
    segs.append({"from": cursor, "src": src["file"], "trimBefore": f0 - round(src["offset"] * fps),
                 "len": f1 - f0, "tag": seg.get("tag", "")})
    for w in words:
        mid = (w["s"] + w["e"]) / 2
        if seg["s"] <= mid < seg["e"]:
            text = fix(w)
            if not text:
                continue
            ws = cursor + (max(w["s"], seg["s"]) - seg["s"]) * fps
            we = cursor + (min(w["e"], seg["e"]) - seg["s"]) * fps
            out_words.append({"text": text, "start": round(ws), "end": max(round(we), round(ws) + 3), "speaker": speaker(mid)})
    cursor += f1 - f0

# caption pages: <=4 words, break on speaker change, sentence end or a pause
pages, cur = [], []
for w in out_words:
    if cur and (len(cur) >= 4 or w["speaker"] != cur[-1]["speaker"] or w["start"] - cur[-1]["end"] > 8
                or cur[-1]["text"].endswith((".", "?", "!", ","))):
        pages.append(cur); cur = []
    cur.append(w)
if cur:
    pages.append(cur)
pages = [{"start": p[0]["start"], "end": p[-1]["end"], "speaker": p[0]["speaker"], "words": p} for p in pages]
for a, b in zip(pages, pages[1:]):  # hold each page until the next one, up to 0.5 s
    a["end"] = min(b["start"], a["end"] + 15)

body_frames = cursor
end_card = round(edl["endCardSeconds"] * fps)
# Claude's speaking spans in output seconds, used to lift the quieter watch speaker in the audio pass
spans = []
for p in pages:
    if p["speaker"] != "claude":
        continue
    a, b = p["words"][0]["start"] / fps - 0.15, p["words"][-1]["end"] / fps + 0.25
    if spans and a <= spans[-1][1]:
        spans[-1][1] = round(max(spans[-1][1], b), 2)
    else:
        spans.append([round(a, 2), round(b, 2)])

data = {"fps": fps, "claudeSpans": spans, "segments": segs, "captions": pages,
        "hookFrames": sum(s["len"] for s in segs if s["tag"] == "hook"),
        "hookTitleFrames": round(edl["hookTitleSeconds"] * fps),
        "bodyFrames": body_frames, "endCardFrames": end_card, "totalFrames": body_frames + end_card}
json.dump(data, open(sys.argv[3], "w"))
print(f"segments={len(segs)} pages={len(pages)} total={data['totalFrames']/fps:.1f}s hook={data['hookFrames']/fps:.1f}s")

expr = "+".join(f"between(t,{a},{b})" for a, b in spans)
open(sys.argv[3].replace(".json", ".claude-boost.txt"), "w").write(f"volume=enable='{expr}':volume=1.9")
