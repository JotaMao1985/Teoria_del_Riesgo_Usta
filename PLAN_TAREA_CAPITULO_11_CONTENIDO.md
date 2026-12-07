# Plan de mejora del contenido del capítulo 11 — borrador para aprobar

> Escrito el 2026-12-07 por la sesión maestra, sobre la línea base del vault (el mismo proceso que los capítulos 1
> a 10). Archivo: `Material html/11_TDR_Derivados.html`, commit `f6c63b4` (el capítulo no cambia desde `7dfb86d`).
> **Nada de esto está hecho: es la propuesta que el docente aprueba, cambia o recorta.**

## Contexto

El capítulo 11 abre la unidad 3 y valora derivados sobre **una** posición del fondo, los 240 000 millones en
Ecopetrol:

- el forward por no arbitraje, sin probabilidades;
- la call y la put europeas, la paridad y las dos coberturas de la posición;
- la réplica de un período, la probabilidad neutral al riesgo y el error de usar la deriva del panel;
- el árbol de n pasos y su convergencia, que no es monótona;
- la put americana, su prima de ejercicio anticipado y su frontera.

Nunca tuvo una auditoría de contenido propia: lo que se le corrigió fue de forma (iconos, pistas tipográficas, la
negación) y cifras sueltas. Tiene **una** `Derivacion` y ninguna `Anatomia`, ninguna cita, y una sola `FichaNorma`
—«Futuro contra forward»— atribuida a «Cámara de Riesgo Central de Contraparte · Decreto 2555 de 2010» sin artículo
ni clave. Pasa las 24 reglas; el verificador avisa de 6 gráficas sin `fuente` y de una mención sin `<Cita>` (el
Decreto 2555).

Ningún resultado del capítulo se da vuelta: el forward no depende de la deriva, la paridad aguanta cualquier árbol,
la convergencia no es monótona y la put americana vale más que la europea. Lo que encontró la línea base se concentra
en cuatro frentes:

- **el par defectuoso de febrero de 2025 decide la comparación de ventanas**, y el capítulo se la atribuye a «lo que
  haya pasado en el último año»;
- **la «deriva real» del panel es la media de los logaritmos**, no la del precio, y con ella se construye la
  probabilidad real;
- **lo que el capítulo dice del mundo** —la Cámara, el régimen de las AFP, los teoremas— no tiene fuente, y el
  capítulo nunca dice si el fondo puede vender el forward que el comité discute;
- **ejercicios con dos respuestas** y cifras de la evaluación que ningún bloque imprime.

| Medida (línea base, 2026-12-07) | Cifra |
|---|---|
| Afirmaciones inventariadas (tres inventarios, fusionadas por línea) | 226 (21 citadas, 28 criterio, 87 derivadas, 82 ejecutadas, 6 ilustrativas, 2 sin clasificar) |
| Contradichas por los datos, el código o el propio capítulo | **13** |
| Dudosas o sin poder juzgar sin leer la fuente | 75 en `revisar` (63 dudosas, 12 sin poder juzgar) |
| Fórmulas | 12 `<Eq>`: 4 dentro de la única derivación y 8 sin porqué ni lectura |
| Ejercicios con un defecto de contenido | **6 altos**, 12 medios, 10 bajos (de 28 revisados) |
| Hilos con otros capítulos | 25: 12 se cumplen, 9 a medias, **3 no**, 1 por existir |
| `Cita` · `Referencias` | 0 · 0 |
| Peso | **351 KB** de 420 |

El detalle está en el vault: etiqueta `linea-base-c11`, con la evidencia y los guiones en `Capítulos/Cap 11 - línea
base/`. Lo más grave lo **recalculó la sesión maestra**, en `m_chk1.py` (salida en `m_chk1.out`).

### 1. El par de febrero de 2025 dentro de la σ

Las **cuatro** ventanas de la tabla `VENTANAS` (250, 500, 1 000 y 1 916 ruedas) contienen el par del 19–20 de febrero
de 2025, que en Ecopetrol son −20,28 % y +20,54 % en logaritmos. En la ventana de 250 ruedas pesa el 43,4 % de la
suma de cuadrados.

| Ruedas | σ con el par | σ sin las dos ruedas | put con el par | put sin el par |
|---|---|---|---|---|
| 250 | 44,0444 % | 33,2533 % | 197,7071 | 144,7981 |
| 500 | 36,3724 % | 30,0983 % | 160,1088 | 129,3035 |
| 1 000 | 37,6012 % | 34,7295 % | 166,1373 | 152,0457 |
| 1 916 | 38,6492 % | 37,2235 % | 171,2770 | 164,2846 |

- **Los 3 560 millones** de «cambiar de ventana» (`VENT_MILL`, la portada, la sección 5, la 6, el R8 y el R7 de la
  evaluación) **son del par**: sin él la ventana de 250 sale **2 624 millones más barata** que la del panel. Con el
  par neutralizado como en el capítulo 12 (la rueda del 19 repite el precio del 18) son −2 700, y los inventarios,
  con otra neutralización, −2 603: **el signo se invierte con cualquiera**.
- «La alternativa de 250 ruedas está contaminada por lo que haya pasado en el último año» (`:5043`) es falso: la
  contamina una cotización defectuosa declarada en `datos/MANIFIESTO.md`.
- Sobre el panel entero el par mueve la call y la put **942 millones** cada una (213,1513 → 206,1589 y 171,2770 →
  164,2846), el cruce de las coberturas de 2 020,49 a 2 013,25 y la frontera americana de 1 243,09 a 1 265,25. El
  forward no se mueve.

Es el 4, el 6, el 7, el 8 y el 12 otra vez: **con una ventana corta, una cotización mala decide la comparación**.

### 2. La «deriva real» y la probabilidad real

- El 9,0576 % del panel (`MU`, `:2988`; bloque `EJ_NEUTRAL`) es la **media de los logaritmos** por 252. El
  capítulo la llama «deriva real», «la acción sube un 9,0576 % anual» y «crecimiento», y construye con ella la
  probabilidad real como p = (e^{μΔt} − d)/(u − d), que hace E_P[S_T] = S₀e^{μT}: **la trata como la deriva del
  precio**. La del precio es μ_log + σ²/2 = **16,5264 %** (la media de los rendimientos simples, 16,4921 %).
- Con ella el error del R3 de la sección 4 no cuesta **1 520** millones sino **6 598**: la lección se sostiene y se
  refuerza; la cifra no.
- «Por eso el precio **siempre** sale de más» (`:4644`) es falso: la tabla del propio bloque da 136,3204 con μ =
  −20 % y 226,4291 con μ = 0, los dos por debajo de 259,0098. Sale de más solo si μ supera a r, y la condición está
  escrita en `:4655` y en la pregunta 5, no ahí.
- «Quien cotice así vende barato y compra caro» vale para la put; la call le sale cara (270,30 contra 259,01).
- «La prima de riesgo que Ecopetrol pagó durante ocho años» (`:4625`) es la diferencia de **un** semestre de un árbol
  de un paso, y la prima la recibe quien tiene la acción.

### 3. Lo que el capítulo dice del mundo

- **La ficha** (`:4269`): todo su texto —la cámara se interpone, exige garantías, liquida a diario; los forwards no
  pasan por ahí— queda atribuido a la Cámara y al Decreto 2555 a la vez, sin artículo, y nada de eso está leído. «Los
  forwards no pasan por ahí» es un universal sin fuente. Y su porqué está equivocado: el futuro y el forward valen lo
  mismo con **tasas deterministas**, no «porque el contrato se cumple»; la propia ficha lo dice cuatro líneas abajo.
- **El régimen de las AFP**: el comité de la portada, el R7 de la sección 1 y la cotización de la evaluación discuten
  vender un forward y comprar una put sobre la posición, y el capítulo **nunca** dice si el fondo puede hacerlo. El 7
  y el 10 ya leyeron el Decreto 2555 (2.6.12.1.2, subnumerales 3.5.1 y 3.5.2 e): derivados de cobertura frente a
  derivados de inversión, y ninguna posición neta vendedora en los de inversión.
- **Los teoremas sin nombre**: la call americana sin dividendo que «no se ejerce nunca antes» (Merton, 1973) vale con
  r ≥ 0 (con r = −2 % la prima es de 0,83 a 2,04); la calibración u = e^{σ√Δt} es de Cox, Ross y Rubinstein (1979);
  la igualdad futuro–forward con tasas deterministas; el costo de acarreo. Black y Scholes, Cox-Ross-Rubinstein y Hull
  están en Zotero **sin acceso**; Merton tiene un documento de trabajo abierto en el MIT.
- **Dos afirmaciones sobre Ecopetrol y el mercado colombiano** que el panel no trae: que es «una emisora que ha
  repartido dividendos altos» (`:5025`, que además choca con «estimar q sería inventarlo») y la estructura del mercado
  de opciones de un distractor (`:5185`).

### 4. La tasa del 30/12/2025, a medias

La portada sí declara la brecha que CLAUDE.md dejó dicha, con las cifras bien (10,9150 % efectivo, forward de
1 843,3151 a 1 876,7346, 4 501 millones), pero:

- «10,92 % efectivo, **3,59 pp** más que esta en continua» mezcla convenciones en el párrafo que declara no
  mezclarlas: leída tal cual son 4,15 pp; los 3,59 son 10,3594 % contra 6,7659 %, las dos en continua;
- da solo el forward, y el instrumento de las secciones 2 a 6 es la call (+2 058 millones; la put, −2 115);
- calla que es una extrapolación bajo el primer vértice y que los derivados en pesos se descuentan con la curva IBR.

### 5. Ejercicios y evaluación

- **Seis altos**:
  - el **R2 de la sección 4** (`:4658`) tiene dos distractores verdaderos: «la probabilidad en un mundo sin prima de
    riesgo» es la definición de la neutral, y «la que hace que el valor esperado descontado coincida con el precio de
    hoy» es su propiedad;
  - el **R4** (`Comparador`, `:4975`) tiene uno: «por construcción no puede valer menos» es cierto;
  - el **R6** (`:4427`): `[3, 0, 1, 2]` es un corrimiento que acierta 4 de 4 corriendo las parejas, y tres parejas
    se delatan por palabras o cifras (la regla 17 no lo ve porque ninguna queda en su fila);
  - los **dos R3** (`IA_DERIVA`, `IA_PARIDAD`) son correctos en los dos lenguajes, pero se resuelven sin entender:
    `mu` solo aparece en la línea marcada, y el título del otro dice «la paridad fuera de su terreno»;
  - el **R8** (`:5020`) defiende la ventana larga con el argumento que decide el par.
- **Cifras que ningún bloque imprime**, en la evaluación cuyo gancho dice que «todo salió de un bloque»: la frontera
  1 243,0910 (pregunta 9), el cruce 2 020,4854 y su 13,38 % (pregunta 10), el piso 1 622,8297 y la prima a plazo
  177,1703 (el pie de `cap11-pagos`), la amplitud 0,0653 del promedio (pregunta 7, y la sexta convención), y el 6,2770
  escrito a mano en el JSX. La frontera, además, es la **de hoy**: con tres meses por delante sube a 1 338.
- **Medios**: la pregunta 1 dice que la utilidad del arbitraje «se cobra hoy» y son 5 834 millones **en T** (5 640
  hoy; lo mismo en `:3204` y `:4210`); «promediar dos n consecutivos» (`:4776`) **empeora** el caso del capítulo
  (213,2713, error 0,2065, contra 0,0853 de n = 100 solo); el R5 tiene dos pares de pasos intercambiables y su pista
  siempre visible; la pregunta 10 reduce la decisión a una probabilidad; el R7 del comité no dice si el fondo puede
  vender el forward; el laboratorio del forward saca la línea del cuadro con plazos de 21 a 24 meses y no deja poner
  q = 6,77 %; «quince preguntas y ejercicios» son 25 componentes.

### 6. Fórmulas, notación y gráficas

- **La fórmula de p lleva q y la réplica no** (`:4518` contra `:4611`): «sustituya Δ y B y reagrupe» no da la p con
  (r − q). Con q = 10 % la réplica escrita da 259,0098 y la fórmula 211,2404. La Δ con dividendo lleva e^{−qΔt}.
- Piden porqué: la paridad (pide q = 0 y no lo dice), la réplica (las dos ecuaciones no se escriben), el reagrupe que
  da p —**el paso central de la sección 4**—, y la calibración de u y d. Piden lectura: el árbol de n pasos y el
  retroceso americano (que es el de la put; la call no se dice).
- p es a la vez la neutral y la real (la real no tiene símbolo); Q es la medida, q el dividendo y P la put; F es en
  un sitio el forward a Δt y en el resto a T; Δ es la delta y el Δt.
- `cap11-amer`: el pie dice que la europea vale menos que ejercer por debajo de 1 243,09, y cruza su valor intrínseco
  en **1 431,6**. `cap11-conv`: los «picos» son los n donde el error cruza el cero, no K sobre un nodo.
  `cap11-arbol1`: dos anotaciones se pisan. `cap11-neutral`: no marca el cruce en μ = r. 6 gráficas sin `fuente`.

### 7. Hilos

- **No se cumplen**: el régimen de derivados de las AFP que el 7 y el 10 dejaron leído; la ventana de 250 ruedas
  contra lo que CLAUDE.md y el 12 dejaron dicho del par.
- **A medias**: la amplitud del árbol (el 4 dice que el 11 la reporta, y no la imprime; el 12, `:4261` y `:4282`, dice
  que no la midió); la brecha de la tasa (arriba); «tres convenciones» en la portada contra «dos supuestos» en el R8;
  el taller 11, alineado en cifras pero sin la brecha de la tasa ni el par; el 12 dice «décima» (`:4343`) donde son
  centésimas.

## Decisiones que necesita el docente

| | Decisión | Propuesta |
|---|---|---|
| **C11-A** | El par en σ | Ninguna cifra de la convención se toca (el panel no se limpia). El bloque de opciones imprime la tabla de ventanas con y sin el par, la prosa dice que la comparación de ventanas la decide el par y que el signo se invierte, y el R8 y el R7 de la evaluación se reescriben sobre eso. Una línea con lo que el par mueve sobre el panel entero (942 millones) |
| **C11-B** | La deriva | **Pasar `MU` a la deriva del precio**, μ_log + σ²/2 = 16,5264 %, porque así la usa la p real; el error del R3 pasa de 1 520 a 6 598 millones y se regeneran las salidas de `EJ_NEUTRAL`, `MU_BARRIDO` y sus menciones. La alternativa barata es dejar 9,0576 % llamándolo «media de los logaritmos» e imprimir los 6 598 al lado |
| **C11-C** | La tasa del 30/12/2025 | Unificar la convención de la frase de la portada, añadir la call y la put (impresas por un bloque) y una línea sobre la extrapolación y la curva IBR. Ninguna cifra del capítulo cambia: la convención D-D se queda |
| **C11-D** | La ficha y el régimen de las AFP | Partir la ficha: lo que hace una cámara de contrapartida central, citado a la fuente que se lea (el reglamento de la Cámara o el libro de cámaras del Decreto 2555); lo de las AFP, citado al título 12 (cobertura frente a inversión), con una línea en el R7 y en la cotización final. El porqué de la igualdad futuro–forward se corrige a tasas deterministas |
| **C11-E** | Los teoremas | Merton (1973) leído en su documento de trabajo del MIT y citado con página para la call americana (con r ≥ 0 dicho); Black y Scholes, Cox-Ross-Rubinstein y Hull nombrados sin atribuirles frases, como Christoffersen en el 6; lo de Ecopetrol que el panel no trae, fuera o citado |
| **C11-F** | Lo que ningún bloque imprime | Que lo impriman: la frontera (con la de tres meses al lado), el cruce y el piso, la prima a plazo, la amplitud de 991 a 1 000 (sexta convención) y el 6,2770 |
| **C11-G** | Las tres capas | Derivaciones de la paridad, la réplica, el reagrupe que da p (con la Δ con dividendo) y la calibración de u y d; `Anatomia` del árbol de n pasos y del retroceso americano |
| **C11-H** | Los dos R3 | Reescribirlos para que no se resuelvan por el nombre de una variable ni por el título, sin cambiarles el tipo si no hace falta (el del 10 se cambió de tipo; aquí los dos tipos son defendibles) |
| **C11-I** | Peso | Presupuesto de **20 KB** netos (quedan 69), medido al cerrar cada fase |
| **C11-J** | Coherencia hacia afuera | `CLAUDE.md`; la «décima» del 12; lo que el 4 dice de la amplitud del 11; el taller 11 en una sesión aparte |

**Descargas que pide esta aprobación** (cada una a su carpeta del vault con su SHA-256):
- el documento de trabajo de Merton (1973) desde el repositorio del MIT (DSpace);
- el reglamento de funcionamiento de la Cámara de Riesgo Central de Contraparte de Colombia desde su sitio;
- el Decreto 2555 en su texto vigente, para el libro de las cámaras y el título 12 (la copia del vault solo trae el
  título 12).

## Fases

Mismo orden que en los diez anteriores: fuentes antes de la prosa, exactitud antes de la ampliación, y el capítulo
entero antes de la coherencia hacia afuera. Cada fase cierra con el verificador en verde, el peso medido y un commit.

### Fase 0 · Preparación
- Las descargas de arriba.
- Tanda 11 a Zotero, solo con lo que falte: el reglamento de la Cámara, si se usa.
- Exportar `referencias.json` y poner `<Referencias />` al final de la evaluación.

### Fase 1 · Fuentes
- Un lector con contexto limpio copia cada pasaje con página; la frase recibe su `<Cita>`; un verificador
  independiente la revisa **hasta «respalda»**.
- Las 21 citadas pasan a `verificada` o se reescriben, y las 75 en `revisar` se resuelven una por una.
- La ficha recibe su `k` y su `loc`, con la fecha en que se contrastó el texto vigente (C11-D).

### Fase 2 · Exactitud
Las 13 contradichas, los altos y medios de los ejercicios, sin ampliar nada. Una lista cerrada:
- **Portada:** C11-C; «tres convenciones» contra el R8; «no depende de lo que nadie crea» (sí depende de σ).
- **Sección 1:** «no hay volatilidad en este bloque» (sí la calcula e imprime); «el único supuesto»; «se cobra sin
  esperar a T»; el laboratorio (eje y paso de q); la ficha (C11-D); el R7.
- **Sección 2:** «exactamente» y los 23 861 contra 23 068; el seguro «con deducible» de una put en el dinero; «la
  única herramienta que no dependía de nada»; «cualquier par de precios»; la venta de la call como «cobertura»; el R6.
- **Sección 3:** «y de nada más»; «B pesos prestados» con B negativo; la pista del R1 (once centavos, no once pesos).
- **Sección 4:** C11-B; «siempre sale de más»; «vende barato y compra caro»; la prima «de ocho años»; los dos
  analistas que se arbitran entre sí; la p con q (C11-G); el R2; el R3 (C11-H).
- **Sección 5:** «promediar dos n consecutivos»; «un 1 seguido de 150 ceros»; «el doble de trabajo»; «sin
  ambigüedad»; el pie de `cap11-conv`; el R5.
- **Sección 6:** C11-A; el pie de `cap11-amer`; «el caso más común de todos»; los dividendos de Ecopetrol; la call
  americana con r ≥ 0; el R4; el R3 (C11-H); el R8.
- **Evaluación:** las preguntas 1, 7, 9 y 10; el gancho y el recuadro «todo salió de un bloque» con C11-F; el R7.

### Fase 3 · Fórmulas y notación
- C11-G. La p real con su símbolo; la medida Q nombrada; F, Δ y el Δt sin doble sentido.

### Fase 4 · Gráficas, cierre y evaluación
- Las cuatro gráficas de arriba, y `fuente` en las seis que el verificador señala.
- Volver a medir las reglas 13–17 y las pistas de forma: **cualquier enunciado que se toque se vuelve a medir**.

### Fase 5 · Coherencia hacia afuera (C11-J)
- `CLAUDE.md`, el 12 y el 4. El taller 11, a una sesión aparte.

### Fase 6 · Cierre
- `verificar.py --con-salidas` con las 24 reglas.
- Recorrido en el navegador: las seis secciones, los dos laboratorios barridos (q y plazo del forward; n y K de la
  convergencia), las gráficas con su pie al lado, los dos R3 en los dos lenguajes, el emparejamiento y el
  ordenamiento resueltos, la consola y 375 px.
- Cada pareja cita–pasaje vuelve al verificador hasta quedar en «respalda».
- Un agente con contexto limpio audita **todas las cifras nuevas del diff del commit** que no sean salidas `#>`.
- Otros dos deciden **nota por nota** el estado final de las 226 afirmaciones, incluidas las que escriba la mejora.
- `CLAUDE.md` con lo que el capítulo 11 deja dicho para los otros.

## Auditoría del propio plan (2026-12-07)
Antes de pedir la aprobación, la sesión maestra recalculó en `m_chk1.py`:
- las cuatro σ con y sin el par, las puts y calls de 500 pasos y los 3 560 contra −2 624 millones (y −2 700 con la
  neutralización del capítulo 12);
- la media de los logaritmos contra la del precio, y el precio con p real con cada una (1 520, 6 574 y 6 598);
- C(100), C(101) y su promedio, y la amplitud de 991 a 1 000;
- la réplica con q = 10 % contra la fórmula de p con q.

Todo confirma a los inventarios. **No** se recalcularon, y vienen de un inventario:
- la frontera de tres meses (1 338) y el cruce de la europea con su valor intrínseco (1 431,6);
- la call con la tasa del 30/12/2025 (+2 058 millones) y la put (−2 115);
- la prima de la call americana con r = −2 %;
- los 5 640 millones de hoy de la pregunta 1.

## Modelos y agentes
| Trabajo | Quién |
|---|---|
| Redacción, integración, cada punto de control | Sesión maestra (Opus) |
| Leer y verificar cada pareja afirmación–pasaje, en contexto limpio | Opus, esfuerzo alto (D07) |
| Barridos y recálculo de cifras | Sonnet |
| Recorrido en el navegador y medición de pistas | Sesión maestra |

## Peso
El capítulo pesa **351 KB** contra el tope de 420: quedan **69 KB**. El presupuesto es de **20 KB** netos (C11-I),
medido al cerrar cada fase. Los capítulos 8, 9 y 10 se pasaron del suyo (la isla de referencias y las líneas de
bloque que imprimen lo que la prosa dice); el 11 tiene más margen, y C11-F y C11-G son las dos partidas grandes.

## Verificación
- 24 reglas con `--con-salidas` en los doce capítulos.
- Recorrido en el navegador (arriba).
- Las citas, en «respalda»; las 226 afirmaciones, en estado final en el vault.
- La auditoría de cifras sobre el diff del commit, no sobre un parche anterior.
