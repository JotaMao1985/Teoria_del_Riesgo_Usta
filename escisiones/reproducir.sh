#!/bin/sh
# Reproduce INFORME_ESCISIONES_CAP01-07.md desde la raíz del repositorio.
# Tarda unos diez minutos: corre cada bloque de Python de los capítulos 1 a 7
# siete veces (panel tal cual y seis variantes neutralizadas).
set -e
P=/opt/homebrew/Caskroom/mambaforge/base/envs/teoria-riesgo/bin/python3
cd "$(dirname "$0")/.."
$P escisiones/panel_variantes.py                    # comprueba las variantes
$P escisiones/correr_bloques.py                     # salidas/0N.json
for c in 01 02 03 04 05 06 07; do
  $P escisiones/comparar.py $c > escisiones/salidas/diff_$c.txt
done
(cd escisiones && $P cifras_extra.py > salidas/cifras_extra.txt 2>&1)
(cd escisiones && $P excepciones_hist.py > salidas/excepciones_hist.txt)
