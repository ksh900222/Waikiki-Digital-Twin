"""Summarise measured frames only. Reject incomplete or resized runs."""

import csv
import json
import math
import statistics
import sys
from pathlib import Path


def summarize(frames):
    if len(frames) < 2 or not all(math.isfinite(t) and t > 0 for t in frames):
        raise ValueError("invalid frame intervals")
    ordered = sorted(frames)
    one = math.ceil(len(frames) * 0.01)
    return dict(
        frames=len(frames),
        seconds=round(sum(frames) / 1000, 3),
        average_fps=round(1000 / statistics.fmean(frames), 2),
        slowest_1_percent_fps=round(1000 / statistics.fmean(ordered[-one:]), 2),
        p95_ms=round(ordered[math.ceil(len(ordered) * 0.95) - 1], 2),
        frames_over_50ms=sum(t > 50 for t in frames),
    )


def report(file):
    with Path(file).open() as src:
        rows = list(csv.DictReader(src))
    if not rows or any((r["width"], r["height"]) != ("1920", "1080") for r in rows):
        raise ValueError("missing frames or viewport differs from 1920 x 1080")
    where = [float(r["metres"]) for r in rows]
    ms = [float(r["frame_ms"]) for r in rows]
    t = 0.0
    for distance, delta in zip(where, ms):
        if abs(t * 1.58 - distance) > 0.01 or distance >= 100.01:
            raise ValueError("noncontinuous walking route")
        t += delta * 0.001
    if t * 1.58 < 99.999:
        raise ValueError("incomplete walk")
    splits = {}
    for k in range(0, 100, 10):
        samples = [dt for d, dt in zip(where, ms) if k <= d < k + 10]
        splits[f"{k}-{k + 10}m"] = summarize(samples)
    return dict(
        engine="Unreal Editor standalone game",
        resolution=[1920, 1080],
        warmup_seconds=12,
        overall=summarize(ms),
        segments=splits,
    )


if __name__ == "__main__":
    print(json.dumps(report(sys.argv[1]), indent=2))
