#!/usr/bin/env bash
# Genera las texturas "sucias" del sitio en public/textures/ (estética Reanimation:
# manchas, grano, desgaste de impresión). Son archivos fijos que van a git: este
# script solo hace falta para cambiarlas. Necesita ImageMagick 7 (`magick`).
# Las texturas vectoriales (hexágonos, salpicaduras, rayones y código de barras)
# son SVG fijos en la misma carpeta.
set -euo pipefail

out="$(dirname "$0")/../public/textures"
mkdir -p "$out"
tmp="$(mktemp -d)"
trap 'rm -rf "$tmp"' EXIT

# Ruido suave que se repite sin cortes (el desenfoque usa los bordes opuestos).
smooth_noise() { # tamaño desenfoque semilla salida
  magick -size "$1x$1" -seed "$3" xc: +noise Random -channel G -separate +channel \
    -virtual-pixel tile -blur "0x$2" -auto-level "$4"
}

# Manchas del fondo: blanco y negro con transparencia, mezcla de tres escalas.
# Lo oscuro mancha y lo claro aclara apenas, como papel sucio.
smooth_noise 1024 90 11 "$tmp/a.png"
smooth_noise 1024 28 12 "$tmp/b.png"
smooth_noise 1024 6 13 "$tmp/c.png"
magick "$tmp/a.png" "$tmp/b.png" "$tmp/c.png" -evaluate-sequence mean -auto-level -sigmoidal-contrast 6x50% "$tmp/mix.png"
magick "$tmp/mix.png" \
  \( +clone -fx 'u>0.5 ? 1 : 0' \) \
  \( -clone 0 -fx 'u>0.5 ? (u-0.5)*0.18 : (0.5-u)*0.65' \) \
  -delete 0 -alpha off -compose CopyOpacity -composite \
  -quality 82 -define webp:alpha-quality=70 "$out/grime.webp"

# Grano fino para toda la pantalla: puntitos claros y oscuros, muy transparentes.
magick -size 240x240 -seed 21 xc:gray50 -colorspace sRGB -attenuate 0.35 +noise Gaussian -colorspace Gray "$tmp/g.png"
magick "$tmp/g.png" \
  \( +clone -fx 'u>0.5 ? 1 : 0' \) \
  \( -clone 0 -fx 'min(abs(u-0.5)*2.5,0.5)' \) \
  -delete 0 -alpha off -compose CopyOpacity -composite "$out/grain.png"

# Desgaste de impresión: opaco con agujeritos. Restado de un bloque lleno da
# las manchas de pintura roja sobre la foto del hero.
smooth_noise 512 1.2 31 "$tmp/w1.png"
smooth_noise 512 7 32 "$tmp/w2.png"
magick "$tmp/w1.png" "$tmp/w2.png" -compose Multiply -composite -auto-level "$tmp/w.png"
wear() { # umbral salida: a más umbral, más agujeros
  magick "$tmp/w.png" -threshold "$1" -virtual-pixel tile -blur 0x0.6 -level 20%,80% \
    \( +clone -fill black -colorize 100 \) +swap -alpha off -compose CopyOpacity -composite "$out/$2"
}
wear 20% wear.png

echo "Texturas en $out"
