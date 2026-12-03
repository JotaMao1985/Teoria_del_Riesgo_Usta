"""¿Son las ruedas de las escisiones excepciones del VaR histórico del capítulo 6?

VaR histórico al 99 % con las 250 ruedas anteriores (cuantil de tipo 7, como
np.quantile), sobre la serie de la convención w′r. Lista las 26 excepciones y
marca las tres ruedas que no son del mercado: el par de febrero de 2025 y las
dos escisiones. Imprime también la pérdida de esas ruedas y la del ETF.
"""
import numpy as np
import pandas as pd
import panel_variantes as pv

ACC = ["ECOPETROL.CL", "BOGOTA.CL", "GRUPOSURA.CL", "ISA.CL"]
W = np.array([0.30, 0.20, 0.25, 0.25])
MARCAS = {"2022-03-31": "escisión Banco de Bogotá", "2025-07-21": "escisión Grupo Sura",
          "2025-02-19": "par defectuoso", "2025-02-20": "par defectuoso"}

df = pv.leer()
df["fecha"] = pd.to_datetime(df["fecha"])
p = df.set_index("fecha").astype(float)
r = np.log(p).diff().dropna()
rp = (r[ACC] @ W).values * 100
ix = r["ICOLCAP.CL"].values * 100
f = r.index
exc = []
for t in range(250, len(rp)):
    var = -np.quantile(rp[t - 250:t], 0.01)
    if -rp[t] > var:
        exc.append((f[t].date(), -rp[t], var, ix[t]))
print(f"excepciones: {len(exc)}")
for d, l, v, i in exc:
    m = MARCAS.get(str(d), "")
    print(f"  {d}  pérdida {l:6.3f} %  VaR {v:6.3f} %  ETF {i:+6.2f} %  {m}")
for d, m in MARCAS.items():
    t = f.get_loc(pd.Timestamp(d))
    print(f"{d} ({m}): portafolio w′r {rp[t]:+.3f} %   ETF {ix[t]:+.2f} %   "
          f"puesto entre las peores ruedas del panel: {int((rp < rp[t]).sum()) + 1} de {len(rp)}")
