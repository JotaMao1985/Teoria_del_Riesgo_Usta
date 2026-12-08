# Plan de mejora del contenido del capítulo 12 — borrador para aprobar

> Escrito el 2026-12-08 por la sesión maestra, sobre la línea base del vault (el mismo proceso que los capítulos 1
> a 11). Archivo: `Material html/12_TDR_Black_Scholes.html`, commit `3a4a21d` (el capítulo cambió por última vez en
> `b0f7593`, cuando la mejora del 11 corrigió tres frases que el 12 decía del 11). **Nada de esto está hecho: es la
> propuesta que el docente aprueba, cambia o recorta.**

## Contexto

El capítulo 12 le pone fórmula al árbol del 11 y la somete a juicio, sobre la misma call de K = 1 800 a seis meses
sobre los 240 000 millones en Ecopetrol:

- el paso al límite del árbol y la fórmula de Black-Scholes, con N(d₁) y N(d₂) leídos;
- los cuatro supuestos de la fórmula y lo que cuesta cada uno, con la σ por año;
- la volatilidad implícita, la sonrisa empírica y la raíz del tiempo;
- el Montecarlo con su error estándar y las antitéticas;
- las cinco griegas;
- la cobertura delta sobre quince ventanas reales contra el mundo del modelo.

Nunca tuvo una auditoría de contenido propia: lo que se le corrigió fue de forma (pistas tipográficas, el R6, el
`Comparador` que dejaba en blanco la sección 4) y cifras sueltas, y el 2026-09-28 recibió sus cinco derivaciones y
dos anatomías. **No tiene ninguna `Cita`, ninguna `FichaNorma` ni lista de referencias**, y nombra en los `cierre` de
sus derivaciones a Black y Scholes, Merton, Cox-Ross-Rubinstein, Latané y Rendleman, Boyle y Hammersley y Morton.
Pasa las 24 reglas.

Ningún resultado de fondo del capítulo se da vuelta: la fórmula es el límite del árbol, σ vale más que la precisión
del método, la cobertura real es peor que la del modelo. Lo que encontró la línea base se concentra en cinco frentes:

- **la cobertura**: el 3,56 es la más favorable de 27 maneras de cortar las ventanas, y la brecha la explica sobre
  todo que la σ de cada ventana no es la del panel, no «los saltos»;
- **la convergencia del árbol**: el pie de `cap12-conv`, la pregunta de la sección 1 y la primera del cuestionario
  dicen que el error cambia de signo con la paridad de n, y la gráfica no lo muestra;
- **el par defectuoso de febrero de 2025** está declarado en la sección 6 y en ninguna otra, y decide la «sorpresa
  del extremo corto» de la raíz del tiempo y la barra de 2025;
- **la deriva y lo que el 12 dice del 11**: cifras que el 11 ya no dice (270,2980, 1 520 millones) y «la deriva real»
  como un solo número;
- **ejercicios con dos respuestas o que se resuelven por descarte**, y cifras de la prosa que ningún bloque imprime
  (algunas no se reproducen).

| Medida (línea base, 2026-12-08) | Cifra |
|---|---|
| Afirmaciones inventariadas (tres inventarios, fusionadas por línea) | 376 (41 citadas, 27 criterio, 183 derivadas, 122 ejecutadas, 2 ilustrativas, 1 sin clasificar) |
| Contradichas por los datos, el código o el propio curso | **22** |
| Dudosas o sin poder juzgar sin leer la fuente | 124 en `revisar` (93 dudosas, 31 sin poder juzgar) |
| Fórmulas | 27 inventariadas: 24 dentro de cinco derivaciones, más dos anatomías; sin porqué ni lectura la razón de varianzas, y Γ, ν, Θ y ρ se enuncian sin derivar |
| Ejercicios con un defecto de contenido | **6 altos**, 12 medios, 11 bajos (de 29 revisados) |
| Gráficas | 8, las 8 con algún defecto anotado |
| Hilos con otros capítulos | 37: 17 se cumplen, 10 a medias, **9 no**, 1 por existir |
| `Cita` · `FichaNorma` · `Referencias` | 0 · 0 · 0 |
| Peso | **388 KB** de 420 |

El detalle está en el vault: etiqueta `linea-base-c12`, con la evidencia y los guiones en `Capítulos/Cap 12 - línea
base/`. Lo más grave lo **recalculó la sesión maestra**, en `m_chk1.py` a `m_chk4.py` (salidas en `m_chk*.out`).

### 1. La cobertura de la sección 6

Es el argumento central del capítulo —«la realidad es 3,56 veces peor que el mundo donde la fórmula es cierta»— y
tiene tres problemas:

- **Las quince ventanas disjuntas se pueden cortar de 27 maneras** (empezando en cualquiera de las 27 primeras
  ruedas), y el bloque usa la que empieza en la primera. Esa es **la más favorable de las 27**: la desviación va de
  **53,5594 a 77,8204** (mediana 62,9474) y la razón contra el modelo de **3,56 a 5,17**. La conclusión se refuerza;
  la cifra es la más baja posible y el capítulo no lo dice. Es la de las fases del capítulo 7 otra vez.
- **Lo que explica la brecha no es, sobre todo, que «el mercado da saltos y luego se queda quieto».** Si cada ventana
  se cubre con su propia σ realizada (mirando el futuro), la desviación cae de 53,5594 a **9,7326**, por debajo de la
  del modelo; el signo del P&L de cada ventana es el de σ_panel − σ_ventana en **15 de 15**, con correlación 0,882
  entre el P&L y σ²_panel − σ²_ventana. Es exactamente lo que dice el paso 4 de la propia derivación de la sección
  (½ΓS²[σ²δt − (δS/S)²]): el vendedor cubierto gana si la varianza realizada queda bajo la que cobró y pierde si queda
  arriba. Los saltos pesan —el par de febrero hace la peor ventana—, pero la mayor parte de la brecha es el riesgo de
  no saber σ, que es la tesis de la sección 2. La pregunta de la sección (`:5506`) da por correcta «los saltos» y deja
  como distractor «la volatilidad usada era la del panel y no la de cada ventana», que es la mejor explicación.
- **El mundo del modelo es una sola semilla sin su error estándar** (15,0451; con 40 semillas la razón va de 3,41 a
  3,63): la sexta convención no se cumple justo en la cifra que hace de vara.

Además:
- «Si la brecha fuera de discretización, esa columna habría caído **a la mitad**» de 63 a 126 rebalanceos: con
  1/√n cae a ×0,707, a la mitad cuadruplicando.
- La mejora de 3,7240 COP al duplicar los rebalanceos son unos 501 millones contra 195 de costo, y el capítulo pone
  las dos cifras en unidades distintas.
- **Tres cifras de la prosa no las imprime ningún bloque y no se reproducen**: los 47,67 de los 69,53 COP del 9 de
  marzo de 2020 (salen de −45 a −58 según la convención) y los 13,85 y 79,67 del par (salen 1,5 % más bajos).
- «El 9 de marzo, **la peor rueda del panel**»: es la peor de Ecopetrol; la del portafolio es el 16/3/2020.
- Sin el par, «ninguna de las quince dentro de ±1 desviación» deja de ser cierta (una cae dentro, cuatro dentro de
  ±2). El recuadro del par lo dice para la peor ventana y no para esta frase.

### 2. La convergencia del árbol

- **El pie de `cap12-conv` (`:4264`) es falso para lo que dibuja.** La gráfica pinta solo los n pares de 20 a 400; el
  error de esos n cruza el cero **una vez** (entre n = 66 y 68) y no hay dientes. El de los impares cruza en 361 y
  1 253. Entre 100 y 359 los dos quedan del mismo lado (positivos): la paridad solo alterna en bandas. Es lo que la
  mejora del 11 dejó escrito y anotado como pendiente aquí.
- La **pregunta de la sección 1** (`:4337`) parte de esa premisa («la gráfica muestra que el error cambia de signo
  según la paridad») y da por correcta «promediar varios n consecutivos, porque sus errores se cancelan»: promediar
  C(100) y C(101) da **213,2713**, más lejos que C(100) sola. El 11 ya lo imprime.
- La **pregunta 1 del cuestionario** (`:5538`) atribuye a la paridad el salto de C(100) = 213,1501 a C(200) =
  213,1874; los dos n son pares y los dos errores positivos.
- «Esa simetría es lo que hace que el árbol se recombine» (`:4234`): el 11 lo corrigió —basta con que u y d no
  cambien de paso a paso; d = 1/u centra el árbol en S₀—.
- «El error del árbol, **2 millones**» (`:4576` y la pregunta 4) es el del promedio de 991 a 1 000; un árbol suelto
  de 500 pasos se equivoca 11,6 millones y uno de 101, 44,1. Ningún bloque imprime los 2.

### 3. El par de febrero de 2025, fuera de la sección 6

El 11 dejó dicho que «una ventana corta se lee con el par y sin él». En el 12:

| Cifra | Con el par | Sin él (la rueda del 19 repite la del 18) |
|---|---|---|
| σ del panel | 38,6492 % | 37,2042 % (quitando las dos ruedas, 37,2235 %) |
| Call de la fórmula | 213,0648 | 205,9789 (−954 millones; −942 quitando las dos) |
| N(d₂) | 0,480206 | 0,483589 |
| σ de 2025 (`VOL_ANIO`) | 44,4586 % | 33,4959 % (según el inventario A) |
| VR(21), «la sorpresa del extremo corto» | 0,9258 | **1,0002** |
| VR(126) | 0,4170 | 0,4499 |
| σ de 250 ruedas de la implícita | 44,0444 % | 33,2533 % |

- La barra de 2025 de la gráfica de los supuestos pasa de estar sobre la línea del panel a estar debajo.
- **«La sorpresa está en el extremo corto»** (`:4721`) es el par: sin él, VR(21) es 1,0002.
- La implícita de la sección 3 invierte un precio calculado con la σ de 250 ruedas, que es la del par; la lección
  (la implícita hereda el error de modelo) no cambia. Con el par neutralizado la brecha es 0,0161 pp y no 0,0181.
- La sonrisa empírica casi no se mueve.

### 4. La raíz del tiempo, la sonrisa y lo que se le pide al dato

- «La raíz del tiempo **no se cumple**» y «sobrestima **de forma sistemática**» pasan de lo que la prueba sostiene.
  VR(126) es 0,4170 sobre 1 791 ventanas solapadas; cortadas en disjuntas, las 126 fases van de **0,14 a 1,02** y 125
  de 126 quedan bajo 1 (la dirección resiste); según el inventario A, el estadístico de Lo y MacKinlay no rechaza en
  ningún horizonte al 5 %. El R9 (`:4726`) pregunta con qué horizonte se defiende algo que ningún horizonte demuestra.
  La fórmula de VR no dice que la varianza del numerador es de ventanas solapadas.
- La sonrisa: el sobreprecio de 9 582 millones es casi todo de **nivel** (67,2 de 71,1 COP, según el inventario A), y
  la asimetría que la produce es la de las sumas a 126 ruedas (−0,6009), no la diaria (−0,6610) que cita el texto.
- «Cerca del dinero la lognormal y la realidad se parecen» (`:4476`): en K = 1 800 la call empírica vale 141,9 contra
  213,1.
- «Recentrada exactamente como manda el capítulo 11» (`:4641`): el 11 no recentra nada.
- «Las 189 ruedas en que Ecopetrol no cotiza» como evidencia del mercado: 101 son el defecto declarado del panel.

### 5. La deriva y lo que el 12 dice del 11

- El `cierre` de la primera derivación (`:4257`) dice que el 11 midió «la deriva real» de 9,0576 % y que meterla da
  **270,2980** (1 520 millones). El 11 de hoy dice 307,9965 y **6 598 millones**, con la deriva del precio, 16,5264 %,
  y llama a 9,0576 % la media de los logaritmos. Lo mismo en `:4417` y en un distractor de la pregunta 3.
- `MU` está definida en el JSX y no la usa nada.
- La pregunta 3 (`:5558`) tiene **dos distractores defendibles**: N(d₁) *es* una probabilidad de ejercicio bajo la
  medida que cuenta en acciones —lo dice el paso 4 de la derivación de la sección 2—, y «las dos, según el
  numerario» es casi la respuesta. La «probabilidad real de ejercicio» de otro distractor da 55,13 % con la deriva del
  precio, no 49,69 %.
- Las simulaciones (Montecarlo y mundo del modelo) usan la deriva neutral al riesgo, r − σ²/2 en logaritmos: bien.

### 6. Lo que el capítulo dice del mundo

- **Historia sin fuente leída**: «la ecuación que Black y Scholes escribieron en 1973: la sacaron así, cubriendo»;
  el Nobel de 1997 y la muerte de Black en 1995 (no están en Zotero); De Moivre 1733; la «clase» de Latané y
  Rendleman; el propósito de Cox, Ross y Rubinstein; Boyle y Hammersley-Morton con título y año. Todos los de Zotero
  están **sin acceso** salvo Merton, que el 11 leyó en su documento de trabajo del MIT (ya en el vault). El teorema de
  la call americana se dice sin la condición de tasas positivas (`:4167`).
- **Afirmaciones sobre el mercado sin fuente**: «nadie cotiza con σ», «todas las mesas del mundo», «la prima de
  volatilidad en emergentes», «los 252 días del mercado colombiano», la cota de Leland, y que haya o no opciones
  sobre Ecopetrol en Colombia.
- **La call vendida** (`:5102`) no trae lo que el 11 ya leyó del Decreto 2555 (art. 2.6.12.1.2, subnum. 3.5): vender
  una call sobre acciones del fondo es el caso dudoso.
- El rótulo «A&S 26.2.17» del código es el de la aproximación 7.1.26 (la cota de error, 7,5 × 10⁻⁸, sí se cumple).

### 7. Frases que otros capítulos contradicen

- «En los once capítulos anteriores, la pestaña de Python y la de R imprimen las mismas cifras» (`:4134`) y «una de
  las dos excepciones declaradas» (`:3605`): el 4 y el 5 tienen las suyas.
- «El único caso del curso en el que se puede comprobar si el método funciona» (`:4880`): el 4 compara su VaR normal
  con la simulación.
- «Cuatro parámetros se leen en una pantalla y no admiten discusión» (`:4385`, `:4576`): la propia portada discute la
  tasa (2 059 millones) y q es una decisión declarada.
- «El único supuesto medible en pesos» (`:4527`): el supuesto 2 también lo está.
- Gamma «coincide hasta la precisión de la máquina» (`:3753`): error relativo 3,5 × 10⁻⁶.
- «Mil veces» y «tres órdenes de magnitud» (`:5571`, `:4579`): 19 653 / 47 ≈ 418, 2,6 órdenes. «Una décima de
  centavo» (`:4959`) son 10⁻⁴ COP, una centésima.

### 8. Ejercicios y evaluación

- **Seis altos**: la pregunta de la sección 1 y la 1 del cuestionario (la paridad); la 3 (dos distractores
  defendibles); la de la sección 6 (el distractor de la σ de cada ventana es la mejor explicación); el R9 (la raíz del
  tiempo); y el **R3 `IA_MC`** (`:4951`), que marca como errónea la línea `precio = pago.mean()` —que su propia
  explicación declara correcta— y se resuelve por descarte, porque el enunciado declara bien todo lo demás.
- **Medios y bajos**, entre otros: el laboratorio de la vega (con K = 1 800, el valor por omisión, la `lectura` se
  contradice y llama «del dinero» a K = 1 800; no deja ver el máximo interior de la vega a plazos largos); gamma tiene
  su máximo en S = 1 556, no «cerca del ejercicio»; theta en /365 donde la sección 6 corre el reloj en 252 sin
  declararlo; el costo de 10 pb nunca se dice ilustrativo.

### 9. Fórmulas, notación y gráficas

- Las 24 fórmulas de las derivaciones dicen lo que hacen los bloques. Faltan: el porqué o la lectura de la razón de
  varianzas (y que su numerador es de ventanas solapadas); el paso algebraico del P&L por rueda (`:5367`), que el
  porqué enuncia y no escribe; las unidades de Θ (anual en la fórmula, por día de calendario en las cifras, 1/252 en
  la cobertura).
- Notación con doble sentido: r es la tasa y r_t el rendimiento; ρ es la rho y la correlación de las antitéticas; d
  es el factor de baja y d₁, d₂; 𝒩 la normal y N su acumulada; δ, Δ y Δt; B el saldo de caja aquí y el bono en el 11.
- Gráficas: `cap12-conv` (arriba); la de los supuestos (la barra de 2025); ninguna lleva `fuente`.

### 10. Hilos

- **No se cumplen** (9): las cifras del 11 sobre la deriva y su doble sentido; lo que hace recombinar el árbol; el pie
  de `cap12-conv` pendiente desde el 11; la σ del panel con el par; las σ por año sin el par; el régimen de derivados
  de las AFP que el 11 leyó; «el único caso del curso» contra el 4; la promesa de TR-CORE de una derivación de ocho
  pasos.
- **A medias** (10), entre ellas: la brecha de la tasa del 30/12/2025 (la portada da la call, 228,3498 y 2 059
  millones, pero no la put —−2 115— ni que la tasa es una extrapolación bajo el primer vértice ni la curva IBR, que el
  11 sí dice); y el taller 12, que avisa del par solo en su parte 4.1.

## Decisiones que necesita el docente

| | Decisión | Propuesta |
|---|---|---|
| **C12-A** | La cobertura | Ninguna cifra de la convención se toca. El bloque imprime, además, el rango de las 27 fases (3,56 a 5,17) y la desviación con la σ de cada ventana (9,7326), y la prosa dice que el 3,56 es el caso más favorable y que la mayor parte de la brecha es no saber σ —con el paso 4 de la derivación como mecanismo—, sin quitarles su parte a los saltos. La pregunta de la sección se reescribe para que tenga una sola respuesta. El mundo del modelo con su error estándar o el rango de varias semillas (sexta convención). «A la mitad» → ×0,707; la mejora y el costo en las mismas unidades |
| **C12-B** | La convergencia | La gráfica pinta los n pares y los impares, el pie dice lo que dibujan (un cruce en cada paridad, el mismo lado de 100 a 359) y la pregunta de la sección 1 y la 1 del cuestionario se reescriben sobre eso; la frase de la recombinación como en el 11; los «2 millones» con su árbol suelto al lado, impresos |
| **C12-C** | El par fuera de la sección 6 | Como el 11: una línea del bloque de la fórmula con σ y la call sin el par (−954 millones), la barra de 2025 con y sin el par, VR(21) sin el par y la frase del extremo corto reescrita, y una línea en la implícita. Ninguna cifra de la convención cambia |
| **C12-D** | La raíz del tiempo | Decir lo que la prueba sostiene: la dirección resiste las fases (125 de 126 bajo 1) y la magnitud no está fijada; nada de «no se cumple» ni «sistemática» sin la prueba. El bloque imprime el rango de las fases. El R9 se reescribe |
| **C12-E** | La deriva | El `cierre` de `:4257` y `:4417` con las cifras del 11 de hoy (307,9965, 6 598 millones, 16,5264 %) y cada deriva por su nombre; `MU` fuera; la pregunta 3 reescrita |
| **C12-F** | Fuentes | El comunicado del Nobel de 1997 (y su información científica, si hace falta) a Zotero, leído y citado para la historia de Black, Scholes y Merton; Merton (1973) con el documento de trabajo que el 11 ya leyó; Cox-Ross-Rubinstein, Latané y Rendleman, Boyle y Hammersley-Morton nombrados sin atribuirles frases si no se pueden leer; el Decreto 2555 en la call vendida con la lectura del 11; lo del mercado sin fuente, fuera o como criterio. Primera `<Referencias />` del capítulo |
| **C12-G** | Lo que ningún bloque imprime | Que lo impriman o que salga: los 47,67, 13,85 y 79,67 (con la cuenta que el bloque haga), los 2 millones, los cuatro términos de la ecuación de Black-Scholes, la vega con la σ de 250 ruedas (4,8934) y `MALLA_SONRISA` |
| **C12-H** | Los ejercicios | El R3 `IA_MC` reescrito para que la línea marcada sea la defectuosa (por ejemplo, un error estándar mal calculado) sin cambiarle el tipo; las preguntas de las secciones 1 y 6, la 1 y la 3 del cuestionario y el R9 (arriba); el laboratorio de la vega |
| **C12-I** | Peso | Presupuesto de **15 KB** netos (quedan 32), medido al cerrar cada fase. El 12 queda segundo en estrechez después del 7 |
| **C12-J** | Coherencia hacia afuera | `CLAUDE.md` (sus cifras del 12: el 3,56, la sorpresa del extremo corto, «ninguna de las quince»); lo que el 9 y el 11 dicen del 12; el taller 12 en una sesión aparte |

**Descargas que pide esta aprobación** (cada una a su carpeta del vault con su SHA-256):
- el comunicado de prensa del Nobel de economía de 1997 y, si hace falta, su información científica, desde el sitio
  de la Fundación Nobel;
- un intento, sin rodear ningún muro, de una versión abierta de Black y Scholes (1973) y de Cox, Ross y Rubinstein
  (1979). Lo que no se pueda leer se nombra sin atribuirle frases.

## Fases

Mismo orden que en los once anteriores: fuentes antes de la prosa, exactitud antes de la ampliación, y el capítulo
entero antes de la coherencia hacia afuera. Cada fase cierra con el verificador en verde y el peso medido.

### Fase 0 · Preparación
- Las descargas de arriba.
- Tanda 12 a Zotero, solo con lo que falte (el Nobel de 1997).
- Exportar `referencias.json` y poner `<Referencias />` al final de la evaluación.

### Fase 1 · Fuentes
- Un lector con contexto limpio copia cada pasaje con página; la frase recibe su `<Cita>`; un verificador
  independiente la revisa **hasta «respalda»**.
- Las 41 citadas pasan a `verificada` o se reescriben, y las 124 en `revisar` se resuelven una por una.

### Fase 2 · Exactitud
Las 22 contradichas y los altos y medios de los ejercicios, sin ampliar nada. Una lista cerrada:
- **Portada:** «once capítulos coinciden»; la brecha de la tasa con la put, la extrapolación y la curva IBR; el
  teorema de Merton con su condición.
- **Sección 1:** C12-B; C12-E; la recombinación.
- **Sección 2:** «cuatro parámetros en una pantalla»; «el único medible en pesos»; «cerca del dinero se parecen»; la
  barra de 2025 (C12-C); las 189 ruedas sin cotización.
- **Sección 3:** C12-D; la sonrisa (nivel e inclinación, la asimetría de 126 ruedas); «como manda el capítulo 11»;
  la implícita con el par (C12-C).
- **Sección 4:** «el único caso del curso»; el R3 (C12-H); «mil veces» y «una décima de centavo».
- **Sección 5:** gamma «cerca del ejercicio»; la base de días de theta; la precisión de la máquina; el laboratorio de
  la vega; la call vendida (C12-F).
- **Sección 6:** C12-A; «la peor rueda del panel»; las cifras que no se reproducen (C12-G); «ninguna de las quince».
- **Evaluación:** las preguntas 1, 3 y 4; «tres órdenes de magnitud».

### Fase 3 · Fórmulas y notación
- La razón de varianzas con su lectura; el paso algebraico del P&L por rueda; las unidades de Θ. La notación de
  arriba, sin doble sentido donde se pueda sin reescribir medio capítulo.

### Fase 4 · Gráficas, cierre y evaluación
- `cap12-conv` y la de los supuestos; `fuente` en las gráficas.
- Volver a medir las reglas 13–17 y las pistas de forma: **cualquier enunciado que se toque se vuelve a medir**.

### Fase 5 · Coherencia hacia afuera (C12-J)
- `CLAUDE.md`, el 9 y el 11. El taller 12, a una sesión aparte.

### Fase 6 · Cierre
- `verificar.py --con-salidas` con las 24 reglas.
- Recorrido en el navegador: las seis secciones, los laboratorios barridos (n de la convergencia, horizonte de la
  sonrisa, S y K de las griegas, rebalanceos), las gráficas con su pie al lado, el R3 en los dos lenguajes, el
  emparejamiento y el ordenamiento resueltos, la consola y 375 px.
- Cada pareja cita–pasaje vuelve al verificador hasta quedar en «respalda».
- Un agente con contexto limpio audita **todas las cifras nuevas del diff del commit** que no sean salidas `#>`.
- Otros dos deciden **nota por nota** el estado final de las 376 afirmaciones, incluidas las que escriba la mejora.
- `CLAUDE.md` con lo que el capítulo 12 deja dicho para los otros.

## Auditoría del propio plan (2026-12-08)
Antes de pedir la aprobación, la sesión maestra recalculó:
- `m_chk1.py`: σ, call, N(d₁) y N(d₂) con el par, sin las dos ruedas y con la rueda del 19 igual a la del 18; el signo
  del error del árbol para todo n de 20 a 1 300 por paridad; C(100), C(101), C(200), C(400), C(500), C(991) y
  C(1 000) y su error en millones; el promedio de 991 a 1 000.
- `m_chk2.py`: la razón de varianzas solapada con y sin el par en los seis horizontes del laboratorio, y por fases
  disjuntas.
- `m_chk3.py`: la desviación de la cobertura en las 27 fases, y con el par neutralizado.
- `m_chk4.py`: la cobertura con la σ de cada ventana, el signo del P&L contra σ_panel − σ_ventana y su correlación.
- El R3 `IA_MC` en los dos lenguajes (214,4536 y error estándar 3,4477 en Python; 214,5379 y 3,5765 en R).

Todo confirma a los inventarios. **No** se recalcularon, y vienen de un inventario:
- la σ de 2025 sin el par (33,4959 %) y la sonrisa sin el par;
- el estadístico de Lo y MacKinlay en cada horizonte;
- el nivel y la inclinación del sobreprecio de la sonrisa (67,2 de 71,1 COP) y la asimetría a 126 ruedas;
- la razón con 40 semillas (3,41 a 3,63), los 501 millones de la mejora de 63 a 126 y las cifras del 9 de marzo y
  del par que no se reproducen;
- el máximo de gamma en S = 1 556 y el error relativo de gamma.

## Modelos y agentes
| Trabajo | Quién |
|---|---|
| Redacción, integración, cada punto de control | Sesión maestra (Opus) |
| Leer y verificar cada pareja afirmación–pasaje, en contexto limpio | Opus, esfuerzo alto (D07) |
| Barridos y recálculo de cifras | Sonnet |
| Recorrido en el navegador y medición de pistas | Sesión maestra |

## Peso
El capítulo pesa **388 KB** contra el tope de 420: quedan **32 KB**. El presupuesto es de **15 KB** netos (C12-I),
medido al cerrar cada fase. El 8, el 9, el 10 y el 11 se pasaron del suyo (la isla de referencias y las líneas de
bloque que imprimen lo que la prosa dice); aquí C12-A, C12-C y C12-G son las tres partidas grandes, y si no caben, lo
primero que se recorta es prosa repetida, no lo que un bloque imprime.

## Verificación
- 24 reglas con `--con-salidas` en los doce capítulos.
- Recorrido en el navegador (arriba).
- Las citas, en «respalda»; las 376 afirmaciones, en estado final en el vault.
- La auditoría de cifras sobre el diff del commit, no sobre un parche anterior.
