# Plan de mejora del contenido del capítulo 7 — borrador para aprobar

> Escrito el 2026-11-16 por la sesión maestra, sobre la línea base del vault (el mismo proceso que los capítulos 1
> a 6). Archivo: `Material html/07_TDR_Portafolio.html`, commit `9815b6b`. **Nada de esto está hecho: es la
> propuesta que el docente aprueba, cambia o recorta.**

## Contexto

El capítulo 7 abre la unidad 2: descompone la varianza de la cartera, plantea media-varianza como programa
cuadrático, traza la frontera y la mínima varianza, mete el activo libre de riesgo con la CML y la razón de Sharpe,
le pone precio a las restricciones del régimen y termina mostrando que Σ cambia con la ventana. Fija la **séptima
convención** (w′μ no es el retorno de ninguna cartera) y la **cuarta** (la ventana se declara antes de estimar), que
heredan el 8, el 9, el 12, los talleres T2 y T3 y `TDR-07`. Pasa las 24 reglas con `--con-salidas`, sus bloques se
reproducen exactos (cvxpy y quadprog coinciden a ocho decimales) y ya trae seis `Derivacion` y dos `Anatomia`. No
tiene **ninguna cita** ni lista de referencias. Lo que la línea base encontró es, otra vez, de **sentido**: la
séptima convención está declarada en la portada y aplicada en la sección 4, pero no en las lecturas de la sección 3,
del cuestionario ni de dos retos; el titular de la sección 6 lo produce la cotización defectuosa de febrero de 2025;
y la recomendación con que cierra el capítulo va en contra de su propia frontera.

| Medida (línea base, 2026-11-16) | Cifra |
|---|---|
| Afirmaciones inventariadas (tres inventarios, fusionadas por línea) | 361 (14 citadas, 38 criterio, 188 derivadas, 114 ejecutadas, 5 ilustrativas, 2 sin clasificar) |
| Contradichas por los datos, el código o el propio capítulo | **19** |
| Dudosas o sin poder juzgar sin leer la fuente | 88 en `revisar` (76 dudosas, 12 sin poder juzgar) |
| Fórmulas | 19 inventariadas, 9 sin derivación; 6 `Derivacion` y 2 `Anatomia` |
| Ejercicios con un defecto de contenido | **2 altos**, 13 medios, 14 bajos |
| Hilos con otros capítulos | 148: 96 se cumplen, 39 a medias, **13 no** |
| `Cita` · `Referencias` | 0 · 0 |
| Peso | **408 KB** de 420: el margen más estrecho de los siete |

El detalle está en el vault (etiqueta `linea-base-c07`; la evidencia y los guiones en `Capítulos/Cap 07 - línea
base/`). Lo más grave, **recalculado por la sesión maestra** sobre `datos/bvc_diario.csv` (`m_chk1.py` y
`m_chk2.py`):

1. **La séptima convención no llega a las lecturas de la frontera ni a la evaluación.** La portada y el bloque de la
   sección 4 la aplican, pero:
   - la sección 3 dice que la brecha de riesgo de la declarada, 0,62 pp, «no se mueve» al medir de verdad (`:4409`),
     y sí se mueve: la cartera de la frontera «al mismo w′μ» rinde 11,63 % de verdad, menos que el 11,83 % de la
     declarada, y **al mismo retorno real la brecha es 0,50 pp**. El pie de la gráfica (`:4387`) dice que los dos
     trazos «miden lo mismo en dos monedas»;
   - la pregunta 5 (`:5348`) dice que la mezcla con el TES rinde **3,40 pp** más que la mínima varianza, y medido de
     verdad son **1,31** (11,53 % contra 10,22 %);
   - la pista del R1 de la sección 4 (`:4784`) compara 9,13 % con 6,32 % (+2,81 pp), que de verdad son +0,60; el
     costo de w ≥ 0 en el R4 (`:4985`) es 0,44 pp en la convención y 1,03 de verdad; los «14 retornos negativos» del
     R9 de la sección 6 (`:5185`) son 5;
   - el MCQ de la sección 3 dice que la declarada «rinde 7,69 %» (`:4416`), y la sección 1 que «el retorno sí se
     pondera y se suma» (`:4054`), contra la caja de la portada.
2. **El titular de la sección 6 lo produce el par defectuoso del 19–20 de febrero de 2025** (`:5056`, `:5185`,
   `:5198`, `:4814`). «Con 250 ruedas la mínima varianza deja a Ecopetrol en cero y le pone al Banco de Bogotá el
   65,70 %»: la ventana contiene el par, y sin él:

   | Ventana de 250 ruedas | Ecopetrol | Banco de Bogotá | Grupo Sura | ISA | Correlación media |
   |---|---|---|---|---|---|
   | Con el par (el capítulo) | 0,00 | 65,70 | 9,80 | 24,50 | 0,398 |
   | Sin las dos ruedas | **11,90** | **52,20** | 12,44 | 23,46 | **0,136** |

   De las 80 celdas del laboratorio, 23 contienen el par, y **las cuatro** en que Ecopetrol queda en 0 % lo
   contienen; sin él pesa de 10,6 a 13,6 %, y el techo del Banco de Bogotá baja de 76,59 a 58,89 %. El repunte de
   la correlación en 2025 de la gráfica también es el par. La lección de la sección —la ventana mueve los pesos—
   sobrevive con 1 000 ruedas, pero el ejemplo que la abre es una cotización mala.
3. **La recomendación del R7 de la sección 6 va contra la frontera del capítulo** (`:5209`). La solución modelo dice
   «mover peso del Banco de Bogotá hacia ISA en la dirección que la frontera indica». Desde la declarada
   30/20/25/25:

   | Frontera | Ecopetrol | Banco de Bogotá | Grupo Sura | ISA |
   |---|---|---|---|---|
   | Al mismo w′μ (24,40 %) | −7,07 | **+6,62** | −9,19 | +9,64 |
   | Al mismo riesgo, en w′μ | −5,91 | **+0,44** | −9,27 | +14,74 |
   | Al mismo riesgo, retorno real | −5,46 | −0,94 | −5,96 | +12,36 |

   ISA sube en todas; lo que baja es **Grupo Sura y Ecopetrol**, y el Banco de Bogotá casi no se mueve o sube. Solo
   la tangente con tope (30/10/30/30), que depende de μ, baja al Banco de Bogotá. El R8 dice además que con 750 a
   1 000 ruedas «los pesos dejan de saltar», y de esas 30 celdas solo 4 quedan a 3 pp o menos del panel en los cuatro
   pesos (la desviación máxima llega a 14,8 pp).
4. **El «monstruo» de la fórmula cerrada es en buena parte la convención** (`:4877`, `:4894`, `:4943`, R3 de la
   sección 5). El denominador 1′Σ⁻¹(μ − r_f) vale −0,0784 porque la mínima varianza tiene un w′μ de 6,32 %, bajo
   ln(1,07); por eso la fórmula devuelve −147 · +927 · +28 · −708. Con retornos simples el denominador es **+1,10**
   y la fórmula da 36 · −40 · 29 · 75: cortos, pero no un monstruo. La lección del R3 —una fórmula cerrada trae un
   supuesto que hay que comprobar— se sostiene; el supuesto es que la mínima varianza rinda más que la tasa libre,
   y eso **depende de la convención**.
5. **El TES «no tiene riesgo de mercado»** (`:4593`, `:4628`). Es el activo libre de riesgo del modelo, con
   volatilidad cero y covarianza cero. El capítulo 9 dice que la curva de los TES no es libre de riesgo en sentido
   estricto, y el 10 mide el tramo: duración modificada 3,6681 y −17 154 millones con +100 pb. Lo que el modelo
   necesita es un activo con retorno conocido a la tasa del curso (D-D), y eso hay que decirlo como idealización.
6. **El régimen de inversión, dicho de más.** Ninguna frase cita el Decreto 2555 de 2010 con localizador:
   - el tope del 30 % es «el **tercero**» de los criterios de D-A (`:4925`), y es el **segundo** (capítulo 1 y el
     plan); CLAUDE.md repite el error;
   - la tangente sin cortos, 94,48 % en ISA, es «una cartera que el régimen admite» (`:4649`) y una de «las tres
     carteras que sí se pueden ejecutar» (`:4914`), cuando incumple el tope del propio capítulo y el 10 % por
     emisor del régimen real (verificado en el capítulo 1, art. 2.6.12.1.12);
   - «no puede vender prestado» y «ningún fondo de pensiones colombiano» se endeuda (`:4846`, `:4740`) no tienen
     pasaje copiado.
7. **Lo que el capítulo dice de otros y no es así**:
   - El MCQ de la sección 2 y la opción correcta de la pregunta 2 dicen que el GARCH del capítulo 2 tiene «muchos
     mínimos locales» (`:4261`, `:5319`). El capítulo 2 midió que la diferencia entre `arch` y `rugarch` es del
     arranque de la recursión (0,279 de 0,28) y no del optimizador.
   - La sección 6 y la pregunta 10 atribuyen al capítulo 3 que la negociación no simultánea diluye las covarianzas
     entre emisores (`:5101`, `:5399`). El 3 lo midió sobre la beta contra el ETF, y el que llega tarde es el ETF.
     Entre emisores no está medido: la autocorrelación cruzada de un rezago es casi cero, y en una de las cinco
     fases de «cada quinta rueda» la correlación no sube (0,226) aunque el peso de Ecopetrol baja igual.
8. **Cifras de la prosa que los datos o el propio capítulo no sostienen**:
   - Grupo Sura «por volatilidad y por Sharpe es el peor de los cuatro» (`:4446`, `:4708`). Por Sharpe y por
     retorno el peor es el **Banco de Bogotá** (−0,1948 y 0,31 %).
   - «46 de las 62 ventanas, mediana 0,19 pp» (`:4408`). Con la frontera exacta son **45** y 0,21, como ya dice la
     nota del laboratorio de la sección 6.
   - «Diecisiete optimizaciones» (`:5074`): son 16. La correlación media «explica casi todo»: R² de 0,03 a 0,54.
   - En 2020 «la diversificación desapareció» (`:5088`): ahorró 9,91 pp, más que en 2019.
   - La brecha de la séptima convención vale «exactamente» el beneficio de diversificación (`:4672`): es un
     desarrollo de segundo orden, como dice el cierre de la propia derivación (4,1487 contra 4,1394).
   - La CML es «la única vez» en que el riesgo se reparte proporcional (`:4630`): la sección 1 dice lo mismo del caso
     ρ = 1.
   - El multiplicador λ «bajaría la varianza» si los pesos sumaran algo distinto de uno (`:4205`): sube si suman
     más. Y la sección 3 no «le pone precio al retorno objetivo», como promete esa misma frase; la sección 5
     tampoco muestra qué parte de los 0,62 pp es precio de las restricciones (`:4404`): con el tope del 30 % la
     frontera al 7,69 % mueve 24,53 %.
9. **Cifras que ningún bloque imprime**, aunque los inventarios las reproducen todas: 51,19 % en ISA, 0,2563 y
   0,2261 (pregunta 6); las penalizaciones de 0,91 y 3,86 pp; el 3,46 pp y los 30 125 millones de la pregunta 4; las
   fases 0,226–0,325 de «cada quinta rueda»; el −0,0784. La caja de cierre dice que todo se rehace con lo impreso.
10. **Los dos ejercicios altos** son los de los puntos 2 y 3: el **R9 de la sección 6**, cuyos hallazgos son en tres
    de cinco del par o de la convención sin que el ejercicio lo diga, y el **R7 de la sección 6**. Medios:
    - el R3 de la sección 2: «medida» y «estimador» son defendibles las dos;
    - el R7 de la sección 4: «el régimen no permite llevar al comité» una cartera es una frase mal formada, y el par
      0,1673/0,0369 es de la convención;
    - el R5 de la sección 4: el paso de las restricciones del régimen no está anclado;
    - el R3 de la sección 5: dice que normalizar «no es el error» y la derivación que ahí «entra el problema»;
    - las preguntas 2, 5, 6 y 10 (puntos 1, 7 y 9).
11. **Lo que se atribuye a otros no está leído**. Markowitz (1952) está en Zotero **sin acceso**, y el capítulo dice
    que «demostró en 1952 que elegir pesos no es cuestión de criterio» (`:4186`), cuando la sección 3 dice que elegir
    el punto de la frontera es decisión de apetito. La razón de Sharpe y la CML van sin autor ni fuente; Sharpe y
    Tobin no están en Zotero. `quadprog` tampoco.
12. **Lo que la línea base encontró fuera del 7**:
    - el capítulo 9 dice que leer la tasa del curso como 6,5302 % «no mueve ninguna conclusión», y la razón de
      Sharpe de Grupo Sura cambia de signo (de −0,0000 a +0,0055) y Ecopetrol pasa en la tangente de 5,52 a 7,61 %;
    - `README.md` dice que la unidad 2 está pendiente;
    - el taller 7, en su 4.1, habla de una «ventana de 250 sobre las últimas 1 000»;
    - el registro de ejecución del plan general conserva los 5 920 millones y el «Sharpe negativo» de la mínima
      varianza, que son historia y no se tocan.

## Decisiones que necesita el docente

| | Pregunta | Recomendación |
|---|---|---|
| **C7-A** | ¿Cómo se lee la frontera con la séptima convención? | **La frontera se queda en w′μ y cada lectura de retorno lleva su columna exacta**, como el 1, el 4 y el 8: el bloque de la sección 3 imprime al lado la brecha al mismo retorno real (0,50 pp) y al mismo riesgo (0,52 pp optimizando el retorno real; 0,47 midiendo de verdad la cartera de la convención), y la prosa deja de decir que el riesgo «no se mueve». Se corrigen las seis lecturas del punto 1. **Alternativa**: trazar la frontera sobre el retorno real (es cóncavo y cvxpy lo resuelve). No la recomiendo: `quadprog` no puede, y la pestaña de R dejaría de reproducir la de Python. |
| **C7-B** | ¿El ejemplo de las 250 ruedas de la sección 6? | **Se queda y se dice de dónde sale**, como hizo el 6 con su paradoja: el bloque imprime la ventana de 250 con y sin el par (la tabla del punto 2), el gancho lo dice, y el R9 cuenta las celdas que lo contienen. La lección se vuelve doble: la ventana mueve los pesos, y con 250 ruedas **una sola cotización mala** los mueve más que todo lo demás. Enlaza con la sección 3 del capítulo 4 y con el 8, que mide lo mismo sobre la cola. |
| **C7-C** | ¿El «monstruo» de la fórmula cerrada? | **Se queda, con el supuesto nombrado**: el denominador es (μ_GMV − r_f)·1′Σ⁻¹1, así que la fórmula se rompe cuando la mínima varianza rinde menos que la tasa libre, y en este panel eso pasa **en la convención**. El bloque imprime el denominador con los dos retornos, y el R3 y la derivación se ponen de acuerdo sobre en qué línea entra el problema. |
| **C7-D** | ¿El TES como activo libre de riesgo? | **Idealización declarada**: el activo libre de riesgo del modelo es uno que rinde la tasa del curso con certeza en el horizonte de la inversión. Un TES real tiene riesgo de mercado —el capítulo 10 lo mide— salvo que se mantenga hasta un vencimiento que coincida con el horizonte. El gancho y la derivación dejan de decir que el TES «no tiene riesgo de mercado». |
| **C7-E** | ¿Qué se dice del régimen de inversión? | **Solo lo que se lea en el Decreto 2555 vigente, con localizador**: el 10 % por emisor (ya verificado en el 1) y lo que el decreto diga de ventas en corto y endeudamiento; lo que no esté, fuera. El tope del 30 % es el **segundo** criterio de D-A (también en CLAUDE.md). La tangente sin cortos deja de ser «admitida» o «ejecutable»: es la que solo cumple w ≥ 0. |
| **C7-F** | ¿Qué fuentes se leen? | Tanda 07. **De acceso abierto**: Fama y French (2004), ya en Zotero, para el modelo de Markowitz, la tangente y el supuesto de prestar y endeudarse a la tasa libre; el comunicado del Nobel de 1990, ya leído en el 3; Sharpe (1994), «The Sharpe Ratio», en la página del autor, para la razón (entra a Zotero); el manual de `quadprog` en CRAN (entra a Zotero) y CVXPY (Diamond y Boyd 2016); el Decreto 2555 vigente. **Sin acceso**: Markowitz (1952). Se nombra como autor del problema sin atribuirle frases, o se cita a través de Fama y French y del Nobel; «demostró que elegir pesos no es cuestión de criterio» sale. |
| **C7-G** | ¿Y el peso? | **Trabajar dentro de los 420 KB**, con un presupuesto de **10 KB** netos. Las correcciones sustituyen texto; las citas y la lista de referencias cuestan unos 5 KB; no se escribe ninguna derivación nueva. La promesa de `:4205` («la sección 3 le pone precio al retorno objetivo») sale en vez de cumplirse. Si no alcanza, se recortan primero las notas largas de los bloques y la pregunta de cinco barridos del R9. **Alternativa**: subir el tope; no lo recomiendo, porque los capítulos 8 a 12 no han pasado todavía por este proceso. |
| **C7-H** | ¿Lo que la línea base encontró fuera del 7? | Lo que es **una línea** se corrige aquí, en la fase 7: la frase del capítulo 9 sobre la tasa de 6,5302 %, el `README.md` y el «tercero» de CLAUDE.md. El **taller 7** se revisa en una sesión aparte, como el 5 y el 6. El registro de ejecución del plan general es historia y no se toca. |

## Fases

Mismo orden que en los seis anteriores: fuentes antes de la prosa, exactitud antes de la ampliación, y el capítulo
entero antes de la coherencia hacia afuera. Cada fase cierra con el verificador en verde, el peso medido y un commit.

### Fase 0 · Preparación
- Importar Sharpe (1994) y `quadprog` a Zotero (tanda 07), exportar `referencias.json` y poner `<Referencias />` al
  final de la evaluación.
- Reunir los pasajes ya verificados que el 7 puede reutilizar: el Decreto 2555 (art. 2.6.12.1.12, del capítulo 1;
  el grupo del emisor y las vinculadas, del 3), el comunicado del Nobel de 1990 (del 3) y la CBF 1.1.2.91 a. (del 4).

### Fase 1 · Fuentes
- La tanda 07 (C7-F) por el circuito de siempre: lector con contexto limpio que copia el pasaje con página, frase con
  `<Cita>` y verificador independiente **hasta «respalda»**.
- Las 14 citadas pasan a `verificada` o se reescriben, y las 88 en `revisar` se resuelven una por una.

### Fase 2 · Exactitud
Las 19 contradichas y los dos ejercicios altos, sin ampliar nada. Una lista cerrada:
- **Portada:** nada, salvo lo que arrastre C7-A.
- **Sección 1:** «el retorno sí se pondera y se suma»; el pie de las correlaciones si la razón del ahorro grande no
  se sostiene; el paso ρ = 1 con w ≥ 0.
- **Sección 2:** el signo de λ y la promesa a la sección 3 (C7-G); el MCQ y su justificación sin los «mínimos
  locales» del capítulo 2; Markowitz (C7-F); el R3, con una sola clasificación defendible.
- **Sección 3:** la brecha al mismo retorno real (C7-A); «46 de 62»; Grupo Sura y el Sharpe; la promesa a la
  sección 5, cumplida con una línea del bloque de la sección 5 (24,53 % con el tope); el MCQ del 7,69 %.
- **Sección 4:** el TES (C7-D); «la única vez»; «exactamente»; «el régimen admite»; Grupo Sura «el peor»; la pista
  del R1; el R7 y su par de razones.
- **Sección 5:** el denominador (C7-C) y el R3; «las tres que sí se pueden ejecutar»; «el tercero» (C7-E); el costo
  real de w ≥ 0 en el R4; «no puede vender prestado» con su artículo o fuera.
- **Sección 6:** el par de febrero (C7-B) en el gancho, el bloque, la gráfica y el R9; «diecisiete»; «explica casi
  todo»; «la diversificación desapareció»; el mecanismo de «cada quinta rueda», que pasa a lo que se midió; el R7 y
  el R8.
- **Evaluación:** las preguntas 2, 4, 5, 6 y 10, con sus cifras impresas por un bloque.

### Fase 3 · Fórmulas y notación
- Las hipótesis que faltan, escritas donde la fórmula está: θ ≥ 0 en la CML; que exista un μ̃ᵢ > 0 para el cambio
  de variable de la tangente (falla en 5 de las 80 ventanas); las unidades mezcladas de la derivación de la séptima
  convención.
- La notación contra los otros capítulos: λ (el EWMA del 2), κ (la curtosis del 1 y el 4), R (retorno objetivo y
  retorno simple), S. Se declara en una línea lo que choca; no se renombra nada que obligue a tocar el laboratorio.

### Fase 4 · Portada, cierre y evaluación
- Las pestañas del resumen y el cierre con las cifras corregidas.
- Volver a medir las reglas 13–17 y las pistas de forma: **cualquier enunciado que se toque se vuelve a medir**.

### Fase 5 · Coherencia hacia afuera (C7-H)
- La frase del capítulo 9, el `README.md` y el «tercero» de CLAUDE.md. El taller 7 va a una sesión aparte.

### Fase 6 · Cierre
- `verificar.py --con-salidas` con las 24 reglas.
- Recorrido en el navegador: las seis secciones, los dos laboratorios barridos (21 × 21 y 8 × 10), las gráficas con
  su pie al lado, la consola y 375 px.
- Cada pareja cita–pasaje vuelve al verificador hasta quedar en «respalda».
- Un agente con contexto limpio audita **todas las cifras nuevas del diff del commit** que no sean salidas `#>`.
- Otros dos deciden **nota por nota** el estado final de las 361 afirmaciones, incluidas las que la mejora escriba.
- `CLAUDE.md` con lo que el capítulo 7 deja dicho para los otros.

## Auditoría del propio plan (2026-11-16)
Antes de pedir la aprobación, la sesión maestra recalculó las cifras de este plan que venían de los inventarios. Los
guiones son `m_chk1.py` y `m_chk2.py`, con sus salidas, en la carpeta de la línea base del vault. Lo recalculado:
- la declarada, la mínima varianza y la frontera al mismo w′μ, al mismo retorno real y al mismo riesgo (las dos
  tablas de los puntos 1 y 3);
- la ventana de 250 con y sin el par, y la malla de 80 celdas: 23 con el par, las 4 de Ecopetrol en cero con él, 4
  de 30 a 3 pp del panel con 750 ruedas o más;
- el denominador de la fórmula cerrada con los dos retornos;
- la pregunta 5 en retorno real (+1,31 pp);
- la razón de Sharpe y el retorno de cada emisor;
- el orden de los criterios de D-A en el capítulo 1.

Todas se sostienen. **No** se recalcularon, y vienen de dos inventarios independientes que coinciden:
- la frontera con el tope al 7,69 % (24,53 %);
- el R² de la correlación media, el ahorro de 2020 y las 16 optimizaciones;
- la pista del R1 (+0,60 pp), el costo real de w ≥ 0 (1,03 pp) y los 5 retornos negativos del R9;
- la autocorrelación cruzada entre emisores.

Los inventarios discrepaban en «46 de 62»: dos dan 45 con la frontera exacta y uno 46 con la interpolada, que es la
que usa el capítulo. La fase 2 lo dice con la exacta, como ya hace la nota del laboratorio.

## Modelos y agentes
| Trabajo | Quién |
|---|---|
| Redacción, integración, cada punto de control | Sesión maestra (Opus) |
| Leer y verificar cada pareja afirmación–pasaje, en contexto limpio | Opus, esfuerzo alto (D07) |
| Barridos y recálculo de cifras | Sonnet |
| Recorrido en el navegador y medición de pistas | Sesión maestra |

## Peso
El capítulo pesa **408 KB** contra el tope de 420: quedan **12 KB**. El presupuesto es de **10 KB** netos (C7-G),
medido al cerrar cada fase. Si no alcanza, se recortan primero las notas largas de los bloques y la pregunta de cinco
barridos del R9, no las correcciones.

## Verificación
- Verificador en verde con las 24 reglas, con el intérprete del entorno.
- Toda cifra nueva sale de un bloque ejecutado o de un recálculo archivado en el vault, y **toda cifra que la prosa
  afirme la imprime un bloque**.
- Toda cita en «respalda» por un verificador independiente; `verificada` solo para citas.
- Las 361 afirmaciones de la línea base en estado final, sin ninguna en `revisar`.
- Los R3 respondidos en pantalla en los dos lenguajes, el R5 en orden, el R6 emparejado, el cuestionario 10/10 con la
  respuesta y 3 o 4 de 10 marcando la más corta y la de dos puntos; 375 px sin fórmulas fuera.

## Registro de ejecución (2026-11-16)

Aprobado tal cual por el docente. Commits: `2359ae8` (solo sangría), `ab6b88a` (fases 0 a 5) y el de cierre; vault en
el commit del mismo día. 24 reglas con `--con-salidas` en los doce capítulos; el 7 en 420 KB (419,6).

- **Fase 0.** Tanda 07 a Zotero: Sharpe (1994) en «2 Complementaria» y `quadprog` 1.5-8 en «4 Datos y software», con
  metadatos de Crossref y de CRAN; las otras colecciones no cambiaron de conteo. `<Referencias />` al final de la
  evaluación, con seis entradas.
- **Fase 1.** Dos lectores en contexto limpio (Fama y French, Sharpe, el Nobel de 1990, Rockafellar y Uryasev, `quadprog`
  y CVXPY; el título 12 del Decreto 2555) y un verificador independiente en tres rondas: 11 citas en «respalda». La
  primera ronda dejó cuatro parciales —el «endeudamiento» de Fama y French, el localizador de Sharpe, el «únicamente» del
  2.6.12.1.22 y cuatro piezas de la frase del régimen—, y la segunda una, el 2.6.12.1.6 num. 8 que es solo del fondo
  moderado. Rockafellar y Uryasev se leyó en la versión de trabajo de 1999 y el localizador lo dice.
- **Fase 2.** Las 19 contradichas y los dos retos altos, con todas las cifras nuevas impresas por un bloque (la lista
  está en el mensaje de `ab6b88a`). C7-A se cumplió con la frontera de la convención recorrida hasta el retorno real de la
  declarada (**al menos 0,47 pp**; la mínima exacta, 0,50, no se imprime porque `quadprog` no la resuelve). C7-C con el
  denominador en las dos convenciones. C7-B con la ventana de 250 sin el par en el bloque, el gancho, la gráfica por años y
  el R9.
- **Fases 3 a 5.** Hipótesis en las derivaciones (θ ≥ 0, algún activo sobre la tasa libre, la brecha como la mitad del
  beneficio en varianza y a segundo orden), la notación que choca (κ no es la curtosis, λ no es la del EWMA), la frase del
  capítulo 9, el `README.md` y el «tercero» de CLAUDE.md.
- **Fase 6.** Recorrido en el navegador: ocho secciones sin errores de consola, todas las gráficas dibujadas, las seis
  referencias, el cuestionario 10/10 con la respuesta, el R5 en «¡Secuencia correcta!» y ninguna fórmula fuera a 375 px. La
  más corta es la correcta en 2 de 10 preguntas del cuestionario. Tres auditorías con contexto limpio: la de cifras (168
  entradas sobre el diff de `ab6b88a`) dejó 4 discrepancias —0,49 por 0,50, 23 optimizaciones donde son 22, «no lo que el
  fondo perdió» que vale para 9 de 14 ventanas, 1,31 por 1,30— y las dos de estados, 49 frases por reescribir: todas se
  corrigieron. Las 361 notas de la línea base quedan en estado final (355 resueltas, 6 eliminadas) y el registro 07.yaml
  en 22 filas: las 11 notas de cita y 11 de la línea base que ellas cubren.

**Desviaciones del plan.**
- El plan decía 1,31 pp para la pregunta 5 y el mensaje de `ab6b88a` dice 23 optimizaciones: son 1,30 y 22.
- El costo real de w ≥ 0 en el R4 (1,03 pp) no se imprime: el R4 dice ahora que su 0,44 es de w′μ, la convención.
- **El peso no alcanzó con 10 KB netos.** Los bloques nuevos y las citas sumaron 21 KB; se recuperaron 13 reduciendo la
  sangría (C7-G no lo preveía: no toca contenido y va en un commit aparte) y unos 3 recortando prosa —la pregunta del R9,
  la nota del laboratorio de la sección 6, el acta del R7 y cuatro justificaciones—.
- Cuatro hallazgos nuevos de la auditoría de estados (`c07-s4-x01`, `x02`, `s5-x01`, `s6-x01`) no tienen nota en el vault:
  se corrigieron en el HTML y quedan en `estados_b.json`.
- El taller 7 queda para una sesión aparte (C7-H).
