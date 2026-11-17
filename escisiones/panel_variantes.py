"""Variantes de datos/bvc_diario.csv con las dos escisiones neutralizadas.

Dos formas de neutralizar una rueda t (fecha de la escisión):

  · «cero»   el rendimiento del EMISOR en t pasa a cero y los demás quedan
             igual: los cierres del emisor anteriores a t se multiplican por
             P_t / P_{t-1}. Es lo que haría un cierre ajustado que recogiera la
             distribución como dividendo (si valiera toda la caída).
  · «quitar» la rueda t desaparece para las cinco series: los cierres
             anteriores a t de cada serie se multiplican por P_t / P_{t-1}, con
             lo que las filas t-1 y t quedan iguales, y se borra la fila t. El
             rendimiento de t-1 y los de después no cambian; el panel tiene
             una rueda menos.

Se ajusta hacia ATRÁS para que el último cierre (30/12/2025) no cambie.
"""
import sys
from pathlib import Path
import pandas as pd

RAIZ = Path(__file__).absolute().parent.parent
PANEL = RAIZ / "datos" / "bvc_diario.csv"

ESCISIONES = {
    "B": ("BOGOTA.CL", "2022-03-31"),
    "S": ("GRUPOSURA.CL", "2025-07-21"),
}

VARIANTES = {
    "base": [],
    "B0": [("B", "cero")], "Bq": [("B", "quitar")],
    "S0": [("S", "cero")], "Sq": [("S", "quitar")],
    "A0": [("B", "cero"), ("S", "cero")], "Aq": [("B", "quitar"), ("S", "quitar")],
}


def leer():
    return pd.read_csv(PANEL, dtype={"fecha": str})


def aplicar(df, pasos):
    df = df.copy()
    columnas = [c for c in df.columns if c != "fecha"]
    if pasos:
        df[columnas] = df[columnas].astype(float)
    for clave, modo in pasos:
        emisor, fecha = ESCISIONES[clave]
        t = df.index[df["fecha"] == fecha][0]
        antes = df.index < t
        cols = [emisor] if modo == "cero" else columnas
        for c in cols:
            factor = df.at[t, c] / df.at[t - 1, c]
            df.loc[antes, c] = df.loc[antes, c] * factor
        if modo == "quitar":
            df = df.drop(index=t).reset_index(drop=True)
    return df


def escribir(df, destino, pasos):
    # Sin ajuste se copia el original byte a byte; con ajuste, flotantes con
    # diez decimales (los bloques leen con read_csv).
    if not pasos:
        Path(destino).write_bytes(PANEL.read_bytes())
    else:
        df.to_csv(destino, index=False, float_format="%.10f")


if __name__ == "__main__":
    import numpy as np
    df = leer()
    for nombre, pasos in VARIANTES.items():
        v = aplicar(df, pasos)
        r = np.log(v.set_index("fecha")).diff().dropna()
        for clave, (emisor, fecha) in ESCISIONES.items():
            val = r[emisor].get(fecha, float("nan"))
            print(f"{nombre:5s} {emisor:13s} {fecha}: r = {val:+.6f}  ruedas = {len(r)}")
