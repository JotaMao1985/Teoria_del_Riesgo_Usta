"""Cifras que la prosa de los capítulos 1 y 2 cita y que ningún bloque imprime,
con el panel tal cual y con cada escisión neutralizada.

  · cap. 1, sección 5: el año 2022 por emisor (precio) y la dispersión
    transversal media de 2022 y 2025.
  · cap. 2, sección 5: el GARCH(1,1)-t por tramos (2022–2023 y 2024–2025), como
    la tabla «La persistencia no es una constante del portafolio».
"""
import warnings
import numpy as np
import pandas as pd
from arch import arch_model
import panel_variantes as pv

warnings.filterwarnings("ignore")
ACC = ["ECOPETROL.CL", "BOGOTA.CL", "GRUPOSURA.CL", "ISA.CL"]
W = np.array([0.30, 0.20, 0.25, 0.25])
PAR = ["2025-02-19", "2025-02-20"]


def rendimientos(nombre):
    df = pv.aplicar(pv.leer(), pv.VARIANTES[nombre])
    df["fecha"] = pd.to_datetime(df["fecha"])
    return np.log(df.set_index("fecha")[ACC].astype(float)).diff().dropna()


def garch(rp):
    a = arch_model(rp, mean="Constant", vol="GARCH", p=1, q=1, dist="t").fit(disp="off")
    c = a.params
    pers = c["alpha[1]"] + c["beta[1]"]
    lp = np.sqrt(c["omega"] / (1 - pers)) * np.sqrt(252) if pers < 1 else float("nan")
    return f"n {len(rp):4d}  α {c['alpha[1]']:.4f}  β {c['beta[1]']:.4f}  α+β {pers:.4f}  ν {c['nu']:.2f}  σ∞ {lp:6.2f} %"


print("CAPÍTULO 1 · 2022 por emisor (precio, simple) y dispersión transversal media")
for v in ["base", "B0", "Bq", "S0", "Sq", "A0", "Aq"]:
    r = rendimientos(v)
    a22 = np.exp(r.loc["2022"].sum()) - 1
    a25 = np.exp(r.loc["2025"].sum()) - 1
    disp = lambda y: (r.loc[y].std(axis=1, ddof=0)).mean() * 100   # la del capítulo: 2,13 y 1,34
    print(f"  {v:4s}  2022: BOG {a22['BOGOTA.CL']*100:+6.1f} %  SUR {a22['GRUPOSURA.CL']*100:+6.1f} %"
          f"   2025: SUR {a25['GRUPOSURA.CL']*100:+6.1f} %"
          f"   dispersión 2022 {disp('2022'):.2f} %  2025 {disp('2025'):.2f} %")

print("\nCAPÍTULO 2 · GARCH(1,1)-t por tramos (arch, media constante)")
for v in ["base", "B0", "Bq", "S0", "Sq"]:
    r = rendimientos(v)
    rp = (r @ W) * 100
    print(f"  {v:4s}  2022–2023          {garch(rp.loc['2022':'2023'].values)}")
    print(f"  {v:4s}  2024–2025          {garch(rp.loc['2024':'2025'].values)}")
    sin = rp.loc["2024":"2025"].drop(pd.to_datetime(PAR), errors="ignore")
    print(f"  {v:4s}  2024–2025 sin par  {garch(sin.values)}")
    sinp = rp.drop(pd.to_datetime(PAR), errors="ignore")
    print(f"  {v:4s}  panel sin el par   {garch(sinp.values)}")
