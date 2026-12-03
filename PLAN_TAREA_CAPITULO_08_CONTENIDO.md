# Plan de mejora del contenido del capítulo 8 — borrador para aprobar

> Escrito el 2026-11-16 por la sesión maestra, sobre la línea base del vault (el mismo proceso que los capítulos 1
> a 7). Archivo: `Material html/08_TDR_Optimizacion_CVaR.html`, commit `ef91dfe`. **Nada de esto está hecho: es la
> propuesta que el docente aprueba, cambia o recorta.**

## Contexto

El capítulo 8 minimiza la cola en vez de la varianza:

- muestra que minimizar la varianza no protege la cola;
- escribe el CVaR como la función de Rockafellar-Uryasev;
- la monta por escenarios como programa lineal en cvxpy y en `lpSolve`;
- compara las fronteras media-CVaR y media-varianza;
- termina contando cuántos escenarios deciden la cola.

Ya trae la columna exacta de la séptima convención en el bloque de la sección 3. Es el piloto de la explicación de
fórmulas: 16 fórmulas, dos `Derivacion` y cinco `Anatomia`. Pasa las 24 reglas con `--con-salidas` y sus bloques se
reproducen exactos. No tiene **ninguna cita** ni lista de referencias.

Lo que encontró la línea base es, otra vez, de **sentido**, en tres frentes:

- el resultado con que abre depende de una sola rueda que nadie había declarado;
- la ganancia de optimizar la cola es casi toda retorno;
- tres preguntas del cuestionario afirman equivalencias que solo valen con el retorno fijado.

| Medida (línea base, 2026-11-16) | Cifra |
|---|---|
| Afirmaciones inventariadas (tres inventarios, fusionadas por línea) | 315 (30 citadas, 51 criterio, 123 derivadas, 89 ejecutadas, 4 ilustrativas, 18 sin clasificar) |
| Contradichas por los datos, el código o el propio capítulo | **17** |
| Dudosas o sin poder juzgar sin leer la fuente | 101 en `revisar` (73 dudosas, 28 sin poder juzgar) |
| Fórmulas | 25 inventariadas, 14 sin derivación; 2 `Derivacion` y 5 `Anatomia` |
| Ejercicios con un defecto de contenido | **5 altos**, 10 medios, 10 bajos |
| Hilos con otros capítulos | 93: 65 se cumplen, 22 a medias, **5 no**, 1 a un capítulo que no existe |
| `Cita` · `Referencias` | 0 · 0 |
| Peso | **363 KB** de 420 |

El detalle está en el vault: etiqueta `linea-base-c08`, con la evidencia y los guiones en `Capítulos/Cap 08 - línea
base/`. Lo más grave lo **recalculó la sesión maestra** sobre `datos/bvc_diario.csv`, en `m_chk1.py` a `m_chk5.py`.

### 1. El resultado con que abre la sección 1 depende de una sola rueda, que el panel no declara

Al 99 %, minimizar la varianza deja una cola **187 millones peor** que la de la cartera declarada en la convención,
y **76** con retornos simples. El hallazgo está en `:3950`, `:4099`, `:4105`, `:4148` y `:5009`.

Sin la rueda del **31/03/2022** el signo se da vuelta: la mínima varianza queda **2 323 millones mejor** en la
convención y **1 709** en retornos simples. Esa rueda es la del Banco de Bogotá:

- pasa de 47 120 a 34 304 pesos, −31,74 % en logaritmos;
- venía de **ocho ruedas con el precio repetido**;
- no se recupera después;
- ese día el ICOLCAP sube.

Ninguna otra rueda pesa ni la cuarta parte (la siguiente mueve la brecha 503 millones).

No está en `datos/MANIFIESTO.md`, ni en `CLAUDE.md`, ni en ningún capítulo. La forma —un salto permanente después de
una semana sin negociación— es la de un **evento corporativo que el precio ajustado no recoge**. Eso es una hipótesis
que hay que contrastar con una fuente, no un hecho.

Sobre el fondo casi no se nota: la volatilidad de la declarada pasa de 25,02 a 25,00 % y el VaR histórico al 99 % no
cambia. Sí se nota sobre el emisor y sobre la mínima varianza del capítulo 7:

| Sin el 31/03/2022 | Con la rueda | Sin la rueda |
|---|---|---|
| Volatilidad del Banco de Bogotá | 33,15 % | 31,09 % |
| Peso del Banco de Bogotá en la mínima varianza | 38,13 % | 42,11 % |

Hay otras dos caídas parecidas, en Grupo Sura: el 7/6/2022 (−23,6 %) y el 21/7/2025 (−21,5 %). No se han mirado.

El **mecanismo** que da el capítulo es además el contrario de lo medido. Dice «mandan cuatro días de marzo de 2020 en
los que los cuatro emisores cayeron juntos» (`:4105`, y la opción correcta del R2, `:4152`). Lo medido:

- en esos cuatro días la mínima varianza pierde **menos** que la declarada (46,7 contra 51,4 pp);
- las ruedas con los cuatro emisores a la baja son 12 de 20 en una cola y 13 de 20 en la otra: no distinguen a las
  dos carteras.

Lo que las separa es el peso del Banco de Bogotá, el 38,13 % de la mínima varianza, en la rueda de marzo de 2022.

### 2. La ganancia de optimizar la cola es casi toda retorno, y además es de la convención

El capítulo dice que optimizar la cola gana **201 millones** frente a la mínima varianza, «pagando 0,07 pp de
volatilidad» (`:4404`, `:4433–4440`, el MCQ de `:4918`, el R8 de `:4939`). Pero las dos carteras no rinden lo mismo:
la mínima CVaR tiene w′μ = **6,78 %** y la mínima varianza **6,32 %**. Al mismo w′μ la mejora casi desaparece:

| | Al 97,5 % | Al 99 % |
|---|---|---|
| Mínima CVaR libre contra la mínima varianza (convención) | 201 | 1 724 |
| Medida con retornos simples (decidir con la convención) | 147 | 1 163 |
| Al mismo w′μ que la mínima varianza (convención) | **7** (inventario B: 23 en el punto más bajo de la frontera) | **364** (B: 712) |

La discrepancia de la última fila depende de dónde se fija el retorno, y la fase 2 la cierra con una línea impresa
por el bloque.

La frase «sin preguntarse cuánto rinde» (`:4404`) es falsa: el programa elige justamente la cartera que rinde más. Y
**1 724 y 1 197** (el R7, `:5109`) son de la convención sin decirlo. Medidos con retornos simples son 1 163 y 1 112.

### 3. «Bajo una normal, minimizar el CVaR es minimizar la varianza» es falso sin el retorno fijado

Lo dicen la opción correcta y la justificación de la pregunta 5 (`:5049–5051`), el R3 de la sección 5 (`:4870`) y la
pregunta 9 (`:5089`). Bajo una normal, CVaR = −w′μ + k·σₚ. Con las medias del panel:

- la mínima CVaR analítica es 20,84 · 37,68 · 15,96 · 25,51, a **0,45 pp** de la mínima varianza;
- la del R3 (cien mil escenarios) es 21,08 · 37,57 · 15,98 · 25,36, a 0,56 pp.

O sea que «esa distancia es error de simulación, no diferencia de criterio» (`:4871`) está al revés: el error de
simulación son unos 0,24 pp, y con los escenarios centrados la distancia baja a 0,15. Lo cierto es la equivalencia de
las **fronteras** a igual media, que es lo que dice el recuadro de la sección 4 (`:4629`).

Ese recuadro tiene su propio defecto. Dice «no son elípticos —curtosis de 25,77—», y una t de ν = 4,23 es elíptica con
esa curtosis. Lo que refuta la elipticidad es la asimetría. Y la pregunta 9 dice lo contrario que el recuadro: que las
cuatro acciones «se acercan lo bastante».

### 4. Lo que el capítulo dice del CVaR y de sus estimadores

- **Las dos definiciones del CVaR no coinciden.** `:4055` lo escribe como E[L | L ≥ VaR] y el glosario `:4051` como
  «el promedio de las pérdidas que superan el VaR». Es la media condicionada que el capítulo 5 enseña a no confundir
  con el ES (no es subaditiva; se rompe en sus dos bonos). Contradice la portada del propio 8 (`:3980–3984`).
- **La «primera excepción declarada a una convención del curso»** (`:4075`) no lo es: el 6 declaró antes la ν fija.
  CLAUDE.md (`:818`) y las diapositivas (`cap08_sesion1.md:46`) repiten el error.
- **Dos frases sobre el estimador son falsas.** Que `np.quantile` «es el que usa el resto del capítulo» (`:4221`): las
  secciones 3 a 5 usan el estadístico de orden. Y que con 1 916 escenarios «el intervalo se estrecha, pero el
  fenómeno es el mismo» (`:4319`): con 47,9 escenarios en la cola el mínimo es un punto.
- **Lo que se atribuye a Rockafellar y Uryasev.** Que «lo volvieron convexo» (`:4193`): el CVaR ya era convexo; lo
  que lograron fue escribirlo como un programa tratable. Que «lo único que pide es una lista de escenarios
  equiprobables» (`:4264`): también pide pérdida lineal en w. Que F «es el CVaR por construcción»: es una cota cuyo
  mínimo es el CVaR. Que la convexidad «garantiza que el mínimo existe» (`:4249`): lo garantiza la coercividad.

### 5. Ejercicios altos

| Ejercicio | Defecto |
|---|---|
| Pregunta 7 (`:5068–5073`) | Premisa y respuesta falsas. El 19/02/2025 pesa el **3,66 %** de la suma de cuadrados, no una dosmilésima. Solo una de las dos ruedas del par está en la cola: el 20/02 es la mejor rueda. En relativo, el par mueve la varianza **más** que el CVaR al 97,5 % (9,9–11,0 % contra 4,5–4,7 %). Lo mismo afirma `:4848` («mueve poco a la varianza y mucho a la cola»). |
| R2 de la sección 1 (`:4148`) | La opción correcta es el mecanismo del punto 1, que no se sostiene. |
| MCQ de la sección 4 (`:4741–4746`) | El distractor «subir α» es cierto según el laboratorio de la misma sección (201 → 1 724 → 3 976 millones), y la justificación afirma lo contrario. |
| R3 de la sección 5 (`:4864`) | El punto 3. Además, «cincuenta veces más lento»: medido son unas 700 veces (12,8 s con HiGHS). |
| R7 de la evaluación (`:5109`) | La nota modelo al comité da millones de la convención como dinero (36 652 contra 37 849). Compara contra la mínima varianza y no contra la cartera vigente, y cita 3 777 millones del 99 % en una nota al 97,5 %. |

### 6. Otras contradicciones e hilos

- **Pregunta 10 (`:5099`).** Los «23,26 pp entre años» son la distancia entre las dos carteras **dentro** de 2025.
  Entre años, la mínima CVaR se mueve hasta 53,70 pp.
- **La separación de 2025 (`:4826`, `:4839–4851`).** Se atribuye a «seis observaciones», y la contiene el par de
  febrero: sin él baja de 23,26 a 19,20 pp. La mínima varianza se mueve entre años 26,9 pp en promedio, así que
  tampoco es «otra razón» limpia.
- **El R4 de la sección 4 (`:4691–4693`).** «Prácticamente la misma cartera» solo vale al 97,5 %: al 99 % la frontera
  separa hasta 9,12 pp. Y «23 donde más se parecen» olvida el extremo, donde la brecha es 0.
- **«Basilea III lo exige» (`:4933`).** El FRTB es de los bancos con modelo interno; el fondo mide con el modelo
  estándar (CBF 1.1.2.91 a.).
- **Lo que no sale de ninguna fuente**: «la que usa medio mercado» (`:4787`, `:4819`), «un par de horas» (`:4949`) y
  «decenas de miles de escenarios en la práctica» (`:4524`).
- **El 12 y el 13 «traen esos activos»** de pago asimétrico (`:4644`, `:4954`). El 12 solo trae la call vendida y su
  cobertura, y el 13 no existe todavía.
- **«El comité los puso a ojo»** (`:3950`). El 1 y el 7 dicen que los pesos salen de tres criterios declarados.
- **Los «dos defectos declarados» (`:5115`)**: el capítulo solo mide el par. Quitar las 101 ruedas quietas mueve el
  CVaR de la declarada 782 millones al 97,5 %.
- **Fuera de muestra el capítulo no dice nada, y el taller 8 ya lo midió.** En cuatro particiones y a dos niveles la
  mínima CVaR **no gana nunca**: la declarada gana cuatro veces y la mínima varianza otras cuatro. Recalculado en
  `m_chk1.py`.
- **Notación.** R es la matriz de escenarios aquí, y el retorno objetivo y el retorno simple en el 7. n tiene cuatro
  sentidos. La mínima varianza se llama `wg`, `wv` y `wq`. En R el programa tiene 1 922 columnas, no 1 921. El texto
  dice que el paso «tercero» es el clave y es el cuarto (`:4356`). La portada escribe «w′μ rueda a rueda» donde es
  w′r.

## Decisiones que necesita el docente

| | Pregunta | Recomendación |
|---|---|---|
| **C8-A** | ¿Qué se hace con la rueda del 31/03/2022? | **Se declara y se mide, sin corregir el panel**, como el par de febrero. El bloque de la sección 1 imprime la brecha al 99 % con y sin esa rueda, el gancho y el R2 dicen de dónde sale, y el mecanismo de «marzo de 2020» sale. La lección se vuelve la del 4 y el 6: **al 99 % la cola de una cartera la decide una rueda**, y una que puede ser un defecto. Aparte, en la fase 1, se busca la causa en una fuente primaria —la información relevante del emisor o de la BVC—. Si es un evento corporativo, entra al `MANIFIESTO.md` y a `CLAUDE.md` como **tercer defecto conocido**, con lo que mueve en el 7. El barrido de los capítulos 1–7 y de las dos caídas de Grupo Sura va a una sesión aparte. |
| **C8-B** | ¿Cómo se lee la ganancia de optimizar la cola? | **Se descompone donde se lee**: el bloque de la sección 3 imprime la ganancia libre, la medida con retornos simples y la de igual w′μ. La prosa dice que casi toda es retorno y que, a igual retorno, la cola de las dos formulaciones casi coincide al 97,5 %. Eso es justo el hallazgo de la sección 4, que así gana un argumento. Las cifras de la convención que se citan como dinero (1 724, 1 197, 37 849, 36 652) llevan su columna exacta o la marca de convención. |
| **C8-C** | ¿La equivalencia con la normal? | **La de las fronteras a igual media**, dicha así en la pregunta 5, la 9, el R3 y el recuadro. El R3 conserva su defecto real —escenarios normales en lugar de históricos— y su impacto se corrige: 0,45 pp son el término de la media y 0,24 el error de simulación. El recuadro refuta la elipticidad con la asimetría, no con la curtosis. |
| **C8-D** | ¿Qué es el CVaR en este capítulo? | **Una sola definición, la de Rockafellar-Uryasev** (mín_ζ F), que es el ES exacto. La media condicionada E[L \| L ≥ VaR] se nombra como lo que no es, enlazando al capítulo 5. El glosario cambia. Se dice qué estimador usa cada sección (cuantil interpolado en la 1, estadístico de orden de la 3 en adelante), y 187/76 llevan al lado 188/86. |
| **C8-E** | ¿Qué fuentes se leen? | **Tanda 08**, por el circuito de siempre:<br>• **Ya en Zotero**: Rockafellar y Uryasev (2000) —la versión de trabajo de 1999 leída en el 7— para la función F, su convexidad y el programa lineal; Acerbi y Tasche (2002), leído en el 5, para la coherencia del ES exacto; el documento de consulta del FRTB (2013, p. 18) y MAR33 para el 97,5 %; CVXPY (Diamond y Boyd 2016).<br>• **Se intenta**: Rockafellar y Uryasev (2002), «Conditional value-at-risk for general loss distributions», que es el que trata escenarios discretos y el intervalo de mínimos. Solo una versión abierta del autor; si no la hay, lo discreto se deja como derivado y se escribe así. Y el manual de `lpSolve` en CRAN, que entra a Zotero.<br>• **Sin acceso**: Artzner y coautores (1999); se nombran sin atribuirles frases. |
| **C8-F** | ¿Lo que el taller 8 midió fuera de muestra? | **Entra al capítulo en una línea del bloque de la sección 5** —cuatro particiones, dos niveles, quién gana— y en una frase del cierre: es la respuesta empírica a «cuándo vale la pena», que la portada promete. Cuesta unos 2 KB. |
| **C8-G** | ¿Y el peso? | El capítulo pesa 363 KB: quedan **57**. Presupuesto de **15 KB** netos, para citas, referencias, las líneas nuevas de los bloques y la de fuera de muestra. No se escribe ninguna derivación nueva; la de la sección 2 se completa en sus pasos. |
| **C8-H** | ¿Lo que la línea base encontró fuera del 8? | **Una línea, aquí** (fase 5): «primera excepción» en `CLAUDE.md` y en `cap08_sesion1.md`. **Sesión aparte**: el taller 8, si alguna de sus preguntas cita el mecanismo de marzo de 2020 o los 201 millones como ganancia; y el barrido del tercer defecto (C8-A). |

## Fases

Mismo orden que en los siete anteriores: fuentes antes de la prosa, exactitud antes de la ampliación, y el capítulo
entero antes de la coherencia hacia afuera. Cada fase cierra con el verificador en verde, el peso medido y un commit.

### Fase 0 · Preparación
- Importar a Zotero `lpSolve` y, si hay versión abierta, Rockafellar y Uryasev (2002): tanda 08. Exportar
  `referencias.json` y poner `<Referencias />` al final de la evaluación.
- Reunir los pasajes ya verificados que el 8 puede reutilizar: Rockafellar y Uryasev (del 7), Acerbi y Tasche y el
  FRTB de 2013 (del 5), MAR33 (del 5 y el 6), CBF 1.1.2.91 a. (del 4).

### Fase 1 · Fuentes
- La tanda 08 (C8-E): un lector con contexto limpio copia el pasaje con página, la frase recibe su `<Cita>` y un
  verificador independiente la revisa **hasta «respalda»**.
- La causa de la rueda del 31/03/2022 (C8-A), en una fuente primaria.
- Las 30 citadas pasan a `verificada` o se reescriben, y las 101 en `revisar` se resuelven una por una.

### Fase 2 · Exactitud
Las 17 contradichas y los cinco ejercicios altos, sin ampliar nada. Una lista cerrada:
- **Portada:** «a ojo»; «w′μ rueda a rueda»; la ventana declarada (cuarta convención); el 97,5 % con su fuente.
- **Sección 1:** la rueda del 31/03/2022 (C8-A) en el bloque, el gancho, la prosa y el R2; la definición del CVaR
  (C8-D); «primera excepción»; «no hay diversificación que valga».
- **Sección 2:** Rockafellar y Uryasev (C8-E); la coercividad; el intervalo con 47,9; `np.quantile`; el ζ = 2,7215
  explicado por lo que es (el VaR de la mínima CVaR); el R1 y su empate.
- **Sección 3:** la ganancia (C8-B) en el bloque y la prosa; «sin preguntarse cuánto rinde»; «la mejor cartera del
  7»; el paso cuarto; 1 922 columnas; el R3 y su tipo de error; el MCQ de la dificultad.
- **Sección 4:** el recuadro de elípticas (C8-C); el R4 al 99 %; «23 donde más se parecen»; el MCQ de α;
  «medio mercado»; los activos del 12 y el 13.
- **Sección 5:** el par en la separación de 2025; «mueve poco a la varianza»; el R3 (C8-C) y las «cincuenta
  veces»; las ventanas que contienen el par; fuera de muestra (C8-F).
- **Evaluación:** las preguntas 1, 4, 5, 7, 8, 9 y 10; el R7 y el R8 con cifras exactas o marcadas y sin
  «Basilea III lo exige»; el recuadro de cierre («se pueden responder con lo que imprimen sus bloques»), con las
  cifras de las preguntas 4 y 5 impresas por un bloque.

### Fase 3 · Fórmulas y notación
- Las hipótesis que faltan, escritas donde la fórmula está: pérdida lineal en w; 0 < 1 − α < 1 para que F tenga
  mínimo; el intervalo de mínimos cuando (1 − α)S es entero; sin la cota u ≥ 0 el programa no es acotado.
- La notación contra el 5 y el 7: R, n, k y los nombres de la mínima varianza. Se declara en una línea lo que choca y
  no se renombra nada que obligue a tocar un laboratorio.

### Fase 4 · Portada, cierre y evaluación
- El cierre y la portada con las cifras corregidas.
- Volver a medir las reglas 13–17 y las pistas de forma: **cualquier enunciado que se toque se vuelve a medir**.

### Fase 5 · Coherencia hacia afuera (C8-H)
- `CLAUDE.md` y `cap08_sesion1.md`. Lo demás, a sesiones aparte.

### Fase 6 · Cierre
- `verificar.py --con-salidas` con las 24 reglas.
- Recorrido en el navegador: las cinco secciones, los dos laboratorios barridos (20 niveles y 54 ventanas), las
  gráficas con su pie al lado, la consola y 375 px.
- Cada pareja cita–pasaje vuelve al verificador hasta quedar en «respalda».
- Un agente con contexto limpio audita **todas las cifras nuevas del diff del commit** que no sean salidas `#>`.
- Otros dos deciden **nota por nota** el estado final de las 315 afirmaciones, incluidas las que escriba la mejora.
- `CLAUDE.md` con lo que el capítulo 8 deja dicho para los otros.

## Auditoría del propio plan (2026-11-16)
Antes de pedir la aprobación, la sesión maestra recalculó las cifras de este plan que venían de los inventarios.
Los guiones están en la carpeta de la línea base, con sus salidas:

| Guion | Qué recalcula |
|---|---|
| `m_chk1.py` | Las cifras de referencia a los dos niveles: los dos estimadores, la convención y los retornos simples; las cuatro particiones fuera de muestra; las colas; el par |
| `m_chk2.py` | La simulación normal del R3 y su óptimo analítico; los 0,07 pp |
| `m_chk3.py` | La rueda del 31/03/2022 y la influencia de cada rueda de la cola; el peso del par en la varianza |
| `m_chk4.py` | La ganancia a igual w′μ; el par en varianza contra cola |
| `m_chk5.py` | Lo que la rueda de 2022 mueve fuera del 8 |

Todo se sostiene, con dos diferencias de tamaño que no cambian el sentido:

- **La ganancia a igual w′μ**: 7 y 364 millones aquí, contra 23 y 712 en el inventario B, que la toma en el punto más
  bajo de su frontera.
- **El par**: mueve la varianza un 11,0 % y la volatilidad un 5,4 % quitando las dos ruedas, contra 9,9 y 5,1 en los
  inventarios.

La fase 2 imprime la cifra que use desde un bloque.

**No** se recalcularon, y vienen de un inventario:

- los 23,26 → 19,20 pp sin el par;
- los 53,70 pp entre años;
- los 782 millones de las 101 ruedas quietas;
- las 700 veces de HiGHS;
- la asimetría de −1,85 del Banco de Bogotá.

## Modelos y agentes
| Trabajo | Quién |
|---|---|
| Redacción, integración, cada punto de control | Sesión maestra (Opus) |
| Leer y verificar cada pareja afirmación–pasaje, en contexto limpio | Opus, esfuerzo alto (D07) |
| Barridos y recálculo de cifras | Sonnet |
| Recorrido en el navegador y medición de pistas | Sesión maestra |

## Peso
El capítulo pesa **363 KB** contra el tope de 420: quedan **57 KB**. El presupuesto es de **15 KB** netos (C8-G),
medido al cerrar cada fase.

## Verificación
- Verificador en verde con las 24 reglas, con el intérprete del entorno.
- Toda cifra nueva sale de un bloque ejecutado o de un recálculo archivado en el vault, y **toda cifra que la prosa
  afirme la imprime un bloque**.
- Toda cita en «respalda» por un verificador independiente; `verificada` solo para citas.
- Las 315 afirmaciones de la línea base en estado final, sin ninguna en `revisar`.
- Los R3 respondidos en pantalla en los dos lenguajes, el R5 en orden y el R6 emparejado.
- El cuestionario: 10/10 con la respuesta, y 3 o 4 de 10 marcando la más corta y la de dos puntos.
- 375 px sin fórmulas fuera.

## Registro de ejecución (2026-11-17)

Aprobado tal cual el 2026-11-16. Commits `2ed6d6f` (fases 0 a 5) y el de cierre (fase 6).

**C8-A, la rueda del 31/03/2022.** La causa se buscó en fuentes primarias y se confirmó:
- el 25 de marzo de 2022 el Banco de Bogotá ejecutó la escisión del 75 % de BAC Holding International a favor de sus
  accionistas;
- la suspensión en la BVC se pidió para los días del 22 al 29 de marzo;
- fuentes: dos avisos 6-K de Grupo Aval en EDGAR, que entraron a Zotero en la tanda 08b.

El cierre ajustado de Yahoo la registra como una caída de precio: −31,74 % en logaritmos y −27,20 % de precio, tras siete
ruedas quietas, no ocho. La misma búsqueda encontró otras dos caídas de Grupo Sura:
- **21/07/2025:** es la escisión recíproca con Grupo Argos, también sin ajustar. Está en la cola al 99 % de la declarada;
  lo que mueve no se ha medido.
- **7/6/2022:** es mercado, no un evento corporativo.

Las dos escisiones entraron a `datos/MANIFIESTO.md` (y a la plantilla de `datos/descargar.py`) y a `CLAUDE.md`. El bloque
de la sección 1 imprime la brecha al 99 % sin la rueda y con los mismos pesos: −2 572 millones en la convención y
−1 960 con retornos simples. Con la GMV reestimada sería −2 323 y −1 709; el plan citaba esta versión, y el bloque imprime
la de los mismos pesos porque aísla la rueda. El mecanismo de «marzo de 2020» sale: sumados, en esos cuatro días la
mínima varianza pierde menos (46,73 % contra 51,35 %).

**C8-B, la ganancia.** A igual w′μ que la mínima varianza, optimizar la cola gana **7 millones**, que es la cifra que
imprime el bloque. Los 23 del inventario B son la brecha en el punto de la mínima CVaR, como en el R4. El R7 recomienda no
rebalancear por dos razones:
- frente a la cartera vigente, la mejora viene con menos retorno: w′μ 6,78 % contra 7,69 %;
- fuera de la muestra, la mínima CVaR no gana en ninguna de las ocho particiones.

**C8-C, la normal.** El bloque de la sección 5 resuelve el mínimo de la normal sin simular, en forma cerrada sobre la
frontera de la normal: 20,85 · 37,68 · 15,96 · 25,51, a 0,45 pp de la mínima varianza. La auditoría de cierre tumbó el
argumento con que la mejora había reemplazado la curtosis: la asimetría de −0,512 **tampoco** descarta que el panel sea
elíptico. Con colas tan pesadas no se distingue de cero (prueba de signo, p = 0,66), y la del Banco de Bogotá, −1,845, es
casi entera la escisión de 2022. El recuadro dice ahora que no está demostrado ni descartado, y que al 97,5 % el panel se
comporta como si lo fuera.

**C8-D, el CVaR.** Se define como el promedio de los VaR de los niveles más exigentes (Acerbi y Tasche, ec. 3.3), y la
media condicionada se nombra como lo que no es. La auditoría encontró que la razón para no optimizar la convención del 5
era falsa. El capítulo decía que un conjunto que cambia de tamaño no se puede optimizar, y el promedio de las 48 peores
ruedas es el mismo programa lineal con divisor 48. La razón es que el exacto corresponde al nivel declarado y es coherente.

**C8-E, fuentes.** Hubo nueve rondas del verificador independiente y 20 citas quedaron en «respalda».
- Rockafellar y Uryasev 1999 y 2001, en sus versiones de trabajo: la de 2002 entró a Zotero.
- `lpSolve`, Acerbi y Tasche, MAR33, la CBF 1.1.2.91 a. y los dos 6-K.
- Afirmaciones que salen por no tener fuente: que la optimización CVaR «se usa en la práctica» con decenas de miles de
  escenarios (Rockafellar y Uryasev dicen que el CVaR «has not become a standard»), «la que usa medio mercado», «un par de
  horas», «Basilea III lo exige», «reformulación epigráfica» como nombre y «el recurso estándar».

**C8-F.** Las ocho particiones fuera de muestra están en el bloque de la sección 5.

**C8-G, peso.** De 363 KB a unos 384 KB, contra el presupuesto de 15 KB. Se pasó por las líneas nuevas de los bloques
(rueda de 2022, estadístico de orden, ganancia a igual w′μ, cola fijada, par en la varianza, 2025 sin el par, particiones,
normal sin simular), que hacen que toda cifra de la prosa la imprima un bloque. Quedan unos 36 KB hasta el tope.

**C8-H.**
- «Primera excepción» se corrigió en `CLAUDE.md` y en `cap08_sesion1.md`.
- El taller 8 no repite ninguna de las afirmaciones corregidas.
- Las **diapositivas del 8** repiten otras: el mecanismo de marzo de 2020, «no se puede optimizar un conjunto que cambia de
  tamaño» y la convención «porque es lo que el programa minimiza». Van a una revisión aparte.

**Desviaciones del plan.**
- 18 contradichas y no 17.
- 20 citas y no las previstas.
- El presupuesto de peso.
- La auditoría de cifras (188 entradas sobre el diff de `2ed6d6f`) dejó cinco defectos:
  - 31,74 % era en logaritmos;
  - eran siete ruedas, no ocho;
  - las pérdidas de la rueda eran de la convención;
  - la asimetría no prueba nada;
  - 3 777 contra 201 mezclaba niveles.
- Las dos de estados dejaron 30 frases por reescribir, y se reescribieron: las 315 afirmaciones de la línea base quedan en estado final (299 resueltas, 16 eliminadas), y las 16 citadas se enlazan a la nota de cita que las cubre (el registro `08.yaml` pasa a 36 filas).
- Las simulaciones del R3 de la sección 5 siguen sin imprimirse en ningún bloque, porque dependen de la semilla, y el
  recuadro de cierre lo dice.

**Corrección posterior (2026-12-02).** «La ganancia es casi toda retorno» era impreciso. A igual w′μ son 7 millones y
el resto solo se consigue cambiando de w′μ, pero el efecto directo de la media son unos 15; los otros cerca de 180 son la
forma de la cola de la cartera de mayor w′μ. Se corrigieron la prosa de la sección 3, el R7, el acta y los comentarios de
los dos bloques, que imprimen ahora los 15. Lo encontró la auditoría de la alineación del taller 8 (`f78de39`).
