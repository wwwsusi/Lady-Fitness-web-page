#!/bin/sh
# Zmenší pôvodné fotky na webové kópie (WebP 1280 a 1920 px na šírku).
# Použitie: scripts/prehliadka-foto.sh "<priečinok s originálmi>"
# Originály ostávajú mimo repa; do public/prehliadka/img sa ukladajú len zmenšené kópie.
set -e
SRC="${1:?Zadaj priečinok s originálmi}"
OUT="$(dirname "$0")/../public/prehliadka/img"
mkdir -p "$OUT"
for n in 4006 3997 3871 3906 4312 3916 4148 3936 4003 4096 4262 3897 3927 3955; do
  for w in 1280 1920; do
    magick "$SRC/DSC_$n.jpg" -auto-orient -resize "${w}x" -strip -quality 100 png:- \
      | cwebp -quiet -q 74 -m 6 -o "$OUT/LF-TASK-127__PREHLIADKA_DSC${n}__${w}.webp" -- -
  done
done
