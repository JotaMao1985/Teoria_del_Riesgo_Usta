"""Corre los bloques de Python de los capítulos 1 a 7 sobre cada variante del panel.

Para cada variante arma una raíz falsa con `datos/` (enlaces a los archivos
reales y el panel modificado) y ejecuta cada bloque con esa raíz como
directorio de trabajo, igual que la regla 9 de verificar.py. Guarda en
`salidas/<capitulo>.json` la salida de cada bloque en cada variante.

Uso:  python3 escisiones/correr_bloques.py [01 02 ...]
"""
import json
import subprocess
import sys
import tempfile
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path

AQUI = Path(__file__).absolute().parent
RAIZ = AQUI.parent
sys.path.insert(0, str(RAIZ / "Material html" / "_plantilla"))
sys.path.insert(0, str(AQUI))
import ejecutar_salidas as es          # noqa: E402
import panel_variantes as pv           # noqa: E402

PY = "/opt/homebrew/Caskroom/mambaforge/base/envs/teoria-riesgo/bin/python3"
SALIDAS = AQUI / "salidas"


def raices(tmp):
    df = pv.leer()
    out = {}
    for nombre, pasos in pv.VARIANTES.items():
        r = Path(tmp) / nombre
        (r / "datos").mkdir(parents=True)
        for f in (RAIZ / "datos").iterdir():
            if f.name != "bvc_diario.csv":
                (r / "datos" / f.name).symlink_to(f)
        pv.escribir(pv.aplicar(df, pasos), r / "datos" / "bvc_diario.csv", pasos)
        out[nombre] = r
    return out


def correr(codigo, cwd):
    with tempfile.NamedTemporaryFile("w", suffix=".py", delete=False, encoding="utf-8") as f:
        f.write(codigo)
    try:
        p = subprocess.run([PY, f.name], capture_output=True, text=True, timeout=900, cwd=cwd)
        if p.returncode != 0:
            return {"error": (p.stderr or p.stdout).strip().splitlines()[-1:] }
        return {"salida": p.stdout}
    except subprocess.TimeoutExpired:
        return {"error": ["timeout"]}
    finally:
        Path(f.name).unlink()


def main():
    caps = sys.argv[1:] or [f"0{i}" for i in range(1, 8)]
    SALIDAS.mkdir(exist_ok=True)
    with tempfile.TemporaryDirectory() as tmp:
        rs = raices(tmp)
        for cap in caps:
            ruta = next((RAIZ / "Material html").glob(f"{cap}_TDR_*.html"))
            texto = es.cuerpo(ruta.read_text(encoding="utf-8"))
            bloques = [(n, c) for n, l, c in es.bloques_de(texto) if l == "python"]
            trabajos = []
            for i, (n, c) in enumerate(bloques):
                ejecutable, esperado = es.separar(c, "#>")
                if not esperado:      # fragmentos de R3 sin salida: nada que medir
                    continue
                for v, r in rs.items():
                    trabajos.append((i, n, v, ejecutable, r, esperado))
            with ThreadPoolExecutor(max_workers=8) as ex:
                res = list(ex.map(lambda t: correr(t[3], t[4]), trabajos))
            datos = {}
            for (i, n, v, _, _, esperado), out in zip(trabajos, res):
                d = datos.setdefault(f"{i:02d} {n}", {"declarada": esperado})
                d[v] = out
            (SALIDAS / f"{cap}.json").write_text(json.dumps(datos, ensure_ascii=False, indent=1))
            errores = sum(1 for d in datos.values() for v in pv.VARIANTES if "error" in d[v])
            print(f"{cap}: {len(bloques)} bloques, {errores} ejecuciones con error", flush=True)


if __name__ == "__main__":
    main()
