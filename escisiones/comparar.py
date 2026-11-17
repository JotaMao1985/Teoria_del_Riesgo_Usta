"""Compara, bloque por bloque, la salida de cada variante contra el panel tal cual.

Imprime solo las líneas que cambian, con la línea base y la de cada variante.
Uso:  python3 escisiones/comparar.py 01 [--todas]
"""
import json
import re
import sys
from pathlib import Path

AQUI = Path(__file__).absolute().parent
VARS = ["B0", "Bq", "S0", "Sq", "A0", "Aq"]
NUM = re.compile(r"[-+−]?\d[\d_]*(?:\.\d+)?(?:e[-+]?\d+)?")


def lineas(o):
    return o["salida"].rstrip("\n").split("\n") if "salida" in o else None


def main():
    cap = sys.argv[1]
    d = json.loads((AQUI / "salidas" / f"{cap}.json").read_text())
    for nombre, b in d.items():
        base = lineas(b["base"])
        if base is None:
            print(f"## {nombre}: ERROR en base {b['base']['error']}")
            continue
        decl = [l.rstrip() for l in b["declarada"]]
        aviso = "" if [l.rstrip() for l in base] == decl else "  (¡la base no coincide con la declarada!)"
        vs = {v: lineas(b[v]) for v in VARS}
        cab = False
        for v in VARS:
            if vs[v] is None:
                print(f"## {nombre}: {v} ERROR {b[v]['error']}")
            elif len(vs[v]) != len(base):
                print(f"## {nombre}: {v} cambia el número de líneas ({len(base)} → {len(vs[v])})")
        for i, l in enumerate(base):
            otros = {v: (vs[v][i] if vs[v] is not None and i < len(vs[v]) else None) for v in VARS}
            if all(o == l for o in otros.values()):
                continue
            if not cab:
                print(f"\n## {nombre}{aviso}")
                cab = True
            print(f"   base | {l}")
            for v in VARS:
                if otros[v] != l:
                    print(f"   {v:4s} | {otros[v]}")
        if not cab:
            print(f"## {nombre}: sin cambios{aviso}")


if __name__ == "__main__":
    main()
