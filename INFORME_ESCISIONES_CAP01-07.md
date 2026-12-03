# Las dos escisiones del panel en los capítulos 1 a 7

**Fecha:** 2026-11-17 · **Alcance:** los bloques de Python de los capítulos 1 a 7 y las
cifras que su prosa cita · **Ningún capítulo se editó.** Este informe mide y propone.

> **Estado (2026-12-03): aplicado.** Los bloques de los siete capítulos imprimen ahora las lecturas con la
> rueda de cada escisión en cero, y la prosa las cita. Dos diferencias con lo que aquí se propone: en el
> capítulo 6 Kupiec saca las ruedas de la prueba, como ya hacía con el par (p = 0,0555, no 0,0559), y en el
> 4 la escisión de 2025 no es una de las dos ruedas entre las que se interpola el VaR de 250 —son la
> tercera y la cuarta peor— sino la segunda, que al salir corre el corte un puesto.

## Qué se midió

El cierre ajustado de `datos/bvc_diario.csv` no recoge dos escisiones (declaradas en
`datos/MANIFIESTO.md` desde el capítulo 8):

| | Rueda | Rendimiento del emisor | Portafolio (w′r) | ETF ese día | Puesto entre las 1 916 peores |
|---|---|---|---|---|---|
| **B** · Banco de Bogotá (BAC Holding, 75 %) | 31/03/2022 | −31,74 % log | −3,477 % | **+1,46 %** | 30.ª |
| **S** · Grupo Sura (escisión recíproca con Grupo Argos) | 21/07/2025 | −21,50 % log | −5,130 % | −0,74 % | **7.ª** |

Las dos son **excepciones del VaR histórico del capítulo 6**, igual que el par defectuoso de
febrero de 2025: de las 26, tres son ruedas en que el portafolio cae y el ETF que lo replica no
(`escisiones/salidas/excepciones_hist.txt`).

Cada bloque de Python con salida declarada (50 en los siete capítulos) se corrió siete veces,
con la misma raíz de datos que la regla 9 de `verificar.py`:

| Variante | Qué hace |
|---|---|
| `base` | el panel tal cual (reproduce las salidas declaradas: 50 de 50) |
| `B0` · `S0` · `A0` | el rendimiento **del emisor** en esa rueda pasa a cero; los demás no se tocan. Es lo que haría un cierre ajustado que tratara toda la caída como distribución. |
| `Bq` · `Sq` · `Aq` | la rueda desaparece para las cinco series (el panel queda con 1 915 o 1 914 ruedas) |

**`A` son las dos a la vez.** Las dos maneras ajustan hacia atrás, así que el último cierre
(30/12/2025) no cambia.

**La variante de referencia es la de cero.** Quitar la rueda arrastra lo que hicieron los otros
emisores ese día —el 31/03/2022 Grupo Sura subió 10,9 % en logaritmos, y el ETF +1,46 %—, y en
las cifras por frecuencia corre las fases un día. Las dos coinciden en todo veredicto de abajo
salvo donde se dice. Y cero es una **cota**: supone que lo distribuido valía toda la caída, y
eso no está medido.

Lo que **no** se midió: las pestañas de R (las dos pestañas coinciden por la regla 9); los
laboratorios y las gráficas, que llevan la serie del portafolio tal cual (`RP`, `GAR`, `ROD_V`
y las mallas del capítulo 7) y no se recalcularon; y las cifras de prosa que ningún bloque
imprime, salvo las del capítulo 1 y la tabla de tramos del 2 (`cifras_extra.py`).

**Cómo se reproduce** (unos diez minutos):

```bash
sh escisiones/reproducir.sh
```

Los diffs bloque a bloque quedan en `escisiones/salidas/diff_0N.txt`: cada línea de salida que
cambia, con su valor en las siete variantes. Las líneas citadas abajo son las del capítulo en
`7d83bda`.

## Resumen

| Cap. | Lo que cambia de signo o de veredicto | Recomendación |
|---|---|---|
| 1 | El «−0,08 % en 2022, un año en que el fondo ganó +10,21 % —el signo, no la cifra—» **es la escisión de 2022**: sin ella la convención da **+6,47 %** y el fondo +16,35 %. «Banco de Bogotá acumuló 2,4 %» son **+40,6 %**. La peor brecha del panel (103,95 pb) es la rueda de la escisión. | **Bloque** |
| 2 | ν = 3,98, «por debajo de 4, donde la curtosis de la t no existe», pasa a **4,02–4,08** con cualquiera de las dos neutralizada (con B en cero queda en 3,9993). | **Una línea** |
| 3 | El alfa de Grupo Sura pasa de −0,99 a **+1,85**; el de Banco de Bogotá, de −6,92 a −2,76. Las conclusiones (ningún alfa se distingue de cero) sobreviven. | **Una línea** |
| 4 | Las «dos ruedas que deciden el VaR» cambian: con S en cero son el 11/3/2020 y el 28/10/2020, no el 8/6/2022. El VaR de la ventana de 250 baja de 4,294 % a **3,843 %**: la escisión de 2025 es una de las ruedas que lo deciden. | **Bloque** |
| 5 | Nada cambia de signo; el ES de las últimas 250 ruedas (5,178 %) baja a 4,819 %: una de sus siete ruedas es la escisión. | **Una línea** |
| 6 | **«Kupiec rechaza» (p = 0,0336) deja de rechazar con cualquiera de las dos** (p = 0,0559). La diferencia de capital de la paradoja del semáforo cae de 61 823 a **4 070 millones**. El EWMA pasa de amarilla a verde. El anexo presenta el 21/07/2025 como fallo del modelo. | **Bloque** |
| 7 | La razón de Sharpe de Grupo Sura, −0,0000, pasa a **+0,0675**. La de la mínima varianza, −0,0188, sale **positiva en las seis variantes**. El denominador −0,0784 de la fórmula cerrada pasa a **+0,1754** sin la de 2022. Los 0,77 pp que gana la CML de verdad quedan en **0,06** (sin B) y **0,00** (sin las dos). | **Bloque** |

---

## Capítulo 1 · Riesgo y rendimiento

| Cifra | Línea | Tal cual | Sin B: cero · quitar | Sin S: cero · quitar | Sin las dos (cero) |
|---|---|---|---|---|---|
| 2022: convención · fondo | **4617** (`EJ_PUENTE`) | **−0,08 %** · +10,21 % | **+6,47 · +16,35** · +3,46 · +12,93 | igual | +6,47 · +16,35 |
| 2022: brecha | `EJ_PUENTE` | 10,29 pp | 9,88 · 9,47 | igual | 9,88 |
| 2025: convención · fondo | `EJ_PUENTE` | +43,95 · +49,06 % | igual | +51,90 · +56,62 · +51,53 · +56,23 | +51,90 · +56,62 |
| Ocho años: convención · fondo | 4071, 4617–4618, 4787 | +79,44 · +145,82 % | +91,21 · +159,52 · +85,79 · +151,88 | +89,35 · +158,27 · +88,89 · +157,64 | **+101,76 · +172,67** |
| Banco de Bogotá en ocho años (precio) | **3724** (`EJ_PANEL`) | **+2,4 %** | **+40,6 %** | +2,4 · +3,3 | +40,6 |
| Grupo Sura en ocho años (precio) | `EJ_PANEL` | +67,3 % | igual · +50,0 | **+107,4 %** | +107,4 |
| Peor brecha de una rueda | **4058, 4093** | 103,95 pb (31/03/2022) | 89,53 pb | igual | 89,53 |
| Brecha media | 4057, 4616 | −1,643 pb | −1,594 · −1,589 | −1,620 · −1,621 | −1,572 |
| Cuantil 1 %, exacto | 4060 | −3,9553 % | igual · −3,9572 | **−3,7982 %** | −3,7982 |
| Volatilidad anual del portafolio | | 25,02 % | 25,01 · 25,00 | 24,95 · 24,96 | 24,94 |
| Asimetría · curtosis de exceso | | −0,512 · 25,77 | −0,510 · 25,82 | −0,503 · 26,04 | −0,501 · 26,09 |
| 2022: Banco de Bogotá (precio) | **4622–4624** (prosa) | **−38,9 %** | **−16,1 %** | igual | −16,1 |
| 2022 · 2025: dispersión transversal media | 4624–4625 (prosa) | 2,13 · 1,34 % diario | 2,09 · 1,34 | 2,13 · 1,31 | 2,09 · 1,31 |

**Qué cambia de signo.** El ejemplo con que el capítulo enseña la zona ciega 10 —«el signo, no
la cifra»— lo produce la escisión del Banco de Bogotá: es la que empuja la convención de 2022
bajo cero. La lección sobrevive, porque la brecha sigue siendo de 9,9 pp en 2022 y de 66 a 71 pp
en los ocho años; pero el cambio de signo deja de ser un ejemplo de la convención y pasa a ser
una distribución registrada como pérdida. Lo mismo con la peor brecha de una rueda, que la `lee`
de 4058 presenta como un día «no de pánico» sino de dispersión entre emisores: la dispersión de
ese día es la escisión. Y el «Banco de Bogotá acumuló 2,4 % en ocho años» de 3724 es el precio
sin la distribución, no lo que ganó quien tenía la acción.

**Recomendación: imprimirla en un bloque.** `EJ_PUENTE` añade la fila de 2022 y la de los ocho
años con la rueda del 31/03/2022 en cero (+6,47 · +16,35 % y +91,21 · +159,52 %), y la prosa de
4617 dice que el signo es de la escisión y la brecha de la convención. Además, una línea en
3724, en 4058 y 4093, y en 4622–4624: el −38,9 % del Banco de Bogotá en 2022 son −16,1 % sin la
escisión, y como Grupo Sura sigue subiendo 43,0 % y la dispersión de 2022 sigue siendo mayor que
la de 2025 (2,09 contra 1,31 %), el argumento de Jensen se sostiene.

## Capítulo 2 · Volatilidad

| Cifra | Línea | Tal cual | Sin B: cero · quitar | Sin S: cero · quitar | Sin las dos: cero · quitar |
|---|---|---|---|---|---|
| ν del GARCH(1,1)-t | **4294, 4542–4544, 5043** | **3,98** | 3,9993 · 4,02 | **4,03 · 4,03** | **4,05 · 4,08** |
| Persistencia α + β | 4371 | 0,9248 | 0,9246 · 0,9254 | 0,9250 · 0,9248 | 0,9248 · 0,9254 |
| σ∞ anualizada | 4362 | 23,73 % | 23,69 · 23,68 | 23,54 · 23,53 | 23,49 · 23,48 |
| Log-verosimilitud | 4364 | −3150,7748 | −3149,51 · −3144,52 | −3144,87 · −3143,96 | −3143,59 · −3137,68 |
| Q(10) de z² | 4537 | 11,1 | 11,0 · 10,6 | 12,4 · 12,0 | 12,3 · 11,5 |
| Pronóstico a 10 ruedas | | 1,4370 % | 1,4349 · 1,4334 | 1,4280 · 1,4279 | 1,4259 · 1,4244 |
| Tramo 2022–2023: α + β · ν | 4375 (sin bloque) | 0,9607 · 4,69 | 0,9613 · 4,77 | igual | — |
| Tramo 2024–2025: α + β · ν | 4376 (sin bloque) | 0,4972 · 4,67 | igual | 0,5110 · 5,13 | — |
| Tramo 2024–2025 sin el par: α + β · ν | 4377 (sin bloque) | 0,5263 · 6,22 | igual | 0,5072 · 7,44 | — |
| Panel sin el par: α + β · ν | 4372 (sin bloque) | 0,9465 · 4,27 | 0,9461 · 4,29 | 0,9479 · 4,33 | — |

**Qué cambia de lado.** La prosa de 4542–4544 dice que ν ≈ 3,98 queda por debajo de 4, donde
«la curtosis de la t ni siquiera existe», y la `lee` de 4372 atribuye al par de febrero el paso
de ν «fuera del borde». Cada escisión sola también lo saca: ν pasa a 4,02–4,08 en cinco de las
seis variantes, y en la sexta (B en cero) queda en 3,9993. El 3,98 está en el filo, y lo deciden
tres eventos que no son del mercado, no uno. Ninguna otra conclusión se mueve: la persistencia
queda en 0,925 en las siete variantes, y el tramo de 2024–2025 sigue en la mitad (0,51) por algo
que no es el par ni la escisión.

**Recomendación: una línea** en 4542–4544 y en la `lee` de 4372: ν = 3,98 está en el borde, y
neutralizar cualquiera de las dos escisiones lo lleva a 4,02–4,05. Si se quiere el respaldo
impreso, `EJ_GARCH` puede sumar una línea con el ajuste sobre la serie con las dos en cero.

## Capítulo 3 · CAPM

| Cifra | Línea | Tal cual | Sin B: cero · quitar | Sin S: cero · quitar | Sin las dos (cero) |
|---|---|---|---|---|---|
| Alfa de Grupo Sura (w′μ) | `EJ_SML` | **−0,99 %** | −0,99 · −2,27 | **+1,85 · +1,78** | +1,85 |
| Alfa de Banco de Bogotá | **4386** (R7) | −6,92 % | **−2,76 · −2,69** | −6,92 · −6,83 | −2,76 |
| Alfa del portafolio, convención | **4332, 4345, 5002** | +0,02 pp | +0,85 · +0,60 | +0,73 · +0,63 | +1,56 |
| Alfa del portafolio, fondo exacto | 4339, 4382 | +4,16 pp | +4,87 · +4,61 | +4,81 · +4,72 | +5,52 |
| Beta de Banco de Bogotá (t de Newey-West) | 4134, 5059 | 0,3466 (4,26) | 0,3604 (4,54) | 0,3465 (4,25) | 0,3604 |
| Riesgo sistemático de Banco de Bogotá | 3920 | 4,7 % | 5,8 % | 4,7 % | 5,8 % |
| Beta de Banco de Bogotá, cambio entre mitades | `EJ_RODANTE` | −1,9 % | **+8,8 %** | −2,1 % | +8,8 % |
| Beta de Grupo Sura, 2022–2025 | 4641, 4874, 4891 | 0,4762 | 0,4762 · 0,4642 | 0,4619 | 0,4619 |
| Beta del portafolio | 5059 | 0,6779 | 0,6807 | 0,6767 | 0,6794 |
| Beta semanal desde la primera rueda | | 0,9486 | 0,9506 · 0,9724 | 0,9464 · 0,9436 | 0,9484 |
| Prima de mercado | 4129, 4159, 4984 | 1,34 % | igual · 1,15 | igual · 1,44 | 1,34 |

**Qué cambia de signo.** El alfa de Grupo Sura, que solo imprime la tabla del bloque, y el
cambio de la beta de Banco de Bogotá entre las dos mitades. El alfa de Banco de Bogotá del R7
(−6,92) es en buena parte la escisión: 31,74 % repartido en ocho años son unos 4 pp al año. Las
conclusiones del capítulo sobreviven todas: el alfa del portafolio sigue sin distinguirse de cero
(con 7,50 pp de error estándar, t ≈ 0,7) y la beta de Banco de Bogotá sigue lejos de uno. La beta
semanal de 0,9486 que heredan el 1, el 7 y el 12 casi no se mueve con la variante de cero; la de
quitar la sube a 0,9724 porque corre las fases un día, no por la escisión.

**Recomendación: una línea** en el R7 (4380–4386): el −6,92 del Banco de Bogotá lleva dentro la
escisión de 2022 (sin ella, −2,76), y en la SML Grupo Sura pasa a alfa positivo sin la de 2025.
Nada más.

## Capítulo 4 · Valor en riesgo

| Cifra | Línea | Tal cual | Sin B: cero · quitar | Sin S: cero · quitar | Sin las dos (cero) |
|---|---|---|---|---|---|
| VaR histórico 99 % | 3876, 3920, 3994, 4283, 5094 | 4,077 % · 32 617 M | igual · 32 618 | **4,032 % · 32 257** · 32 277 | 32 257 |
| Las dos ruedas que lo deciden | **4282, 4285** | 8/6/2022 y 11/3/2020 | igual | **11/3/2020 y 28/10/2020** | igual que S |
| VaR de la serie exacta · brecha con el acta | **3979–3980** | 31 025 · 1 592 M | 31 039 · 1 578 (quitar) | **29 816 · 2 441** | 29 816 · 2 441 |
| VaR 99 %, ventana de 250 | **4253, 4340, 4556, 4625** | 4,294 % | igual | **3,843 %** | 3,843 |
| VaR 99 %, ventana de 500 | 4254, 4556, 4625 | 3,176 % | igual | **2,745 %** | 2,745 |
| VaR 99 %, ventana de 1 000 | | 4,098 % | igual | 4,079 % | 4,079 |
| Ventana de 250 sin el par: histórico · normal | 4340–4342 | 3,858 · 2,730 % | igual | 3,321 · 2,600 | 3,321 · 2,600 |
| ν de la receta | 4191 | 4,23 | 4,23 | 4,23 | 4,23 |
| VaR t 99 % | | 4,132 % | 4,127 | 4,118 | 4,112 |
| VaR componente de Banco de Bogotá | | 3 936 M | 3 801 | 3 941 | 3 805 |
| Factor exacto a 10 días (sobre √10) | | 3,3972 (+7,4 %) | 3,4077 (+7,8 %) | 3,4021 (+7,6 %) | 3,4126 (+7,9 %) |

(Con `Bq`, `Sq` y `Aq` el bloque `EJ_VENTANA` aborta, porque indexa la ventana completa con
`-1916`; las variantes de cero bastan.)

**Qué cambia.** La anatomía del cuantil (4282–4285) nombra las dos ruedas que deciden el VaR, y
la escisión de Grupo Sura es la séptima peor rueda del panel: neutralizarla corre el orden un
puesto, y el 8/6/2022 deja de ser una de las dos. El VaR del acta baja 360 millones y la brecha
con la serie exacta sube de 1 592 a 2 441 (+53 %). Sobre la ventana de 250 el efecto es de un
10 %, el mismo orden que el par de febrero: el corte se interpola entre la tercera y la cuarta
peor rueda, y la escisión es una de ellas. Las conclusiones de las secciones 2 y 4 sobreviven:
la ventana de 250 sigue dando más que la de 500 (3,84 contra 2,75 %), la de 1 000 vuelve a
subir, y la Motivación (4253–4254) pasa de 8 900 a unos 8 780 millones de diferencia.

**Recomendación: imprimirla en un bloque.** La sección 3 es la que diagnostica las anomalías del
panel, y las dos escisiones caben en `EJ_HIGIENE` con el mismo diagnóstico que el par —el
contraste con el ETF: −5,13 % contra −0,74 % y −3,48 % contra +1,46 %— y su efecto sobre el VaR
del panel y de la ventana de 250. Y una línea en la anatomía de 4282: el r₍₂₀₎ es el 8/6/2022
porque la escisión de 2025 ocupa el séptimo puesto.

## Capítulo 5 · Expected shortfall

| Cifra | Línea | Tal cual | Sin B (cero) | Sin S (cero) | Sin las dos (cero) |
|---|---|---|---|---|---|
| ES histórico 97,5 % | 4821, 4824 | 4,727 % · 37 820 M | 37 733 | 37 458 | 37 370 |
| ES histórico 99 % | 4824 | 52 792 M | igual | 52 368 | 52 368 |
| ES 97,5 %, últimas 250 ruedas | **4821** | **5,178 %** (7 ruedas) | igual | **4,819 %** | 4,819 |
| Diversificación del VaR · del ES | **4559** | 14 211 · 21 886 M | 14 158 · 21 053 | 14 210 · 21 570 | 14 516 · 20 738 |
| ES 97,5 % de Banco de Bogotá solo | `EJ_PANEL` | 10 967 M | 10 047 | igual | 10 047 |
| Pasar de VaR 99 a ES 97,5 | 5424, 5527 | +16,0 % · 5 203 M | +15,7 % · 5 116 | +16,1 % · 5 201 | +15,8 % · 5 113 |
| Brecha de la convención al 99 % | | −884 M | −884 | −882 | −882 |
| Recargo por iliquidez del FRTB | **5243–5247**, 5451, 5529 | +41,6 % · 57 557 M | +40,5 % · 56 002 | +41,4 % · 57 314 | +40,3 % · 55 758 |
| Las 24 maneras de repartir | 5249 | +36,6 a +80,0 % | +35,1 a +80,0 | +36,6 a +79,7 | +35,1 a +79,7 |
| 2025 solo: de VaR 99 a ES 97,5 | | +20,3 % | igual | +23,9 % | +23,9 % |

**Qué cambia.** Nada de signo, ni el orden de los tres métodos, ni el +16 % (queda entre 15,7 y
16,1), ni la diversificación positiva de las dos medidas. El ES de la ventana de 250 se apoya en
siete ruedas y una es la escisión de Grupo Sura: sin ella baja un 7 %. El recargo del FRTB pierde
1,1 pp sin la de 2022, porque Banco de Bogotá es el emisor de 60 días y la escisión cae en su
cola.

**Recomendación: una línea** en la `lee` de 4821: una de las siete ruedas es la escisión de
Grupo Sura del 21/07/2025, y sin ella el mismo cálculo da 4,819 %. El resto, nada.

## Capítulo 6 · Backtesting

| Cifra | Línea | Tal cual | Sin B: cero · quitar | Sin S: cero · quitar | Sin las dos (cero) |
|---|---|---|---|---|---|
| Histórico: excepciones · p de Kupiec | **4886, 5492, 5537, 5641, 5660, 5773, 5840** | 26 · **0,0336, rechaza** | 25 · **0,0559, no rechaza** · 0,0555 | 25 · **0,0559, no rechaza** · 0,0555 | 24 · 0,0900 |
| Normal: excepciones · p | 4887 | 26 · 0,0336, rechaza | 26 · 0,0336 · 26 · 0,0333 | **25 · 0,0559** · 0,0555 | 25 · 0,0559 |
| Histórico sin el par de febrero | 5641, 5660, 5773 | 25 · 0,0552 | 24 · 0,0890 | 24 · 0,0890 | 23 · 0,1385 |
| t de 4,23 · EWMA 0,94: excepciones | | 21 · 32 | 20 · 31 | 20 · 31 | 19 · 30 |
| Independencia del histórico (LR_ind) | | 17,6911, p 0,0000 | 18,5140 | 18,5140 | 19,3793 |
| Z₁ del histórico | | +0,2487 | +0,2592 | +0,2711 | +0,2830 |
| Semáforo, histórico | **5312, 5399, 5852** | 7 · amarilla · 3,65 · **371 675 M** | igual | **6 · amarilla · 3,50 · 306 806** | 306 806 |
| Semáforo, normal | 5399 | 4 · verde · 309 852 M | igual | 3 · verde · 302 736 | 302 736 |
| Diferencia entre los dos | **5402, 5719** | **61 823 M** | igual | **4 070 M** | 4 070 |
| Semáforo, EWMA 0,94 | `EJ_SEMAFORO` | 5 · **amarilla** · 3,40 | igual | **4 · verde** · 3,00 | 4 · verde |
| Sin el par: histórico · normal | | 6 · 306 806 · 7 · 241 811 M | igual | 5 · 263 322 · 6 · 220 044 | igual que S |
| Anexo: excepciones de la ventana regulatoria | **3962–3979** y su gemelo de R | 7, entre ellas el 21/07/2025 (14 513 M de exceso) | igual | 6 | 6 |
| EWMA-t: pruebas que pasa | `EJ_REMEDIO` | 1 de 4 | 1 de 4 | 1 de 4 | **2 de 4** (conjunta p = 0,0505) |
| GARCH del 2 en muestra | `EJ_FUGA` | 18 excepciones · p 0,7879 | 17 · 0,6131 | 17 · 0,6131 | 16 · 0,4552 |

**Qué cambia de veredicto.** El titular del capítulo —26 excepciones y Kupiec que rechaza por
poco, p = 0,0336— deja de rechazar con **cualquiera** de las dos escisiones neutralizada, igual
que sin el par de febrero. El R de 5636–5668 y la pregunta de 5773 discuten si excluir el par
«justo a través del umbral» es gobernanza o conveniencia, y lo presentan como la única de las 26
que no es del mercado: son tres eventos, y los dos nuevos no son errores de cotización sino
distribuciones registradas como pérdida, que pide otro argumento. La paradoja del semáforo
(5399–5404) sobrevive en las zonas —el normal en verde y el histórico en amarilla—, pero la
diferencia de capital cae de 61 823 a 4 070 millones, porque la escisión de Grupo Sura es la
mayor excepción de la ventana regulatoria después del par. El EWMA cambia de zona. Y el anexo de
excepciones dice en un comentario que «una de las filas no es un fallo del modelo»: son dos, y
el 21/07/2025 el portafolio cae 5,13 % con el ETF en −0,74 %.

**Recomendación: imprimirla en un bloque.** `EJ_INFORME` (o `EJ_KUPIEC`) imprime Kupiec y el
semáforo con cada escisión en cero y sin las tres anomalías, como ya hace con el par; el
comentario del anexo nombra la segunda fila; y la prosa de 5641, 5660 y 5773, y el resumen de
5840 y 5852, dicen que el rechazo lo cruzan tres ruedas distintas, no una.

## Capítulo 7 · Portafolio

| Cifra | Línea | Tal cual | Sin B: cero · quitar | Sin S: cero · quitar | Sin las dos (cero) |
|---|---|---|---|---|---|
| Grupo Sura: retorno · razón de Sharpe | **4995–5001** | **6,7655 % · −0,0000** | igual · 5,34 · −0,0337 | **9,59 % · +0,0675** | 9,59 · +0,0675 |
| Grupo Sura compuesto, contra el 7,00 % del TES | 4997 | 6,9996 % | igual · 5,48 | **10,07 %** | 10,07 |
| Mínima varianza: Sharpe con w′μ | **5207, 5315, 5648–5653** | **−0,0188** | **+0,0414** · +0,0330 | **+0,0006** · +0,0009 | +0,0582 |
| Mínima varianza: Sharpe real | 5649 | +0,1445 | +0,1942 | +0,1630 | +0,2103 |
| Denominador de la fórmula cerrada | **5177–5185, 5197, 5689** | **−0,0784** | **+0,1754** · +0,1400 | +0,0023 · +0,0036 | +0,2471 |
| Pesos de la fórmula cerrada (w′μ) | 5172–5180 | −147 · 927 · 28 · −708 | 47 · −206 · −30 · 289 | 3 349 · −32 467 · 6 721 · 22 497 | 19 · −165 · 52 · 194 |
| Mínima varianza: pesos | 4489, **4520**, 5204 | 20,76 · **38,13** · 15,97 · 25,14 | 19,71 · **42,16** · 13,81 · 24,32 | 20,53 · 37,96 · 16,56 · 24,95 | 19,52 · 41,97 · 14,35 · 24,17 |
| Mínima varianza: volatilidad | | 23,93 % | 23,59 | 23,90 | 23,57 |
| Tangente sin cortos | **4903, 5086, 5139, 5668, 5674** | 5,52 · 0 · 0 · **94,48** | igual · 1,23 · 0 · 0 · 98,77 | **1,93 · 0 · 13,80 · 84,26** | igual que S |
| Riesgo evitable al mismo w′μ | **4691–4704** | 0,62 pp | **1,09** · 1,23 | **0,44** · 0,45 | 0,75 |
| Riesgo evitable al mismo retorno real | 5213 | 0,47 pp | 0,69 · 0,90 | 0,35 · 0,35 | 0,48 |
| Frontera al mismo riesgo: pesos | | 24,10 · 20,44 · 15,73 · 39,73 | 21,70 · 23,96 · 10,59 · 43,75 | 22,42 · 19,48 · 20,37 · 37,73 | 19,45 · 21,09 · 18,16 · 41,30 |
| CML contra la declarada, de verdad | **5030** | **0,77 pp** (12,60 contra 11,83 %) | **0,06** · 0,41 | 0,72 · 0,67 | **0,00** · −0,30 |
| Máximo Sharpe real, sin tope | **5026, 5671** | 27,6 · 0 · 21,2 · **51,2** | 25,2 · 8,1 · 18,8 · 47,9 | 24,2 · 0 · 28,8 · 47,0 | 22,6 · 5,8 · 26,9 · 44,7 |
| Mínima varianza sobre el TES | 3455 | 3,46 pp · 30 125 M | 4,58 · 40 126 | 3,90 · 34 002 | 4,96 · 43 497 |
| Sacar Grupo Sura: volatilidad de más | 5002 | +0,91 pp | +0,67 | +0,95 | +0,70 |
| Ventana de 250: Banco de Bogotá | | 65,70 % | igual | 62,68 | 62,68 |
| Año 2022: Banco de Bogotá · correlación media | | 24,11 % · 0,043 | 32,83 · 0,070 | igual | 32,83 · 0,070 |

**Qué cambia de signo.** Cuatro lecturas del capítulo dependen de las escisiones:

1. **Grupo Sura «terminó donde habría terminado un TES»** (4995–5001). La coincidencia de
   6,7655 % contra 6,7659 % es la escisión de 2025: sin ella rindió 9,59 % y su razón es +0,0675.
   La lectura que el capítulo saca —no se juzgan los activos de uno en uno— sigue en pie, pero no
   con este ejemplo.
2. **La razón de Sharpe negativa de la mínima varianza** (5207, 5315 y la pregunta de 5648). El
   capítulo dice que el signo «es de la convención»; también es de las escisiones: con cualquiera
   de las dos en cero la razón con w′μ sale positiva (de +0,0006 a +0,0582).
3. **El denominador negativo de la fórmula cerrada** (5177–5185). Su signo es el de lo que la
   mínima varianza rinde sobre la tasa libre, y sin la escisión de 2022 rinde 7,74 % contra
   6,7659 %: el denominador es +0,1754 y la cartera ya no cae «en la rama equivocada», aunque
   sigue con cortos (47 · −206 · −30 · 289). Sin la de 2025 queda en +0,0023, casi cero, y los
   pesos explotan (−32 467 %). La lección del R3 —una fórmula cerrada trae un supuesto que nadie
   comprueba— sale reforzada; el diagnóstico «el signo es de la convención» queda corto.
4. **«La recta gana 0,77 pp, cuatro veces menos de lo que la convención sugiere»** (5030). Sin
   la escisión de 2022 la CML gana 0,06 pp; sin las dos, nada; y quitando las dos ruedas, pierde
   0,30.

Lo que sobrevive: maximizar el Sharpe concentra (el máximo real sigue poniendo entre el 44,7 y el
51,2 % en ISA, sobre el tope); la mínima varianza carga la mano en Banco de Bogotá (más aún, 42 %);
la declarada sigue por dentro de la frontera; Grupo Sura sigue siendo el emisor cuya salida menos
cuesta. La tangente sin cortos sí cambia de forma sin la de 2025 —entra Grupo Sura con 13,80 % e
ISA baja a 84,26 %—, y el gancho de 5139 («94,48 % en un solo emisor») cambia de cifra pero no de
argumento.

**Recomendación: imprimirla en un bloque.** `EJ_TANGENTE` imprime la fila de Grupo Sura, la de la
mínima varianza, el denominador y la comparación con la CML con las dos escisiones en cero, y la
prosa de 4995–5001, 5030 y 5177–5185 dice qué parte de cada lectura es de la convención y qué
parte de las escisiones. La pregunta de 5648 se revisa: su premisa (Sharpe −0,0188) depende de
dos ruedas.

---

## Lo que esto toca fuera de los capítulos 1 a 7 (sin editar)

- **`CLAUDE.md`** repite cuatro de estas lecturas como resultados del curso: el ejemplo de la
  zona ciega 10 (−0,08 % en 2022), «el VaR histórico son dos días» (8/6/2022 y 11/3/2020), la
  razón de Sharpe de Grupo Sura (−0,0000) y «el denominador negativo de la fórmula cerrada es de
  la convención».
- **Los talleres de capítulo, el T1, el T2 y el T3** usan el mismo panel y no se midieron. El T3
  hace el backtest del capítulo 6 sobre las carteras que reoptimiza el comité, y ahí una sola
  excepción decide el veredicto.
- **Los laboratorios** de los capítulos 1 a 7 llevan la serie tal cual y no se recalcularon; los
  que más pueden moverse son el del 6 (170 combinaciones de ventana y nivel) y las mallas del 7.

## Archivos

| Archivo | Qué hace |
|---|---|
| `escisiones/panel_variantes.py` | arma las seis variantes del panel y comprueba que la rueda quedó en cero o fuera |
| `escisiones/correr_bloques.py` | corre los bloques de Python de los capítulos 1 a 7 sobre cada variante (`salidas/0N.json`, fuera de git) |
| `escisiones/comparar.py` | imprime, bloque por bloque, cada línea de salida que cambia (`salidas/diff_0N.txt`) |
| `escisiones/cifras_extra.py` | las cifras de prosa del 1 y la tabla de tramos del 2 que ningún bloque imprime |
| `escisiones/excepciones_hist.py` | las 26 excepciones del VaR histórico, con las tres ruedas que no son del mercado |
| `escisiones/reproducir.sh` | todo lo anterior, en orden |
