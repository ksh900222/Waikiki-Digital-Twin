#!/bin/bash
# Build and run a native UE Editor standalone game. No writes to public/.
set -euo pipefail
cd "$(dirname "$0")/.."
project="$PWD/Waikiki.uproject"
engine="${UE_ROOT:-/Users/Shared/Epic Games/UE_5.8}"
editor="$engine/Engine/Binaries/Mac/UnrealEditor.app/Contents/MacOS/UnrealEditor"
builder="$engine/Engine/Build/BatchFiles/Mac/Build.sh"
action="${1:-check}"
if [[ -z "${DEVELOPER_DIR:-}" && -d /Applications/Xcode.app ]]; then
  export DEVELOPER_DIR=/Applications/Xcode.app/Contents/Developer
fi
ready=true
if [[ ! -x "$editor" || ! -f "$builder" ]]; then
  echo "Unreal Editor 5.8 missing at $engine. Set UE_ROOT for a custom install." >&2
  ready=false
fi
if ! xcodebuild -version; then ready=false; fi
if ! xcrun --find metal; then
  echo "Install the Metal Toolchain in Xcode Components." >&2
  ready=false
fi
if [[ "$ready" != true ]]; then exit 2; fi
if [[ "$action" == check ]]; then exit 0; fi
mkdir -p Saved
if [[ "$action" == build || "$action" == all ]]; then
  if [[ -e Content/Walk/Kalakaua.umap ]]; then
    echo 'Keeping existing map. Move Content/Walk aside before regenerating it.' >&2
    exit 3
  fi
  if [[ ! -f SourceArt/Generated/walk.json ]]; then
    /usr/bin/ditto -x -k SourceArt/Street.zip SourceArt/Generated
  fi
  python3 Tools/validate.py
  bash "$builder" WaikikiEditor Mac Development -Project="$project" -WaitMutex
  if [[ -f Saved/SceneBuilt.txt ]]; then mv Saved/SceneBuilt.txt Saved/SceneBuilt.previous.txt; fi
  "$editor" "$project" -ExecutePythonScript="$PWD/Content/Python/build_walk.py" -unattended -nosplash -NoSound -NoP4 -stdout >Saved/Import.log 2>&1
  test -s Saved/SceneBuilt.txt && test -s Content/Walk/Kalakaua.umap || { tail -50 Saved/Import.log; exit 4; }
  echo "Saved /Game/Walk/Kalakaua"
  if [[ "$action" == build ]]; then exit 0; fi
fi
if [[ ! -s Content/Walk/Kalakaua.umap ]]; then echo 'Run Tools/run.sh build first.' >&2; exit 4; fi
map=/Game/Walk/Kalakaua
case "$action" in
  edit) exec "$editor" "$project" "$map" -NoP4 ;;
  play) exec "$editor" "$project" "$map" -game -windowed -ResX=1920 -ResY=1080 -NoP4 ;;
  bench|all)
    stamp=$(date -u +%Y%m%dT%H%M%SZ)
    run="$PWD/Saved/Run-$stamp"
    mkdir -p "$run"
    if [[ -f Saved/WalkFrames.csv ]]; then mv Saved/WalkFrames.csv "$run/previous.csv"; fi
    { sw_vers; sysctl hw.model machdep.cpu.brand_string hw.memsize; xcodebuild -version; cat "$engine/Engine/Build/Build.version"; } > "$run/hardware.txt"
    "$editor" "$project" "$map" -game -WalkBench -unattended -windowed -ForceRes -ResX=1920 -ResY=1080 \
      -NoVSync -NoSound -nosplash -NoP4 -stdout -FullStdOutLogOutput \
      -ExecCmds="t.MaxFPS 0,r.VSync 0,r.DynamicRes.OperationMode 0,sg.ViewDistanceQuality 3,sg.ShadowQuality 3,sg.GlobalIlluminationQuality 3,sg.ReflectionQuality 3,sg.TextureQuality 3,r.ScreenPercentage 100" \
      >"$run/game.log" 2>&1
    cp Saved/WalkFrames.csv "$run/frames.csv"
    python3 Tools/report.py "$run/frames.csv" | tee "$run/summary.json" ;;
  *) echo 'Usage: Tools/run.sh check|build|edit|play|bench|all' >&2; exit 1 ;;
esac
