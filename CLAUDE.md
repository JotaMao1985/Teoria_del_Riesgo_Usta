# Teoría del Riesgo — contexto del proyecto

Material de estudio autónomo del espacio académico **Teoría del Riesgo** (Universidad Santo
Tomás, Estadística, periodo 8, 2 créditos, 2026-II). Quince capítulos, cada uno un archivo
HTML autocontenido que se abre con doble clic.

**El plan es la fuente de verdad:** [`PLAN_MATERIAL_TEORIA_DEL_RIESGO.md`](PLAN_MATERIAL_TEORIA_DEL_RIESGO.md).
Trae las decisiones de arquitectura (D1–D9), el detalle capítulo por capítulo, la lista de
tareas con sus criterios de aceptación y el registro de ejecución. Léalo antes de tocar nada.

Las convenciones de autoría están en [`Material html/README.md`](Material%20html/README.md).

## Estado

| Fase | Estado |
|---|---|
| 0 · Fundación (T1–T5) | ✅ completada 2026-08-07 · punto de control A aprobado |
| 1 · Piloto: capítulo 4 (VaR) — tarea 6 | ✅ completada 2026-08-08 · punto de control B **aprobado** |
| 2 · Unidad 1 (T7–T11, 11-bis) | ✅ completada 2026-08-10 · los **seis capítulos** pasan las doce reglas · punto de control C **aprobado** |
| 3 · Unidad 2 (T12–T15) | ✅ las cuatro tareas terminadas · **T12 y T13, capítulos 7 y 8, el 2026-08-24** · **T14, capítulo 9, el 2026-09-29** · **T15, capítulo 10 y su taller, el 2026-10-01** · el punto de control D **espera la revisión del usuario** |
| 4 · Unidad 3 (T16–T20) | ✅ las cinco tareas terminadas · **T16 y T17, capítulos 11 y 12, el 2026-09-05** · **T18, capítulo 13, el 2026-12-08**, con su taller `TDR-13.qmd` · **T19, capítulo 14, el 2026-12-08**, con `TDR-14.qmd` · **T20, capítulo 15, el 2026-12-11**, con `TDR-15.qmd` · el instrumento calificado de la unidad 3, el T4, publicado el 2026-12-14 · falta el punto de control E |
| Auditoría del capítulo 7 | ✅ cerrada 2026-09-13 · **los 5 graves, los 10 medios y los 16 menores** · alcanzó a los capítulos 2, 8, 11 y 12 y a TR-CORE |
| Auditoría del capítulo 9 | ✅ cerrada 2026-09-30 · cinco revisores · **la curva pasó a efectiva anual** y se cerraron los 5 graves · `AUDITORIA_CAP9.md` |
| Segunda revisión del capítulo 9 | 🟡 2026-10-07 · los 2 altos y M1–M13 corregidos · **M14 y M15 (mercado de TES, plegar D-D) esperan la decisión del usuario** · `AUDITORIA_CAP9_REVISION.md` |
| Auditoría del capítulo 10 | ✅ 2026-11-03 · cinco revisores · ningún error de cálculo · **los 4 altos y los 11 medios corregidos**; los menores, casi todos por la mejora del 2026-12-03 y el resto el 2026-12-08 · `AUDITORIA_CAP10.md` |
| Taller calificado de la U2 (T2) | ✅ 2026-10-05 · `Material html/T2_TDR_Taller_unidad_2.html`, enlazado desde el portal · plan privado en `talleres/clave/T2/PLAN_TDR-U2T.md` |
| Taller calificado del corte III (T3) | ✅ 2026-11-07 · integrador de los capítulos 1–10 · `Material html/T3_TDR_Taller_integrador.html`, enlazado desde el portal · **sustituye al proyecto integrador** (`talleres/PLAN_TDR-PI.md`) · plan privado en `talleres/clave/T3/PLAN_TDR-T3.md` |
| Taller calificado de la U3 (T4) | ✅ 2026-12-14 · capítulos 11–15 · `Material html/T4_TDR_Taller_unidad_3.html`, enlazado desde el portal · clave, rúbrica y verificador privados en `talleres/clave/T4/` · **no se aplicó**: el curso 2026-II cerró antes, y el guion de calificación (T4-11) no se escribió |
| 5 · Portal y Quarto | 🟡 **T21, el portal definitivo, el 2026-12-15**: `index.html` deja de ser provisional y cada capítulo enlaza en su pie a sus vecinos y al portal · T22 (los talleres) hecha en lo que el curso necesitó: los quince `.qmd`, el T2, el T3 y el T4 |
| Gestión documental (F0–F4) | ✅ 2026-11-11 · vault, 69 referencias en Zotero, circuito de citas (reglas 18–24, tope 420 KB), línea base del capítulo 1 · PC1–PC4 aprobados |
| Mejora del capítulo 1 | 🟡 2026-11-12 · fases 0–8 hechas: **40 afirmaciones citadas y verificadas** por un lector independiente, rebalanceo diario y cinco convenciones declaradas, derivación de la brecha por Jensen, normas en la CBF, R6 con las definiciones vigentes; ninguna afirmación de la línea base queda por revisar · **espera el PC5** · `PLAN_TAREA_CAPITULO_01_CONTENIDO.md` |
| Mejora del capítulo 3 | 🟡 2026-11-13 · fases 0–8: **15 citas verificadas** (comunicado del Nobel de 1990, información científica del Nobel de 2013, tasa de política del Banco de la República, reglamento del ICOLCAP, Decreto 2555), `ee8bfc3` traído, el error estándar de Newey-West, el rezago del ETF medido, la diversificación exacta, la anatomía de la regresión y la derivación del suelo; ninguna afirmación de la línea base queda por revisar · **espera la revisión del docente** · `PLAN_TAREA_CAPITULO_03_CONTENIDO.md` |
| Mejora del capítulo 4 | 🟡 2026-11-13 · fases 0–8: **6 citas verificadas** (Basilea 1996, SIAR/CBF y los cuatro hitos de la línea de tiempo, tres de ellos reescritos porque la fuente no decía lo que se les atribuía; el informe del Grupo de los Treinta de 1993 entró a Zotero), la séptima convención medida en dinero, el cuantil de tipo 7 descompuesto en las dos ruedas que lo deciden, la derivación de Euler y la del (1 − k/h), la fragilidad de ν y el error estándar del Montecarlo nombrado como convención · **las 153 afirmaciones en estado final** (146 resueltas, 6 verificadas, 1 eliminada) y 125 cifras del diff auditadas · **cerrado contra la «Verificación» del plan el 2026-11-14**: las seis citas en «respalda» (la de la CBF tras dos rondas más, con el texto vigente copiado del visor), recorrido a 375 px y ninguna afirmación sin clase · **espera la revisión del docente** · `PLAN_TAREA_CAPITULO_04_CONTENIDO.md` |
| Mejora del capítulo 2 | 🟡 2026-11-12 · fases 0–8 hechas: **26 afirmaciones citadas y verificadas** (Nobel 2003, Engle 2001, RiskMetrics, Cont, FRTB, Basilea 1996, NIST, `arch`, `rugarch`), el porqué de `arch` contra `rugarch` corregido aquí y en los capítulos 1 y 7, la persistencia por tramos, la anatomía del GARCH y la derivación del pronóstico; ninguna afirmación de la línea base queda por revisar · **espera la revisión del docente** · `PLAN_TAREA_CAPITULO_02_CONTENIDO.md` |
| Mejora del capítulo 5 | 🟡 2026-11-16 · fases 0–8: **16 citas verificadas en cinco rondas** (Acerbi y Tasche 2002, documento de consulta del FRTB de 2013, FRTB 2016, MAR33 vigente leído el 16/11/2026, enmienda de 1996, CBF), la garantía de coherencia atribuida al ES exacto y no a la convención, el ES a diez días medido como pide MAR33.4, la séptima convención declarada con el fondo rebalanceado al lado, el +16 % puesto a prueba año por año; **las 337 afirmaciones de la línea base en estado final** (326 resueltas, 11 eliminadas) y tres auditorías de cierre · **espera la revisión del docente** · `PLAN_TAREA_CAPITULO_05_CONTENIDO.md` |
| Mejora del capítulo 6 | 🟡 2026-11-16 · fases 0–8: **26 citas en «respalda» tras cuatro rondas** (marco de backtesting y enmienda de 1996, MAR32 —entró a Zotero en la tanda 06— y MAR33 vigentes, Kupiec en su documento de trabajo FEDS 95-24, Acerbi y Székely en la reimpresión de MSCI, la CBF leída en el visor el 16/11/2026 y la CE 018 de 2021; Christoffersen sin versión abierta, nombrado sin atribuirle frases), el semáforo presentado como el de 1996 con el vigente al lado, el capital como el de un banco hipotético, la convención w′r y la excepción de ν declaradas, los críticos de Acerbi-Székely con su semilla y los de la t al lado; **las 361 afirmaciones de la línea base en estado final** (352 resueltas, 9 eliminadas) y tres auditorías de cierre · **espera la revisión del docente** · `PLAN_TAREA_CAPITULO_06_CONTENIDO.md` |
| Mejora del capítulo 7 | 🟡 2026-11-16 · fases 0–6: **11 citas en «respalda» tras tres rondas** (Fama y French 2004, Sharpe 1994 y `quadprog` —los dos entraron a Zotero en la tanda 07—, el comunicado del Nobel de 1990, el Decreto 2555 vigente leído el 16/11/2026 y Rockafellar y Uryasev en su versión de trabajo de 1999; Markowitz 1952 sigue sin acceso), la séptima convención aplicada a las lecturas de la frontera y del cuestionario, el titular de la sección 6 atribuido al par de febrero de 2025, la recomendación del acta puesta de acuerdo con la frontera, el TES como idealización del activo libre de riesgo y el régimen dicho solo con artículo; **las 361 afirmaciones de la línea base en estado final** (355 resueltas, 6 eliminadas) y tres auditorías de cierre · la sangría del cuerpo se redujo a la mitad en un commit aparte (`2359ae8`) para caber en 420 KB · **espera la revisión del docente** · `PLAN_TAREA_CAPITULO_07_CONTENIDO.md` |

| Mejora del capítulo 8 | 🟡 2026-11-17 · fases 0–6: **20 citas en «respalda» tras nueve rondas** (Rockafellar y Uryasev en sus versiones de trabajo de 1999 y 2001 —la de 2002 y `lpSolve` entraron a Zotero en la tanda 08—, Acerbi y Tasche, MAR33, la CBF 1.1.2.91 a. y dos avisos 6-K de Grupo Aval, tanda 08b), la rueda del 31/03/2022 que decide la cola al 99 % identificada como la **escisión de BAC Holding International** que el cierre ajustado no recoge —y la de Grupo Sura del 21/07/2025—, declaradas en el manifiesto; la ganancia de optimizar la cola descompuesta (casi toda se consigue cambiando de w′μ: 7 millones a igual w′μ), la equivalencia con la normal dicha a igual retorno, el CVaR definido como promedio de los VaR y el desempeño fuera de muestra en el bloque; **las 315 afirmaciones de la línea base en estado final** y tres auditorías de cierre · **espera la revisión del docente** · `PLAN_TAREA_CAPITULO_08_CONTENIDO.md` |

| Mejora del capítulo 9 | 🟡 2026-12-02 · fases 0–6: **17 citas en «respalda» tras tres rondas** (Arango, Melo y Vásquez 2002 leído entero; la Resolución 1002 de 2026, art. 5, 6, 7 y 18; las fichas de SUAMECA, que **ya declaran la capitalización efectiva anual**), la prueba de la octava convención pasada al SEN congelado del 30/12/2025 (+6 pb contra +89, de −8 a +6 contra +76 a +89 con cualquier agregación), lo que se decía del Banco en presente atado a su ficha, el error de índices de la sección 5, la pendiente medida sobre el P&L del tramo (añade un punto de R²), la tasa del curso plegada (M15) y el mercado de TES en un plegable (M14); **las 329 afirmaciones de la línea base en estado final** (316 resueltas, 13 eliminadas) y tres auditorías de cierre · **espera la revisión del docente** · `PLAN_TAREA_CAPITULO_09_CONTENIDO.md` |

| Mejora del capítulo 10 | 🟡 2026-12-03 · fases 0–6: **29 citas en «respalda» tras cinco rondas** (QuantLib 1.43 y RQuantLib 0.4.28 en su código y su ayuda, la ficha de SUAMECA, Macaulay 1938 en el NBER, la Resolución 1002, la Ley 51, la **Ley 2578 de 2026** —entró a Zotero en la tanda 10—, el Decreto 2555, la CBF, la CE 016 de 2008, la CE 018 de 2021, y el LCR y el NSFR de Basilea leídos enteros), **los dos DV01 nombrados** (176,91 por la TIR y 176,21 por la curva, con 325 499 y 326 781 de nominal), el 9 de julio en el calendario del bloque, T+0 probado contra T−1, T+1 y T+2, las versiones impresas, la sección 6 rehecha sobre los textos leídos y el segundo R3 cambiado de tipo (C10-C); **las 331 afirmaciones de la línea base en estado final** (324 resueltas, 7 eliminadas) y tres auditorías de cierre · **espera la revisión del docente** · `PLAN_TAREA_CAPITULO_10_CONTENIDO.md` |

| Mejora del capítulo 11 | 🟡 2026-12-07 · fases 0–6: **3 citas en «respalda» tras dos rondas** (Merton en su documento de trabajo 574-71 del MIT de 1971, y el Decreto 2555 vigente leído el 7/12/2026 en dos sitios: la cámara de riesgo central, 2.13.1.1.7 y 2.13.1.1.9, y el régimen de derivados de las AFP, 2.6.12.1.2, subnumeral 3.5 —el Decreto 1013 de 2026 no toca esos pasajes—), **el par de febrero de 2025 decide la ventana** (sin él la de 250 ruedas sale 2 624 millones más barata y no 3 560 más cara), la deriva del precio separada de la media de los logaritmos (el error del R3 son 6 598 millones, no 1 520), la frontera y el cruce impresos, cuatro derivaciones y dos anatomías, los dos R3 reescritos para que no se resuelvan leyendo un nombre; **las 226 afirmaciones de la línea base en estado final** (223 resueltas, 3 eliminadas) y tres auditorías de cierre · **espera la revisión del docente** · `PLAN_TAREA_CAPITULO_11_CONTENIDO.md` |

| Mejora del capítulo 12 | 🟡 2026-12-08 · fases 0–6: **6 citas en «respalda» tras dos rondas** (el comunicado y la información científica del Nobel de 1997, Merton en su documento de trabajo 574-71 de 1971 y el Decreto 2555, subnumeral 3.5 del 2.6.12.1.2, para lo que el fondo puede vender), **la cobertura descompuesta** (con la σ que cada ventana tuvo de verdad la desviación baja a 9,7326, bajo el mundo del modelo; el 3,56 es una de 27 particiones, que van de 3,56 a 5,17), el P&L leído rueda a rueda con un paso algebraico nuevo, la convergencia por paridad (los n pares cruzan la fórmula en 68 y los impares en 361), la razón de varianzas por fases (125 de 126 bajo 1, magnitud de 0,14 a 1,02) y el R3 del Montecarlo rehecho para que no se resuelva por descarte; **las 376 afirmaciones de la línea base en estado final** (357 resueltas, 19 eliminadas) tras tres auditorías de cierre · **espera la revisión del docente** · `PLAN_TAREA_CAPITULO_12_CONTENIDO.md` |

| Escisiones en los capítulos 1 a 7 | 🟡 2026-12-03 · el informe `INFORME_ESCISIONES_CAP01-07.md` (cf6bde7) **aplicado**: los bloques del 1, 2, 3, 4, 5, 6 y 7 imprimen sus lecturas con la rueda de cada escisión en cero y la prosa dice qué parte es de la convención y qué parte de las escisiones; en el 7 se acortaron los separadores de comentario y los espacios de las mallas para caber en 420 KB (sin tocar un valor) · una auditoría de cifras con contexto limpio dejó doce hallazgos, todos corregidos (la fecha de la escisión de 2022 es el 25 de marzo y el 31 la rueda; el +0,0006 de la mínima varianza sin la de 2025 es ruido; «dos defectos del panel» pasó a tres) · **los laboratorios del 6 y del 7 se midieron el 2026-12-08** (el del 6: con la de Grupo Sura en cero la independencia la pasan seis celdas y ninguna la conjunta; con la del Banco de Bogotá en cero, dos están en las dos listas; el del 7: con la del Banco de Bogotá en cero entran dos ventanas de 625 ruedas entre las cercanas al panel, y la celda del 76,59 % baja a 74,89 % con la de Grupo Sura en cero) y su pregunta lo dice; el 7 quedó a 26 bytes del tope · **los talleres 1 a 7 y el U1 se alinearon el mismo día**: cada uno avisa dónde una escisión puede decidir su respuesta, pide entregarla con el panel tal cual y con la rueda en cero (es una cota) y trae una cifra de control que no es respuesta (σ del portafolio 1,5713 % con las dos en cero; β 0,6794; w′μ de la declarada 9,23 %); el mayor rebalanceo del taller 7, el del 4/04/2022, es la escisión del Banco de Bogotá, y el 7.1 del taller 5 mide el ES a diez días como el capítulo (+41,6 %, no el +54,6 % escalado por √10); los ocho se renderizan · espera la revisión del docente |

✅ **Pendientes cerrados el 2026-12-08, después de publicar el 12.** El registrador de afirmaciones, las páginas finales en
Zotero y la pista de los dos puntos del 2, descritos donde estaban. Además: **los ejes de Plotly de los doce capítulos
pintaban los miles con punto** (`separators: ',.'`, «−60.000») donde la prosa usa espacio; ahora es `', '` (81 gráficas, sin
cambiar un byte de peso). Los talleres calificados T1 y T3 traen el mismo `',.'` y no se tocaron: se arman desde
`_plantilla/` y la regla 3 exige el mismo archivo byte a byte. Las cifras partidas entre dos líneas en el teléfono —el espacio
de miles no es U+00A0— siguen igual en todo el curso. De los menores de la auditoría del 10 quedaban dos: el título del eje
de `cap10-aprox`, que se cortaba a 375 px, y un «aunque» que anunciaba una sorpresa donde 3,5² ≈ 12 la explica.

⚠️ **Lo que el capítulo 15 (2026-12-11, tarea 20) dejó dicho para los demás.**

- **Al panel le faltan 39 días hábiles que no son festivos de la Ley 51**, y el manifiesto no lo declara.
  Uno es el **13 de marzo de 2020**: el 17,76 % del 16 de marzo, la peor rueda del curso y la que citan casi
  todos los capítulos, cubre dos sesiones. Los demás caen sobre todo en 2018–2019 y 2023–2024. No se sabe si
  la bolsa cerró esos días o si Yahoo no los trae, y lo que mueven en los capítulos 1 a 14 no se ha medido:
  es el quinto defecto del panel, y va aparte.
- **La EVT no es inmune a los defectos del panel.** ξ del portafolio es 0,3690 (EE 0,1273) sobre 96 excesos;
  sin el par baja a 0,3216 y el ES al 99,9 % de 16,01 a 13,66 %, y con las escisiones en cero sube a 16,55.
  El nivel de retorno a diez años de la GEV pasa de 10,05 a 8,68 %. **Toda cifra al 99,9 % dice su umbral y
  con qué panel salió.**
- **μ de la GEV no es la peor rueda de un mes típico**: es el punto donde la GEV vale e⁻¹ (1,93 %); la
  mediana de los máximos mensuales es 2,26 %. Y **una diagonal y = x dibujada con dos puntos sobre un eje
  logarítmico no es una diagonal**: Plotly une los puntos en pantalla, y la gráfica de concentración decía lo
  contrario de su pie. Se traza con los mismos x de la curva.
- **El S&P 500 tiene otro calendario**: 2 009 rendimientos contra 1 916, y 1 867 fechas comunes. Su ξ no se
  midió en el capítulo (con el mismo método sale cerca de 0,20), así que «la misma forma» no se puede decir.
- **La cola conjunta la rechaza la normal y no fija los grados de la t**: cinco ruedas conjuntas al 99 % en
  Ecopetrol y Grupo Sura contra 0,6 de la normal con la ρ de la τ y 2,8 de la t de 4 grados; 19 contra 3,4
  en las seis parejas. Los 4 grados se declararon.
- **El fondo no mide su riesgo operativo con su registro**: el valor de la exposición de una AFP es el 16 %
  de sus comisiones de administración, rebajable hasta el 12 % con la autoevaluación del anexo 14 (Decreto
  2555, 2.6.1.1.7; CBF 1.1.3.128–1.1.3.131), y la circular le pide el registro de eventos a todas las
  vigiladas (1.1.3.134–1.1.3.135). **Es «exposición», no «capital»**: la auditoría de afirmaciones lo tumbó
  en la portada, el R6, el R7 y el cuestionario. El SARO ya no existe con ese nombre, y el anexo 14 no se leyó.
- **`pyextremes` pide una serie con fechas**: sirve para el portafolio y no para los siniestros daneses, que
  van con `scipy`. Su argumento `r` decide qué excesos cercanos se agrupan; el capítulo usa `r = '0h'`.
- **Las dos auditorías de cierre volvieron a encontrar cosas distintas**: la de cifras, cinco errores de
  conteo y una gráfica; la de afirmaciones, diez graves, entre ellos un R3 cuya explicación se contradecía y
  un distractor defendible. Ninguna habría cazado lo de la otra.
- **El 15 pesa 362 de 420 KB.** El taller 15 pide el intervalo del VaR por tres vías, un umbral declarado
  sobre un emisor asignado, un backtest rodante de la EVT, la cópula de una pareja con los grados por perfil
  y la aproximación de una sola pérdida contra la distribución agregada. Sus resultados no se anotan aquí.

⚠️ **Lo que el capítulo 14 (2026-12-08, tarea 19) dejó dicho para los demás.**

- **El Hosmer-Lemeshow sobre una prueba externa se compara con una ji cuadrado de g grados, no de g − 2.**
  Los g − 2 son de cuando las PD se estiman sobre los mismos créditos en que se mide; con las PD fijadas
  antes de mirar la prueba, cada decil aporta un término de un grado. El capítulo lo escribió primero con 8 y
  lo destapó la simulación hecha para el taller: la logística pasa de p 0,82 a **0,9282** y el XGBoost
  profundo recalibrado de 0,0187 a **0,0492**. **Todo HL del curso dice sobre qué muestra se calculó.**
- **La fuga de los R3 no es la del plan.** El archivo no trae ninguna variable posterior al incumplimiento: la
  IA mide el AUC sobre los mil créditos, entrenamiento incluido (XGBoost le saca 0,0774 a la logística; en
  prueba, 0,0089 con z = 0,52). Y el PSI de 0,31 del plan pasó a un PSI calculado con los deciles de cada
  muestra, que vale 0,0000 con cualquier población.
- **El PSI no ve la prevalencia y su ruido depende del tamaño.** Pasar del 30 % al 5 % de malos divide la
  pérdida esperada por seis y da un PSI de 0,0803, bajo 0,1; con 700 y 300 créditos el percentil 95 sin cambio
  ya es 0,0806. Los umbrales de 0,1 y 0,25 se citan con du Pisanie y coautores (2023), que los atribuyen a
  Lewis, y la distribución ji cuadrado con Potgieter y coautores (2025).
- **Una sola partición no decide la comparación de modelos ni el efecto de quitar la edad.** XGBoost gana por
  0,0089 con error estándar 0,0171; sin la edad la logística aprueba a 19 de los 80 jóvenes malos en vez de 17
  y la brecha de aprobación se cierra 3,7 puntos. Son dos créditos, y el capítulo lo dice así.
- **La aumentación difusa con las PD del modelo de los aceptados devuelve ese mismo modelo** (hasta 1e-8): no
  corrige nada que el modelo no vea.
- **Las administradoras de fondos de pensiones no están obligadas a las instrucciones de riesgo de crédito de
  la Circular Básica Financiera** (1.1.2.8 a.), y el 1.1.3.4 las exceptúa del modelo de riesgo de crédito;
  contrastada el 2026-12-08. La validación del capítulo es la que se le pediría a un banco, y el capítulo lo
  dice: es lo mismo que el 6 con el capital.
- **La Ley 1266 pone el «por escrito» en la entidad**: el solicitante rechazado puede pedirle que le indique
  por escrito las razones objetivas (art. 10, parágrafo 1, modificado por la Ley 2157 de 2021). El
  verificador tumbó la primera redacción, que lo ponía en el solicitante.
- **El 14 quedó en unos 412 de 420 KB.** Las 26 afirmaciones citadas pasaron a «respalda», 19 a la primera
  ronda y 7 en la segunda.
- **El taller 14 pide medir lo que el capítulo deja abierto**: los grados del HL, el error estándar de la
  diferencia de AUC por tres vías, el corte y la recalibración elegidos sobre la prueba contra elegidos con
  validación interna, el PSI en las diez particiones y con permutación, SHAP en las diez y el efecto de quitar
  la edad con su intervalo. Sus resultados no se anotan aquí.

⚠️ **Lo que el capítulo 13 (2026-12-08, tarea 18) dejó dicho para los demás.**

- **La tabla de códigos del German Credit de UCI está equivocada** en ocho columnas (Grömping, 2019, pp. 3 y
  7, en Zotero como `gromping2019`). El CSV trae las etiquetas de UCI; el capítulo las recodifica con la tabla
  corregida en un diccionario `NIVELES` que va idéntico en los ocho bloques: en el ahorro, «no known savings»
  es **≥ 1 000 DM** y «<100» es **sin ahorros**. **El capítulo 14 usa esa misma tabla o declara por qué no.**
  Los números del archivo coinciden con la fuente alemana salvo diez registros con erratas en el monto o la
  edad (p. 8), y **el monto no son marcos**: es una transformación monótona desconocida (p. 4).
- **La prevalencia del 5 % es una decisión declarada**: el archivo tiene 30 % de malos por diseño. Toda PD
  del 14 dice en cuál de las dos está.
- **La partición es determinista y estratificada** —posiciones 2, 5 y 8 de cada diez, por clase— y da lo
  mismo en Python y en R. **Una sola partición no decide nada con mil créditos**: XGBoost gana en la del
  capítulo y en 3 de 10. La configuración probada es una (profundidad 2, tasa 0,1, 200 árboles, sin ajustar),
  y el capítulo ya no dice que «ningún modelo más flexible» gane.
- **La fuga del escalador es inerte en una logística sin penalización** (0,7598 = 0,7598): el R3 de la
  sección 3 usa la de las tasas por categoría, que sí se ve. Desviación declarada del plan.
- **La importancia de XGBoost no explica nada sola**: el monto es la variable con más ganancia y en la
  logística no tiene efecto lineal porque se mueve con el plazo (correlación 0,6176; sin el plazo, 0,1167 con
  EE 0,0352). Dónde cortan los árboles no se midió. Es lo que el 14 tiene que explicar con SHAP.
- ✅ **Zotero**: el número de informe de Grömping entró en `extra` (la tanda lo mandó como `VL`, ya corregida
  a `SN`) y se pasó a `reportNumber` el 2026-12-08; la referencia sale ya con «04/2019». Escribir el campo
  en la interfaz desde un agente no lo guarda —el texto se ve y Zotero no lo registra—: lo que funcionó fue
  **Herramientas → Desarrollador → Ejecutar JavaScript** con `item.setField(...)` y `await item.saveTx()`.
- **El taller 13 (`TDR-13.qmd`) asigna una partición por documento** (`DOCUMENTO %% 9 + 1`, nunca la del
  capítulo), mide qué rompe y qué no la tabla de UCI, pone la prevalencia en rango, compara las dos fugas
  —la del escalador también con penalización— y obliga a ajustar XGBoost con una validación interna y a
  ponerlo al lado del ajuste que mira la prueba. Sus resultados no se anotan aquí.

⚠️ **Lo que la mejora del capítulo 12 (2026-12-08) dejó dicho para los demás.**

- **La razón 3,56 de la cobertura es la partición más favorable de 27.** Las quince ventanas empiezan en la primera
  rueda; corriendo el inicio caben 27 particiones del panel, con desviaciones de 53,5594 a 77,8204, o de **3,56 a 5,17**
  veces la del modelo. El capítulo dice ahora «al menos 3,56». Y **casi toda la brecha es no saber σ**: cubriendo cada
  ventana con la σ que tuvo de verdad, la desviación baja a **9,7326**, por debajo de los 15,0451 del mundo del modelo,
  y el signo del P&L es el de σ del panel menos σ de la ventana en las quince. Rebalancear más no lo arregla porque ni el
  error de σ ni un salto se reparten entre más rebalanceos.
- **El P&L se lee rueda a rueda**: ½ΓS²[σ²δt − (δS/S)²] reproduce el del bloque con correlación 0,998, y en la ventana
  de febrero de 2020 una sola rueda, el 9 de marzo, se lleva 47,6707 de los 69,5328 COP perdidos. La derivación tiene
  ahora el paso algebraico que faltaba (δΠ = −δC + ΔδS + r(C − ΔS)δt), así que **la expresión es el paso 5, no el 4**.
- **La convergencia del árbol se lee por paridad**: los n pares cruzan la fórmula en 68 y los impares en 361 (y otra vez
  en 1 253); de 68 a 359 los dos quedan por encima. `cap12-conv` dibuja dos trazas, y su pie ya no habla de cambios de
  signo.
- **La raíz del tiempo tiene dirección clara y magnitud sin fijar**: a seis meses la VR queda bajo 1 en 125 de las 126
  fases disjuntas, pero esas fases van de 0,14 a 1,02. En el extremo corto la dirección la deciden dos ruedas: a 21 la VR
  es 0,9258 y con la rueda del 19 de febrero de 2025 igual a la del 18, 1,0002. Las fases comparten datos y no son 126
  pruebas.
- **«Sin el par» son dos cosas en el curso.** El 11 quita las dos ruedas (la σ de 250 ruedas, 33,2533 %); el 12 pone la
  rueda del 19 igual a la del 18 (33,1201 %). Cada capítulo dice cuál usa.
- **Un R3 que añade una línea mueve `lineaCorrecta` en un solo lenguaje.** Al añadir la línea del error estándar al
  Montecarlo de la IA, Python pasó a la 13 y R se quedó apuntando a `precio <- mean(pago)`: la zona ciega 3 otra vez.
  Solo la cazó responderlo en pantalla en las dos pestañas.
- **Un laboratorio se comparaba consigo mismo**: con K = 1 800, el valor por omisión, la lectura de la vega decía que
  la curva «va por debajo» de la de referencia, que era ella misma. Y llamaba «del dinero» a K = 1 800 con S₀ = 1 782.
- **Los auditores de afirmaciones encontraron 35 frases por corregir en un capítulo ya auditado en cifras**: distractores
  defendibles (el diferencial de compraventa sí baja la VR; B también admite una σ por año), atribuciones sin pasaje
  (Boyle, Hammersley y Morton: salieron), causales sobre la práctica sin fuente («el error más común», «la razón por la
  que la fórmula sigue en uso»), colores mal nombrados en tres pies («azul» donde la línea es violeta) y una frase de la
  mejora que decía «no del destino» donde era «no solo del destino». **La auditoría de afirmaciones no sustituye a la de
  cifras ni al revés.**
- ✅ **`registrar_afirmaciones.py` fallaba en el 10, el 11 y el 12 después del cierre** (91, 19 y 35 notas que el inventario
  clasificó `citada` y la mejora resolvió sin cita). **Se cerró el 2026-12-08 como en los capítulos 1 a 9, sin aflojar el
  registrador**: tres lectores con contexto limpio decidieron nota por nota, y 69 quedaron enlazadas a la cita verificada que
  las cubre y 74 con su clase real; 2 ya no estaban. Las notas de comentarios de código (`sx`) nunca son `citada`. Lo que
  seguía atribuyendo algo sin cita se arregló en el HTML: el recuadro «Futuro contra forward» del 11 ya no invoca «un
  resultado conocido»; en el 12, la edad del universo lleva la cita de Planck que el 1 verificó, y salieron «y es el
  clásico», «el método habitual», «para la mayoría de esos pagos» y el nombre *charm*; en el 10, el alcance del NSFR se apoya
  en el párrafo 50 de d295, copiado al vault. Los doce registros se regeneran y la regla 23 pasa.
- **El 12 gastó su presupuesto de peso** (15 KB): se recortó prosa repetida de 20 párrafos sin tocar una cifra impresa.
  Queda en unos **403 de 420 KB**.
- **El taller 12 se alineó el 2026-12-08**: pide las σ y la razón de varianzas con el par y sin él («sin el par» como en el
  12), la razón por fases, la cobertura por particiones, con la σ de cada ventana y rueda a rueda (paso 5), N(d₁) y N(d₂)
  con su medida, el árbol por paridad con su amplitud, el supuesto de que el fondo puede vender la call y, para quien
  tenga Banco de Bogotá, la escisión de 2022 en la cobertura; toda cifra
  aproximada va con su aproximación. Se reescribieron además las instrucciones de las griegas (1.1) y del remuestreo (3.1),
  que no se sostenían al medirlas. Sus resultados no se anotan aquí.

⚠️ **Lo que la mejora del capítulo 11 (2026-12-07) dejó dicho para los demás.**

- **Las cuatro ventanas de σ del 11 contienen el par defectuoso de febrero de 2025, y el par decide la comparación.**
  Con el par, la ventana de 250 ruedas encarece la put 3 560 millones; sin él la abarata **2 624** contra el panel sin el
  par (33,2533 % contra 37,2235 %), y la de 500 queda más baja todavía. Sobre el panel entero el par sube la call y la put
  6,9924 COP, **942 millones cada una**. El bloque de la sección 2 imprime las dos tablas; ninguna cifra se cambió. Es el
  4, el 7, el 8 y el 12 otra vez: **una ventana corta se lee con el par y sin él**.
- **«La deriva real» eran dos números.** 9,0576 % es la media anual de los logaritmos; la deriva del precio, la que va en
  la probabilidad real de un árbol, es esa más σ²/2: **16,5264 %**. Con ella la p real es 0,587756, la call mal valorada
  307,9965 y el error del R3 **6 598 millones**, no 1 520. Y 16,5264 % es lo que el panel estima, no lo que el precio hizo
  (de 895 a 1 782 son 9,0576 % continuo). Todo capítulo que hable de «la deriva» dice cuál de las dos.
- **El 11 no decía si el fondo puede vender el forward.** El Decreto 2555, art. 2.6.12.1.2, subnumeral 3.5, separa los
  derivados de cobertura —con documentación y efectividad— de los de inversión, que pasan por una cámara y no admiten
  posiciones netas vendedoras. Vender el forward o comprar la put sobre acciones que el fondo tiene son coberturas por su
  propósito; **vender una call es el caso dudoso**, y el capítulo dice que la definición de la Superintendencia no la leyó.
- **El teorema de la call americana pide tasas positivas, hoy y en el futuro**, además de que no haya dividendo (Merton,
  1971, ec. 9 y teoremas I y II). El capítulo lo decía solo con q = 0.
- **La tasa del 30/12/2025 en el 11**: 10,92 % efectivo a seis meses, 10,36 % continuo; el forward sube a 1 876,7345
  (+4 501 millones), la call del árbol +2 058 y la put −2 115. El 1 876,7346 que este archivo traía era de otro redondeo.
- **La amplitud del árbol ya la imprime el 11** (0,0653 de 991 a 1 000), y promediar dos n seguidos, C(100) y C(101), da
  213,2713: **más lejos que C(100) sola**. El 12 decía que el 11 no la midió y que un árbol suelto quedaba «a la décima»;
  se corrigió (son 0,0441 como mucho). La frontera de ejercicio de la put es la de hoy, **1 243,0910**; a tres meses del
  vencimiento sube a 1 337,9713. Las dos son del árbol de 500 pasos y se corren con el número de pasos (de 1 251,10 con
  100 a 1 240,99 con 1 000, medido por la auditoría): el capítulo lo dice sin cifra, porque ningún bloque la imprime.
- **La réplica con dividendo lleva e^(−qΔt) en la delta**, o deja de coincidir con la p que sí lleva q. Y d = 1/u no es
  lo que hace recombinar el árbol —basta con que u y d no cambien de paso a paso—: lo centra en S₀. El pie de la
  convergencia decía que cada pico era un cambio de signo; desde n ≈ 100 el error queda del mismo lado y solo alterna de
  tamaño. **El pie de `cap12-conv` decía lo mismo y se corrigió en la mejora del 12.**
- **La trampa de la contrabarra volvió dos veces**: siete `\;` de las derivaciones salieron con una, y un guion de
  corrección escrito con `\\` literal se comió una de las suyas. Desde el agente, las contrabarras se escriben con
  `chr(92)` y el barrido de la contrabarra sola se corre después de cada lote.
- ✅ **Merton (1973) salía con «141» y sin la página final**, y lo mismo Engle (1982), Christoffersen (1998) y Nelson y Siegel
  (1987): Crossref de JSTOR solo trae la inicial. Completadas en Zotero el 2026-12-08 desde RePEc (IDEAS), que da el rango
  con el título: **141–183 · 987–1007 · 841–862 · 473–489**. OpenAlex no sirve: le da a Merton 23–77.
- **El 11 se pasó del presupuesto de peso** (20 KB, gastó unos 31): las derivaciones y las líneas nuevas de los bloques.
  Queda en unos **382 de 420 KB**.
- **El taller 11 se alineó el 2026-12-07**: pide las ventanas de σ con el par y sin él, nombra las dos derivas, trae la
  tasa del 30/12/2025 (1.5), la réplica con dividendo, la amplitud del límite y el rango de la frontera por número de
  pasos (1 251,1013 con 100, 1 240,9878 con 1 000), la escisión de 2022 en Banco de Bogotá y el régimen de la ficha del
  Decreto 2555 en la nota al comité. ⚠️ **Su 3.3 decía que las tres probabilidades del cruce «quedan a menos de dos
  puntos», y eso solo pasa con la confusión de derivas**: con 9,0576 % tomado como deriva del precio la real da 33,34 %;
  bien puesta, 38,44 %, contra 32,55 % de frecuencia y 31,83 % neutral. El 3.3 pide ahora las dos cuentas.

⚠️ **Lo que la mejora del capítulo 10 (2026-12-03) dejó dicho para los demás.**

- **«DV01» eran dos números con un nombre.** Contra la TIR de los tres bonos son **176,91** millones por punto básico
  (es la duración); contra la curva, **176,21**. El nominal a vender sale de la curva, **326 781**; con la TIR en las
  dos patas serían **325 499**, y mezclar un DV01 de cada experimento da **328 071**, que no cubre nada. El capítulo los
  llama ahora «DV01 por la TIR» y «DV01 por la curva», y `EJ_COBERTURA` imprime los dos. **Todo DV01 que cite el curso
  —el taller 10, el T2, el T3— dice contra qué se movió.**
- **La Ley 2578 de 2026 añadió un festivo, el 9 de julio, que se corre al lunes como los de la Ley 51**: desde 2026 son
  diecinueve al año. Con él, los pagos movidos al día hábil cuadran el **26,1 %** de las operaciones del SEN y no el
  29,7 %, y las 218 de diferencia son todas del TES de 2036, que paga cupón el 9 de julio. **Todo calendario de Colombia
  escrito a mano en el curso —el del taller 10, el del T2, el del T3— hay que revisarlo**: QuantLib no trae uno.
- **T+0 quedó probado y no supuesto**: liquidando un día hábil antes, uno después o dos después no cuadra ninguna de las
  6 199 operaciones. Y el bloque de QuantLib imprime sus versiones (QuantLib 1.43, RQuantLib 0.4.28 sobre la misma).
- **Un universal sobre software se barre, no se razona.** «Ningún calendario de festivos trae el 31 de diciembre» era
  falso: el de Alemania (Eurex) de QuantLib 1.43 lo declara no hábil. Lo que el capítulo midió eran dos calendarios, y
  eso dice ahora. Lo mismo con lo que hace una librería por omisión: se cita su código o su ayuda, o lo imprime un
  bloque. **La ayuda de `FixedRateBond` y `R/bond.R` dicen que el cupón semestral es el valor por omisión**; y el «sin
  la fecha, QuantLib valora al día en que corre el programa» salió, porque nada del capítulo lo mostraba.
- **Las fichas de Basilea del 10 no se habían leído, y tres cosas no estaban en los textos**: el NSFR pondera cada
  activo por su clase y su **vencimiento residual**, no por su duración; «Basilea admite usar el LCR en otras
  entidades» no lo dice ninguno de los dos; y el R6 emparejaba opciones que las fichas ya no decían. Las cuatro fichas
  llevan hoy su `k` y su `loc` con la fecha de contraste, y el R6 dice lo de las fichas. **El IRL no ajusta sus activos
  «por liquidez de mercado» según nada que el capítulo haya leído** (el anexo 9 de la CBF no se bajó).
- **Un R3 que se resuelve leyendo el nombre de una variable no audita nada.** `conteo = ql.Actual360()` delataba el
  tipo («convención equivocada») sin entender el código. El segundo R3 usa ahora las tasas cero de la curva a 2, 5 y 10
  años como si fueran las TIR: el tramo sale en **480 591** millones, 1 696 menos, y el error es un **supuesto no
  verificado** —descontar un bono con cupones a la tasa de su último pago solo vale con la curva plana—.
- **Macaulay (1938) se leyó en el NBER** (cap. II, pp. 44–48). **Redington (1952) no**: el capítulo ya no lo nombra.
- **El 10 se pasó del presupuesto de peso** (15 KB, gastó unos 26): la isla de referencias, las fichas citadas y las
  líneas nuevas de tres bloques. Queda en unos **410 de 420 KB**.
- **El taller 10 se alineó el 2026-12-07** (C10-H): nombra los dos DV01 y pide en una parte nueva, la 1.5, los tres nominales —326 781 por la
  curva, 325 499 por la TIR y 328 071 mezclados, recalculados con sus propias funciones— y de qué choque es cobertura cada uno (contra la
  historia apenas se distinguen: 94,48 · 94,55 · 94,40 % de la varianza); la declaración de la parte 1 trae la Ley 2578 y la versión de la
  librería, y la parte 4 la liquidez de mercado como la otra cara de la sección 6.

⚠️ **Lo que aplicar el informe de las escisiones a los capítulos 1 a 7 (2026-12-03) dejó dicho.**

- **Cuatro lecturas del curso las hacía una escisión y no la convención ni el mercado**: el −0,08 % de 2022 del capítulo 1
  (sin la de 2022, +6,47 contra +16,35 %; la brecha, que sí es de la convención, pasa de 10,29 a 9,88 pp), el «Grupo Sura
  terminó donde un TES» del 7 (sin la de 2025, Sharpe +0,0675), el signo de la razón de la mínima varianza y el del
  denominador de la fórmula cerrada (+0,1754 sin la de 2022; +0,0023 sin la de 2025) y los 0,77 pp que gana la CML de
  verdad (0,06 sin la de 2022). Y en el 6, **Kupiec deja de rechazar sacando cualquiera de las tres anomalías** (0,0552 el
  par, 0,0555 cada escisión): el par no es la única rueda que cruza el umbral. El ν = 3,98 del 2 sale del borde de 4 sin
  la de 2025 (4,03), y el 8/6/2022 es una de las dos ruedas que deciden el VaR del 4 solo porque la de 2025 ocupa el
  séptimo puesto.
- **«Con la rueda en cero» es una cota**: supone que lo distribuido valía toda la caída. Es la variante de referencia
  del informe porque no arrastra lo que hicieron los otros emisores ese día.
- **El contraste del portafolio con el ETF no ve una escisión**, porque cae un solo emisor: el bloque de higiene del 4 la
  busca emisor por emisor desde ese día. Y el informe se equivocó en una cosa al leerse contra el panel: la escisión de
  2025 no es una de las dos ruedas entre las que se interpola el VaR de 250 (son la tercera y la cuarta peor); es la
  segunda, y sacarla corre el corte un puesto.
- **El 7 quedó a menos de 100 bytes del tope de 420 KB.** Lo que se escriba en él tendrá que ahorrar lo mismo que añada.

⚠️ **Lo que la mejora del capítulo 9 (2026-12-02) dejó dicho para los demás.**

- **La ficha de SUAMECA ya dice en qué convención está la curva**: «Las tasas de los TES se representan en términos
  efectivos anuales» (campo `definicion` de las series 15272 a 15285, consultadas el 2026-12-02; el campo de unidad
  sigue diciendo solo «Porcentaje»). El capítulo, el manifiesto y este archivo decían que la ficha no lo decía, y no se
  sabe desde cuándo lo dice. **Una fuente que se dio por muda se vuelve a leer en cada mejora.** La comprobación contra
  precios se queda: es la que decide, y la ficha la confirma.
- **La prueba de la octava convención ya no usa datos sin fuente.** Las diez tasas del 30/09/2025 venían de un informe
  MarTES del Banco de Bogotá que nunca entró a Zotero; `EJ_SEN` lee ahora las operaciones congeladas del 30/12/2025:
  **+6 pb leída efectiva contra +89 continua**, con la mediana de las TIR del día. Con la última operación o ponderando
  por nominal, de −8 a +6 contra +76 a +89: la convención resiste cualquier agregación, la cifra suelta no. El «+6» y los
  50 pb de RMSE hasta diez años los hace el TES de 2026, que se negoció **una sola vez** (+130 pb); sin él, −2 y 31. **El
  taller 9 se alineó el mismo día**: pide el contraste de diciembre y, aparte, repetirlo con la última operación y con la TIR ponderada por nominal.
- **Arango, Melo y Vásquez (2002) no es «el documento con que el Banco fundó su metodología».** Es un *Borrador de
  Economía* cuyas opiniones son «de responsabilidad exclusiva de los autores». Su **método de estimación** descuenta en
  continua (A.1.2.3, p. 26), pero su sección 2 escribe la spot de un cero «compuesta anualmente», y estima los cuatro
  parámetros, τ incluido, «diariamente» (p. 27). La ficha del Banco no dice que τ sea fijo: la serie lo publica siempre
  igual. Y la nota del ajuste de mayo de 2021 dice que se **actualizó** la serie desde el 4/03/2019, no que lo anterior
  quedara sin recalcular.
- **Un arreglo con un comentario de columnas mal leído pinta cifras que existen.** La sección 5 leía `B5.familia[k][6]`
  —s(20)— como «la tasa a dos años»: el navegador escribía «va de 10,7085 % a 13,2743 %» en una frase que decía que las
  curvas casi no se separan. Ninguna regla lo ve, porque el JSX interpola un número válido. Se caza leyendo la cifra
  pintada contra el bloque.
- **La parte de la varianza de un factor no es el riesgo de la cartera.** La pendiente es el 12,63 % de la varianza de los
  cambios de los tres vértices desde 2018, pero sobre el P&L mensual del tramo sube el R² de 0,954 a 0,965: pesa en una
  cartera con posiciones de sentido contrario a lo largo de la curva, no en tres bonos comprados. `EJ_HISTORIA` lo
  imprime.
- **Un promedio por tramos puede ser un año.** El «se quedó corta en 2020–2024» de la forward lo decide 2021 (−4,53 pp):
  sin las forward tomadas ese año el tramo queda arriba (+0,70). `EJ_FORWARD` lo imprime.
- **M14 y M15 de la segunda revisión quedaron cerrados así**: el mercado de TES en un plegable de la sección 1, citado
  con la Resolución 1002 (emisor, subasta holandesa con Creadores de Mercado, DCV) y la ficha (SEN y MEC); la tasa del
  curso plegada en la sección 6 y el R7 reescrito para el comité. **El ajuste real de Nelson-Siegel sobre los 16 TES no
  entró, por peso**: queda propuesto para el taller 9.
- **El 9 se pasó del presupuesto de peso** (12 KB, gastó unos 15): el bloque del SEN con dieciséis TES y la isla de
  referencias. Queda en unos 407 de 420 KB.
- **Las herramientas de la sesión maestra viven en el scratchpad y se pierden con él** (`blk.py`, `gen_salidas.py`,
  `editar.py`, `notas_citas.py`): para el 9 hubo que sacarlas de la transcripción anterior. Hoy hay copia en
  `Vault/Capítulos/Cap 09 - línea base/herramientas/`.

⚠️ **Lo que la mejora del capítulo 8 (2026-11-17) dejó dicho para los demás.**

- **El panel tiene dos defectos que nadie había visto, y no son de cotización sino de ajuste.** El 31/03/2022 el Banco
  de Bogotá cae 31,74 % en logaritmos (27,20 % de precio) tras siete ruedas quietas: es la escisión del 75 % de BAC
  Holding International, ejecutada el 25 de marzo, que el cierre ajustado de Yahoo registra como pérdida. El 21/07/2025
  Grupo Sura cae 21,5 % por la escisión recíproca con Grupo Argos. Están en `datos/MANIFIESTO.md` y en «Datos», abajo.
  **Lo que mueven en los capítulos 1 a 7 se midió el 2026-11-17 y se aplicó el 2026-12-03** (arriba): la volatilidad del Banco de Bogotá baja de 33,15 a 31,09 %
  sin la de 2022, su peso en la mínima varianza del 7 sube de 38,13 a 42,11 %, y su asimetría de −1,845 es casi entera esa
  rueda (sin ella, −0,037). Se buscan emisor por emisor: el diagnóstico del 4 mira el portafolio contra el ETF.
- **El titular del 8 lo decidía esa escisión.** Al 99 % la mínima varianza tiene 187 millones más de cola que la
  declarada (76 con retornos simples); sin la rueda y con los mismos pesos, 2 572 MENOS (1 960). El capítulo lo atribuía a
  «cuatro días de marzo de 2020 en que los cuatro emisores cayeron juntos», y en esos días la mínima varianza pierde menos
  (46,73 contra 51,35 %). Es el 4, el 6 y el 7 otra vez: **al 99 % la cola de una cartera la decide una rueda**.
- **Los 201 millones que gana optimizar la cola se consiguen casi todos cambiando de w′μ.** La mínima CVaR tiene w′μ
  6,78 % contra 6,32 % de la mínima varianza; con el mismo w′μ, el programa gana 7 millones. ⚠️ Pero eso **no** los hace
  «retorno», como dijeron el capítulo y este archivo hasta el 2026-12-02: el efecto directo de la media —el w′μ diario por
  el fondo— son unos **15**, y los otros cerca de 180 son que la cartera de mayor w′μ tiene, además, una cola menos alejada
  de su media. Lo cazó la auditoría del taller 8, y el bloque de la sección 3 imprime ahora los 15. Y frente a la cartera vigente rinde menos (7,69 %).
  Fuera de la muestra —cuatro particiones, dos niveles— la mínima CVaR no gana ninguna. **Toda «mejora» de una medida de
  riesgo entre dos carteras se mide también a igual retorno.**
- **«Bajo una normal, minimizar el CVaR es minimizar la varianza» solo vale a igual retorno.** CVaR = −w′μ + kσ: con las
  medias del panel el mínimo de la normal (20,85 · 37,68 · 15,96 · 25,51) queda a 0,45 pp de la mínima varianza, y el R3
  atribuía ese término al error de simulación. Lo que sí es exacto es la equivalencia de las **fronteras**.
- **Ni la curtosis ni la asimetría prueban que este panel no sea elíptico.** Una t multivariada tiene curtosis de 25,77, y
  la asimetría de −0,512 no se distingue de cero con colas así (prueba de signo, p = 0,66). La mejora lo escribió mal la
  primera vez y la auditoría lo tumbó.
- **La convención del ES del 5 sí se puede optimizar**: el promedio de las 48 peores ruedas es el mismo programa lineal
  con divisor 48. El capítulo decía que no porque «el conjunto cambia de tamaño a saltos», y en 20 000 carteras al azar
  nunca cambió (96, 48 y 20). Se prefiere el exacto porque corresponde al nivel declarado y es coherente. La diapositiva de
  la sesión 1 del 8 repite el argumento viejo.
- **El CVaR no es E[L | L ≥ VaR]**: con escenarios esa es la CVaR⁻ de Rockafellar y Uryasev (2001), que queda por debajo y
  no es coherente. El 8 lo define ahora como el promedio de los VaR (Acerbi y Tasche, ec. 3.3). Y el mínimo de F **vale**
  el CVaR y **se alcanza** en el VaR, que es el extremo izquierdo de un tramo de minimizadores: con escenarios es un solo
  punto salvo cuando la cola pide un número entero de ellos.
- **Lo que las fuentes no dicen y el capítulo decía**: que Rockafellar y Uryasev «volvieron convexo» el CVaR (ya lo era;
  el no convexo es el VaR, y eso lo atribuyen a otros autores), que la reducción a programa lineal pida solo escenarios
  equiprobables (pide pérdidas y restricciones lineales, y admite probabilidades), que la optimización CVaR «se use en la
  práctica» con decenas de miles de escenarios (ellos escriben que el CVaR «has not become a standard»), que «Basilea III
  lo exige» al fondo y «la ventana que usa medio mercado».
- **El 8 se pasó del presupuesto de peso** (15 KB, gastó unos 21): las líneas de bloque que hacen que toda cifra de la
  prosa la imprima un bloque son caras. Queda en unos 384 de 420 KB.

⚠️ **Lo que la mejora del capítulo 7 (2026-11-16) dejó dicho para los demás.**

- **La séptima convención estaba declarada en la portada y aplicada en un bloque, y no llegaba a las lecturas.** La
  frontera seguía diciendo que la brecha de riesgo de la declarada «no se mueve» al medir de verdad, y se mueve: la
  cartera de la frontera al mismo w′μ rinde 11,63 % de verdad, menos que el 11,83 % de la declarada, y el primer punto de
  la frontera que rinde de verdad lo mismo mueve 24,55 %: **al menos 0,47 pp, no 0,62** (optimizando el retorno real, 0,50).
  La pregunta 5 decía 3,40 pp donde son algo más de uno (11,53 % contra 10,22 %), y una pista, un reto y dos frases más
  hacían lo mismo. **Declarar una convención no basta: cada lectura de retorno lleva su columna exacta, y se barren.**
- **El denominador negativo de la fórmula cerrada de la tangente es de la convención.** Tiene el signo de lo que la
  mínima varianza rinde sobre la tasa libre: con w′μ, 6,32 % contra 6,7659 % y −0,0784; con retornos simples, 12,98 % contra
  6,7668 % y **+1,0984**, y la fórmula da 36,73 · −41,22 · 28,64 · 75,85, con cortos pero sin «monstruo». La lección del R3
  —una fórmula cerrada trae un supuesto que nadie comprueba— se sostiene; el supuesto depende de la convención. ⚠️ Y de
  las escisiones: con la de 2022 en cero el denominador es +0,1754 con w′μ, y sin la de 2025, +0,0023 (2026-12-03).
- **El titular de la sección 6 lo hacía el par defectuoso de febrero de 2025.** Con 250 ruedas Ecopetrol quedaba en 0 % y
  el Banco de Bogotá en 65,70 %; sin esas dos ruedas, **11,90 · 52,20 · 12,44 · 23,46** y la correlación media pasa de 0,398
  a 0,136. Las cuatro celdas del laboratorio con Ecopetrol en cero lo contienen, el techo de 76,59 % del Banco de Bogotá
  también (sin el par, 58,89 %), y el repunte de 2025 de la gráfica por años es el par (0,400 → 0,138). Es el capítulo 4
  y el 8 otra vez: **con una ventana corta, una cotización mala mueve los pesos más que cualquier otra rueda** —aunque
  cambiar la longitud de la ventana los mueve más que el par—.
- **La recomendación del acta iba contra la frontera del propio capítulo.** Decía «mover peso del Banco de Bogotá hacia
  ISA»; al mismo riesgo la frontera pone 24,10 · 20,44 · 15,73 · 39,73 contra 30/20/25/25: lo que baja es **Grupo Sura y
  Ecopetrol**, y el Banco de Bogotá casi no se mueve (al mismo w′μ sube 6,62 pp). Solo la tangente con tope, que depende de
  μ, baja al Banco de Bogotá.
- **El máximo Sharpe medido de verdad pone 51,2 % en ISA, no 51,19**: el capítulo lo imprime ahora con una malla de pesos
  en tres pasos (5 %, 0,5 % y 0,1 %), porque con el retorno real la razón ya no se resuelve con el cambio de variable. La
  concentración baja de 94,48 % a 51,2 % pero no se va; con tope, 30/10/30/30 y razón 0,2261.
- **El régimen de inversión de las AFP no dice «no puede vender en corto» ni «no puede endeudarse».** Lo que el Decreto
  2555 trae (título 12, leído el 16/11/2026): una lista cerrada de inversiones admisibles (2.6.12.1.2), ninguna posición
  neta vendedora en derivados de inversión (subnum. 3.5.2 e), los valores recibidos en repos y transferencias temporales
  no se transfieren (3.4.1 y 3.7), y repos y simultáneas pasivas **solo** para retiros o gastos y hasta el 1 % del fondo
  (2.6.12.1.22). Juntos cierran la venta en corto; es una lectura, y se escribe «no prevé». El 10 % por emisor suma la
  matriz, sus filiales y subsidiarias (2.6.12.1.12) y no aplica a la Nación. **El tope del 30 % del curso es el segundo
  criterio de D-A, no el tercero** (este archivo lo decía al revés). Y la tangente sin cortos, 94,48 % en ISA, no es
  «ejecutable»: incumple los dos topes.
- **Lo que las fuentes no dicen y el capítulo decía**: que Markowitz «demostró en 1952 que elegir pesos no es cuestión de
  criterio» (el Nobel dice que lo redujo a sopesar media y varianza, y el cálculo como programa cuadrático es de 1956); que
  la CML sea de Markowitz (es la separación de Tobin, 1958, según Fama y French p. 28); que Rockafellar y Uryasev
  «demostraran» un programa lineal (lo construyen con escenarios, pérdida lineal y restricciones lineales); que la razón de
  Sharpe sea «comparable entre carteras de tamaños distintos» (es invariante a la escala). Sharpe (1966) no se leyó: año y
  nombre salen de Sharpe (1994).
- **Lo que el 7 decía de otros capítulos y no era así**: el GARCH del 2 no tiene «mínimos locales» (la diferencia es el
  arranque de la recursión); el 3 midió la negociación no simultánea sobre la beta contra el ETF, no entre emisores, y
  la autocorrelación cruzada de un rezago entre emisores es casi cero; el TES sí tiene riesgo de mercado (el 10 lo mide).
- **El peso obligó a una decisión de formato**: los bloques nuevos llevaron el capítulo a 429 KB. Se redujo a la mitad la
  sangría del cuerpo por debajo del primer nivel —el verificador busca las declaraciones del capítulo a ocho espacios—, sin
  tocar los literales de los bloques, en un commit aparte (`2359ae8`, `git diff -w` vacío): 13 KB. Quien escriba en el 7
  respeta esa sangría; los otros capítulos siguen con la de siempre.
- **Una contrabarra de R dentro de un bloque escrito con `blk.py`** se escapa sola: `sub("\\..*", …)` en el archivo de
  código queda con cuatro en el HTML, que es lo que pide la trampa del capítulo 4.

⚠️ **Lo que la mejora del capítulo 6 (2026-11-16) dejó dicho para los demás.**

- **El semáforo que el curso cobraba es el de 1996, y el capítulo lo presentaba como vigente.** Las zonas (0–4, 5–9,
  10 o más sobre 250 ruedas al 99 %) sí pasaron a MAR32.8–32.9; la tabla de recargos (3 + 0,40…0,85 y 1,00) no: hoy el
  multiplicador es **1,50 · 1,70–1,92 · 2,00** (MAR32.9, MAR33.42), escala el **ES** y no el VaR (MAR33.15 y 33.41), y la
  zona la sigue decidiendo el VaR al 99 % (MAR32.5). Con 7 excepciones son 3,65 en 1996 y **1,83** hoy. Y el capital de
  1996 es el **mayor** entre el VaR de la víspera y el promedio de 60 días por el multiplicador (enmienda, B.4 (i)); con
  m ≥ 3 la víspera no decide en ningún modelo del curso. **Todo capital que calcule el curso es el de un banco con este
  portafolio**: el fondo mide con el modelo estándar (CBF 1.1.2.91 a.).
- **La paradoja de la sección 5 tiene dos partes, y el par de febrero de 2025 solo decide una.** El normal, que peor mide
  la cola, cae en verde con 4 y el histórico en amarilla con 7 (61 823 millones de diferencia). Sin el par del 19–20 de
  febrero las **zonas se invierten** (normal 7, histórico 6), pero el normal **sigue pidiendo menos capital**, 64 995
  millones, porque su VaR medio es más bajo. La primera redacción de la mejora decía que «la paradoja se invierte», y la
  auditoría de cifras la tumbó: la zona y el capital no son lo mismo.
- **El «Kupiec rechaza» del histórico (p = 0,0336) es por poco y depende de dos decisiones**: sin el par de febrero, p =
  0,0552; sobre el fondo rebalanceado y no la convención w′r, **25 excepciones y p = 0,0559**. El bloque de Kupiec imprime
  las dos. ⚠️ Y sacando cualquiera de las dos escisiones del panel, 0,0555 (2026-12-03).
- **ν = 4,23 es la única pieza que mira el futuro.** El capítulo 4 lo saca de las 1 916 ruedas y el 6 lo deja fijo
  mientras reestima μ y σ; reestimado en cada ventana (ν = 6/κ̂ + 4) el t falla **23** veces y no 21 (p = 0,1399), con
  **12** ventanas sin t. Ningún veredicto cambia. Es una excepción declarada a la tercera convención, no un descuido.
- **Los críticos de Acerbi-Székely son de la normal y se usaban para los cuatro modelos.** Con 200 000 réplicas y las
  semillas 2026–2028: Z₁ 0,0515–0,0516 y Z₂ 0,4216–0,4230 (con 40 semillas la media de Z₂ es 0,4205: la tercera cifra no
  es estable). Bajo la t de 4,23 son **0,164 y 0,448**: los de Z₂ casi no se mueven —es lo que Acerbi y Székely dicen
  de los suyos, y solo de los de Z₂—, los de Z₁ se triplican. Con el crítico de la t, el EWMA-t pasa Z₁. Y el artículo
  escribe X como ganancia o pérdida y Z con «+1»: el curso usa L = pérdida y «− 1», con el signo cambiado.
- **El ES histórico de una ventana de 250 al 99 % promedia siempre tres ruedas** donde la cola pedida es de 2,5. Con el ES
  exacto del capítulo 5, Z₁ del histórico baja de +0,2487 a +0,1981 y sigue rechazando.
- **Las «19 excepciones» del GARCH del capítulo 2 son 18**: GARCH(1,1)-t de media constante sobre su propia muestra, con
  `arch` y con `rugarch` (bloque `EJ_FUGA` de la sección 1). Con la normal serían 33 y rechazaría (p = 0,004): «un backtest
  en muestra casi siempre pasa» era falso, y el capítulo dice ahora «tiende a pasar».
- **Buscar λ después de mirar sí encuentra un EWMA-t que pasa** las tres pruebas de conteo (0,90 y 0,92). El capítulo
  decía que «ninguna familia paramétrica» podía, y lo correcto es que ninguno de los cinco fijados antes de mirar pasa.
- **Lo que las fuentes no dicen y el capítulo decía**: que el supervisor «no audita el modelo» (la enmienda pide solidez
  conceptual e integridad), que mire la prueba conjunta (la zona se decide por el número de excepciones), que Basilea
  cuente por la mala aproximación de la χ² (cuenta por sencillez y pocos supuestos), que la asimetría sea «deliberada»,
  que la industria «no supo» contrastar el ES ni que fueran «dos líneas» (son tres pruebas, Z₁, Z₂ y Z₃).
- **Christoffersen (1998) no tiene versión abierta oficial** y no se leyó; el capítulo lo nombra como autor sin atribuirle
  frases. **Kupiec (1995) se leyó en su documento de trabajo FEDS 95-24**, y el localizador lo dice; su «Type I error
  about 75 percent» de la p. 22 no se reproduce. La CE 018 de 2021 se bajó entera del sitio de la Superintendencia
  (`idFile=1055683`, .doc): el pasaje que el capítulo 1 había copiado era un recorte que no bastaba.
- **El taller 6 tiene la respuesta al revés en una pregunta**: pide comprobar que los críticos son «notablemente
  insensibles» a la distribución con una t de 4,23, y lo son los de Z₂, no los de Z₁. Va en una sesión aparte.
- **La contrabarra se volvió a perder** en dos fórmulas nuevas (`\;`) al escribir los cambios con `repr`; el barrido de la
  contrabarra sola, corrido después de cada lote, las cazó.
⚠️ **Lo que la mejora del capítulo 5 (2026-11-16) dejó dicho para los demás.**

- **La convención del ES del curso no es coherente, y el capítulo decía que sí.** El promedio de las ruedas que
  exceden el VaR es la media condicionada **estricta** (L > VaR); la garantía de Acerbi y Tasche (2002, prop. 3.1)
  es del ES exacto, la pérdida media en la peor fracción (1 − α). En los dos bonos del capítulo la convención da
  **200 000 contra 200 000**, sin holgura; la media que incluye los casos justo en el VaR —la TCE de la literatura—
  se rompe (**2 080** por bono, **4 160** la suma, **100 082** la cartera), y dos mesas con veinte pérdidas enteras
  rompen la convención (5,00 + 4,50 = 9,50 contra 10,00 juntas; el exacto da 8,50). Sobre el panel no falla. **Todo
  capítulo que invoque la coherencia del ES —el 8, el 15— la atribuye al ES exacto, no a la cifra del curso.**
- **La brecha de la convención no crece con el nivel**: −120, −30, −266, −161 y −884 millones al 97, 97,5, 98, 98,5 y
  99 %. Al 97,5 % sale barata porque la cola pedida, 47,9 ruedas, casi es entera. Y la expresión «ES exacto» del
  bloque, evaluada en el VaR interpolado, es una **cota superior** del ES (el corolario 4.3 pide que el corte sea un
  cuantil de la muestra): con el corte en una rueda del orden la brecha al 98 % es 263 y al 98,5 % 159. **No se
  cambió**, porque es la misma con que el capítulo 8 evalúa su función y cambiarla rompe la coincidencia de 30 y 884.
- **El FRTB pide el ES a diez días medido, no escalado**: MAR33.4, «without scaling from a shorter horizon». El
  bloque lo escalaba por √10; medido sobre rendimientos de diez ruedas solapados el recargo por iliquidez es
  **+41,6 %** y no +54,6 %. La tabla de horizontes de MAR33.12 es un **piso** que la norma deja alargar mesa por mesa
  con la razón documentada, y pone el precio de una acción a 10 días (gran capitalización) o 20: con los cuatro a 10
  el recargo es cero, y las 24 maneras de repartir 10, 20, 40 y 60 van de +36,6 % a +80,0 %. **El recargo es del
  supuesto, no del mercado.** Y el capítulo no calibra a un periodo de tensión, y lo dice.
- **La razón del 97,5 % está en el documento de consulta de 2013 (p. 18), no en el FRTB**: una captura del riesgo
  «broadly similar» a la del VaR al 99 % y una salida «generally more stable». No dice «bajo la normal», como decía
  el capítulo. El Montecarlo del 5 no encuentra esa estabilidad: el error estándar del ES al 97,5 % es 1,0 a 1,4
  veces el del VaR al 99 % en ocho corridas, y el «doble» contra el VaR al 97,5 % era de una semilla (1,6 a 2,9).
- **El +16 % de pasar de VaR 99 a ES 97,5 es frágil**: sacando un año a la vez va de +8,0 % a +28,4 %, y año por año
  el ES al 97,5 % queda por debajo del VaR al 99 % en tres de los ocho años (y en 2022 empatan). Es determinista y
  sustituye al bootstrap que pedía el plan, que habría sido un tercer bloque con cifras distintas en cada pestaña.
- **`int(20 * (1 - 0.9))` vale 1**, porque el producto es 1,9999999999999996: el R1 de la sección 3 promediaba una
  rueda en Python y dos en R. Para contar ruedas de una cola se usa `round()`.
- **Las contrabarras se pierden al escribir archivos de cambios desde el agente**: cuatro fórmulas nuevas salieron
  con `\;` de una sola contrabarra, y MathJax pintó un punto y coma visible. Se escriben con `chr(92)` en el guion
  que genera el cambio, y el barrido de la contrabarra sola se corre después de cada lote, no al cerrar.
- **Artzner y coautores (1999) no se pudo leer**: la descarga se denegó. Los axiomas y la línea de tiempo se citan
  con Acerbi y Tasche, que los enuncian y cuyo ejemplo 5.4 son dos bonos con incumplimientos excluyentes.
- **Lo que el 5 corrigió fuera**: el capítulo 6 aplicaba el Z₁ = +0,2487 al «ES al 97,5 %, 37 820 millones», y es del
  ES al 99 % reestimado con 250 ruedas (tres frases); el 7 decía que el ES no admite el reparto. **Queda en el 6**:
  las tasas 0,385 % y 0,325 % de su cuestionario no las imprime ningún bloque.
⚠️ **Lo que la mejora del capítulo 4 (2026-11-13) dejó dicho para los demás.**

- **La auditoría que faltaba no es de cifras: es de afirmaciones.** Al cerrar, un agente con contexto limpio
  decidió nota por nota el estado final de las 69 afirmaciones que seguían abiertas, y encontró **doce falsas o
  contradichas — una de ellas escrita por la propia mejora esa tarde**: una `Anatomia` nueva decía que el VaR
  incremental vale MÁS que el componente, y es al revés (7 808 · 3 067 · 6 552 · 5 578 contra 9 918 · 3 936 ·
  8 474 · 7 009), porque σₚ es convexa y la derivada en la cartera entera exagera lo que se ahorra al liquidar la
  posición completa. Ni el verificador de citas ni la auditoría de cifras la habrían cazado: la cifra no la
  imprimía ningún bloque y la afirmación no citaba a nadie. **Lo que la mejora escribe se audita como lo viejo.**
- **`ν = 6/κ̂ + 4` no puede devolver nunca un ν ≤ 4**, por pesada que sea la cola: con curtosis 100 da 4,06 y con
  1 000, 4,006. El 4,23 del panel no mide «cuánta cola hay», sino que hay demasiada para que la receta distinga.
  Y sobre las **1 667** ventanas rodantes de 250 ruedas, **doce** —todas de julio de 2023— traen curtosis de
  exceso **negativa**, donde la receta devuelve un ν por debajo de 4 que no corresponde a ninguna t; donde sí
  funciona va de 4,12 a 2 219, con mediana 6,43. Por eso el capítulo 6 deja ν fijo en 4,23 mientras reestima μ y
  σ cada rueda: es una decisión declarada y no un descuido, y lo que cuesta lo tendría que medir el 6.
- **El VaR histórico son dos días y nada más.** Con n = 1 916 y p = 0,01, la posición (n−1)p = 19,15 cae entre
  las ruedas 20 y 21 del orden, y el corte de tipo 7 es 0,85 × (−4,0785 %, el 8/6/2022) + 0,15 × (−4,0692 %, el
  11/3/2020). Las otras 1 914 ruedas solo sirven para ponerlas en su sitio. ⚠️ Con la escisión de Grupo Sura del
  21/07/2025 en cero son el 11/3/2020 y el 28/10/2020 (2026-12-03). Elegir otra de las nueve definiciones
  de cuantil muestral mueve la cifra **74 millones**, y nadie documenta cuál usa.
- **El (1 − k/h) de la raíz del tiempo es un conteo, no un descuento por antigüedad**: en la cuadrícula de h × h
  covarianzas, la diagonal a distancia k tiene h − k celdas y hay dos. Sobre este panel el corchete vale 1,1541 y
  casi todo lo ponen dos rezagos (ρ₂ aporta +0,1207 y ρ₄ +0,0711, contra los 0,0734 que restan los cuatro
  negativos).
- **Nada de lo que el capítulo calcula es el número regulatorio del fondo**, y el capítulo lo decía en su ficha
  del SIAR mientras cuatro frases suyas hablaban de «requerimiento» y de «capital». La Circular Básica Financiera
  manda a las AFP el **modelo estándar** (1.1.2.91 a.), y presentar un modelo interno a la no objeción para reportar
  con él en lugar del estándar es una vía de otras entidades (1.1.2.87 a.–c., 1.1.2.88–1.1.2.89). ⚠️ La no objeción
  no es la llave para *usar* un modelo interno —1.1.2.87 a. lo permite sin condición, y 1.1.2.93 aplica los
  criterios se someta o no—, sino para *reportar* con él: la ficha decía lo primero y la tercera ronda del
  verificador (2026-11-14) lo tumbó. Todo capítulo que convierta un VaR en pesos revisa cómo lo llama.
- **Tres de los cuatro hitos de la línea de tiempo no decían lo que sus fuentes dicen.** El Grupo de los Treinta
  habla de comparar «across derivatives», no entre mesas, y de que el denominador común «makes aggregation,
  comparison, and risk control **easier**» —facilita, no permite—. RiskMetrics nunca dice que el VaR se volviera
  «el idioma común del sector», y su portada aclara que lo publicado «differs significantly from» la metodología
  interna de J. P. Morgan. Y **el «VaR al 99 %» que el FRTB reemplaza no sale del FRTB**: ese 99 % es el de su
  prueba retrospectiva y el del «plus» del multiplicador; el del régimen anterior está en la enmienda de 1996.
- **Una expresión regular de R dentro de un template literal necesita CUATRO contrabarras**, porque JavaScript se
  come dos: con `sub("\\..*", …)` en el archivo, R recibe `"\..*"` y aborta con «unrecognized escape». Es la
  hermana de la trampa de la comilla invertida, y el verificador sí la caza, pero como «Execution halted» a secas.
- La pista del «:» del capítulo 4 era la más alta del curso junto con la del 2: marcar la única opción con dos
  puntos sacaba **6,08 de 15**, con el azar en 3,75, porque la correcta era la única marcada en tres preguntas.
  Dándole dos puntos a un distractor de cada una quedó en **4,58** y en 0 de 15 preguntas delatadas. **El 2 sigue
  en 6,08 y nadie lo ha tocado.**

## Gestión documental: vault y Zotero (desde el 2026-11-10)

El material no tenía bibliografía: ningún capítulo trae referencias, y las obras que nombra van
sin página ni DOI. Desde el 2026-11-10 se monta el mismo sistema que Lógica de Programación
Financiera ya probó (`Usta 2026II/Logica de programacion/`):

- **Zotero es la única autoridad bibliográfica**: colección «Docencia → TDR Teoría del Riesgo»,
  con `1 Básica`, `2 Complementaria`, `3 Fuentes primarias` y `4 Datos y software`. Una
  referencia solo existe si está allí, y entra con metadatos copiados de Crossref, de un catálogo
  o de la página oficial, **nunca de memoria**.
- **El vault de Obsidian es la carpeta principal del curso**, y lo que produce vive en `Vault/`:
  una nota por fuente, por afirmación, por convención, por símbolo, por figura y por decisión. El
  estado está en `Vault/00 Inicio.md` y las propiedades en `Vault/Esquema de datos.md`.
  **`Vault/` y `.obsidian/` son privados** (`.gitignore` y `.git/info/exclude`): llevan los
  extractos de libros y normas. `Vault/` tiene su propio git local. Desde un worktree el vault
  **no se ve**: está en la carpeta principal y solo la sesión maestra lo escribe (D08).
- **Una afirmación solo se atribuye a una fuente cuyo pasaje está copiado, con página, en su
  nota**, y la lista «Referencias» del HTML se genera desde Zotero, nunca se teclea. Una norma se
  cita como vigente solo con la fecha en que se contrastó su texto vigente.
- Las **convenciones declaradas** del curso tienen nota propia en `Vault/Convenciones/`,
  transcritas de este archivo y pendientes de cotejar contra los capítulos.

⚠️ **Lo que la mejora del capítulo 3 (2026-11-13) dejó dicho para los demás.**

- **El que llega tarde es sobre todo el ETF, no las acciones.** Regresando cada serie sobre el ICOLCAP de
  ayer, de hoy y de mañana, Ecopetrol, Grupo Sura e ISA cargan +0,27 sobre el mercado de *mañana* y casi nada
  sobre el de ayer; solo Banco de Bogotá va detrás (+0,194 sobre el de ayer, y su beta sube de 0,3466 a 0,51).
  La suma de los tres coeficientes del portafolio —el ajuste de Dimson con un día a cada lado— da **0,9359**.
  La causa no está medida. Las 101 ruedas quietas explican un quinto de la brecha (0,7333). Todo capítulo que
  use una covarianza diaria contra el ETF hereda esto; las covarianzas entre emisores del capítulo 7 no se
  midieron así.
- **Las betas semanal y mensual dependen de la fase**: 0,8651–0,9549 y 0,8736–1,0175; el 0,9486 que citan el 1,
  el 7 y el 12 es la fase que empieza en la primera rueda. El bloque de la sección 5 imprime el rango.
- **El error estándar de MCO de la beta subestima por casi cuatro**: 0,0228 contra **0,0849** de Newey-West con
  cinco rezagos (escrito a mano en las dos pestañas, sin `sandwich`). El uno queda a 3,8 errores estándar y no a
  14,1. Las betas de Grupo Sura por mitades siguen separadas, pero a 2,5 errores estándar y no a 4.
- **La fórmula del equiponderado es exacta con varianza media y covarianza media** (σ̄ = 2,3873 %, ρ̄ = 0,2265,
  suelo 1,1361 %), no con la media de las desviaciones y de las correlaciones (2,3776 %, 0,2268, 1,1322 %), que
  daba 1,5410 % donde el dato es 1,5469 %. El 0,2268 que cita el capítulo 7 es la media simple de las
  correlaciones y sigue siendo cierto.
- **Tres cosas del mundo que el material repetía y las fuentes no dicen**: la tasa de política empezó 2018 en
  **4,75 %**, no 4,25 % (serie 59 de SUAMECA; promedio diario 2018–2025, 6,79 %); el Decreto 2555 no habla de
  «vinculación económica» sino del grupo del emisor y de las entidades vinculadas a la AFP; y Lintner no es
  coautor del CAPM: llegó a él por su cuenta. Jensen (1968), Roll (1977), Dimson (1979), Sharpe (1964) y Fama y
  French (2004) siguen sin leerse —Wiley, Elsevier y un desafío de Cloudflare—: los «115 fondos» y el hito de
  Dimson salieron del capítulo.
- **La auditoría de cifras va sobre el diff del commit, no sobre un parche tomado antes.** El capítulo 3 se
  auditó con un parche generado veinte minutos antes de cerrar, y **24 líneas del commit publicado nunca pasaron
  por el auditor**: las redacciones de las rondas 3 a 7 del verificador de citas y las cinco correcciones que la
  propia auditoría motivó. Una auditoría de cierre sobre esas líneas (2026-11-13) confirmó las 40 cifras sin un
  error, pero dejó tres cosas que se corrigieron después de publicar: el error robusto de Banco de Bogotá (t 4,26,
  intervalo [0,1870 · 0,5062]) **vivía solo en la prosa** y ahora lo imprime el bloque, «las corregidas rondan
  0,94» decía más de lo que el bloque muestra —también imprime 0,85–1,04— y la ficha del Decreto 2555 acotaba al
  título 12 un `loc` que incluye el 2.6.13.1.1. **Una cifra que ningún bloque imprime es una cifra que el
  estudiante no puede rehacer**, aunque esté bien.
- **Desde la pantalla bloqueada, Zotero se importa sin tocar la interfaz**: `connector/import?session=X` guarda
  en la colección seleccionada y `connector/updateSession {"sessionID": X, "target": "C26"}` mueve los ítems a
  la de TDR; se comprueba por la API que la colección de otro curso volvió a su conteo.

⚠️ **Lo que la mejora del capítulo 2 (2026-11-12) dejó dicho para los demás.**

- **`arch` y `rugarch` no maximizan la misma verosimilitud**, y el capítulo, el 1, el 7 y el plan (D-B)
  decían lo contrario. Cada paquete arranca la recursión de la varianza con un valor distinto: `rugarch`,
  la media de todos los residuos al cuadrado (2,4841, `rec.init = 'all'`); `arch`, un promedio de los
  cuadrados de las 75 primeras ruedas con pesos 0,94ⁱ (1,6524). Con el arranque de `rugarch`, `arch` da
  persistencia 0,926398 y log-verosimilitud −3150,4955: **de los 0,28 de diferencia, 0,279 son el arranque y
  0,005 el optimizador**. D-B (declarar la discrepancia) se sostiene; su porqué era otro. El bloque de la
  sección 5 imprime la reconciliación.
- **La persistencia depende de la ventana tanto como del portafolio**: 0,94 en 2018–2019, 0,93 en
  2020–2021, 0,96 en 2022–2023 y **0,50 en 2024–2025** (0,53 sin el par de febrero), y α va de 0,02 a 0,26.
  Con 250 ruedas que contengan marzo de 2020, `arch` para en α+β = 1 y `rugarch` en 0,999 (su opción de
  estacionariedad): ω/(1−α−β) devuelve 34 982 263 % o 11,82 % diario. Es el R3 de la sección 5. Sin el par
  de febrero, el panel completo da 0,9465 y ν = 4,27 (con él, 0,9248 y 3,98).
- **Tres cifras de historia que el material repetía y las fuentes no dicen**: la motivación del Nobel de
  2003 no menciona el riesgo (es «por métodos para analizar series de tiempo económicas con volatilidad
  variable en el tiempo»); el FRTB no proyecta la volatilidad a h días, escala con raíces del tiempo un ES a
  10 días (párr. 181(c)); y el λ = 0,94 de RiskMetrics **sí salió de optimizar**: es un promedio ponderado
  de los λ óptimos de 480 series (pp. 99–100). Engle (2001, p. 160) imprime la «varianza» de largo plazo
  bajo una raíz: es la desviación.
- **El GARCH filtrado no tiende a σ∞ en la calma: queda debajo** (el 91,5 % de 2019, el 94,8 % de 2024) y
  baja hacia su piso ω/(1−β), 0,94 %. La reversión es del pronóstico. Y ω no es «el suelo».
- **El cierre de los capítulos 1 y 2 se auditó después contra sus propios criterios (2026-11-12), y no los
  cumplía del todo.** El 2 se había publicado con 10 citas corregidas sin que volvieran al verificador
  independiente; la segunda y la tercera ronda las dejaron en «respalda» con la redacción mínima del verificador
  (los «días anteriores» de ARCH eran «períodos», el «GARCH sin varianza de largo plazo» era «proceso no
  estacionario», Engle pide media y varianza constantes, no «ni autocorrelación ni agrupamiento»). Un agente
  con contexto limpio auditó las cifras nuevas de los dos: 5 discrepancias en el 1 y 3 en el 2, ninguna de
  fondo (10²⁶ por 5 × 10²⁶, 0,275 por 0,279, 187 por 188 %, un crítico del 5 % donde el capítulo usa el 1 %).
  **El método queda así para los que siguen**: toda cita corregida vuelve al verificador hasta «respalda»;
  `verificada` en el vault es solo para citas; y al cerrar, la auditoría de las cifras nuevas del diff es parte
  del cierre, no un extra.
- Pendiente fuera del capítulo: el capítulo 6 dice que el GARCH del 2 da «19 excepciones» al 99 % en una
  pregunta, y el inventario contó 18 con un método que la pregunta no especifica.

Los **doce** capítulos pasan hoy las reglas con `--con-salidas`, que desde el 2026-09-29 son
**diecisiete**: la 13 se volvió simétrica, se le sumó la **15**, que exige que toda opción
declare `correcta`, la **16** vigila que ninguna marca tipográfica —y desde el 2026-10-08 ni la
negación ni los absolutos— señale a la correcta, y la
**17** que un `Emparejamiento` no deje sus parejas en su fila.

✅ **La tarea 15 está terminada desde el 2026-10-01: el capítulo 10 —`10_TDR_Duracion_y_QuantLib.html`,
353 KB— y su taller, `talleres/TDR-10.qmd`.** El capítulo pasa las diecisiete reglas con
`--con-salidas`: ocho bloques, dieciséis ejecutados, QuantLib en las dos pestañas (es el punto de
control D: «QuantLib se ejecuta de verdad en la regla 9»). **`RQuantLib` 0.4.28 está instalado** en
el `Rscript` del sistema, sobre QuantLib 1.43, la misma versión que `quantlib-python`, y declarado
en `entorno/instalar.R`. Con eso la unidad 2 está completa y **el punto de control D espera la
revisión del usuario**. Las tareas 18 y 19, los capítulos 13 y 14,
quedaron terminadas el 2026-12-08 y la 20, el capítulo 15, el 2026-12-11 (abajo); lo siguiente es el
instrumento calificado de la unidad 3.

El **capítulo 9** abre la renta fija y **añade al fondo su tramo de TES**, que es una decisión
declarada del curso y que el capítulo 10 hereda: tres bonos de estudio con la estructura de un
TES tasa fija —cupón anual, principal al vencimiento— a **2, 5 y 10 años** desde el 30/12/2025,
con cupones de **6,00 · 7,75 · 7,25 %** y 200 000 millones nominales cada uno. Sobre la curva del
Banco valen **90,0388 · 82,3327 · 68,7718** por cada 100, con TIR efectivas de **11,8851 · 12,7414
· 13,0065 %**: el tramo son **482 287 millones**. La curva se recupera de los tres vértices del
Banco —11,30 · 12,84 · 13,13 %— con τ = 3,7 fijo, y da β = **12,1974 · −1,7346 · 5,5050**. Son los
cupones de los TES reales de 2028, 2030 y 2034.

⚠️ **La octava convención declarada del curso sale de aquí: la curva del Banco se lee en
efectiva anual, y la TIR también.** El Banco no declara la capitalización —su ficha dice
«porcentaje»—, y **la primera versión del capítulo (2026-09-29) la leyó en CONTINUA**, con la
fuente de su documento metodológico (Arango, Melo y Vásquez, 2002, *Borradores de Economía* 196,
ec. A.1.2.3). Era un error, y lo destapó la auditoría del 2026-09-30 contrastando la curva con el
mercado: valorados con ella, **diez TES tasa fija salen con −8 pb de error medio frente a sus
tasas del SEN en el tramo 2030–2033 si se lee efectiva, y con +56 pb si se lee continua** (+81 en
los diez; en ocho fechas de 2025, +1 contra +71 en el tramo medio). El documento de 2002 ya no
describe la serie: pedía estimar los cuatro parámetros a diario y hoy τ viene fijo. El usuario
decidió el cambio ese día. Leerla en continua **le resta al tramo 14 487 millones**, y un cero a
diez años pasa de 29,12 a 26,90 por cada 100. Lo mide el bloque `EJ_SEN` de la sección 1, que desde el
2026-12-02 usa las operaciones del SEN del 30/12/2025 congeladas en `datos/` (+6 pb contra +89); el contraste
original, del 30/09/2025, usaba diez tasas copiadas de un informe sin fuente y salió del capítulo.

⚠️ **La lección vale para todo el curso: la convención de un dato se comprueba contra precios, no
contra un documento.** Una ficha que dice «porcentaje» y un paper de 2002 eran evidencia débil —y hoy la
ficha de SUAMECA sí dice «términos efectivos anuales»: ver la mejora del 9—, y
valorar tres bonos reales contra su tasa de mercado costaba diez minutos. Quien lea otra serie de
tasas —el capítulo 10, o una curva IBR— hace ese contraste antes de declarar nada. Con la lectura
efectiva, Nelson-Siegel queda como lo que es: una forma flexible para la spot, de la que la
forward se saca con la fórmula efectiva (la identidad «la spot es el promedio de las forward» es
de la capitalización continua y el capítulo ya no la usa como argumento).

⚠️ **D-D se revisó con la curva el 2026-09-29 y SE MANTIENE, con la brecha declarada** —lo
decidió el usuario, y la decisión sobrevivió al cambio de convención—. Como promedio, que es como
la usan C3 y C7, se sostiene: la curva a un año promedió **6,7950 % efectivo** en 2018–2025, 0,21 pp
**por debajo** del 7,00 % (en logaritmos, 6,5302 % contra 6,7659 %, 0,24 pp). Cada convención se
promedia en la suya: la primera versión decía «6,7950 % continuo, que son 7,0848 % efectivo», y
esa equivalencia era falsa —7,0848 era el promedio de las efectivas, no la efectiva del promedio—.
Como tasa de un día, que es como la usarán C11 y C12 al valorar el 30/12/2025, no: la curva a seis
meses marca **10,9150 % efectivo**, 10,3594 % en continua, 3,59 pp sobre ln(1,07); con ella la call
del 12 sube de 213,0648 a 228,3498 (**2 059 millones**) y el forward del 11 de 1 843,3151 a
1 876,7346 (4 501). Esa tasa es una extrapolación bajo el primer vértice —con τ de 1 a 15 la call
sube entre 1 926 y 2 103 millones— y la de los TES no es la única candidata: los derivados en
pesos se descuentan con la curva IBR. Ninguna cifra de esos cuatro capítulos se tocó.

**Cinco resultados del 9 que conviene no volver a descubrir.** **La forward no es un
pronóstico insesgado**: en 264 meses la de un año dentro de un año quedó sobre la tasa que
después rigió el **75,4 %** de las veces (error medio +1,2903 pp), y «no cambia» se equivocó menos
(RMSE 2,3238 contra 2,7400). ⚠️ **Los 264 pares se solapan**: detrás hay 22 años, y contados por
fases —un mes del año a la vez— la forward queda arriba entre **15 y 19 de 22** y «no cambia» gana
en las doce; 15 de 22 sin sesgo tendría probabilidad 0,0669. Todo capítulo que cuente ventanas
de doce meses mes a mes hereda ese recuento. **La TIR es casi el promedio de las spot**, pesadas
por su aporte a la duración —13,0065 % contra 13,0048 %—, de donde salen la TIR bajo la spot en
una curva que sube y el efecto cupón (4,82 pb). **El bootstrapping reprecia exacto y lee mal la
forward**: un precio 0,50 abajo hace un zigzag de +81,79 y −91,62 pb en dos forwards seguidas.
**τ decide la curva fuera de los vértices y casi nada dentro**: con τ de 0,5 a 15 el tramo se
mueve 900 millones y la tasa a treinta años va de 13,32 % a 6,74 % —pero eso vale para quien solo
tiene los tres vértices: el Banco ajusta sobre todos los TES negociados, hasta 2050—. Y **el nivel
mueve la curva**: 86,05 % de la varianza de los cambios mensuales desde 2018, aunque mes a mes los
tres vértices solo se mueven juntos en 179 de 275; con +100 pb en el corto plazo el bono que más
pierde es el de **cinco** años, no el de dos.

⚠️ **Y deja un método que sirve para los que faltan: las salidas `#>` se generan, no se copian.**
Un guion en la zona de trabajo de la sesión ejecutó cada bloque instrucción por instrucción de
nivel superior —`ast` en Python, `parse()` con `srcref` en R— y puso debajo de cada una lo que
imprimió. Cero transcripciones a mano, y la regla 9 pasó a la primera. Ojo si se rehace: el
evaluador de R tiene que correr en un entorno propio, porque un `for (i in …)` del bloque pisa el
índice del evaluador y desordena las salidas sin ningún error.

El **capítulo 10** le pone números al riesgo de tasa del tramo, lo cubre y lo vuelve a valorar con
QuantLib en las dos pestañas. Sus cifras de referencia: duraciones de Macaulay **1,9404 · 4,2542 ·
6,8636** y modificadas **1,7343 · 3,7734 · 6,0736**; convexidades **4,6027 · 18,9761 · 51,4612**;
duración modificada del tramo **3,6681**. Con +100 pb en la TIR de los tres bonos la duración
anticipa **−17 691** millones, la revaloración da **−17 154** y la aproximación con convexidad
**−17 139**; con −100 pb el tramo gana 18 258. El DV01 es **176,91** millones por punto básico
contra la TIR —es la duración; revalorando con +1 pb son 176,85— y **176,21** contra la curva. ⚠️ La
causa **no es la capitalización efectiva**, como dijo el capítulo hasta el 2026-11-03: es que la curva
no es plana. La TIR es un promedio de las spot con los pesos del bono, y subirlas todas 1 pb mueve
la del bono de diez años 0,9940 pb, igual en efectiva que en continua; con la curva plana sería
exactamente 1. De las 0,70 de diferencia, 0,06 son la convexidad de un punto básico y 0,64 el
experimento. Los 61 millones entre los 17 154 de aquí y los 17 093 del laboratorio del 9 son eso
mismo. El vértice de cinco años carga el **55,1 %** del riesgo. Vender **326 781** millones nominales
del bono a la par de diez años quita el **94,5 %** de la varianza mensual de 2003 a 2025 (97,7 %
desde 2018); con tres bonos a la par la cobertura quita el 100 %, y eso es del modelo —tres grados
de libertad— y no del mercado. El VaR histórico mensual del tramo sin cubrir es de **14 031**
millones al 95 % y **18 139** al 99 %, con 2,75 meses en la cola.

⚠️ **La novena convención declarada del curso sale de aquí: los días se cuentan en NL/365 sobre
las fechas del título sin ajustar, y la liquidación es T+0.** Se midió contra las **6 199
operaciones de contado de TES tasa fija del SEN de diciembre de 2025**, congeladas ese día en
`datos/sen_tes_dic2025.csv`. Con una milésima de holgura en la TIR y en el precio sucio —que sale
del contravalor, lo que de verdad se pagó—, NL/365 explica **las 6 199** —y Actual/Actual ICMA también:
ese mes no tiene ningún periodo de cupón con 29 de febrero, y ahí las dos cuentan igual, así que entre
ellas decide la resolución y no el barrido—, Actual/365 **346** (las de
los dos TES que vencen antes del 29/02/2028), 30/360 el **10,1 %**, Actual/360 **ninguna**, y NL/365
con los pagos movidos al día hábil siguiente, el **26,1 %** —29,7 % sin el festivo del 9 de julio de la Ley 2578 de 2026—: el precio no usa el calendario. ⚠️ **El
plan decía en un R3 «la convención del papel es 30/360», y era falso** —se cambió por NL/365—. Sobre
el tramo no se habría notado nunca: en aniversarios exactos 30/360 cuenta lo mismo que NL/365, y en
la operación real que la sección 5 reproduce, también (73/365 = 72/360 = 0,2). La resolución del
Ministerio de Hacienda que reglamenta los TES dice lo mismo en su artículo 5 —cupones de intereses
**anuales** y principal al vencimiento (numeral 3), base 365/365 con febrero de 28 días también en
bisiesto (numeral 10) y precio descontado a tasa efectiva anual, con tres decimales (numeral 11)—, y
se buscó **después** de medir: es la lección del 9 aplicada en el orden correcto. ⚠️ **Ese numeral 11
es además la norma diciendo lo que el barrido ya había medido**: la TIR y el precio del SEN vienen
con tres decimales, que es justo por lo que la prueba tiene que ser de consistencia y no de
coincidencia exacta (el párrafo siguiente).
⚠️ **Pero el número de la resolución cambia cada pocos meses y el capítulo lo ha tenido que corregir
dos veces**: la 3609 de 2022 quedó derogada por la 3463 de 2023, y hoy rige la **1002 del 14 de mayo
de 2026**, que a su vez deroga la 0946, de nueve días antes (actualizado el 2026-11-13). Las tres
convenciones dicen lo mismo en las tres; el número, no. Cite el artículo y el numeral, y contraste
la vigencia antes de publicar.

⚠️ **El primer barrido del SEN dio 80,5 %, no 100 %, con la convención buena.** La TIR se publica
truncada al tercer decimal —en las 6 199, no en 174 como se escribió primero; en 1 236 eso la separa
del redondeo— y el precio con tres decimales, así que exigir que la TIR recuperada
del precio coincida al tercer decimal rechaza operaciones que están bien. La prueba que vale es de
consistencia —¿alguna TIR a una milésima de la publicada da un sucio a una milésima del pagado?—, y
hacerla sobre el sucio del contravalor evita depender de la convención del cupón causado. Y ojo
con elegir el ejemplo: cuatro operaciones del TES de 2034 el 15/12 cuadran **también** con 30/360,
porque en un bono largo la milésima de la TIR mueve el precio unas 0,004.

⚠️ **Las trampas de las librerías, medidas** sobre una operación real del TES de 2034 y 200 000
millones nominales. RQuantLib, si no se le dice, pone cupón **semestral** (+2 370 millones), 30/360
en el cupón, Actual/Actual ISMA en la TIR, calendario TARGET, pagos al día hábil y T+1: todo junto,
**+2 266**. `ZeroCurve` de Python lee la curva en **continua** si no se le pasa la capitalización
(−14 487 en el tramo), y la ruta `discountCurve` de RQuantLib la lee continua **y en Actual/365**
(−14 597): lo dice `rebuildCurveFromZeroRates` en su `utils.cpp`, no la ayuda de `FixedRateBond`. El
bloque de R convierte con zc = ln(1 + s) · t_NL / t_A365. RQuantLib **no devuelve la convexidad**
—en R sale de los flujos—, y QuantLib **no trae calendario de Colombia**: el bloque lo arma con la Ley
51 de 1983 y la Pascua. `addHoliday` sobre `WeekendsOnly` lo cambia **para toda la sesión** en las
dos librerías, y en R es la única forma de que RQuantLib lo vea, porque arma el calendario por su
nombre en cada llamada.

⚠️ **El supuesto más caro no es de código: es la curva.** El 30/12/2025 la curva del Banco le pone a
los tres TES reales de los que el tramo tomó sus cupones una TIR −49, −31 y +33 pb distinta de la
del SEN: +1 712, +1 830 y −2 714 millones sobre 200 000 nominales, más que cualquier convención salvo
la capitalización y el cupón semestral.

⚠️ **La sección 6 encontró que la normativa que citan otros capítulos cambió de casa.** Según la
investigación del 2026-10-01, la Circular Básica Contable y Financiera fue **sustituida por la
Circular Básica Financiera** (Circular Externa 004 de 2026) desde el **1 de junio de 2026**, y el
SARL y el SARM ya habían pasado al SIAR el 1/6/2023 (Circular Externa 018 de 2021), que fue el
capítulo XXXI de la circular vieja. Así que **«CBCF, capítulo XXI» apunta a un texto derogado desde
2023 y «CBCF, capítulo XXXI» a un capítulo que ya no existe**. ✅ **Corregido**: el 1 y el 2 en sus
mejoras, el 4 el 2026-11-13 —con el localizador verificado 1.1.1.63 c.–d., 1.1.2.87 a.–c., 1.1.2.88–1.1.2.89, 1.1.2.91 a. y
1.1.2.93–1.1.2.98—, y el **6 y el 10 el 2026-11-13**, traídos de la rama `claude/keen-tu-3412fd` sin
su capítulo 4, que era anterior a la mejora. El **3** no cita la circular sino el Decreto 2555, que
sigue vigente. **Ningún capítulo la cita ya como vigente**, comprobado el 2026-11-13 sobre los doce
capítulos y los doce talleres: los cuatro que la nombran —el 1, el 6, el 9 y el 10— la nombran como
historia, con la fecha en que dejó de regir. Y
**ninguna regla de liquidez —LCR, NSFR, IRL, CFEN— obliga al fondo del curso**: el SARL nunca cubrió
los fondos de seguridad social, y hoy el párrafo **1.1.3.152** dice a quién obliga el modelo estándar
de liquidez —establecimientos de crédito, organismos cooperativos de grado superior, Bancóldex,
Findeter, Finagro, comisionistas y administradoras de fondos abiertos sin pacto de permanencia— y las
administradoras de fondos de pensiones **no están en la lista**.

⚠️ **Y de ahí sale un aviso de método que ya se cobró tres veces:** una corrección de citas escrita
en un worktree y sin commit **envejece mientras espera**. El parche de `cool-euclid-5c3617` cubría
los capítulos 1, 2, 4, 6 y 9, y cuando se fue a traer, el **2**, el **9** y el **4** ya estaban
arreglados en `main` por la mejora de contenido de cada uno —y mejor, porque esa mejora los ata al
vault con `<Cita>` y el parche solo cambiaba la prosa de la ficha—. Antes de aplicar un parche
guardado, mire qué le pasó a esos archivos desde su base: lo que sobrevive es lo que `main` no haya
tocado.

**El localizador, para no volver a buscarlo.** El SIAR es la **CBF, parte 1, capítulo 1**, y ese
capítulo va en cinco secciones: la 1, generalidades (marco de apetito 1.1.1.8, etapas 1.1.1.11,
función de riesgos independiente 1.1.1.43, documentación 1.1.1.63, cuyo literal d son «los modelos de
riesgos»); la **2, administración por riesgo** —crédito desde 1.1.2.4, **mercado 1.1.2.76 a
1.1.2.113**, operacional desde 1.1.2.114, liquidez desde 1.1.2.140—; la **3, medición y reporte
estándar** —**IRL 1.1.3.155** y anexo 9, **CFEN 1.1.3.158** y anexo 12, a quién obliga el estándar de
liquidez 1.1.3.152—; la 4, agregación de datos (lo de BCBS 239), que **solo aplica a quien consolida
en dos o más industrias** (1.1.4.2); y la 5, definiciones. ⚠️ Una **AFP mide y reporta riesgo de
mercado con el MODELO ESTÁNDAR** (1.1.2.91); todo modelo interno pide VaR diario con ≥1 año de datos
(1.1.2.93), pruebas de desempeño sucias diarias y limpias mensuales (1.1.2.95–98) y quedar a
disposición de la SFC. La valoración con proveedor de precios está en la **parte 3, capítulo 4**, y el
SARLAFT sigue aparte, en la Circular Básica Jurídica.

⚠️ **Antes de citar cualquiera de esas normas, contraste el texto vigente, y escriba la fecha en que
lo hizo** —es lo que llevan hoy las fichas del 4, el 6 y el 10—. El visor oficial es Angular y su API
pide clave, así que a `curl` le devuelve 401; lo que funciona es abrirlo en el navegador, pulsar el
botón **sin rótulo** de la fila de la parte (el título no hace nada), mover el `mat-select` de Sección
por su `ref` y leer: **cada sección se carga entera en el DOM**, así que un solo `innerText.indexOf()`
saca todos los párrafos que hagan falta. Los de arriba se contrastaron así el 2026-11-13.

⚠️ **Tres cosas de TR-CORE que el 10 pagó y que valen para el siguiente:**

- **`OrdenaPasos` muestra la `pista` siempre, antes de intentar** (`{pista && …}`): una pista que
  enuncie el orden resuelve el ejercicio. La del 10 se reescribió para señalar los pares difíciles
  sin decir cómo van.
- **`Motivacion` pinta el cuerpo ANTES del gancho**: un cuerpo que empiece «Ese número es…»
  remite a algo que el lector todavía no ha leído. Los dos que lo hacían se reescribieron.
- **Una gráfica de barras horizontales con etiquetas largas no cabe en un teléfono**: las etiquetas
  se comen el área y los valores negativos se montan sobre ellas. El 10 pone nombres cortos y la
  cifra dentro de la etiqueta (`'Actual/360 · −482'`), sin texto sobre la barra.

⚠️ **El taller 10 midió cuatro cosas que el capítulo no, y la primera es una trampa de RQuantLib
que vale para cualquier código que pida una duración.**

- **`FixedRateBond` cambia el tipo de duración según se le pase o no `calc`.** Sin `calc` devuelve
  la modificada; con un `calc` que no diga `durationType` —que es lo que escribe quien declara
  NL/365, como enseña el capítulo— devuelve la `"Simple"`, que con capitalización anual es la de
  **Macaulay**. La ayuda se contradice: la firma dice `'Modified'` y la tabla de argumentos
  `'Simple'`. Es la auditoría de la parte 5: el DV01 del tramo sale **199,40** en vez de 176,91 y
  la cobertura **324 794** en vez de 325 499 —las dos por la TIR; la del capítulo, por la curva,
  es 326 781—. Y la prueba contra la historia **prefiere el código defectuoso**: quita el 94,59 %
  de la varianza contra el 94,55 %, porque la cobertura de mínima varianza de esos 275 meses es
  de 298 689. El capítulo pasa `durationType = "Macaulay"` explícito y no lo sufre.
- **La curva del Banco se equivoca más dentro de los vértices que fuera.** Contra los dieciséis
  TES del SEN el 30/12/2025, la raíz del error cuadrático medio es de **50 pb hasta diez años**
  —31 sin el TES de 2026, que tuvo una operación— **y 19 más allá**; con τ = 15 la de los largos
  sube a 164, y el τ que mejor los ajusta es **3,6**. Con τ = 3,7 el pasivo a treinta años del
  taller 9 vale **27 979 millones**, donde los seis τ de ese taller dan de 23 471 a 141 445: los
  TES largos del SEN son el dato que su pregunta 4.3 pedía.
- **El TES de 2034 no se vende en un mes.** En el SEN de diciembre se negociaron 22 000 millones
  por rueda en la mediana; sin pasar del 20 % de cada rueda, en todo el mes se colocan 172 500 de
  los 200 000 —el de 2028 tarda cinco ruedas y el de 2030 diez—. El VaR del tramo al 95 % a dos
  meses va de **19 114 a 22 343** según la fase y a tres de **23 413 a 28 677**, con 137 y 91
  observaciones; la raíz del horizonte da 19 843 y 24 302. La medida de Roll da 0,0221 y 0,0407
  por cada 100 en el de 2028 y el de 2030, con correlaciones de −0,058 y −0,043 que no se separan
  de cero, y en el de 2034 la covarianza sale **positiva**: ahí no está definida.
- **Una barra con la misma duración que el bono propio gana en todo choque paralelo y pierde el
  año.** Contra los 275 meses gana entre el 54,6 y el 57,5 % de las veces según el bono, y la
  diferencia la explica la curvatura (correlación 0,71–0,84); con la curva quieta, la bala rinde
  **14 a 77 pb** más al año y la convexidad le devuelve a la barra **4 a 16**, en los ochenta
  bonos que puede tocarle a un estudiante.

Y una de método: el paso de diferencias finitas con menor error en la convexidad **no es el mismo
en R que en Python** —1 pb en uno, 0,1 en el otro—, porque por debajo manda el redondeo y cada
lenguaje evalúa la potencia a su manera. El taller pregunta por el patrón, no por el dígito.

⚠️ **La auditoría del 10 (2026-11-03) dejó cuatro cosas que valen para los capítulos que faltan.**

- **Una zona ciega nueva, la decimoctava: la opción «rara».** Marcar la opción que menos vocabulario
  comparte con las otras tres sacaba **8,50 de 15** en el 10 —entre 6,0 y 11,5 según cómo se mida—,
  donde los otros once dan de 1,75 a 6,08: los distractores se escribían copiándose frases entre sí y
  la correcta traía su propio vocabulario. Ninguna regla lo vigila. Se cerró dándole a la correcta
  palabras de los distractores y quitando las frases que ellos repetían, y hoy da **4,50**. No hay
  regla 18: el umbral que se propuso, 0,45 del total, salió de mirar el dato. La medida está descrita
  en `AUDITORIA_CAP10.md`.
- **QuantLib y RQuantLib no son dos implementaciones independientes**: RQuantLib es la interfaz de R
  a la misma biblioteca de C++. Lo independiente es la fórmula a mano contra la librería; Python
  contra R caza errores de traducción, no de librería. El capítulo lo decía al revés en el RA6.
- **Un barrido de precios puede no distinguir dos convenciones.** Actual/Actual ICMA cuadra con las
  mismas 6 199 operaciones que NL/365, porque en diciembre de 2025 ningún periodo de cupón contiene un
  29 de febrero. Ahí decide el documento: es la lección del 9 en el otro sentido.
- **Los valores por omisión no se suman.** Los de RQuantLib dan 2 266 juntos y 2 345 sumados uno a
  uno, y la diferencia no es del cupón semestral, como dijo el revisor que la buscó: es Actual/Actual
  en la TIR junto con los pagos movidos al día hábil, que resta 150 donde el día hábil solo restaba
  73. Una interacción se mide probando las piezas de dos en dos, no razonándola.

Y una trampa vieja que volvió: el R5 del 10 se ordenaba siguiendo los «ese código», «esa misma
valoración» de cada paso, como el del 9 antes de su revisión. Se había corregido la pista y no los
anclajes.

✅ **La centésima que el 11 dejó pendiente quedó explicada, y no era un error de nadie.**
El árbol promediado de 991 a 1 000 da 213,0764 y Black-Scholes 213,0648, pero esos diez
árboles van de **213,0436 a 213,1089**: su amplitud, 0,0653, es **5,6 veces la brecha**, y la
fórmula cae dentro del rango. De ahí sale una regla que vale para todo el curso: **un método
aproximado reporta su aproximación al lado de su resultado** —el árbol su amplitud, el
Montecarlo su error estándar, la diferencia finita su paso—. El punto de control C
quedó aprobado el 2026-08-10 con las cuatro comprobaciones hechas con evidencia, y
**D-D quedó ratificada**: la tasa libre de riesgo del curso es **7,00 % E.A.**, y la usan
C3, C7, C11 y C12. Ojo con la convención, porque **hay dos y no una**, y el 7,00 % es
efectivo. El capítulo 3 la baja a tasa **diaria efectiva** —`(1,07)^(1/252) − 1` = 2,6852 pb—
y la anualiza por 252, con lo que vale **6,7668 %**. Un capítulo que trabaje en logarítmicos
puros usa `ln(1,07)` = **6,7659 %**. La brecha entre las dos es de 0,0009 pp anuales y no
mueve ninguna conclusión, pero **el capítulo que use la tasa declara cuál de las dos aplica**
y no las mezcla dentro de una misma cifra.

⚠️ Y ojo con la aritmética al citarla: `ln(1,07)` = 6,7659 % **no** es «la versión correcta»
de 6,7667 %, sino otra convención. El 6,7667 que aparecía tres veces en el capítulo 3 era la
primera de las dos, bien calculada y mal redondeada en el cuarto decimal —6,766773 redondea
a 6,7668—; se corrigió el 2026-11-13 en la mejora del capítulo.

El instrumento calificado de la unidad 1 es **`Material html/T1_TDR_Taller_unidad_1.html`**
—HTML interactivo, individualizado por número de documento, 7 bloques y 23 preguntas—, y está
enlazado desde `index.html` desde el 2026-08-20. Su fuente, su clave y su rúbrica viven en
`talleres/clave/`, que es **privado** y está en `.gitignore`; se retoma por
`talleres/clave/ESTADO.md`.

El instrumento calificado de la unidad 2 es **`Material html/T2_TDR_Taller_unidad_2.html`**
(2026-10-05), enlazado desde `index.html` bajo la unidad 2: «El comité de inversiones», ocho
bloques y veintitrés respuestas, 5 horas, individualizado por documento en **dos ejes** —su
fondo, uno de seis vectores de pesos con el tope del 30 %, y su TES, uno de doce TES tasa fija
reales del SEN, sin los de 2028, 2030 y 2034 que el curso ya publicó—. Se arma con
`armar_taller.py --taller T2` desde `_plantilla/tr-taller2-contenido.jsx` y se verifica con
`talleres/clave/verificar_taller.py --taller T2`: veinte reglas y `--autoprueba`. El congelador,
la clave, la rúbrica y la lista de lo que `D` no puede traer viven en `talleres/clave/T2/`, que es
**privado**; se retoma por `talleres/clave/T2/PLAN_TDR-U2T.md`.

⚠️ **Lo que el T2 dejó medido, para el instrumento de la unidad 3.**

- **El escrito no separa a quien resolvió de un modelo con el HTML delante.** Con solo el
  archivo, la calibración respondió casi todo al nivel de la clave, como en el T1. Separan el
  rastro —marcas de tiempo, registro de barrido—, la coherencia entre bloques y la sustentación.
  Por eso **la nota del taller no pasa la de la sustentación en más de 1,0**:
  `FINAL = 0,65 × min(taller, oral + 1,0) + 0,35 × oral`, decidido por el usuario el 2026-10-05
  y dicho al estudiante en el taller. Con la oral en 2,0, la final no pasa de 2,65.
- **`D` lleva las cifras de todas las combinaciones, y no solo informa el valor de un campo:
  también su nombre y el grupo en que va.** Que unas cifras estuvieran en un grupo y otras no
  señalaba respuestas. La lista blanca del armador y la regla 4 lo vigilan.
- **El armador redondea todo flotante que calcula.** `sum()` de flotantes cambió en Python 3.12
  y el HTML salía distinto con el `python3` del sistema (3.10) que con el del entorno; la regla 3
  lo cazó. Hoy los dos arman el mismo archivo, byte a byte.

El instrumento calificado del **corte III** es **`Material html/T3_TDR_Taller_integrador.html`**
(2026-11-07), enlazado desde `index.html` entre la unidad 2 y la 3: «La junta directiva», integrador
de los capítulos 1 a 10, ocho bloques y veintiuna respuestas, **8 horas**, en casa con IA declarada y
sustentación oral de quince minutos con el tope del T2. **Sustituye al proyecto integrador**
(`talleres/PLAN_TDR-PI.md`, que queda como antecedente). Su centro es lo que ningún instrumento del
curso había preguntado: **validar con la unidad 1 lo que decidió la unidad 2** —el backtest del
capítulo 6 sobre las carteras que el comité reoptimiza— y **medir el fondo entero**, acciones y tramo
de TES juntos, en mensual. Tres ejes: **el fondo y el TES del T2, heredados con su sal**, y la
**ventana del comité** W ∈ {250, 500, 750} con sal 2. Se arma con `armar_taller.py --taller T3`
desde `_plantilla/tr-taller3-contenido.jsx` y se verifica con `talleres/clave/T3/verificar_taller_t3.py`:
21 reglas —la 21, que el bloque 1 que calcula el navegador coincida con la clave en las 72
combinaciones— y `--autoprueba`. Todo lo demás es **privado**, en `talleres/clave/T3/`.

⚠️ **Lo que el T3 dejó de método, para los instrumentos que faltan.** Sus resultados —qué pasa,
qué falla, qué se distingue— son respuestas del taller y viven solo en `talleres/clave/T3/`: este
archivo es público y la calibración del T2 mostró que un modelo lo lee.

- **Un veredicto que cuelga de una o dos excepciones puede cambiar con la convención de
  rendimientos** (logarítmicos contra simples). El congelador midió los dos, y el enunciado y la clave
  solo construyen sobre lo que resiste ambos.
- **Juntar acciones en cierres ajustados con un tramo revalorado sin cupón compara un rendimiento
  total con uno de precio.** Todo P&L conjunto declara su carry, como el T3 hace con dos tablas.
- **Un `Emparejamiento` de 6 × 6 no admite ningún orden en que cada corrimiento acierte una sola
  pareja** (Hall–Paige: con n par, Σ(sol[i] − i) ≡ 0 y harían falta Σ k ≡ n/2). Hace falta una opción
  de sobra o una fila menos; la regla 19 del verificador del T3 lo dice y propone el orden.
- **El código que calcula una afirmación de un informe auditado puede delatar el defecto**, porque
  viaja al HTML: las cifras de todas las afirmaciones van hechas en `D`, juntas y con nombres neutros.
- **El armador también es público**: un nombre de campo que juzgue lo que lee delata lo mismo que una
  fórmula en el contenido. Lo que describe un resultado se resuelve en el congelador privado, y el
  barrido de fugas mira `_plantilla/`.
- **Con el tope por la oral, los criterios A < 55 % y B < 80 % de la calibración se cumplen por
  construcción**: con la oral en 2,0 nadie pasa de 2,65. Lo que informa es la nota del taller sin la
  oral y lo que CT1 cobra en el pase C.
- **Un enunciado nuevo de este archivo puede ser una fuga**: antes de escribir aquí lo que un taller
  midió, pregúntese si es la respuesta de una pregunta.
- **Desde un worktree, el armador y los verificadores necesitan `talleres/clave`**: un enlace
  simbólico a la carpeta del checkout principal, excluido en `.git/info/exclude` (la regla del
  `.gitignore` solo casa directorios), y guiones con `Path(__file__).absolute()`, no `resolve()`.

El instrumento calificado de la **unidad 3** es **`Material html/T4_TDR_Taller_unidad_3.html`**
(2026-12-14), enlazado desde `index.html` bajo la unidad 3: «Cubrir, prestar, aguantar», capítulos 11 a 15, ocho
bloques y veintitrés respuestas, **6 horas** (decisión del usuario el 2026-12-14), con IA declarada en los bloques
1 a 5 y 7 y sustentación oral con el tope del T2. Tres ejes por documento: **el fondo del T2, heredado con su sal**,
el emisor y una de nueve particiones del archivo de crédito. A diferencia del T2 y el T3, **se resuelve programando
sobre los datos públicos del curso**, así que casi ninguna cifra viaja en `D`. Se arma con `armar_taller.py --taller
T4` desde `_plantilla/tr-taller4-contenido.jsx` y se verifica con `talleres/clave/T4/verificar_taller_t4.py`
(quince reglas y `--autoprueba`; se corre con una ruta que pase por el worktree, porque desde dentro del enlace
simbólico `getcwd()` da la ruta física del checkout principal). **No se aplicó a estudiantes**: el curso 2026-II
cerró antes, y el guion de calificación no existe. Todo lo demás es privado, en `talleres/clave/T4/`.

⚠️ **Lo que el T4 dejó de método** (sus resultados son respuestas y no van aquí):

- **Un informe auditado con afirmaciones correctas y defectuosas se mide por sus marcas de forma en todas las
  combinaciones**, como las opciones de un cuestionario: el verificador renderiza las nueve afirmaciones en las 216
  combinaciones y falla si una marca separa las correctas de los defectos por más de 0,35 o la llevan solo
  correctas en más de un tercio.
- **Un barrido de fugas de cuatro decimales encuentra coincidencias que no son el taller**: dos cifras de este
  archivo coinciden con cifras de respuesta. Se dejan en una lista blanca con su porqué, no se reescriben.
- **Cuando la revisión cambia lo que una pregunta pide, el congelador tiene que calcular la cifra nueva** antes de
  escribir la clave, y se comprueba campo por campo que las cifras de antes no se movieron.

⚠️ **`talleres/TDR-U1.qmd` dejó de ser el calificado el 2026-08-19** y bajó a **práctica
previa**; no se toca. Los **doce** talleres de capítulo son práctica —`TDR-07.qmd` y
`TDR-08.qmd`, del 2026-08-24, son los primeros que se renderizaron de verdad con Quarto;
`TDR-11.qmd`, del 2026-08-25, es el tercero, `TDR-12.qmd`, del 2026-09-05, el cuarto,
`TDR-09.qmd`, del 2026-09-29, el quinto, `TDR-10.qmd`, del 2026-10-01, el sexto, y `TDR-13.qmd`, del
2026-12-08, el séptimo—. La unidad 2 tiene el suyo desde el 2026-10-05
—el T2, arriba—, y el corte III tiene el T3, integrador de los capítulos 1–10, desde el 2026-11-07.

⚠️ **El taller 7 se revisó el 2026-09-19 y el 8 el 2026-09-26, y por razones distintas: no dé
por supuesto que un taller viejo está desincronizado.** El 7 lo estaba —el capítulo le había
cambiado seis cifras debajo—. El 8 **no**: sus diecisiete cifras siguen saliendo exactas contra
el panel congelado, comprobadas ejecutándolas. Lo que tenía eran dos defectos propios, los dos
de la familia de la zona ciega 6:

- **Pedía un mínimo que su propia malla no puede contener.** La parte 1.4 mandaba minimizar
  F(ζ) «sobre al menos treinta cortes entre 1 % y 6 %» y declaraba que el mínimo cae en el VaR,
  2,9577 %. Con treinta cortes el paso es de 0,1724 pp y el mínimo de la malla sale en
  **2,8966 %**, valiendo 4,7337 %: el minimizador verdadero es el estadístico de orden 48
  —**2,9601 %**, F = 4,731146— y **ninguna malla uniforme lo contiene**. De paso quedó medido
  que la convergencia **no es monótona**, igual que en el árbol del capítulo 11: 60 cortes dan
  4,731345 y 120 dan 4,731423, peor.
- **Ofrecía como control una partición que ya había usado.** La parte 4.5 pedía contrastar la
  conclusión «con tres particiones distintas», y la primera —2018–2021 contra 2022–2025— **es**
  la de 4.1: las primeras 958 ruedas son exactamente esos cuatro años (235 + 236 + 242 + 245).
  Eran dos. Quien ofrezca varias particiones como control tiene que comprobar que son distintas.

⚠️ **Un bloque que el capítulo muestra sin ejecutar puede ser inejecutable, y el taller que lo
manda correr hereda eso.** El R3 de la sección 5 del capítulo 8 simula cien mil escenarios y los
mete en el programa lineal — y está bien que lo haga, porque es un ejercicio de lectura de código
y D3 prohíbe simular en un bloque de dos pestañas, así que **nunca se ejecutó**. El taller sí
mandaba correrlo, y **en R no corre**: el andamio de `lpSolve` es denso y crece una variable y una
restricción por escenario, así que su identidad sola pide del orden de **80 GB** y R aborta antes
de llegar al solucionador. En Python `cvxpy` arma la matriz dispersa y los cien mil salen en un
segundo — o sea que la promesa de «se califica igual por cualquiera de las dos rutas» estaba rota
de un solo lado. El taller pasó a **10 000 en R** (3,9 s), que es donde el resultado teórico
aparece: sobre cuatro semillas la distancia a la mínima varianza queda en **1–3 pp**, contra
**4–8 pp** con 2 000, que ya es ruido de simulación.

✅ **Y quedó medido lo que la parte 4 del taller 8 solo preguntaba: optimizar la cola NO se paga
fuera de muestra en este panel.** Sobre cuatro particiones —las dos mitades en los dos sentidos y
los años pares contra los impares— y a los dos niveles, la mínima CVaR **nunca** gana; la
declarada gana cuatro veces y la mínima varianza las otras cuatro. Lo que sí se da la vuelta es el
orden **entre esas dos**, y por eso el enunciado ahora distingue «sobrevive el orden completo» de
«sobrevive lo que usted afirmó».

✅ **Las conversiones a pesos del capítulo 8 se cerraron el 2026-09-26, y el hallazgo fue que
no había una capa sino dos.** La primera es la regla del 2026-09-16: el capítulo multiplicaba
(4,7311 % → 37 849 millones) donde tocaba componer (36 968). La segunda es la séptima
convención, y es la que manda: los escenarios son `R @ w`, o sea **w′μ rueda a rueda**, así que
esas cifras no son dinero de nadie. Medido con retornos simples, la cola de la declarada son
**35 982** millones.

⚠️ **Componer NO arregla el problema, y creerlo habría sido peor que no tocar nada.** Sobre la
cifra que sostiene el argumento del capítulo —lo que gana optimizar la cola frente a la
varianza— multiplicar da 201, componer 193 y lo exacto es **147**: la regla del 16 cierra un
15 % de una brecha del 27 %. En los niveles sí ayuda (la peor rueda, 142 079 → 130 177, contra
128 963 exactos), pero el capítulo habría quedado *pareciendo* corregido. Antes de aplicar una
regla de conversión, compruebe si la magnitud es de la convención.

Se cerró **como el capítulo 1 y como el 7: la convención se queda y se añade la columna
exacta.** La portada declara la tercera convención, el bloque de la sección 3 imprime las dos
columnas al lado y la prosa lleva la brecha. No se tocó ninguna cifra de la convención, así que
el taller 8, el capítulo 7 y este archivo siguen citando lo mismo.

✅ **Y de ahí salió el resultado que justifica el capítulo entero, que no estaba medido.** La
pérdida exacta **también es lineal en w** —los exponenciales no dependen de los pesos—, así que
el mismo programa se resuelve sobre ella: devuelve **17,93 · 33,44 · 17,80 · 30,83** contra
19,36 · 34,61 · 16,43 · 29,60. O sea que **decidir** con la convención cuesta **49 millones** y
**reportar** con ella se equivoca en **1 783**: treinta y seis veces más. La convención es barata
para elegir la cartera y cara para contar lo que se pierde con ella — la zona ciega 10 en su
forma más limpia. Al 99 % el costo de decidir sube a 408 millones y la cartera se separa 3,97 pp.

⚠️ **Lo que NO se convirtió, y está cubierto por la declaración, no corregido:** la tabla de las
veinte peores ruedas, los 18 200 del R3 de la cola fijada, los 3 777 del par de febrero y los
23–219 de las dos fronteras siguen siendo de la convención. Los signos y las conclusiones
sobreviven todos —comprobado—: la mínima varianza sigue siendo peor al 99 % (el capítulo
imprime **76** millones exactos contra 187 de la convención; con el estadístico de orden del
taller, 86 contra 188) y el par de febrero sigue dominando la cola (3 475 contra 3 777).

## Publicación

El repositorio **está en GitHub y es público** desde el 2026-08-11:
`origin` → `https://github.com/JotaMao1985/Teoria_del_Riesgo_Usta.git`, rama `main`. Todo
lo que se commitea aquí acaba siendo visible, incluidos el plan, este archivo y los
talleres con sus rúbricas — es una decisión tomada, no un descuido.

⚠️ **`index.html` es el portal del curso y no es un capítulo** (definitivo desde el 2026-12-15, tarea 21). No
lleva TR-CORE, no lo estampa `migrar.py` y el verificador no lo mira: es HTML plano con la paleta de los capítulos.
Las horas, los RA y el nivel AIAS de cada tarjeta se cotejaron ese día contra el `CONFIG` de su capítulo, y **si
cambian allí se cambian aquí a mano**. **Cada capítulo enlaza en su pie a sus dos vecinos y al portal** («← Cap. 06 ·
Índice del curso · Cap. 08 →»), escrito a mano en la parte del capítulo que no es TR-CORE: un capítulo nuevo lleva
su tarjeta en el portal y sus enlaces en el pie de los vecinos. Para no pasar del tope en el 7, el mismo cambio acortó
en los quince el comentario del `<head>` que repetían; el 7 quedó en 430 051 bytes, a 29 del tope.
⚠️ **Desde el 2026-12-16 el 7 está 11 bytes POR ENCIMA del tope, por decisión del docente**: llevaba todavía el `<title>`
de la plantilla, y ponerle el suyo sin recortar contenido lo dejó en 430 091 bytes. **`verificar.py` lo marca en rojo por
la regla 12 y solo por ella**: cualquier otro fallo del 7 sí es nuevo. El tope sigue en 420 KB y no es un permiso para
crecer: lo que se escriba en el 7 tiene que ahorrar al menos lo que añada.
✅ **Desde el 2026-12-28 el tope es 426 KB, por decisión del docente**: la corrección de accesibilidad sumó unos 5,3 KB a
cada capítulo. El 7 quedó en 435 522 bytes, **a 702 del tope**, y vuelve a pasar el verificador; el 6, a 2 351. Los
«de 420 KB» de las notas anteriores son del tope de entonces.

✅ **El sitio está publicado**: <https://jotamao1985.github.io/Teoria_del_Riesgo_Usta/>.
Pages quedó activado el 2026-08-11 con origen «GitHub Actions», y desde entonces cada push
a `main` despliega solo. Comprobado en producción: el portal, el capítulo 6 con sus siete
secciones y su cuestionario, sin errores de consola.

Las siete ejecuciones que fallaron antes de esa fecha —todas con `Get Pages site failed` a
los diez segundos— eran eso y solo eso: Pages sin activar. Si el flujo vuelve a fallar así,
lo primero es `gh api repos/JotaMao1985/Teoria_del_Riesgo_Usta/pages`; un 404 significa que
se desactivó, y se reactiva con:

```bash
gh api -X POST repos/JotaMao1985/Teoria_del_Riesgo_Usta/pages -f build_type=workflow
```

✅ **Quarto SÍ está, y no hace falta instalarlo**: viene dentro de RStudio, y `brew
install --cask quarto` —que exige `sudo` y no se puede correr desde un agente— era un
callejón sin salida. Es la 1.9.38 y no está en el `PATH`, así que se invoca por ruta:

```bash
export PATH="/Applications/RStudio.app/Contents/Resources/app/quarto/bin:$PATH"
export LANG=en_US.UTF-8 LC_ALL=en_US.UTF-8
cd talleres && quarto render
```

⚠️ **Las dos líneas de locale no son adorno: sin ellas el render falla** (comprobado el
2026-09-19). La ruta del proyecto lleva la tilde de «Teoría» en forma **descompuesta**
(NFD, `i` + U+0301), y dentro de un agente el entorno llega con `LC_CTYPE="C"`, así que
R no puede traducirla y aborta antes del primer bloque con `unable to translate
'…/Teori<U+0301>a del riesgo/talleres' to native encoding`. No es un defecto del `.qmd`
ni de Quarto, y el mensaje no lo parece.
⚠️ **Con la Quarto 1.10.18 que trae hoy RStudio (2026-12-08), `quarto render TDR-13.qmd` ignora
`_quarto.yml`**: sale en inglés, sin `embed-resources` y junto al `.qmd`, con un `_files/` al lado. `quarto
inspect` sin archivo sí ve el proyecto; con el archivo, `project: {}`. Lo más probable es la ruta en NFD
contra el nombre del archivo en NFC. Lo que funcionó fue copiar `_quarto.yml` y el `.qmd` a una carpeta sin
tilde del scratchpad, con `datos` como enlace simbólico al lado, y renderizar allí. Si renderiza en el
sitio, borre lo que quede suelto en `talleres/` antes de añadir nada.
La salida va a `talleres/_salida/`, que **está en `.gitignore`**: son artefactos: un solo
`TDR-01.html` pesa 1,9 MB porque `_quarto.yml` embebe todo con `embed-resources: true`. Lo
que se versiona es el `.qmd`.

Desde el 2026-09-26 los bloques salen **plegados** (`code-fold: true` en `_quarto.yml`, que
vale para los once): el HTML muestra la salida y esconde el código detrás de un «Código» que
se despliega, y el menú de arriba trae «Mostrar todo el código» para quien califique. Los
rótulos salen en español solos, por el `lang: es`. Los andamios de Python de los talleres 1 y
4 no son celdas sino cercas planas, así que `code-fold` no los toca — ya estaban dentro de un
`callout-tip` con `collapse="true"`, que hace lo mismo.

⚠️ **`git add -A` en este repositorio barre la salida de Quarto si alguien acaba de
renderizar.** Ya pasó una vez, el artefacto de 1,9 MB llegó al repositorio público y hubo
que reescribir el historial con `filter-repo` y forzar el push. Mire `git status` antes de
añadir, o añada por ruta.

⚠️ **El historial se reescribió el 2026-08-11** (`filter-repo`, `push --force-with-lease`).
Si alguien clonó el repositorio antes de esa fecha, su copia diverge y tiene que rehacerla:
`git fetch origin && git reset --hard origin/main`.

Los capítulos **4** (VaR) y **1** (riesgo y rendimiento) son la **rebanada de referencia**:
lo que allí quedó decidido se repite trece veces. Antes de escribir otro capítulo, léalos —
del 4, sobre todo la sección 3, donde el material trata las anomalías del panel, y la 4, el
primer bloque cuyas dos pestañas declaran cifras distintas a propósito; del 1, la sección 3,
que es donde se cuantifica y se declara la convención de rendimientos que usan los quince.

El **capítulo 5** añade la segunda excepción de las dos pestañas —su bloque de Montecarlo— y
la segunda convención de estimación declarada del curso: el **ES es el promedio simple de las
ruedas que exceden el VaR**, no el ES exacto de la muestra. La brecha está medida y escrita
(30 millones al 97,5 %, **884 al 99 %**), como la de agregación del capítulo 1. Cualquier
capítulo que vuelva a calcular un ES —el 8, el 15— usa esa misma convención o declara por qué
no.

El **capítulo 8** minimiza la cola y trae **una excepción declarada a una convención del
curso** —no la primera: el 6 ya había declarado la suya con ν—: el ES del capítulo 5 es el
promedio simple de las ruedas que exceden el VaR, y aquí no se puede usar, porque el
**mínimo** de la función de Rockafellar-Uryasev es el CVaR exacto. La portada lo declara y el primer bloque imprime las dos columnas al lado: la
brecha es de **30 millones al 97,5 %** y **884 al 99 %**, las mismas que midió el capítulo 5.
Sus cifras de referencia: cartera declarada CVaR 97,5 % **4,7311 %** (37 849 millones),
mínima varianza 4,6067 % y **mínima CVaR 4,5815 %** con 19,36 · 34,61 · 16,43 · 29,60 y
ζ = 2,7215 %. Dos resultados que conviene no volver a descubrir: **minimizar la varianza
empeora la cola al 99 %** —6,733 % contra el 6,710 % de la declarada, 187 millones en la
convención y **76** medidos sobre retornos simples, las dos cifras impresas por el primer
bloque— y las **dos fronteras casi coinciden**, con una brecha de 23 a 219 millones sobre
siete retornos objetivo. El capítulo no termina con «adopte CVaR» a propósito.

⚠️ **Esas cifras dependen del estimador, y el capítulo usa dos.** La sección 1 evalúa F en el
cuantil interpolado —el «ES exacto» del capítulo 5, y por eso sus brechas de 30 y 884 coinciden
con las del 5—; la sección 3 y el `cvar()` del taller 8 usan el estadístico de orden. Al 97,5 %
apenas se nota, pero al 99 %, con 19,16 ruedas, el estimador mueve la brecha exacta de 76 a
**86** millones y la de la convención de 187 a **188**, y la declarada pasa de 6,70953 % a
6,70947 %, a caballo del redondeo del tercer decimal. Pasar la sección 1 al estadístico de orden
se probó el 2026-09-28 y se deshizo: rompe la coincidencia con el capítulo 5 y con
`TDR-U1.qmd`. Quien cite una de estas cifras dice con qué estimador salió — la auditoría del 8
propuso 86 al lado de los 187 y eran de estimadores distintos.

⚠️ **Y deja medido cuántos datos hay detrás de una cola**, que es lo que el capítulo 15
volverá a necesitar: al 97,5 % sobre el panel entero son **47,9 escenarios**; con 250 ruedas,
6,3; al 99 % con 250 ruedas, **2,5**. El par defectuoso de febrero de 2025 —dos ruedas de
1 916— mueve el CVaR al 99 % en **3 777 millones**, contra 1,27 pp de volatilidad en el
capítulo 7: una anomalía apenas toca la varianza y domina la cola. Todo capítulo que
optimice o estime sobre una cola reporta ese conteo al lado de la cifra.

✅ **Y el 8 es el piloto de la explicación de las fórmulas (2026-09-28), que es una decisión
editorial nueva y hoy alcanza al 7, al 9 y al 12, no a los otros siete.** El material tenía las fórmulas y la
prosa, y nada en medio: ningún capítulo usa matemática en línea, y el 8 llegaba a la auditoría
con **tres fórmulas de sección para cinco secciones** —la 4 y la 5 no tenían ninguna, aunque la
4 compara dos problemas de optimización—. Se cerró en tres capas, y las tres tienen componente:

- **De dónde sale → `Derivacion`**, que ya existía. El hueco más caro era el de la sección 3: su
  propia motivación dice «lo difícil era darse cuenta de que se podía **escribir así**» y el
  capítulo mostraba el antes y el después sin el paso. Ahora lleva la linealización del máximo en
  cuatro pasos, y el cuarto es el que casi nunca se escribe: el cambio es **exacto y no una
  relajación** porque cada u entra en el objetivo con coeficiente positivo y el problema se
  minimiza. Con coeficiente negativo, o maximizando, el mismo truco devuelve otra cosa.
- **Cómo se lee → `Anatomia`, componente nuevo** (ver `Material html/README.md`). Tres campos por
  pieza —símbolo, qué es, cuánto vale aquí— y el tercero es el que hace el trabajo: ata la letra a
  una cifra del capítulo. No se pliega, a diferencia de `Derivacion`, porque ahí la lectura **es**
  el contenido. Llama a `useTypeset`; `TablaResultados` no lo hace y por eso no servía de glosario
  aunque su forma de tabla lo pareciera.
- **De dónde viene → una línea en el `cierre` de la derivación**, sin componente. Se descartó una
  ficha propia tipo `FichaNorma` por no meter un segundo componente en diez archivos.

El 8 pasó de **7 fórmulas a 16** (8 de sección y 8 en dos derivaciones), 5 anatomías y 18 KB más.

⚠️ **Dos cosas que salieron de hacerlo y valen para el siguiente capítulo.** La primera: la
fórmula tiene que decir lo que el bloque hace. La sección 4 se escribió con `μ′w ≥ R` y el código
del capítulo usa `mu @ w == objetivo`, o sea **igualdad**; se corrigió a `= R`. Es la zona ciega 9
en una forma nueva —la regla 9 ejecuta el código y compara las salidas, y no mira la fórmula que
lo acompaña—. La segunda: **una fórmula con `aligned` y las restricciones en la misma fila se sale
por la derecha**, y `eq-block` lo tapa con una barra de desplazamiento que nadie usa. Partirla en
«objetivo de cada uno» y «restricciones de los dos» cabe entera y además dice mejor lo que la
sección quiere decir.
Desde el 2026-09-28 TR-CORE encoge sola la fórmula que no cabe (ver abajo, «las fórmulas se
salían de su caja»), así que en escritorio ya no hace falta partir por ancho; **en un teléfono
sí**, y el mismo día se partieron las 63 que no cabían: hoy ninguna lleva `data-desborda` ni a
375 ni a 360 px.

⚠️ **Y al probar en pantalla: MathJax tipografía en asíncrono, así que una captura tomada justo
después de desplazarse muestra el chip del símbolo VACÍO.** Parece un defecto del componente y no
lo es — el DOM ya trae el `mjx-container` con su ancho—. Espere a que pinte antes de juzgar, o
compruébelo por el DOM y no por la imagen.

**Ya está en los doce**: en el 7, en el 12 y en el 9 —que nació con ella: 17 fórmulas, cinco derivaciones y tres
anatomías—, en el 10 —cuatro derivaciones y tres anatomías, la del DV01 desde su mejora del 2026-12-03—, y del 1 al 6
y en el 11 desde sus mejoras de contenido (contado el 2026-12-08: de dos a seis derivaciones y de una a cinco anatomías
por capítulo). El 7 lo
recibió el mismo día que el 8 (seis derivaciones y dos anatomías). El **12** pasó de **cinco
fórmulas y una derivación a 27 fórmulas**: tres de sección donde no había ninguna, el paso de p\*
que le faltaba a la derivación de la sección 1, cuatro derivaciones nuevas —por qué N(d₂) cuenta
estados y N(d₁) acciones, la implícita como raíz, el error estándar y las antitéticas, y la
cobertura como apuesta a la magnitud— y dos anatomías, la de la fórmula y la de las cinco griegas.
No se ha escrito ninguna regla del verificador para esto a propósito: el patrón vive en tres
capítulos y cada uno lo resolvió distinto.

⚠️ **Lo que salió de hacerlo en el 12, que no es de fórmulas.** La derivación de la cobertura
permite leer el P&L rueda a rueda —½ΓS²[σ²δt − (δS/S)²], que reproduce el del bloque con
correlación 0,998 entre ventanas— y al leerlo apareció que **la peor de las quince ventanas no la
hizo el mercado**: los −82,8692 COP de la de noviembre de 2024 son casi enteros el **par
defectuoso de febrero de 2025** (1 907 → 1 557 → 1 912), que cobra dos veces porque la cobertura
apuesta a la magnitud y no a la dirección. Si la rueda del 19 repite el precio del 18, esa ventana
pierde **2,4665**, la desviación de las quince baja de 53,5594 a **46,0534** y la razón contra el
mundo del modelo, de **3,56 a 3,06**. El capítulo lo declara en un recuadro de la sección 6 y en
el R7, sin tocar ninguna cifra, como el 4, el 7 y el 8. Y ojo con la frase «ninguna de las quince
dentro de ±1 desviación»: sigue siendo cierta sobre el panel tal cual, y con el par neutralizado
dejaría de serlo — la de noviembre de 2024 caería dentro.

El **taller 12** lo avisa desde el mismo día en su parte 4.1, que pide la peor ventana sobre el
emisor propio, y lo que se midió para escribir el aviso es que **el par no pesa igual en los
cuatro**. Queda en la misma ventana —la que empieza el 8 de noviembre de 2024— para todos, pero
solo es la peor en **Ecopetrol con K por encima del contado** (1,05 y 1,10, con σ de 250, de 500
o del panel entero); con 0,90 y 0,95 queda segunda a cuarta, y en Banco de Bogotá, Grupo Sura e
ISA, **tercera a quinta**, aunque sin el par esa ventana gana en los tres. La
desviación de las quince se mueve entre un 1 % y un 26 % en Ecopetrol y menos de un 4 % en los
otros. Por eso el taller no presume la respuesta: pide decir si la peor ventana contiene el par
y entregar la razón con el panel tal cual y con la rueda del 19 igual a la del 18.

Y dos correcciones de exactitud que la derivación obligó a hacer: **N(d₁) sí es una probabilidad
de ejercicio**, bajo la medida que cuenta en acciones, así que el capítulo ya no dice «no es una
probabilidad» sino «no es la probabilidad de ejercicio» (prosa de las secciones 2 y 5 y la opción
correcta de una pregunta del cuestionario, cuyo enunciado no se tocó); y lo que hace vender
acciones en un día quieto, en el R1 de la sección 6, no es theta sino el efecto del plazo sobre
el delta.


El **capítulo 11** abre la unidad 3 y es el primero que **no optimiza nada**: su objeto es una
sola posición del fondo —el 30 % en Ecopetrol, 240 000 millones, 134,6801 millones de acciones
al cierre de **1 782** del 30/12/2025— y su asunto es que el precio de un derivado **no depende
de lo que nadie crea que va a pasar**. σ = **38,6492 %** y la deriva medida es **9,0576 %**, que
es justo la cifra que el capítulo existe para no usar: meterla en la probabilidad devuelve
270,2980 donde la replicación da **259,0098**, y son 1 520 millones sobre la posición.

Sus cifras de referencia, por si otro capítulo las cita: forward a seis meses **1 843,3151**
(prima de 61,3151 sobre el contado, 8 258 millones); call europea K = 1 800 **213,1513** y put
**171,2770**, con paridad **41,8743**; réplica de un período delta **0,549648** y B **−720,4636**;
p neutral al riesgo **0,494274** contra p real 0,515815; árbol de tres pasos **228,5938** y
límite **213,0764**; put americana **177,5030**, prima de ejercicio anticipado **6,2261** —839
millones— y frontera de ejercicio en **1 243,0910**, un 30,24 % abajo.

⚠️ **La quinta convención declarada del curso sale de aquí, y es sobre lo que NO está en el
panel: q = 0,00 % es una decisión, no una estimación.** El panel congelado trae cierres
ajustados y ningún calendario de dividendos, así que el capítulo declara la tasa de dividendo en
cero, lo dice en la portada y **mide qué cuesta**: con q = 10 % el forward pasa de 8 258
millones por encima del contado a 3 850 por debajo. Todo capítulo que valore un derivado sobre
una acción hereda la regla — y hereda también la consecuencia, que no es cosmética: **con q = 0
la call americana vale exactamente lo mismo que la europea**, y ese resultado del capítulo es
consecuencia de la decisión declarada, no de la fórmula.

**Tres resultados que conviene no volver a descubrir.** La **paridad put-call se cumple con
cualquier árbol**: con un paso la call vale 259,0098 y con quinientos 213,1513, y C − P vale
41,8743 en las seis filas — por eso es lo único de una cotización que no depende del modelo que
se audita, y por eso aplicarla a una americana (donde falla por la prima de 6,2261) es el R3 de
la sección 6. **La convergencia del árbol no es monótona**: C(100) = 213,1501, C(200) =
213,1874 y C(400) = 213,1639, así que duplicar los pasos de 100 a 200 *aleja* el precio 0,0373,
y el salto mayor entre dos n seguidos en ese tramo —0,2424— es mayor que la distancia de 100 a
1 000. Y las dos coberturas de una misma posición **se cruzan en 2 020,4854**, un 13,38 % arriba:
por debajo de ahí el forward vendido deja más que la put comprada, y el capítulo se detiene ahí
a propósito porque la probabilidad de superarlo es pregunta del comité y no del modelo.

El **capítulo 12** le pone fórmula al árbol del 11 y después la somete a juicio, sobre la misma
posición y sin mover un parámetro. Sus cifras: call **213,0648**, put **171,1905**, paridad
**41,8743** —idéntica a la de los seis árboles del 11, porque no depende del modelo—, con
**N(d₁) = 0,588487**, que es el delta, y **N(d₂) = 0,480206**, que es la probabilidad neutral al
riesgo de ejercicio. Confundirlas es el error más común del capítulo. Griegas: gamma 0,000799,
vega **4,902761** por punto porcentual (660 millones), theta **−0,674040** por día (91 millones),
rho 4,178097.

⚠️ **Su argumento central es que la elección de σ vale tres órdenes de magnitud más que la
precisión del método.** La misma call vale **147,9580** con la volatilidad de 2019 y
**293,8791** con la de 2020: **19 653 millones** sobre la posición. Compárelo con lo que cuesta
todo el aparato numérico del capítulo —el error del árbol, 2 millones; el error estándar de un
Montecarlo de un millón de sorteos, 47—. Cualquier capítulo que discuta métodos numéricos antes
de declarar su ventana de estimación tiene el orden de prioridades al revés.

⚠️ **Y deja medido que la raíz del tiempo NO se cumple en este panel, con la advertencia
pegada.** La dispersión observada de Ecopetrol a seis meses es **17,6477 %** donde σ√T predice
**27,3291 %**: razón de varianzas **0,4170**. Pero detrás hay **quince ventanas disjuntas**, no
las 1 791 solapadas, así que la dirección está clara y la magnitud no. A 21 ruedas el VR sube a
**0,9258** con **91** ventanas disjuntas, y a 252 baja a 0,3046 con **7**: el horizonte que da el
VR más llamativo es el que menos datos tiene. Todo capítulo que escale una volatilidad por √T
—el 15, sobre todo— hereda la comprobación.

**Cuatro resultados que conviene no volver a descubrir.** La **sonrisa se descompone**: la
inclinación (28,53 → 20,83 %) viene de la asimetría de −0,6610 y **sobrevive** a reescalar la
distribución al nivel de σ (42,26 → 32,83 %), mientras el nivel lo explica el VR; corregir uno
no toca el otro. **Una volatilidad implícita hereda el error de modelo del precio que se
invirtió**: invertir con la fórmula los 239,5814 que el capítulo 11 sacó de un árbol de 500
pasos devuelve 44,0626 % donde la σ era 44,0444 %, y esos 0,0181 pp son los 0,0888 COP del
árbol disfrazados. **Las antitéticas reducen el error estándar un factor de 1,2644, no de
diez**, porque el pago de una call no es lineal en z. Y **la cobertura real se desvía 3,56 veces
más que la del mundo del modelo** —en la partición que empieza en la primera rueda; las 27 dan de 3,56 a 5,17— —53,5594 contra 15,0451, 7 213 millones—, con **ninguna** de
las quince ventanas dentro de ±1 desviación del modelo, donde bajo normalidad deberían caber
unas diez. Rebalancear más no lo arregla: de 63 a 126 mejora 3,7240 COP y cuesta 195 millones
más.

⚠️ **La sexta convención declarada del curso sale de aquí: un método aproximado reporta su
aproximación al lado de su resultado.** El árbol su amplitud, el Montecarlo su error estándar,
la diferencia finita su paso. Y el capítulo 12 es el **tercero que simula de verdad** —los otros
son el 4 y el 5—: sus bloques de Montecarlo y de cobertura declaran cifras distintas en Python y en R
a propósito, y lo que se exige que coincida son las conclusiones, no los dígitos.

El **capítulo 7** abre la unidad 2 y trae **la primera aplicación de la tasa libre de riesgo
en logarítmicos** —`ln(1,07)` = 6,7659 %, declarada en su portada— y las cifras que los
capítulos 8 a 10 van a tener que reproducir o discutir. Sobre el panel completo: cartera
declarada 7,69 % de retorno y **25,02 %** de volatilidad; mínima varianza **23,93 %** con
20,76 · 38,13 · 15,97 · 25,14; frontera al retorno declarado **24,40 %** —la brecha es de
0,62 pp— y al riesgo declarado **8,43 %** de retorno —0,74 pp—; cartera tangente 5,52 · 0 · 0
· **94,48** con Sharpe **0,1673**, y con tope del 30 % por emisor 30/10/30/30 con Sharpe
**0,0714**. La razón de Sharpe de Grupo Sura es **−0,0000**, porque rindió 6,7655 %: cuatro
diezmilésimas de punto porcentual por debajo de la tasa del curso, o un 6,9996 % compuesto
contra el 7,00 % del TES. Ojo con esa cifra — **las cuatro diezmilésimas son del RETORNO**;
la razón de Sharpe vale −0,0000094, cien veces menos, y el capítulo llegó a atribuírselas a
ella. ⚠️ Y el empate lo hace la escisión de Grupo Sura del 21/07/2025: sin ella, +0,0675 (2026-12-03).

⚠️ **Y la séptima convención declarada del curso sale de aquí, que es la más incómoda:
`w′μ` es la convención y NO es el retorno de ninguna cartera.** Los logarítmicos no agregan
entre activos, y la brecha vale exactamente el beneficio de diversificación: **0,00 pp para
un activo solo, 0,52 para la tangente y 4,14 para la declarada**. Castiga justo a las
carteras repartidas. Para Σ da igual —la volatilidad se separa un 0,16 %—, pero sobre el
retorno **da la vuelta a las conclusiones**: la mínima varianza no tiene Sharpe negativo
(rindió 10,22 % y su razón real es **+0,1445**), la declarada supera a la tangente medida de
verdad (0,2023 contra 0,1819), y la CML no gana 3,26 pp sobre la declarada sino **0,77**
(12,60 % contra 11,83 %). Lo que **sí** sobrevive: maximizar Sharpe concentra —la cartera de
máximo Sharpe real sigue poniendo el **51,19 % en ISA**, por encima del tope del 30 %—. Es la
zona ciega 10 otra vez, y se cerró como en el capítulo 1: **la convención se queda y se añade
la columna exacta**, que el bloque de la sección 4 ahora imprime al lado. Todo capítulo que
compare un `w′μ` contra una tasa de financiación o lo convierta a pesos hereda el problema.

⚠️ **Grupo Sura NO entra en la cartera por sus correlaciones**, aunque sea la explicación
cómoda y el capítulo la diera por buena hasta el 2026-09-13. Sus tres correlaciones —0,200 ·
0,227 · 0,255— son los puestos **tercero, cuarto y quinto** de las seis del panel, y su media
es la media del panel; el activo menos correlacionado es el **Banco de Bogotá** (0,1931). En
covarianzas, que es lo que el optimizador minimiza, dos de sus tres parejas están entre las
tres más altas. Y el laboratorio de κ lo remata: con las correlaciones apagadas le daría
**19,17 %** y con la matriz real **15,97 %**, o sea que le **restan**. Lo que lo sostiene es
que quitarlo sube la volatilidad de la mínima varianza **0,91 pp** — la menor de las cuatro
penalizaciones, pero no cero. El argumento de fondo (no se juzgan activos de uno en uno) se
sostiene; el mecanismo que se le atribuía, no.

⚠️ **Una brecha de RETORNO se pasa a pesos componiendo, no multiplicando** (decidido el
2026-09-16 en el cierre de la revisión del 7). Lo que el fondo cobra es 800 000 × (e^r₁ − e^r₂);
multiplicar los puntos logarítmicos por el fondo se queda entre un 8 % y un 12 % corto. Así, los
0,47 pp reales de la frontera al mismo riesgo son **4 232 millones** —no 3 751—, los 0,77 pp de
la CML **6 990** —no 6 160— y los 3,46 pp de la mínima varianza sobre el TES **30 125**. Las
brechas de DISPERSIÓN (volatilidad) y de PESOS de cartera se siguen multiplicando, que es
exacto. Y una cifra de la convención `w′μ` no se convierte a pesos: no es dinero de nadie.

⚠️ **Una correlación medida «cada quinta rueda» depende de en qué rueda se empiece.** El bloque
de la sección 6 del 7 usa `iloc[::5]` y da 0,339, pero las otras cuatro fases dan de 0,226 a
0,325 —una no sube nada respecto de la diaria—; por semanas de calendario, 0,273. No es el par
de febrero de 2025: quitarlo apenas mueve ninguna fase. Es ruido de muestreo con 383
observaciones. Lo que resiste las cinco fases es el peso de Ecopetrol en la mínima varianza
(11,28–13,76 %, siempre lejos del 20,76 %). Todo capítulo que submuestree una serie reporta la
fase o el rango de las fases.

⚠️ **La cuarta convención declarada del curso sale de aquí: la ventana de estimación se
declara ANTES de estimar, y con ella se reporta al menos una alternativa.** No es retórica:
con 250 ruedas la mínima varianza deja a Ecopetrol en 0 % y sube el Banco de Bogotá al
65,70 %; con 1 000 reparte 24,59 · 30,68 · 17,40 · 27,33. Todo capítulo que estime una matriz
de covarianzas —el 8, sobre todo— hereda la regla y la nombra. Y el tope del **30 % por
emisor** es un criterio **declarado del curso** (el segundo de D-A), no una cifra de la norma:
el régimen real está en el Decreto 2555 de 2010 y es más estricto.

El **capítulo 6** cierra la unidad 1 y fija la tercera convención: **el backtest reestima el
modelo rueda a rueda con las 250 anteriores**, nunca sobre la muestra completa. Todo capítulo
que valide un modelo —el 14, con el de crédito— hereda esa regla y la nombra. Sus cifras de
referencia, por si otro capítulo las cita: 1 666 ruedas de prueba, **26 excepciones** del VaR
histórico al 99 %, LR_uc 4,5175 · LR_ind 17,6911 · LR_cc 22,2086, Z₁ +0,2487, y **7
excepciones** en la ventana regulatoria — zona amarilla, m = 3,65, 371 675 millones de
capital. Los valores críticos de Acerbi-Székely (+0,0515 y +0,4217) van literales porque
exigen simulación; están calculados con 200 000 réplicas y comprobados con tres semillas.

**Las cuatro decisiones están resueltas** (detalle en el plan):

- **D-A · pesos del portafolio:** se mantienen 30/20/25/25 sobre 800 000 millones. El
  capítulo 1 los presenta como decisión declarada del curso, con tres criterios explícitos.
- **D-B · `arch` contra `rugarch`:** se declara la discrepancia, como la sección 4 del
  capítulo 4. El capítulo 2 lo cuenta; el 1 ya lo anuncia.
- **D-C · punto de control B:** aprobado tal cual. Mismas convenciones para lo que queda.

- **D-D · tasa libre de riesgo: ratificada** (2026-08-10) en **7,00 % E.A.**, sin recálculo.
  Decisión declarada del curso, no estimación. **Revisada con `curva_tes.csv` el 2026-09-29 y
  mantenida**, y vuelta a medir el 2026-09-30 con la curva leída en efectiva: como promedio de
  2018–2025 queda 0,21 pp por encima de la curva a un año, las dos en efectiva; como tasa del
  30/12/2025 queda 3,59 pp por debajo de la curva a seis meses, las dos en continua, y esa
  brecha se declara (capítulo 9).

⚠️ **El verificador tiene dos zonas ciegas, y las dos se cierran abriendo el capítulo.**

1. **No parsea JavaScript.** Un error de sintaxis en el JSX —`-a ** 2`, que es ilegal— deja
   la página **en blanco** y `verificar.py` devuelve OK igual: las doce reglas son análisis
   estático de texto. En el capítulo 1 esa pasada cazó exactamente eso.
2. **La regla 9 audita los bloques de código, no los laboratorios.** Lo que calcula el
   navegador solo lo comprueba quien lo abra. En el capítulo 2, el laboratorio del
   pronóstico pasaba las doce reglas devolviendo 1,4057 % donde su propio bloque declara
   1,4370 %, y su nota afirmaba que coincidían. **Y corregir el laboratorio no corrigió lo
   que lo citaba**: el `MCQ` de esa misma sección se quedó con las cifras de la convención
   vieja —1,455 % y 1,363 % donde el laboratorio ya devolvía 1,4687 % y 1,4145 %— hasta la
   auditoría del 2026-08-11. Cuando un laboratorio y una pregunta comparten cifras, hay que
   leer las dos **con el deslizador puesto**.

Y una tercera cosa que solo se ve mirando: en el capítulo 1, un pie de gráfica afirmaba lo
contrario de lo que la gráfica mostraba. **Abra el capítulo, recorra las secciones, mueva
los deslizadores y mire la consola antes de darlo por terminado.**

El capítulo 3 añadió dos zonas ciegas más, y ninguna es JavaScript:

3. **La regla 6 comprueba que `lineaCorrecta` sea un objeto por lenguaje, no que apunte a
   la línea correcta.** En el capítulo 3 señalaba en Python la primera línea de un
   comentario de tres, que era la verdadera; la falsa estaba en la segunda. **Responda cada
   R3 en pantalla, en los dos lenguajes.**
4. **Una `TablaTraza` puede no ser reproducible a mano.** Si los factores se muestran
   redondeados y el resultado sale del cálculo exacto, el estudiante multiplica lo que ve y
   la tabla le dice que está mal. Calcule cada casilla **desde los valores redondeados que
   se muestran**.

El capítulo 5 añadió una quinta, y es la que más veces se ha repetido:

5. **Ninguna regla valida los NOMBRES de las propiedades de un componente.** `Accordion`
   recibe `titulo` y `contenido`; escribirle `title` y `content` —que es lo que usa el resto
   del mundo React— deja el acordeón con las filas **vacías**, sin un error. Las doce reglas
   pasan. Estaba en los capítulos 1 y 4, y la tarea 10-bis lo corrigió en los dos. Antes de
   usar un componente, mire su firma en `_plantilla/tr-core-extra.jsx` o `tr-core-base.jsx`.

**La tarea 10-bis (2026-08-10) cerró cuatro defectos de este tipo. Lo que dejó dicho:**

- **`MCQ` y `Quiz` ya barajan**, con una permutación estable derivada de un FNV-1a del
  enunciado. No hay que repartir las opciones a mano al escribir un capítulo. Escape:
  `barajar={false}` en el `MCQ`, `barajar: false` en una pregunta del `Quiz`, solo para las
  opciones con orden propio —una escala creciente, una cronología—.
- **`chart-h-400` ya existe.** Las cuatro clases definidas son `chart-h-320`, `-360`, `-400`
  y `-420`. Van en el `<style>` de la cabecera, que **`migrar.py` no estampa**: una clase
  nueva hay que añadirla en `_plantilla/tr-head.html` **y a mano en cada capítulo**.
- **El método que estos cinco defectos dejan:** todos son propiedades o clases que no
  existen, y ni React ni el verificador se quejan de lo que no existe. Antes de cerrar un
  capítulo, además del recorrido: `grep` de los nombres de propiedad contra la firma del
  componente, y `grep` de las clases `chart-h-*` contra las cuatro que el CSS define.

El capítulo 6 añadió una sexta zona ciega, y esta es de prosa:

6. **Una afirmación de la forma «no existe ninguno» hay que barrerla, no razonarla.** El
   laboratorio del capítulo 6 afirmaba que ninguna combinación de ventana y nivel pasa la
   prueba de independencia. Al recorrer las 170 que permiten los deslizadores resultó que
   cinco la pasan y una pasa la conjunta. El verificador no puede comprobar una afirmación
   sobre el rango de un laboratorio: solo quien la barra. **El hallazgo real casi siempre
   es mejor que el que se dio por supuesto** — allí se convirtió en el argumento de por qué
   las pruebas se fijan por escrito antes de correrlas.

Y una advertencia de mecánica que el capítulo 6 pagó: **escribir los dos lenguajes es lo
que caza los desfases de índice, pero no siempre al primer bloque.** La recursión del EWMA
en R iba un índice corrida y el primer bloque no lo vio, porque las dos versiones daban el
mismo conteo de excepciones por casualidad; lo destapó el segundo, con la matriz de
transición. Cuando dos bloques comparten un cálculo, compare **más de un resumen** de él.

El punto de control C (2026-08-10) añadió la séptima, y es sobre cómo se cierran las otras:

7. **Corregir los casos conocidos no cierra una familia de defectos; hay que barrer el
   rango.** La tarea 10-bis dio por resuelto el asunto de las alturas añadiendo
   `chart-h-400`, y el capítulo 2 seguía usando **`chart-h-380`**, que no existe: sus dos
   elementos medían 450 px, la altura por omisión de Plotly. Mismo defecto, valor distinto,
   sobrevivió a su propia corrección. Lo mismo pasó con las justificaciones: el pendiente
   decía «los `MCQ`» y eran **90 preguntas** en tres familias —4 `MCQ` + 1 `Comparador` +
   10 `Quiz` por capítulo—, porque **el `Comparador` monta un `MCQ` por dentro** y un `grep`
   de `<MCQ` no lo encuentra. Barra por propiedad (`opciones={`, `preguntas={`) y no por
   nombre de componente, y cuente haciendo clic, no leyendo el archivo.

La auditoría del capítulo 1 (2026-08-11) añadió la octava, y es la más cara de todas porque
ninguna de las siete anteriores la habría encontrado:

8. **La opción correcta se delataba por ser la MÁS LARGA, en 89 de las 90 preguntas de la
   unidad.** Razón media: 2,1 veces sus distractores. Un estudiante que marque la más larga
   sin leer saca la nota completa, y eso vale para el capítulo 1, el 2, el 3, el 5 y el 6
   —quince de quince en cada uno— y para catorce de quince del 4. La causa es de redacción:
   la opción correcta arrastraba su propia justificación pegada al texto. Y es la zona ciega
   7 otra vez en su forma pura — `barajarOpciones` cerró la pista de la **posición** y nadie
   miró que la **longitud** siguiera abierta, porque barajar no la toca—. **Ahora la vigila
   la regla 13** de `verificar.py`: falla si la correcta es la más larga en más de un tercio
   de las preguntas, o si mide más de 1,3 veces la media de sus distractores. El arreglo es
   mover el razonamiento a `justificacion`, que es donde la regla editorial ya decía que va.

✅ **Los seis capítulos pasan hoy la regla 13**, y con ellos `verificar.py` sin argumentos
devuelve **0** por primera vez (2026-08-14). El 2 se corrigió el 2026-08-11 en la fase B de
su auditoría; el 3, el 4 y el 5 el mismo día; y el **6 el 2026-08-14**, que era el último
—15 preguntas, 15 de 15, de razón 1,4–2,1 a **0,76–1,09** tras el recorte—. La receta de
abajo se ha aplicado seis veces sin variarla, y las seis veces el trabajo real estuvo en
leer entera la justificación antes de ampliarla.

⚠️ **Los repartos de letras de la regla 14, para cuando haya que tocar un enunciado.**
Medidos el 2026-09-13 sobre las 15 preguntas de cada capítulo: **c1 a:3 · b:5 · c:4 · d:3**,
**c2 a:4 · b:5 · c:3 · d:3**, **c3 a:3 · b:5 · c:4 · d:3**, **c4 a:1 · b:6 · c:3 · d:5**,
**c5 a:3 · b:3 · c:2 · d:7**, **c6 a:4 · b:4 · c:4 · d:3**, **c7 a:5 · b:3 · c:3 · d:4**,
**c8 a:4 · b:3 · c:3 · d:5**, **c9 a:4 · b:4 · c:4 · d:3**, **c10 a:6 · b:3 · c:2 · d:4**,
**c11 a:4 · b:4 · c:4 · d:3** y **c12 a:3 · b:5 · c:4 · d:3** (desde la mejora del 2026-12-08).
Los doce pasan. El del 5 es el margen más estrecho —7 de 15 es el 46,7 % contra un techo del
50 %— y el 4 deja la (a) con una sola aparición. Reescribir las opciones no mueve ninguna
letra, pero **tocar un enunciado sí**: quien reformule uno tiene que volver a mirar el
reparto de su capítulo. La comprobación barata, si se dudó, es extraer los quince enunciados
de antes y de después y contar cuántos cambiaron; en el 6 fueron cero.

⚠️ **Ojo: los de c2 y c3 que este archivo traía escritos estaban desactualizados**, y nadie
lo notó porque los dos seguían pasando. Es la advertencia de arriba cobrándose: alguien tocó
un enunciado y no volvió a medir. **Mídalos, no los copie de aquí** —`verificar.py` los
imprime cuando la regla 14 falla, y `permutacion()` está disponible para medirlos a mano—.

⚠️ **Y la posición no es la única pista de forma: la auditoría del capítulo 6 (2026-09-05)
encontró dos más que ninguna regla vigila.** La primera, el **énfasis tipográfico**: en 3 de
las 15 preguntas había exactamente una opción con versalita o raya, y en las tres era la
correcta. La segunda, los **marcadores absolutistas** —«siempre», «nunca», «basta con», «da
igual», «es la definición»—: 10 de los 45 distractores los llevaban y ninguna correcta, así
que descartarlos eliminaba un distractor gratis en 9 de las 15. Sumado al reparto de letras,
un estudiante que no leyera sacaba **7 de 15**. Las tres pistas se cerraron en el 6 (énfasis
0 de 15, absolutismos 3 de 45 —y los tres son legítimos, donde absolutizar ES el error—), y
**los diez capítulos quedaron medidos el 2026-09-14**.

⚠️ **La medida que vale NO es «cuántas preguntas tienen una sola opción marcada».** La raya es
prosa corriente del material, así que ese conteo sube por azar; lo que decide es comparar
**P(raya | correcta) contra P(raya | distractor)**. Con esa medida el énfasis solo correlacionaba
en el **capítulo 11** —3 de 15 correctas contra 1 de 45 distractores, y la marcada era la correcta
en **tres** de sus cuatro preguntas—, y la causa era la regla 13 con otro disfraz: la correcta
arrastraba un inciso entre rayas con la cifra en pesos («—unos 839 millones—», «—un 30,24 % bajo
el contado—», «—2 020,4854—»). Los tres se movieron a su `justificacion`, donde la regla editorial
ya decía que van, compensando la longitud para no caer por debajo del suelo de 0,75. El **8**
estaba en 2 de 4 —cara o sello— y en 3 de 45 absolutismos, el nivel con que cerró el 6; se suavizó
el único de los tres que no era legítimo («domina **cualquier** diferencia», donde absolutizar no
era el error sino un intensificador de redacción). Los otros siete no correlacionan: c3 1 de 3,
c5 0 de 3, c7 0 de 3. **El 8 y el 11 no tienen ninguna versalita**; donde las hay —2, 3, 5, 6,
7 y 12— son vocabulario del capítulo y aparecen más en los distractores que en las correctas.

**Cómo se hizo en el capítulo 2, por si sirve de receta.** El objetivo por pregunta es
`min(máximo de los distractores − 1, 1,30 × su media)`: la correcta deja de ser la más larga
y baja a razón 0,66–1,09. Lo que se recorta **no se tira**, se integra en `justificacion`
—que ya existía en las quince— sin repetir la opción. Y el reparto de la posición va
**después** de reescribir los textos, porque mover el índice no toca el hash pero tocar el
enunciado sí invalida la tabla de destinos.

El capítulo 3 se hizo con esa misma receta y la confirma en dos puntos. **Nueve de las
quince justificaciones ya contenían el material que se recortó**, así que solo hubo que
tocar seis: antes de reescribir una, léala entera —repetir lo que ya dice es el error
fácil—. Y el **recorrido en pantalla sigue siendo obligatorio**: acortar quince cadenas
dentro de JSX es exactamente el tipo de cambio que la regla 9 no ve, así que hay que
responder las quince en el navegador y comprobar que el `MCQ` sigue marcando correcta la que
se acortó y que la justificación ampliada aparece. En el 3 salió 10/10 en el `Quiz`, los
cinco `MCQ` de sección en verde y la consola limpia.

⚠️ **El panel del navegador sirve los capítulos como `data:` URL cuando el archivo está
fuera de la carpeta del proyecto, y ahí TR-CORE no arranca**: `localStorage` está prohibido
en ese esquema, React lanza un `SecurityError` y la página queda **en blanco**. Es un
artefacto del panel, no un defecto del capítulo, y se confunde con la zona ciega 1. La
salida es servir por HTTP y abrir `localhost`, que sí es un origen de verdad:

```bash
python3 -m http.server 8731 --bind 127.0.0.1 --directory "Material html"
```

⚠️ **Desde un worktree, compruebe qué carpeta sirve el puerto antes de mirar nada.** El
2026-09-29 el 8731 ya lo ocupaba un servidor lanzado desde el checkout principal, y abrirlo
habría mostrado el capítulo **sin** los cambios del worktree: se habría «verificado» lo que no
se tocó. Sirva el worktree en otro puerto y confirme con `curl` una cadena que sí cambió.

Y al recorrer un capítulo en pantalla, **cuente los botones «Comprobar» de la sección antes
de pulsar**: la sección 4 del capítulo 4 tiene dos preguntas —un `Comparador` y un `MCQ`— y
pulsar el primero deja sin responder el otro, con lo que parece que la pregunta falla
cuando lo que falta es contestarla.

La auditoría del capítulo 2 (2026-08-11) añadió la novena, y es la propia regla 13
mordiéndose la cola:

9. **La POSICIÓN volvió a abrirse por detrás, y arreglar la regla 13 no la cierra.** En el
   capítulo 2 la correcta sale en la **(c) nueve veces de quince** y en la **(a) ninguna**:
   descartar la (a) y marcar la (c) aprueba sin leer. La causa es que `barajarOpciones`
   siembra el hash con el **ENUNCIADO** y no con las opciones, y que la correcta se escribe
   siempre en el índice 0 del arreglo —las 15 de 15, en los seis capítulos—: la letra acaba
   siendo función del enunciado y solo de él. **Reescribir las opciones para la regla 13 no
   mueve ni una letra.** Hay que cambiar de índice la correcta en el fuente. **Ahora lo
   vigila la regla 14** de `verificar.py`, que porta el FNV-1a + LCG de TR-CORE, calcula la
   letra de cada pregunta e imprime a qué índice hay que mover cada correcta. El capítulo 2
   quedó en **a:4 · b:4 · c:4 · d:3** moviendo siete preguntas; los otros cinco ya repartían
   bien y ninguno la falla.

La auditoría de los bloques del capítulo 1 (2026-08-12) añadió la décima, y es la primera
que no es de forma sino de sentido: las catorce reglas pasaban y las salidas eran exactas.

10. **Una convención medida como barata sobre la DISPERSIÓN puede ser ruinosa sobre un
    NIVEL, porque el sesgo no se promedia: se acumula.** El capítulo 1 mide lo que cuesta
    combinar logarítmicos entre activos —0,16 % en la volatilidad, 3,1 % en el cuantil al
    99 %— y concluye que sale barata. Las dos son medidas de dispersión. Después la sección 5
    usaba esa misma serie para un **acumulado anual**, y allí el sesgo de −1,643 pb por rueda
    se multiplica por las ruedas del año: la tabla reportaba **−0,08 % en 2022, un año en que
    el fondo ganó +10,21 %** —el signo, no la cifra; ⚠️ el signo lo pone la escisión del Banco de Bogotá de 2022, y sin ella
    son +6,47 contra +16,35 % (2026-12-03)—, y **+79,44 % contra +145,82 % en los
    ocho años**. La regla 9 no lo ve porque la salida declarada **era** la que el código
    produce; el código calculaba bien otra cosa. Y el capítulo ya traía escrita la regla que
    incumplía, al cierre de la sección 3: «¿Va a reportarle una rentabilidad a alguien que la
    va a cobrar? Aritméticos, siempre». **Cómo se caza: para toda magnitud que el material
    reporte como un nivel —un acumulado, un precio, un valor de portafolio—, recalcúlela por
    la vía exacta y compare. Si la brecha crece con el horizonte en vez de promediarse, la
    convención no aplica ahí.** El arreglo del capítulo 1 fue añadir la columna exacta y la
    brecha, no cambiar la convención: la volatilidad se sigue midiendo sobre la serie de la
    convención y por eso el 40,87 % de 2020 que cita el capítulo 2 no se movió.

    Corolario de vocabulario, que salió de la misma pasada: al corregirlo, el laboratorio de
    agregación de la sección 3 quedó llamando «acumulado real» a `exp(Σ conv) − 1`, que es
    justo lo que la sección 5 acababa de declarar que no lo es. **Una corrección puede abrir
    una colisión de términos en otra sección del mismo capítulo**; se pasó a «acumulado
    compuesto». Y su pregunta R9 afirmaba una forma de la nube «a partir de h = 20» que el
    barrido desmiente a partir de h ≈ 68 —el brazo de las pérdidas se levanta—: zona ciega 6
    otra vez, en un laboratorio distinto.

El capítulo 7 añadió la undécima, y a diferencia de las diez anteriores **está viva en dos
capítulos ya publicados**:

11. ✅ **CERRADA el 2026-09-13.** Una casilla de `TablaTraza` con exactamente tres decimales
    no se podía acertar. `normalizarCelda` casaba `0.167` con su expresión de notación de
    miles —`^-?\d{1,3}(\.\d{3})+(,\d+)?$`— y la convertía en `0167`: la traza marcaba la
    celda en rojo e imprimía debajo, en verde, la misma cifra. Con coma nunca falló; el
    defecto era del **punto**, que es como lo escriben los bloques de código.

    **El arreglo no tocó la expresión**, que también acierta con `1.916` = 1916 y con
    `1.234.567`. `celdasIguales` reconoce ahora que `0.167` es **ambiguo** y prueba las dos
    lecturas —decimal y miles—, y las prueba **por los dos lados**, porque el valor esperado
    de la tabla se escribe igual y sufría lo mismo. Eso último no salió de leer el código
    sino de **probarlo**: el primer intento arreglaba al que teclea con punto y seguía
    fallándole al que teclea con coma. Comprobado con 22 casos y en pantalla sobre las ocho
    casillas del R1 de la sección 3 del capítulo 5, con coma y con punto.

    Ya se pueden escribir casillas de tres decimales. Y quedó el método: **un arreglo de
    TR-CORE se prueba contra una tabla de casos antes de estamparlo en once archivos.**

El capítulo 8 añadió la duodécima, que es de gráfica y es barata de evitar:

12. **Plotly lee un eje de fechas como eje TEMPORAL, aunque las categorías sean veinte.** La
    gráfica de las veinte peores ruedas repartía sus barras sobre ocho años de calendario y
    quedaban finísimas, con el pie describiendo una lectura —«ocho de 2020, siete de 2022»—
    que no se veía. Se arregla con `xaxis: { type: 'category' }`. La familia es la de
    siempre: **el pie afirma y solo lo comprueba quien mire**, y por eso el recorrido en
    pantalla incluye abrir cada gráfica y leer su pie al lado.

El capítulo 11 añadió la decimotercera, y es la más barata de cerrar de todas:

13. **Una `usePlotly` sin su `ChartFrame` deja la gráfica sin existir, en silencio.** La
    sección 5 del capítulo 11 registraba `cap11-conv` y no había ningún contenedor con ese
    `id`. `usePlotly` comprueba `if (el && window.Plotly)` y se va sin quejarse: no hay error
    de consola, el capítulo compila, pasa las catorce reglas y la gráfica sencillamente no
    está. Se cierra con un `grep` antes de dar por terminado un capítulo — los `id` de
    `usePlotly` tienen que aparecer todos como `ChartFrame id=` o como `id=` de un
    `Laboratorio`:

    ```bash
    grep -o "usePlotly('[^']*'" cap.html | sed "s/.*('//;s/'//" | sort -u > /tmp/a
    grep -oE 'id="[^"]+"' cap.html | sed 's/id="//;s/"//' | sort -u > /tmp/b
    comm -23 /tmp/a /tmp/b     # lo que salga aquí no se dibuja
    ```

    El segundo `grep` va sin prefijo a propósito: filtrarlo por `cap[0-9]+-` parece más
    preciso y deja fuera el taller calificado, cuyas gráficas se llaman `g-hist`, `g-qq` y
    demás — y entonces la receta las reporta a las seis como rotas cuando están bien. Los
    diez capítulos y el taller pasan hoy esta comprobación.

    Y de la misma pasada salieron dos recordatorios que no son zonas ciegas nuevas sino las
    viejas mordiendo otra vez. **Un laboratorio puede contradecir a su bloque en una cifra que
    ninguno declara como suya**: el de convergencia estimaba el límite promediando n de 191 a
    200 —213,1801— mientras el bloque lo promedia de 991 a 1 000 —213,0764—, y el estudiante
    ve las dos a dos clics de distancia. **Y la pregunta de un laboratorio puede dar por
    supuesto un cruce que no ocurre**: preguntaba cuántas veces cruza el precio el límite entre
    n = 90 y n = 120, y la respuesta es ninguna. Barra el rango antes de escribir la pregunta.

El capítulo 12 añadió la decimocuarta, y es la zona ciega 5 con la consecuencia de la 1:

14. **Una propiedad con la FORMA equivocada deja la sección entera en blanco.** `Comparador`
    recibe `a` y `b` como objetos `{ etiqueta, codigo }` —y `codigo` admite `{python, r}`—; al
    pasarle los bloques como cadenas de texto, React lanzó
    `Cannot read properties of undefined` y **la sección 4 del capítulo 12 no renderizó nada**,
    con las catorce reglas en verde. El nombre de la propiedad existía; su forma, no. **Mire la
    firma Y un uso real en un capítulo publicado antes de escribir un componente nuevo.**

    De la misma pasada salieron tres recordatorios más. **`Eq` no admite `inline`**: es un
    `<div>`, y la prosa del curso escribe los símbolos como texto. **`lineaCorrecta` hay que
    leerla en pantalla, no contarla en el archivo** —el R3 de la sección 5 apuntaba a `h = 1e-4`
    en vez de a la vega, en los dos lenguajes—. Y **un ayudante compartido se copia, no se
    reinventa**: `miles` reescrito con `toLocaleString('es-CO')` imprime `1.800` con punto de
    miles donde los capítulos 7 y 11 usan espacio.

La auditoría del capítulo 7 (2026-09-13) añadió la decimoquinta, y es la más cara de las
quince porque **la abrió el arreglo de otra**:

15. **Toda regla que vigile un extremo hay que escribirla simétrica, o se corrige el defecto
    hacia su espejo.** La regla 13 fallaba si la correcta era la MÁS LARGA y no decía nada del
    otro lado. Los capítulos escritos después de la corrección de agosto se redactaron
    apuntando a corto, y en el **7, el 8 y el 11 la correcta acabó siendo la más corta en 15 de
    15**, con razones de hasta **0,08**. Comprobado en pantalla: marcar la más corta sin leer
    sacaba **10/10** en el cuestionario. La pista había cambiado de signo y seguía valiendo la
    nota entera.

    **La regla 13 ya es de dos lados** (`RAZON_LONGITUD_MINIMA = 0,75` y el mismo tercio del
    techo aplicado a «la correcta es la más corta»). Los diez capítulos están hoy en razones
    **0,75–1,12** y con la correcta como la más corta en **2 a 5 de 15**, que es el azar: la
    regla prohíbe que sea la más larga en **ninguna** pregunta, así que una de cada tres es lo
    máximo que puede parecer aleatorio. La comprobación que vale es la de pantalla:
    **responder el cuestionario marcando siempre la más corta tiene que dar 3 o 4 de 10.**

    Y hay un corolario que costó descubrir: **una regla que no ve algo no protege de nada.**
    `RE_OPCION` exigía `{ texto, correcta }` y el capítulo 12 escribía sus distractores como
    `{ texto: '…' }` a secas, así que las reglas 13 y 14 auditaban **10 de sus 15 preguntas
    creyendo que eran todas**. Las cinco invisibles llevaban desde agosto con la correcta como
    la **más larga** —el defecto original, razones de 1,26 a 1,53—: sobrevivieron a su propia
    corrección por no estar en la lista. Ahora una opción sin `correcta` **falla** en vez de
    saltarse. Antes de fiarse del recuento de una regla, compruebe **cuántas preguntas dice
    haber mirado**.

El arreglo de la regla 13 abrió la decimosexta el 2026-09-15, y es la **tercera vuelta del
mismo defecto**:

16. **La pista no vive en la longitud ni en la posición: vive en la FORMA, y cambia de disfraz
    cada vez que se cierra una.** Al alargar las correctas en septiembre para salir del suelo
    nuevo de la regla 13, se les añadió un segundo tramo explicativo detrás de **dos puntos**
    —«Que la restricción solo cuesta cuando ata**:** al 25,02 %…»— mientras los distractores
    encadenaban con «porque», «ya que», «de modo que». Comprobado en pantalla: **marcar la
    única opción con «:» sacaba 7 de 10** en el capítulo 7. Medido sobre los diez capítulos,
    el acierto de esa estrategia era 4,3–6,1 de 15 en la unidad 1 y **10,75 · 7,75 · 8,75 ·
    9,83** en el 7, el 8, el 11 y el 12 — los cuatro escritos o corregidos después de agosto,
    y en los cuatro el «:» solitario acertaba el **100 %** de las veces que aparecía.

    Y no es solo el «:». En el capítulo 11 la **cifra decimal** hacía lo mismo: aparecía en el
    47 % de las correctas y en el 4 % de los distractores, y marcarla daba **8 de 15**. Por eso
    **la regla 16 nace sobre una lista de marcadores —«:», raya, punto y coma, cifra decimal— y
    en los dos sentidos**, que es lo que la 13 aprendió tarde: vigilar una sola forma en un solo
    extremo corrige el defecto hacia su espejo. Falla si «la única opción marcada es la correcta»
    pasa en más de un tercio de las preguntas, si pasa lo mismo con un distractor, o si la marca
    aparece en las correctas con más de **0,35** de diferencia sobre los distractores.

    ⚠️ **El arreglo NO es quitarle la marca a la correcta**, que es lo primero que se ocurre y
    deja la prosa peor: es **dársela a uno o dos distractores**, lo que además los mejora. En el
    capítulo 11 se hizo dándoles una cifra del propio capítulo usada de forma falsa pero
    plausible. Solo cinco correctas de las cuatro capítulos perdieron su «:», y dos de ellas
    porque la frase mejoraba igual.

    **Cómo quedó** (acierto en pantalla del cuestionario de 10, con el azar en 2,5): dos puntos
    **3,0 · 3,5 · 3,1 · 4,0** en c7, c8, c11 y c12, contra 7/10 antes. Y la comprobación que
    vale sigue siendo la de pantalla: **responder marcando la opción con dos puntos tiene que
    dar 3 o 4 de 10.**

    ⚠️ **Y ojo al medirlo en el navegador**: el panel sirve el capítulo desde caché y una
    recarga a la misma URL puede devolver la versión vieja — la medición sale idéntica a la de
    antes del arreglo y parece que no sirvió de nada. Añada `?v=` con la hora al recargar.

    ✅ **La cifra decimal quedó cerrada en los cuatro capítulos donde pesaba.** En el 7 el
    2026-09-16 (de 4,75 a 3,25), en el 11 el 2026-09-15, y en el 8 y el 12 el 2026-09-29: el **8**
    de 5,25 a **3,25** (brecha de 0,20 a 0,11) y el **12** de 5,00 a **3,33** (de 0,27 a 0,18). En
    los dos, la correcta era la única con decimal en tres o cuatro preguntas, y un distractor de
    cada una recibió una cifra del capítulo usada en falso —en el 8 el VaR de la declarada, los
    2,5 escenarios, la raíz de 252 y la peor rueda; en el 12 la tasa en sus dos convenciones
    (7,00 % efectivo contra 6,7659 %, cuando árbol y fórmula usan las dos `log(1.07)`), el valor
    de N(d₁), la σ redondeada a 44,04 % y los 3,7240 COP de pasar de 63 a 126 rebalanceos—. De
    paso cayó el punto y coma en los dos (3,25 → 2,75) y la raya en el 8 (3,00 → 2,50). La raya
    del 12 —solo la llevaba la correcta en la pregunta de la raíz del tiempo— se cerró el mismo
    día dándosela al distractor de la normalidad (3,25 → 2,75), que la regla 13 obligó a dejar
    más largo que la correcta. En el 8 y el 12 ya no hay ninguna pregunta del cuestionario en que
    una de las cuatro marcas señale solo a la correcta.

    ⚠️ **Mida estas pistas con el valor ESPERADO exacto, no repitiendo en pantalla.** Marcar al
    azar entre las opciones marcadas tiene varianza, y con seis repeticiones el capítulo 7 salió
    en 3,5 cuando su valor esperado era 4,75: se dio por limpio un capítulo que no lo estaba. El
    cálculo es exacto y barato —por pregunta, la fracción de opciones marcadas que son la
    correcta, o 1/4 si no hay ninguna—; la pantalla sirve para confirmar que el fuente es lo que
    se ve, no para estimar.

    ⚠️ **La cuarta vuelta la trajo el capítulo 9 (2026-09-30), y ya no es tipográfica: es la
    forma de la FRASE.** Quitados los dos puntos, la correcta se escribía «afirmación**, y**
    consecuencia» y los distractores «afirmación**, porque** razón»: «, y» en 12 de 15 correctas
    y 11 de 45 distractores, un conector causal en 3 de 15 y 27 de 45, y **marcar la única opción
    con «, y» sacaba 8,83 de 15** sin leer. Ninguna de las cuatro marcas lo veía. La auditoría lo
    cerró reescribiendo opciones (hoy 2,33), y **desde el 2026-10-01 la regla 16 vigila seis
    marcas**: las cuatro de antes, la coordinación «, y» (`,\s+y\s`) y el conector causal
    —porque, ya que, así que, de modo que, pues, dado que, puesto que—. El «Porque» con que abre
    la respuesta a un «¿por qué…?» no cuenta: es la forma de la pregunta, y lo llevan 19 de 165
    correctas y 61 de 495 distractores, un 12 % de cada lado.

    **Y cada marca se mira también por su AUSENCIA.** Un conector delata al revés que una raya:
    lo llevan los distractores y la correcta no, y quien no lee marca la que desentona. La regla
    falla si la única opción **con** la marca es la correcta o es un distractor, si la única
    **sin** ella es la correcta o es un distractor —cualquiera de los cuatro en más de un tercio
    de las preguntas— o si la brecha pasa de 0,35 en cualquier sentido. El valor esperado del
    lado de la ausencia se calcula igual, sobre las opciones sin marcar: por pregunta, la
    fracción de ellas que es la correcta, o 1/4 si todas la llevan.

    ⚠️ **La ausencia no es lo que cazó al 9, y conviene no creer que sí.** Su única opción sin
    conector era la correcta en solo 2 de 15 preguntas: el conector iba en el 60 % de los
    distractores, no en los tres de cada pregunta. Lo cazaron la brecha —0,40 en el causal y
    0,56 en «, y»— y «la única con «, y» es la correcta», en 6 de 15. La ausencia está por
    simetría, que es la lección de la zona ciega 15, y hoy ningún capítulo la roza: como mucho
    2 de 15 del lado de la correcta y 4 del de un distractor.

    ✅ **Medido el 2026-10-01, los once pasan sin tocar una opción** —el 9 con la corrección de
    su auditoría—, y las brechas de las seis marcas siguen entre 0,00 y 0,31. **Al límite quedan
    el 5, el 11 y el 12**: en los tres la única opción con conector causal es un distractor en
    **5 de 15**, el 33,3 % contra el techo del 34 %, y una pregunta más así los tumba. La
    coordinación pasa, pero no por mucho: en el 1, el 8 y el 12 la única con «, y» es la correcta
    en 4 de 15 —en el 8, tres de ellas en el cuestionario—, y marcar entre las que la llevan saca
    **6,25 · 5,67 · 6,08** de 15 donde el azar da 3,75, del orden de lo que el «:» dejaba en el
    2 y el 4 (6,08; el 2 bajó a 5,33 con su mejora y a **4,33** el 2026-12-08, dándoles los dos puntos a dos distractores). Quien toque una opción de esos cinco capítulos vuelve a medir. Y en pantalla
    lo que la regla mide es lo que se ve: las cuarenta opciones del cuestionario del 9 salen,
    texto y orden tras el barajado, idénticas a las que predice el fuente —comparadas por hash,
    sin transcribir—, con 10/10 y sus diez justificaciones.

    ⚠️ **La lista de conectores es la que midió la auditoría, y deja fuera los consecutivos.**
    «Por lo que», «de manera que», «por eso», «por tanto», «debido a» y afines van en 29
    distractores y 4 correctas de los once, y con ellos en la lista **el 3 fallaría**: la única
    opción con conector sería un distractor en 6 de 15. No se añadieron porque nadie ha medido
    si en el 3 eso es pista o prosa. Si la pista vuelve con otro conector será la quinta vuelta,
    y se cierra igual: midiendo la forma nueva en los dos sentidos y por su ausencia.

    ⚠️ **La quinta vuelta llegó el 2026-10-07, y no es tipográfica sino la regla de examen más
    conocida: descartar lo que niega o absolutiza.** En el 9 la negación («no», «ni») iba en 1 de
    15 correctas y 13 de 45 distractores, y los absolutos («solo», «nada», «cualquier»,
    «exactamente», «entero»…) en 2 y 23: descartar las opciones con cualquiera de los dos y marcar
    al azar entre las que quedaban sacaba **6,42 de 15**. Ninguna de las seis marcas de la regla
    16 lo veía. Se cerró dándoles su negación natural a cuatro correctas («no depende solo de la
    curva sino del cupón») y quitándosela a tres distractores: hoy son 6 de 15 contra 16 de 45 y
    la estrategia saca **3,42**.

    ⚠️ **Medidos los doce el 2026-10-08, la pista estaba en el ESPEJO, no en la regla conocida.**
    Descartar lo que niega o absolutiza solo pasaba de 5 en el 10 (5,17 de 15) y rozaba en el 1
    (4,92); en el 2, el 3, el 11 y el 12 hasta castigaba —0,92 en el 3—. Lo que delataba era lo
    contrario: **la correcta era la que negaba**, porque el material corrige errores con «no es X
    sino Y», y marcar al azar entre las opciones con «no» sacaba **6,58 en el 2, 6,00 en el 11 y
    5,67 en el 3** (brecha de +0,38 en el 3). Es la zona ciega 15 cobrándose otra vez: el arreglo
    histórico de quitarles los absolutos a los distractores empujó la pista hacia su espejo. Se
    cerró en los cinco reescribiendo 33 opciones sin tocar un enunciado —las letras de la regla
    14 no se movieron—: a unas correctas se les quitó la negación sin cambiarles el sentido
    («ya no está en las z» → «desapareció de las z», «no depende del modelo» → «es independiente
    del modelo») y a algunos distractores se les dio la suya. Marcar la que niega da hoy **3,25 a
    3,75** en esos tres, y descartar, **3,67** en el 10 y **3,92** en el 1; en pantalla los cinco
    cuestionarios dan 10/10 con la respuesta.

    **Desde ese día la regla 16 vigila tres marcas de contenido**: negación, absoluto y las dos
    juntas, con la lista amplia del 9. Pero no con los criterios de las seis de forma: falla por
    la brecha, por «la única opción con la marca, o sin ella, es la correcta» y por el **valor
    esperado** de marcar al azar entre las que la llevan o entre las que no, con techo de 0,38 del
    total (5,7 de 15). No falla por «la única es un distractor»: un absoluto suelto en un
    distractor suele ser legítimo —absolutizar ES el error— y descartarlo sube el acierto de 1/4 a
    1/3 en esa pregunta; con ese criterio habrían caído el 1, el 4, el 7, el 9 y el 12. El valor
    esperado hizo falta porque la brecha sola dejaba pasar al 2 y al 11 (+0,33 y +0,20); probado
    contra `HEAD`, la regla tumba los tres y deja pasar los doce corregidos. Quedaban al límite
    marcar un absoluto en el 6 y el 7 (5,50), en el 5 (5,42) y en el 2 (5,00), y marcar la
    negación en el 12 (5,25): en los cinco la correcta era la única opción marcada en dos o tres
    preguntas. Se cerró ese mismo día con trece opciones —doce correctas sin su «solo»,
    «exactamente» o «ninguna», sin cambiarles el sentido («y nada más» → «y eso es todo», «solo
    cuenta» → «se limita a contar»), y en el 12 la negación dada a un distractor—, y hoy esos
    cinco marcan en **3,17 a 4,00** y descartan en **4,58** como mucho (el absoluto en el 6). Lo
    más alto de los doce son ahora el absoluto del 8 (4,75) y del 3 (4,67), con el techo en 5,70.

La revisión del R6 del capítulo 12 (2026-09-29) añadió la decimoséptima, y es la zona ciega 9
—la posición— en un componente que ninguna regla miraba:

17. **`Emparejamiento` no baraja: pinta la columna derecha en el orden del arreglo.** `MCQ` y
    `Quiz` barajan desde la tarea 10-bis; este componente no lo ha hecho nunca, así que dónde
    cae cada pareja lo decide quien escribe `solucion`. El R6 del capítulo 12 traía
    `[0, 1, 2, 3, 4]` —la identidad—: cada griega quedaba enfrente de su pregunta y el
    ejercicio se resolvía emparejando por filas sin leer. **Ahora lo vigila la regla 17**, que
    falla si `solucion` deja **más de una** pareja en su fila.

    **Se tolera una, y no cero, a propósito.** Una permutación al azar deja en su fila una
    pareja en promedio, sea cual sea n, y ninguna solo un 37 % de las veces; exigir un
    desarreglo volvería «nunca en su fila» la pista, que es el espejo que la zona ciega 15
    enseñó a no abrir. Hoy los once capítulos se reparten seis con ninguna en su fila y cinco
    con una; el 9 llegó después de escribir la regla y la pasa, hoy con `[4, 5, 3, 2, 0, 1]`.

    **Y barrer el rango cazó otro, que es la zona ciega 7 cobrándose lo suyo: el capítulo 3
    dejaba dos en su fila** (`[0, 4, 1, 3, 2]`, la β y el EE(β)), y emparejar por filas le
    sacaba 2 de 5 donde el azar da 1. Se cerró intercambiando dos filas de `derecha`.

    ⚠️ **No basta con que ninguna quede en su fila.** El primer desarreglo que se probó para el
    12, `[3, 4, 1, 0, 2]`, acertaba **3 de 5** corriendo las parejas tres filas. Los que
    quedaron —`[3, 4, 1, 2, 0]` en el 12 y `[0, 3, 1, 4, 2]` en el 3— no pasan de 2 de 5 con
    ningún corrimiento ni en espejo, y el del 3 acierta exactamente una con cualquiera, que es
    el azar. Ningún texto cambió: las parejas son las mismas que en `HEAD`, comprobado. En
    pantalla, por filas, el 12 da 0 de 5 y el 3 da 1 de 5; con la respuesta, los dos 5 de 5.

    ⚠️ **Y en el 12 tampoco bastaba con barajar la derecha (2026-09-30).** Sus cinco preguntas
    iban en el orden de la anatomía de las griegas —Δ, Γ, ν, Θ, ρ—, que la sección presenta
    poco antes del R6: quien recordara ese orden y apostara a que las preguntas lo seguían
    emparejaba sin leerlas, y sacaba 5 de 5. La regla 17 no lo ve, porque compara las dos
    columnas entre sí y no con el capítulo. Se barajó también la izquierda, y esa misma apuesta
    saca ahora **0 de 5**, comprobado en pantalla. Solo puede pasar cuando la columna que hay
    que entender —preguntas, definiciones— sigue el orden en que el capítulo presenta los
    nombres de la otra. En los otros capítulos, salvo el 9, la columna larga es la derecha y la
    regla 17 ya le prohíbe seguir a la izquierda, aunque nadie ha comprobado que esa izquierda
    vaya en el orden del capítulo. El 9 tenía su propia versión, y va dos párrafos abajo.

    **Barajar trajo una restricción que tampoco ve ninguna regla: una fila puede remitir a
    otra.** La pregunta de gamma dice «rehacer **esa compra**», y esa compra es la de la
    pregunta del delta, así que la del delta tiene que ir encima —el anclaje de `OrdenaPasos`
    con otra cara—. De las 120 órdenes solo tres cumplían todo, y se tomó la que deja el delta
    justo encima de gamma. El 9 tiene la misma dependencia: «Esa misma tasa, pasada a
    capitalización continua» remite a la fila de arriba.

    ⚠️ **Y cuando la otra columna son cifras, su orden es la magnitud: en el 9 sí aplicaba
    (2026-09-30)**, aunque este archivo dijera lo contrario hasta ese día. De la segunda fila a
    la sexta, las respuestas iban de mayor a menor —14,0310 · 13,8845 · 13,8242 · 13,1491 ·
    7,25—, y unas cifras se ordenan sin leer nada. Bastaba con sacar las dos regaladas —el
    cupón, que el enunciado aparta, y la tasa del Banco, la única que acaba en dos ceros— y
    repartir las otras cuatro de mayor a menor para sacar **6 de 6**, donde en esas cuatro el
    azar acierta una. Y la apuesta resolvía justo lo que el ejercicio quiere medir: la TIR del
    bono contra la tasa par, que es el efecto cupón. No lo veían ni la regla 17 ni los
    corrimientos, y tampoco ordenar la derecha entera y repartirla por filas, que acertaba 1 de
    6: la fila del Banco, que la dependencia pone arriba, corría todas las demás un puesto. Se
    reordenó la izquierda y la misma apuesta saca ahora **3 de 6** —las dos regaladas y una de
    las cuatro—; por filas da 0 de 6 y con la respuesta 6 de 6, comprobado en pantalla. De las
    120 órdenes que respetan la dependencia, seis cumplían todo: como mucho una pareja en su
    fila y dos con cualquier corrimiento o espejo, una de las cuatro difíciles con cualquiera de
    los dos órdenes, y sin dejar en orden las cifras que se sacan razonando poco —la efectiva,
    la forward y el cupón—. Se tomó la única que deja las dos primeras filas donde estaban. El 9
    es hoy el único emparejamiento contra cifras de los doce archivos, comprobado; quien escriba
    el próximo mira que sus respuestas no vayan ordenadas por valor.

    ⚠️ **Y ese orden no sobrevivió al cambio de convención (2026-10-01): un orden elegido por las
    cifras se vuelve a medir cuando las cifras cambian.** Con la lectura efectiva la forward pasó
    de ser la menor de las difíciles a la mayor —13,1491 contra 13,0065 de la TIR y 12,9601 de la
    par—, y el orden que había cerrado el defecto, forward · TIR · par, quedó otra vez de mayor a
    menor: apartadas las tres regaladas —el cupón, la del Banco y la continua, que el enunciado
    nuevo también aparta—, ordenar las otras tres sacaba **6 de 6**. No llegó a publicarse por
    otra razón, que es la segunda lección: la reconstrucción del capítulo en la auditoría partió
    de piezas extraídas antes de ese arreglo y **lo deshizo en silencio** —con un orden que
    acertaba 3 de 6 corriendo las parejas cuatro filas—, y solo se vio al ir a hacer el commit.
    Quien monte un archivo desde piezas compara antes de cerrar con `git diff` contra `HEAD` lo
    que no tocó a propósito. La izquierda va ahora Banco · continua · TIR · forward · par ·
    cupón, con `[4, 5, 3, 2, 0, 1]` y la derecha intacta: ninguna pareja en su fila, dos como
    mucho con cualquier corrimiento o espejo, y la apuesta de las dos regaladas saca **3 de 6**
    en los dos sentidos —con la continua apartada, 4: las tres regaladas y una de las tres
    difíciles, que es el azar—. En pantalla esa apuesta da 3 de 6 de mayor a menor y de menor a
    mayor, por filas 0 de 6 y con la respuesta 6 de 6, con la consola limpia.

    ⚠️ **Y ese R6 ya no existe (2026-10-07): sus cifras estaban en la prosa.** La tasa par a diez
    años salía con cuatro decimales 75 líneas antes, la TIR en cinco sitios y el 13,13 en todos:
    se emparejaba recordando, no razonando. Ahora son **cinco tasas a siete años** —la cero
    cupón, su versión continua, la par y las forward del séptimo y del octavo año—, que solo salen
    en las tablas de los bloques o de una cuenta de una línea; se distinguen sabiendo que la
    forward queda sobre la spot y la par bajo ella cuando la curva sube, y que la forward pasó su
    pico. Derecha 13,4387 · 12,8833 · 13,0598 · 13,5670 · 12,2747 con `[2, 4, 1, 3, 0]`: una
    pareja en su fila y **exactamente una** con cualquier corrimiento o espejo, y repartir las
    cifras ordenadas por filas, en cualquiera de los dos sentidos, no acierta ninguna. En
    pantalla, 5 de 5 con la respuesta y 1 de 5 por filas.

    De paso la regla exige lo que el componente da por supuesto: que `solucion` exista —el
    taller T1 dejó escrito que sin ella la página queda en blanco—, que sea un arreglo literal,
    que no repita índices, que cubra la izquierda y que no se salga de la derecha. La derecha
    **sí** puede traer opciones de sobra: el componente solo exige emparejar la izquierda
    entera, y pedir una permutación habría tumbado un diseño legítimo.

    ⚠️ **Y al jugarlo en el panel, deje una pausa entre clic y clic.** En una ráfaga sin pausa
    se perdieron parejas en silencio —parecía un defecto del componente—, y con unos 0,7 s
    entre clics entraron todas. El mecanismo probable, leído en el código el 2026-10-07: **un clic
    sobre una fila o una cifra ya emparejada la suelta**, y «Reintentar» no borra las parejas; un
    guion que busque el botón por su texto puede dar con la fila emparejada en vez de la cifra y
    deshacer lo que acaba de hacer. Pulse por posición, y empiece con el contador en 0. La captura, además, iba un cuadro
    por detrás del DOM: el botón decía «Comprobar (5/5)» en el árbol de accesibilidad y «4/5»
    en la imagen. Lea el contador y el resultado con `find`, no de la captura.

⚠️ **Solo hay 17 iconos definidos en TR-CORE, y `SectionHeader` descarta en silencio los que
no existen** (`{Icon && <Icon/>}`). Los válidos son `BookOpen · Binary · Cpu · Calculator ·
Award · HelpCircle · TrendingUp · BarChart · Activity · Layers · Table · Clock · Bug · Scale ·
Sliders · ChevronLeft · ChevronRight`. ✅ **Corregido el 2026-09-14**: el capítulo 11 llevaba
tres que no existen desde el 2026-08-25 —`ArrowDownUp`, `GitBranch` y `Workflow`— y sus
secciones 1, 3 y 5 salían sin icono. Pasaron a `TrendingUp`, `Layers` y `Activity`, ninguno
repetido dentro del capítulo. **Los doce archivos —los once capítulos y el taller— están hoy barridos y no queda ninguno sin
definir**; el barrido es de dos líneas y conviene repetirlo al cerrar un capítulo, porque es
la familia de defectos que ni React ni el verificador señalan:

```bash
grep -oE "icon: '\w+'" cap.html | sort -u        # lo que usa
sed -n '/const Icons = {/,/^        };/p' cap.html | grep -oE '^ {12}\w+'   # lo que existe
```

⚠️ **La zona ciega 4 tiene un caso que no se arregla con más decimales: la cancelación.** El R1
del capítulo 12 pedía al principio la probabilidad neutral al riesgo p\*, que es un cociente de
dos diferencias pequeñas; calculada desde los valores redondeados que la tabla muestra se
desvía en el cuarto decimal en cuanto n crece —con n = 200 el estudiante obtiene 0,4996 y la
tabla guarda 0,4995— y **mostrar u con seis decimales no lo salva**. La salida fue trazar solo
magnitudes estables y **mostrar p\* en vez de pedirla**. Regla: antes de esconder una casilla,
compruebe que se recupera desde lo mostrado; si no, muéstrela.

⚠️ **Una comilla invertida dentro de un bloque de código cierra la plantilla de JavaScript.** Los bloques
viven en *template literals* —`python: \`…\``—, así que escribir `` `rp` `` en un comentario del código parte la
cadena en dos y el JSX deja de ser analizable. Pasó el 2026-11-13 al añadir la columna exacta al capítulo 4. Cómo se
detecta: `verificar.py` NO falla, solo avisa «no se pudieron comprobar las reglas 22 y 24: NO-ANALIZABLE … Unexpected
token» con la línea del JSX extraído, que se traduce a la del archivo sumando la del `<script type="text/babel">`.
Conviene mirar ese aviso: es de la familia de la zona ciega 1 y puede dejar la página en blanco.

⚠️ **Una contrabarra sola en una fórmula la rompe en silencio, y ninguna regla lo ve.** Las
fórmulas viajan dentro de cadenas de JavaScript, así que **todo mandato de TeX se escribe con
DOS contrabarras**: `\\;`, `\\sum`, `\\top`. Con una sola, JavaScript no reconoce el escape, se
come la contrabarra y MathJax recibe el resto como texto literal: `\;` sale como un **punto y
coma visible** en medio de la ecuación. Pasó el 2026-09-28 al escribir las derivaciones del
capítulo 7 — 103 casos en 26 líneas—, y es de la familia peor: `verificar.py` da OK, la consola
está limpia, la página renderiza y la fórmula simplemente dice otra cosa. El barrido es de una
línea y conviene correrlo al cerrar cualquier capítulo que toque matemáticas:

```bash
grep -nE '(^|[^\\])\\[;,a-zA-Z]' cap.html | grep -E '<Eq>|simbolo:|eq: '
```

Lo que salga ahí tiene una contrabarra donde necesita dos. Ojo al filtrar: TR-CORE tiene
contrabarras sueltas legítimas en sus expresiones regulares (`\n`, `\d`, `\s`), y por eso el
barrido se restringe a las líneas de fórmula.

✅ **Las fórmulas se salían de su caja, y se arregló en TR-CORE para los diez (2026-09-28).**
MathJax 3 con salida SVG no parte ecuaciones, y `Derivacion` ponía el botón «porqué» en la misma
fila que la fórmula, quitándole unos 90 px a cualquier ancho. A **1024 px** —un portátil, o media
pantalla— doce ecuaciones del 7 y cuatro del 8 escondían parte de sí, la peor **241 px sobre una
caja de 447**; en un **teléfono**, 122 de 135 en los diez capítulos, y el paso 5 de la derivación
de la sección 1 del 7 mostraba `ρᵢⱼ = 1 para t…` y nada más. Ningún aviso: una barra que no se ve.
El arreglo tiene tres piezas —`ajustarFormulas` encoge hasta un suelo de 0,68, `Derivacion` baja
la fórmula a su propia fila y `.eq-scroll` pinta una sombra por el lado que esconde algo— y está
documentado en `Material html/README.md`. Quedó así, medido con los porqués abiertos:

| | 1024 px | 375 px |
|---|---|---|
| antes | 16 escondiendo algo en el 7 y el 8, peor 241 px (los otros ocho no se midieron) | 122 de 135, peor 554 px, **ninguna avisada** |
| después | **0 de 130** | 60 de 132, peor 237 px, **las 60 con sombra** |
| partidas | **0 de 121** | **0 de 121**, y 0 también a 360 px |

Los 130 y 132 contaban dos veces algunas fórmulas: el barrido entra en una sección por cada botón
cuyo rótulo empieza por su número, y los «Anterior»/«Siguiente» lo llevan. Distintas son 121.

✅ **Y el mismo día se partieron en el fuente las 63 que seguían sin caber** —56 a 375 px y 7 que
solo se salían a 360—, con `aligned` y `gathered`. Las formas, el presupuesto de ancho y el método
de prueba están en `Material html/README.md`. Cada versión se tipografió en una caja del ancho real
antes de estamparla, y eso cazó seis que a 375 cabían y a 360 no. Cambiaron 63 líneas y ninguna
cifra; una partida ocupa dos filas también en escritorio, y donde bastaba con quitar espacios —la F
de la sección 2 del 8— se hizo eso.

⚠️ **Queda una lectura sin explicar.** En dos de nueve barridos el capítulo 7 dio **una** fórmula
escondida y **sin** marca; en siete pasadas dirigidas —incluida la misma secuencia del 6 al 7, y
midiendo a 1,3 y a 4 segundos— no volvió a salir, y no se sabe cuál era. Lo más probable es una
medición tomada a mitad de un tipografiado, pero no está demostrado. Si reaparece, anote su TeX y
el `font-size` de su `mjx-container`: vacío quiere decir que `ajustarFormulas` no pasó por ella.

⚠️ **Tres trampas que costó ver, por si se vuelve a tocar.**

- **`.eq-scroll` está en el `<head>`, que `migrar.py` no estampa.** Se copió a mano a los diez,
  como las clases `chart-h-*`. Quien la cambie tiene que volver a copiarla.
- **No envuelva un `<Eq>` en otra caja con desbordamiento.** La primera versión lo hacía en
  `Derivacion`: el contenedor de fuera tapaba al de dentro, así que medir el de fuera devolvía
  siempre «cabe», la sombra se pintaba dos veces y el conteo salía casi doble (212 donde había 130).
- **Mida el `scrollWidth` de la caja, no el `<svg>`.** Entre los dos hay relleno que no escala, y
  medir el `<svg>` dejó dos fórmulas con 16 px escondidos y sin marcar.

Y una de método, que casi da el resultado al revés: **«Ver todos los porqués» es un interruptor.**
Un barrido que lo pulsa sin mirar la etiqueta cierra lo que ya estaba abierto, las fórmulas
quedan ocultas, el filtro `offsetParent !== null` las descarta y el ancho «pasa» sin haber medido
nada. Así salieron dos ceros, a 1 100 y a 1 024 px, que no medían nada. Pulse solo si el rótulo
dice «Ver».

⚠️ **Un capítulo nuevo nace con sus 15 justificaciones**: 4 de los `MCQ` (en la opción
correcta), 1 del `Comparador` (igual, dentro de sus `opciones`) y 10 del `Quiz` (en la
**pregunta**, no en la opción). Las 90 de la unidad 1 ya están escritas. La regla editorial:
la justificación **no repite la opción correcta**, añade la cifra del capítulo, la
consecuencia en pesos y el puente al capítulo que retoma el asunto. Y **nunca nombra una
opción por su posición** («la segunda», «la última»): el barajado las mueve, y en el
capítulo 1 la frase «la última opción se puede desmentir con código» acabó señalando la
respuesta correcta.

⚠️ **`OrdenaPasos` califica UN solo orden**, con `secuencia[pos] === pos`: no hay crédito
parcial por una alternativa defendible. Así que todo par de pasos cuyo orden sea discutible
hay que **anclarlo en el texto del paso**, no confiarlo al enunciado ni a la pista. En el
capítulo 1, «congelar la instantánea» iba antes de «declarar el universo de activos» y lo
razonable es lo contrario —no se baja un panel sin saber qué series—; se ancló escribiendo
«Declarar **sobre esa instantánea** el universo…», y con eso «esa instantánea» se queda sin
referente si el estudiante lo pone primero. La comprobación es resolverlo en pantalla y ver
«¡Secuencia correcta!», no leer el arreglo.

⚠️ **Dos defectos que estaban en TR-CORE y ya no** (2026-08-11, salieron de la misma
auditoría; los dos afectaban a los quince capítulos):

- **`Reto` pintaba el botón «Mostrar solución» aunque `solucion` fuera `undefined`**: se
  pulsaba, el rótulo cambiaba a «Ocultar solución» y no aparecía nada. Los **seis R7** de la
  unidad estaban así. Es el mismo defecto que el `MCQ` ya cerraba con su «Explicación:»
  vacía, sin que nadie lo llevara a `Reto` — zona ciega 7, otra vez.
- **`normalizarCelda` rechazaba el signo menos tipográfico.** Escribir `−0,7937` (U+2212, que
  es el que usa toda la prosa del material) en una celda del R1 salía en rojo, con la tabla
  imprimiendo debajo, en verde, esa misma cadena como respuesta correcta. Eran 14 celdas con
  valor negativo en la unidad, 10 de ellas en el capítulo 6.

## Ciclo de trabajo

```bash
conda activate teoria-riesgo
python3 "Material html/_plantilla/ensamblar.py"                    # fuentes → tr-base.html
python3 "Material html/_plantilla/migrar.py"                       # plantilla → capítulos
python3 "Material html/_plantilla/verificar.py" --con-salidas      # las diecisiete reglas
```

⚠️ **`migrar.py` borra hoy los enlaces del pie de cada capítulo** (estampa `App` entero) y
resangra el 07. Ver «Flujo de trabajo» en `Material html/README.md` antes de correrlo.

⚠️ **La regla 9 ejecuta los bloques de Python con el mismo intérprete que corre el
verificador** (`sys.executable`). Si lo lanza desde el Python del sistema, todo capítulo que
importe `arch`, `QuantLib`, `cvxpy`, `xgboost` o `pyextremes` fallará con un
`ModuleNotFoundError` que parece un error del material y no lo es. Active el entorno
primero. `python3 entorno/humo.py` comprueba que esté todo.

⚠️ **Si `conda activate` no funciona** —dentro de un agente en modo restringido devuelve
`__conda_exe: permission denied`— use el intérprete del entorno por ruta absoluta, que es
exactamente lo que `conda activate` deja en `sys.executable`:

```bash
/opt/homebrew/Caskroom/mambaforge/base/envs/teoria-riesgo/bin/python3 "Material html/_plantilla/verificar.py" --con-salidas
```

R va aparte: `verificar.py` invoca el `Rscript` del sistema (`/opt/homebrew/bin/Rscript`),
no uno del entorno de conda, y los paquetes de `entorno/instalar.R` están instalados ahí.

Un capítulo nuevo nace copiando `_plantilla/tr-base.html`, cambiando `CONFIG` y
reemplazando las secciones. **El bloque entre `TR-CORE INICIO` y `TR-CORE FIN` no se edita
a mano**: se genera y se estampa. La comprobación 1 existe para cazar exactamente eso.

## Seis reglas que no se negocian

Están todas comprobadas por `verificar.py`, pero conviene saberlas antes de escribir:

1. **Dos lenguajes, siempre.** Todo bloque de código trae Python y R, dentro de un
   `CodeTabs`. Python es la pestaña por defecto.
2. **Toda salida declarada tras `#>` debe haberse ejecutado.** La regla 9 corre el código
   en los dos lenguajes y compara. No escriba una cifra sin haberla producido.
3. **Nada de simular dentro de un bloque cuando las dos pestañas deben coincidir.**
   `np.random.default_rng(2026)` y `set.seed(2026)` **no** dan la misma muestra. Los datos
   van literales o del CSV congelado. Donde el capítulo simule de verdad (Montecarlo en el
   4 y en el 12), hay que decirlo en el texto.
4. **Cada sección abre con `<Motivacion>`**: escena concreta, tensión, gancho. Máximo ~80
   palabras. Nunca «En esta sección estudiaremos…».
5. **Ningún ejercicio pide construir desde cero.** Se traza, se audita, se compara, se
   interpreta y se justifica. Escribir el programa es de los talleres.
6. **Cuota R1–R9 por capítulo**, con R1, R3, R7 y R9 obligatorios. R3 es «Audita a la IA» y
   lleva cuota de dos: es un compromiso explícito del syllabus.

## Datos

`datos/` está versionado **a propósito** (no en `.gitignore`): sin instantáneas congeladas,
la regla 9 no puede existir. `datos/MANIFIESTO.md` guarda fuente, fecha y SHA-256.

⚠️ Volver a ejecutar `datos/descargar.py` produce una instantánea **equivalente pero no
idéntica** —Yahoo reajusta los precios hacia atrás con cada dividendo—. Si lo hace, mire el
`git diff` y vuelva a correr `verificar.py --con-salidas`.

⚠️ **`bvc_diario.csv` tiene dos defectos conocidos y NO se corrigen**: 101 ruedas de 1 916
sin variación en ninguno de los **cuatro precios de los emisores** —no en ningún precio: el
ETF sí cotiza esos días, y solo en 4 de las 101 se quedó quieto él también—, y el par 19–20
de febrero de 2025, que es una cotización defectuosa (los cuatro emisores caen 9–18 % y el
ETF que los replica sube). Están declarados en `datos/MANIFIESTO.md` y la sección 3 del
capítulo 4 los diagnostica con código. Limpiar el panel en silencio rompería las cifras del
capítulo 4 y el argumento del material.

⚠️ **Y desde el 2026-11-17 tiene otros dos, que no son de cotización sino de ajuste: dos escisiones
que el cierre ajustado de Yahoo no recoge.** El **31/03/2022** el Banco de Bogotá cae 31,74 % en
logaritmos, después de siete ruedas quietas, porque el 25 de marzo ejecutó la escisión del 75 % de
BAC Holding International a favor de sus accionistas (avisos 6-K de Grupo Aval del 16 y del 25 de
marzo, en Zotero: `grupoaval2022suspension` y `grupoaval2022escision`); es una distribución a los
accionistas registrada como pérdida. El **21/07/2025** Grupo Sura cae 21,5 % por la escisión
recíproca con Grupo Argos, con la acción suspendida del 21 al 25 de julio. Las dos están en
`datos/MANIFIESTO.md`. Sobre el fondo casi no se notan —la volatilidad de la declarada pasa de
25,02 a 25,00 % sin la de 2022—, pero sobre un emisor y sobre una cola sí: la volatilidad del Banco
de Bogotá baja de 33,15 a 31,09 %, su peso en la mínima varianza del capítulo 7 sube de 38,13 a
42,11 %, y **la de 2022 decide el signo de la cola al 99 % del capítulo 8**. La caída de Grupo Sura
del 7/6/2022 (−23,6 %) **no** es un evento corporativo: es mercado, en plena disputa de control.
**Lo que mueven en los capítulos 1 a 7 está medido** (`INFORME_ESCISIONES_CAP01-07.md`) **y aplicado desde el 2026-12-03.**
El contraste del capítulo 4 mira el portafolio contra el ETF; una caída de un solo emisor se busca emisor por emisor, y
el mismo bloque lo hace.

**Los dos defectos no estropean lo mismo, y eso ya está medido.** Excluir el par de febrero
de 2025 mueve el VaR histórico un 1 %, la volatilidad un **5 %**, el VaR de la ventana de
250 ruedas un **10 %** y la beta apenas un 0,5 %. Las ruedas sin variación hacen lo
contrario: dejan el VaR casi igual (+0,5 %), suben la volatilidad un 2,7 % —de 1,5764 % a
1,6197 % diaria, como declara el manifiesto— y en cambio mueven la beta un **8,2 %**, que es
el único de los cuatro estimadores al que le hacen daño de verdad.

⚠️ **Pero el tercio de la beta que falta NO lo explican esas 101 ruedas, y confundirlo ya
costó una justificación mal escrita.** La beta del portafolio contra su propio índice sale
0,6779 en vez de ~1 y sube a **0,9486** midiendo el rendimiento por semanas; excluir las 97
ruedas en que los cuatro emisores se quedaron quietos y el ETF no, en cambio, solo la lleva
a **0,7333** — **un quinto** de esa brecha. El resto lo pone el ajuste rezagado de las ruedas
en que los emisores sí cotizaron, y el mecanismo es por emisor y no por panel: Banco de
Bogotá no cambia de precio el **16,2 %** de las ruedas y Grupo Sura el **15,1 %**, contra el
**4,9 %** del ETF. Lo que se lleva el tercio es la negociación no simultánea entera, y lo
demuestra la agregación temporal, no la exclusión de esas ruedas. Es la sección 5 del
capítulo 3. Quien escriba un capítulo que estime una covarianza con datos diarios tiene que
contarlo.

✅ **`curva_tes.csv` está congelada desde el 2026-09-29**, y la produce `datos/descargar.py tes`
desde el servicio REST de SUAMECA, el portal de estadísticas del Banco de la República —que sí
existe, aunque el manifiesto dijera lo contrario hasta ese día—. Tres descargas dieron el mismo
SHA-256. Son 276 cortes mensuales, 2003-01 → **2025-12-30**, la rueda que cierra el panel.

⚠️ **Lo que trae no es una curva: son tres vértices** —1, 5 y 10 años, en pesos y en UVR— y los
parámetros de Nelson-Siegel con que el Banco los calcula, con **τ fijo** en 3,7 (pesos) y 2,3
(UVR). Con τ fijo, los tres vértices determinan los tres β por un sistema 3×3, y eso es lo que usa
el material: **los β de pesos que publica el Banco no sirven**, porque vienen en fracción y con
dos decimales —resolución de un punto— y reconstruyen los vértices con 0,29 pp de error medio.
Desde el 4 de marzo de 2019 esa diferencia cabe en los dos redondeos juntos —el de los β a un
punto, 0,5, y el de los vértices a centésimas, que mueve los β recuperados hasta 0,06 · 0,04 ·
0,13 pp—; antes llega a 1,76 pp en β₂ y no la explica nada que el archivo traiga. El corte UVR
lleva su propia fecha (`fecha_uvr`) porque en 32 meses cae antes que el de pesos. Las ocho
advertencias están en `datos/MANIFIESTO.md`.

⚠️ **Las tasas están en efectiva anual**, aunque el archivo no lo diga: lo dice la ficha de la serie
(consultada el 2026-12-02) y lo dicen los precios del SEN (ver el capítulo 9 arriba). La advertencia del manifiesto se corrigió el
2026-09-30 a mano y a la vez en la plantilla de `descargar.py`, sin volver a descargar: regenerar
el manifiesto exige bajar otra vez la curva.

⚠️ **El servidor del Banco no envía su certificado intermedio**, y Python falla con
`CERTIFICATE_VERIFY_FAILED` aunque se le pase `certifi`. `descargar.py` baja con `curl`, que lo
completa y verifica. La salida fácil —apagar la verificación, que es lo que hacía el guion que
trajo el usuario— no se toma. Los archivos crudos de esa descarga siguen en `datos/` y están en
`.gitignore`.

✅ **`sen_tes_dic2025.csv` está congelado desde el 2026-10-01**, y lo produce `datos/descargar.py
sen` desde el Excel de cierres del SEN que el Banco publica cada mes (el zip de diciembre de 2025).
Son las **6 199 operaciones de contado** (rueda `CONH`) de los **dieciséis TES tasa fija** en pesos
(`TFIT`), de 14 624 cierres del mes, en veinte ruedas: fecha, hora, nemotécnico, precio limpio y TIR
con tres decimales, nominal y contravalor en pesos. Dos descargas dieron el mismo SHA-256. El Excel
se lee con la biblioteca estándar —`zipfile` y `xml.etree`— porque el entorno no trae `openpyxl` y
no compensaba añadir una dependencia para un archivo. **El cupón no viene en el archivo**, pero se
recupera de él: el sucio (contravalor sobre nominal) menos el limpio son los intereses causados, y
sobre los días desde el último cupón por 365 dan la tasa. Las advertencias —la TIR truncada en todas
las operaciones, el 8 y el 31 de diciembre sin rueda, T+0— están en `datos/MANIFIESTO.md`.

## Notas de entorno

- **`RQuantLib` necesita la librería de C++ antes**: el R de Homebrew compila desde fuente, y sin
  `brew install quantlib` la compilación falla buscando `quantlib-config` sin decir qué falta.
  Instalado el 2026-10-01 en la 0.4.28, sobre QuantLib 1.43 —la misma de `quantlib-python`—.
- Los paquetes no se llaman como parece: `arch-py`, `quantlib-python`, `lpSolve`. El de
  QuantLib es traicionero: con `quantlib` a secas el entorno se crea sin error y falla
  después, en un `import QuantLib`.
- `Laboratorio` solo puede hacer **aritmética**: el cálculo ocurre en el navegador. Ajustar
  un GARCH o resolver un programa cuadrático se precomputa en Python sobre una malla y se
  declara con `modo="malla"`.

## Idioma y estilo

Todo en español. Término técnico en inglés con la traducción entre paréntesis la primera
vez de cada capítulo (*Expected Shortfall* (déficit esperado), *backtesting* (prueba
retrospectiva)); después solo en inglés. Excepción: lo que tiene traducción asentada va en
español a secas —valor en riesgo, volatilidad, duración, convexidad, cópula—.

Coma decimal en la prosa y en las gráficas; punto dentro de los bloques de código, que es
la convención de los dos lenguajes.
