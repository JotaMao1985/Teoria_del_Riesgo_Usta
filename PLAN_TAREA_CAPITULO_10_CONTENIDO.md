# Plan de mejora del contenido del capítulo 10 — borrador para aprobar

> Escrito el 2026-12-03 por la sesión maestra, sobre la línea base del vault (el mismo proceso que los capítulos 1
> a 9). Archivo: `Material html/10_TDR_Duracion_y_QuantLib.html`, commit `d265dd7` (el capítulo no cambia desde
> `543b829`). **Nada de esto está hecho: es la propuesta que el docente aprueba, cambia o recorta.**

## Contexto

El capítulo 10 le pone números al riesgo de tasa del tramo de TES:

- duraciones, convexidad y la aproximación de segundo orden;
- el DV01 del tramo y una cobertura con bonos a la par, juzgada contra 275 meses de la curva;
- la valoración con QuantLib en las dos pestañas, con la novena convención (NL/365, T+0) medida contra las 6 199
  operaciones del SEN de diciembre de 2025;
- las trampas de los valores por omisión de RQuantLib y QuantLib;
- una sección de lectura autónoma sobre liquidez de financiación, con cuatro fichas normativas.

Ya pasó por una auditoría (2026-11-03) que corrigió sus 4 altos y 11 medios; **los menores no se tocaron**. Tiene
tres `Derivacion` y dos `Anatomia` (CLAUDE.md dice que no las tiene: está desactualizado) y pasa las 24 reglas con
`--con-salidas`. No tiene **ninguna cita**: sus cuatro `FichaNorma` no llevan clave de Zotero, y el verificador
avisa de 37 menciones de entidades o normas sin `<Cita>` y de 5 gráficas sin `fuente`.

Ningún resultado del capítulo se da vuelta. Lo que encontró la línea base se concentra en cuatro frentes:

- **lo que el capítulo dice que hacen QuantLib, RQuantLib y las normas**, sin una sola cita, y tres frases que sus
  propios bloques desmienten;
- **el DV01 con dos significados** y otras tres lecturas de cifras que no dicen lo que el texto dice;
- **la sección 6**, cuyas fichas de Basilea nunca se leyeron y cuyo R6 conserva una pareja que la auditoría ya
  había dicho que no está en la norma;
- **los menores de la auditoría**, que siguen casi todos vigentes.

| Medida (línea base, 2026-12-03) | Cifra |
|---|---|
| Afirmaciones inventariadas (tres inventarios, fusionadas por línea) | 331 (96 citadas, 39 criterio, 79 derivadas, 110 ejecutadas, 7 ilustrativas) |
| Contradichas por los datos, el código o el propio capítulo | **6** |
| Dudosas o sin poder juzgar sin leer la fuente | 68 en `revisar` (31 dudosas, 37 sin poder juzgar) |
| Fórmulas | 17 inventariadas: 13 escritas y 4 que el capítulo usa sin escribir; el DV01 sin explicación |
| Ejercicios con un defecto de contenido | 0 altos, **6 medios**, 12 bajos (de 27 revisados) |
| Hilos con otros capítulos | 57: 44 se cumplen, 11 a medias, **1 no** (los menores de la auditoría), 1 por existir |
| Menores de `AUDITORIA_CAP10.md` | vigentes casi todos; resueltos 5 (la Resolución 3609, `CONFIG.temas`, la pregunta 4, «la circular que la creó» y «contesta en un minuto» repetido) |
| `Cita` · `Referencias` | 0 · 0 |
| Peso | **384 KB** de 420 |

El detalle está en el vault: etiqueta `linea-base-c10`, con la evidencia y los guiones en `Capítulos/Cap 10 - línea
base/`. Lo más grave lo **recalculó la sesión maestra**, en `m_chk1.py`.

### 1. Lo que el capítulo dice del software y de las normas

El 10 es el capítulo del curso que más afirma sobre herramientas y reglas de otros, y ninguna afirmación lleva cita.
Tres frases las desmiente el propio capítulo:

- **«QuantLib no tiene una función “precio del bono”»** (`:5031`). Los bloques llaman
  `ql.BondFunctions.cleanPrice` (`:4029`) y `bono.cleanPrice()` (`:3738`). Lo que QuantLib no tiene es un valor por
  omisión sensato: la frase quiere decir eso.
- **La solución del R8** (`:5342–5345`) dice que el calendario «hay que construir» y, dos líneas después, que
  QuantLib trae las convenciones «resueltas». La sección 4 y el bloque arman el calendario de Colombia a mano.
- **«La confirmación del SEN dice que el fondo pagó 3 680 650 000 pesos»** (`:5195`). La cifra es exacta, pero el
  archivo es anónimo y el fondo es de estudio: es la operación de un participante del SEN.

Y hay cosas que nadie leyó:

- **«No protesta»** (`:5023`): QuantLib-Python lanza `TypeError` si falta la base de conteo.
- **Los «dieciocho festivos»** (`:5125`) son 17 fechas en 6 de los 34 años del calendario (dos caen el mismo lunes).
  Y en el vault hay una fuente candidata sin importar, **la Ley 2578 de 2026**, que crea un festivo el 9 de julio y
  manda trasladarlo con la Ley 51. El bloque no lo incluye. No toca diciembre de 2025 ni la novena convención, pero
  sí la fila «pagos al día hábil»: con el festivo (supuesto: desde 2026, trasladado al lunes) baja de 29,7 % a
  **26,1 %** (inventario B, sin recalcular por la sesión maestra).
- **Las tres convenciones de la Resolución 1002 «dicen lo mismo que decía la de 2022»** (`:5323`): la nota del vault
  dice que el artículo 5 de la 3609 no se pudo confirmar. Y «hoy la 1002» no lleva la fecha en que se contrastó.
- **Ninguna versión declarada**: el capítulo enseña que el valor por omisión decide la cifra (+2 266 millones) y no
  dice con qué QuantLib (1.43) ni con qué RQuantLib (0.4.28) salió. El capítulo 2 pide declararla. CRAN ya trae
  RQuantLib 0.4.29, y la cadena `"Actual365NoLeap"` aparece en su ayuda como «hard deprecated».
- **La historia**: Macaulay (1938) y Redington (1952) están en Zotero solo como metadatos. La frase de la
  inmunización (`:4506`) dice que es «la cobertura de la sección 3 vista desde el balance». Redington iguala
  duraciones y valores de activo y pasivo; las dos coinciden solo si los valores son iguales.

### 2. El DV01 con dos significados, y tres lecturas de cifras

`m_chk1.py`:

| Qué | El capítulo | Lo que da |
|---|---|---|
| Nominal a vender con el DV01 de la TIR en las dos patas | — | **325 499** millones |
| Con el de la curva en las dos (lo que hace el bloque) | 326 781 | 326 781 |
| Mezclando las dos (lo que sugiere la fórmula escrita) | — | 328 071 |
| TIR del bono de diez años como «promedio de las tasas cero con los pesos de sus pagos» (`:4854`) | 13,0065 % | 12,7393 % con esos pesos; 13,0082 % con pesos t·w |
| Abril de 2003, pie de `cap10-cobertura` (`:4924`): «la venta fabricó una ganancia de 11 528» | 11 528 | la venta sola, **13 286**; 11 528 es el resultado cubierto |

- **El DV01** se define en `:4834` como D_mod · V / 10 000 —el de la TIR, 176,91— y la derivación del nominal en
  `:4892` usa el de la curva, 176,21. Las dos cifras están bien; la fórmula que se escribe no es la que se usa.
  Ningún `Eq` explica el DV01 (sin `Anatomia`, sin unidades), y sus unidades cambian entre el texto («pesos
  nominales») y el bloque («millones nominales», con Δp por cada 100).
- **La TIR como promedio de las spot**: con los pesos de la sección 1 queda 27 pb corta. El capítulo 9 lo dice con
  cuidado, «casi un promedio», pesado por el aporte a la duración. La frase sostiene la explicación de por qué los dos
  DV01 difieren: la explicación vale, la frase que la funda no.
- **La pista del R1** (`:4582`) atribuye el 82,3328 al redondeo de los factores a seis decimales, que lo **baja**. Lo
  suben la TIR a seis decimales y redondear cada valor presente a cuatro. La traza en sí está bien (9 de 9 en
  pantalla).
- Y los menores de la auditoría que son de cifras, vigentes:
  - «casi un 8,84 %» y «6,07 %» (`:4532`) son la aproximación lineal; revalorados, 8,42 % y 5,82 %, así que «casi»
    apunta al lado equivocado;
  - el 94,5 % atribuido también a la venta del de cinco años, que quita el 94,4 % (`:4929`);
  - «más del 94 % del riesgo es nivel» (`:4944`) se infiere de lo que quita la venta. Medido directamente, el
    movimiento paralelo explica el 97,1 % de la varianza del P&L mensual del tramo;
  - «más que cualquier convención salvo la capitalización y el cupón semestral» (`:5306`) falla en el TES de 2034:
    sus 2 714 superan los 2 370 del cupón semestral;
  - «veintidós años» son 22,9.

### 3. La sección 6: lo que las fichas dicen y nadie leyó

- **Las fichas del LCR y del NSFR** (13 afirmaciones) quedan sin poder juzgar: el vault guarda de `bcbs2013lcr` y
  `bcbs2014nsfr` solo los metadatos. Tampoco dicen que hoy rige el texto consolidado del Basel Framework.
  «Las cuatro cuentan los TES a su valor de mercado» (`:5404–5406`) es dudoso para el NSFR.
- **La ficha del NSFR liga la duración con el fondeo** (`:5423`), y la frase siguiente dice que el tramo pide el 5 %
  sin importar su duración. El factor depende de la clase del activo y del vencimiento residual.
- **La ficha del IRL** dice primero que el descuento es por liquidez de mercado y después que cubre la pérdida por
  tasas de un título más largo (`:5432`).
- **El R6** (`:5461–5479`) conserva la pareja «Régimen de inversión del fondo obligatorio» ↔ «una política de
  inversión que describa el riesgo de liquidez». La auditoría (M11) dijo que esa frase no está en el Decreto 2555 que
  se pudo leer, y la ficha 4 se reescribió; el R6 no.
- **El R7** (`:5490`) extiende a los fondos obligatorios lo que el SIAR dice de los voluntarios, los de cesantías y los
  de retiro programado (CBF 1.1.2.143). Además, tres de sus cuatro distractores son absurdos.
- **«El tramo es lo más líquido que tiene»** (`:5379`, `:5399`): nada lo mide.
- **Los hilos**: el capítulo 1 define las dos caras de la liquidez y cita la CBF 1.1.2.140–142. El 10 dice que el 1
  solo definió la de mercado (`:5386`). El 5 define el «horizonte de liquidez» del FRTB, y el 10 mide justo eso para el
  TES de 2034 (172 500 de 200 000 en un mes) sin nombrarlo, y sin que ningún bloque del 10 imprima el 172 500.

### 4. Ejercicios

| Ejercicio | Defecto | Gravedad |
|---|---|---|
| R1 de la sección 1 (`:4548`) | la pista atribuye mal el 82,3328 (arriba) | media |
| R2 de la sección 2 (`:4771`) | el distractor (c) no es falso sino incompleto: el divisor 1 + y explica el 97 % del cambio de D_mod en el bono de dos años y el 37 % en el de diez; y es la única opción sin «, y» | media |
| Los dos R3 (`:5143`, `:5251`) | correctos en pantalla en los dos lenguajes, pero **los dos son del mismo tipo** (convención equivocada) y la línea se acierta por el nombre de la variable: es el M2 que la auditoría dejó a decisión del docente | media |
| R6 (`:5461`) | la pareja sin fuente (arriba) | media |
| Pregunta 3 del `Quiz` (`:5534`) | el distractor (b) es defendible: las duraciones secantes son 3,557 al subir y 3,786 al bajar | media |
| R4 (`:4697`) | el código usa `conv[i]` y ningún bloque define `conv` como vector: no se puede ejecutar tal cual | baja |
| R7 de la sección 6 | tres distractores absurdos; discrimina poco | baja |

El reparto de letras del 10 que trae `CLAUDE.md` está desactualizado: hoy es a:5 · b:4 · c:2 · d:4.

### 5. Fórmulas y notación

- **El DV01** sin `Anatomia` (punto 2).
- **Tres fórmulas que el capítulo usa sin escribir:**
  - la base de conteo de la novena convención, que cabe en dos líneas con las cuatro bases como cociente y la cifra del
    30/12/2027 → 30/12/2028: 1,0167 · 1,0027 · 1 · 1;
  - el cupón de QuantLib como tasa por fracción de año, que es lo que hace que F_t = c solo valga con NL/365;
  - **la conversión de la curva para RQuantLib**, z = ln(1 + s) · t_NL / t_A365, que es la pieza más delicada del bloque
    de R y no tiene derivación.
- **La duración de una cartera** como promedio de las D_mod pesado por valor (3,6681): una línea de derivación cerraría
  el hueco que explota la pregunta 2.
- **«Elasticidad»** (`:4506`): D_mod es una semielasticidad.
- **La d del sistema de tres instrumentos** choca con `d`, los factores de descuento del bloque.

### 6. Lo que la auditoría dejó en menores, y sigue

Además de lo anterior, siguen vigentes:
- **Gráficas:** el separador de miles de Plotly (`separators: ',.'`), el *hover* sin signo de `cap10-omision`, el eje
  x cortado a 375 px, el `margin.l` de `cap10-conteo` y la leyenda del último pago de `cap10-pesos`. Las barras de
  desplazamiento del R3 a 1 024 px son de TR-CORE.
- **Texto:**
  - «Lo que imprime el bloque, leído» repetido ocho veces;
  - «Qué se lleva» con seis «sabrá»;
  - el SEN sin nombre completo, y los repos sin definir;
  - el gancho de la sección 3 promete decidir «cuál» bono vender y no decide (desde 2018 el de cinco quita más
    varianza que el de diez y el R7 recomienda el de diez);
  - «la BVC declaró el 31 de diciembre día no bursátil» (`:5136`) sin fuente;
  - «primer pago del TES de 2034» en el R2 de la sección 4 (`:5159`);
  - «actividad internacional» en la opción del NSFR del R6 (`:5475`): eso la ficha lo dice del LCR;
  - la nota del `NivelIA` (`:4370`) dice que cada tipo de ejercicio declara su nivel, y solo lo declaran el R8 y el R3.
- **Hilos:**
  - el capítulo 4 no llamó «simulación histórica» a la operación de la sección 3 (`:4916`): la llamó «VaR histórico»;
  - el capítulo 7 no dice «no puede vender prestado» sino que el régimen «no prevé» ventas en corto (`:4904`), y la
    frase sobre los derivados de cobertura del Decreto 2555 va sin cita;
  - la «novena» convención presupone una octava que el 9 no numera.
- **Lo que se puede añadir barato**: T+0 es mejor de lo que el capítulo muestra. Con +1, −1 y +2 días cuadran 0 de las
  6 199 operaciones (inventario C), y el bloque nunca lo prueba.

## Decisiones que necesita el docente

| | Decisión | Propuesta |
|---|---|---|
| **C10-A** | El DV01 | Nombrar los dos —«DV01 por la TIR» (176,91) y «DV01 por la curva» (176,21)—, escribir la fórmula del nominal con el que usa el bloque, con su `Anatomia` y sus unidades, e imprimir al lado los 325 499 que da el otro |
| **C10-B** | La Ley 2578 de 2026 | Leerla e importarla a Zotero. Si rige, el bloque del calendario la incluye desde su vigencia, y se imprime la fila del día hábil con y sin ella. Si no rige o no aplica a la BVC, una línea que lo diga |
| **C10-C** | El segundo R3 (M2 de la auditoría) | Cambiarle el tipo: de «convención equivocada» a uno que no se acierte por el nombre de la variable (supuesto no verificado o interpretación indebida), sin tocar el primero |
| **C10-D** | La sección 6 | Leer los textos de Basilea (LCR y NSFR) y citar cada ficha con su párrafo. Corregir el NSFR (factor por clase y vencimiento, no por duración), el IRL y el R6 y el R7. Recoger las dos caras de la liquidez del capítulo 1, y nombrar el horizonte de liquidez del 5 con el 172 500 impreso por un bloque |
| **C10-E** | Las versiones | El bloque de QuantLib imprime la versión de QuantLib y la de RQuantLib, y la prosa dice cuál valor por omisión cambia si cambia la versión |
| **C10-F** | La historia | Macaulay (1938) en su versión abierta del NBER, citado con página; Redington (1952) sin acceso, nombrado sin atribuirle frases, como Christoffersen en el 6 |
| **C10-G** | Peso | Presupuesto de **15 KB** netos (quedan 36), medido al cerrar cada fase |
| **C10-H** | Coherencia hacia afuera | `CLAUDE.md` (las tres capas que el 10 sí tiene, el reparto de letras y lo que el 10 deje dicho); el taller 10 en una sesión aparte; las diapositivas del 10 si existen |

**Descargas que pide esta aprobación** (cada una a su carpeta del vault con su SHA-256):
- el texto del LCR (BCBS 238, enero de 2013) y del NSFR (BCBS d295, octubre de 2014) desde el sitio del BIS;
- el capítulo de Macaulay (1938) desde el NBER;
- el texto de la Ley 2578 de 2026 desde SUIN-Juriscol o el Diario Oficial.

## Fases

Mismo orden que en los nueve anteriores: fuentes antes de la prosa, exactitud antes de la ampliación, y el capítulo
entero antes de la coherencia hacia afuera. Cada fase cierra con el verificador en verde, el peso medido y un commit.

### Fase 0 · Preparación
- Las descargas de arriba.
- Tanda 10 a Zotero, solo con lo que falte: la Ley 2578 y lo que pida C10-D.
- Exportar `referencias.json` y poner `<Referencias />` al final de la evaluación.

### Fase 1 · Fuentes
- Un lector con contexto limpio copia cada pasaje con página; la frase recibe su `<Cita>`; un verificador
  independiente la revisa **hasta «respalda»**.
- Las 96 citadas pasan a `verificada` o se reescriben, y las 68 en `revisar` se resuelven una por una.
- Las cuatro `FichaNorma` reciben su `k` y su `loc`, con la fecha en que se contrastó el texto vigente.
- Lo que dice el capítulo de QuantLib y RQuantLib se ata a su documentación o al código que el bloque ejecuta. Si no
  hay fuente que lo diga, la frase dice que lo mide el bloque.

### Fase 2 · Exactitud
Las 6 contradichas, los medios de los ejercicios y los menores vigentes, sin ampliar nada. Una lista cerrada:
- **Portada:** «veintidós años»; las dos herramientas como dos implementaciones (`:4373`); la nota del `NivelIA`.
- **Sección 1:** la pista del R1; «casi un 8,84 %»; «elasticidad»; la inmunización de Redington.
- **Sección 2:** el R2 y su distractor (c); el R4 y `conv`.
- **Sección 3:** C10-A; la TIR como promedio de las spot; el pie de abril de 2003; el 94,5 % de la venta del de cinco;
  «más del 94 %» medido; el gancho de «cuál»; «simulación histórica»; el recuadro de la venta en corto con lo que dice
  el capítulo 7.
- **Sección 4:** «no tiene una función precio»; «no protesta»; los dieciocho festivos y C10-B; la BVC y el 31 de
  diciembre; T+0 probado con ±1 y +2 días en el bloque; C10-E.
- **Sección 5:** «el fondo pagó»; «más que cualquier convención»; las tres resoluciones «dicen lo mismo»; la solución
  del R8.
- **Sección 6:** C10-D.
- **Evaluación:** la pregunta 3 y su distractor; el recuadro «todo salió de un bloque», con las cifras de las
  justificaciones que ningún bloque imprime (45,91 % y 54,09 %, 11,5813, 3,8604, 18 618, 9 991, el 23 % del vértice de
  cinco en el bono de diez, 13 689 y 10 997 de abril de 2004) impresas por un bloque o fuera de la justificación;
  C10-C.

### Fase 3 · Fórmulas y notación
- La `Anatomia` del DV01; la base de conteo y la conversión de RQuantLib escritas; la duración de la cartera en una
  línea; la `d` del sistema renombrada.

### Fase 4 · Gráficas, cierre y evaluación
- Las gráficas de la lista de menores, y `fuente` en las cinco que el verificador señala.
- «Lo que imprime el bloque, leído» y los seis «sabrá».
- Volver a medir las reglas 13–17 y las pistas de forma: **cualquier enunciado que se toque se vuelve a medir**.

### Fase 5 · Coherencia hacia afuera (C10-H)
- `CLAUDE.md`. El taller 10, a una sesión aparte.

### Fase 6 · Cierre
- `verificar.py --con-salidas` con las 24 reglas.
- Recorrido en el navegador: las seis secciones, el laboratorio de la sección 2 barrido (−400 a +400 pb, los tres
  bonos y el tramo), las gráficas con su pie al lado, los dos R3 en los dos lenguajes, la consola y 375 px.
- Cada pareja cita–pasaje vuelve al verificador hasta quedar en «respalda».
- Un agente con contexto limpio audita **todas las cifras nuevas del diff del commit** que no sean salidas `#>`.
- Otros dos deciden **nota por nota** el estado final de las 331 afirmaciones, incluidas las que escriba la mejora.
- `CLAUDE.md` con lo que el capítulo 10 deja dicho para los otros.

## Auditoría del propio plan (2026-12-03)
Antes de pedir la aprobación, la sesión maestra recalculó en `m_chk1.py` las tres cifras de este plan que más pesan:
el nominal a vender con cada DV01, la TIR del bono de diez años contra el promedio de sus spot con dos pesos, y el pie
de abril de 2003. Las tres confirman a los inventarios.

**No** se recalcularon, y vienen de un inventario:
- el 26,1 % con la Ley 2578, que además depende de un supuesto sobre su vigencia;
- el 97,1 % del movimiento paralelo;
- T+0 con ±1 y +2 días;
- las duraciones secantes de la pregunta 3;
- los 17 festivos en seis años;
- el reparto de letras.

Dos inventarios por separado reprodujeron los dos R3 (151 273 y 481 077) y el +2 266 de RQuantLib por omisión.

## Modelos y agentes
| Trabajo | Quién |
|---|---|
| Redacción, integración, cada punto de control | Sesión maestra (Opus) |
| Leer y verificar cada pareja afirmación–pasaje, en contexto limpio | Opus, esfuerzo alto (D07) |
| Barridos y recálculo de cifras | Sonnet |
| Recorrido en el navegador y medición de pistas | Sesión maestra |

## Peso
El capítulo pesa **384 KB** contra el tope de 420: quedan **36 KB**. El presupuesto es de **15 KB** netos (C10-G),
medido al cerrar cada fase. El capítulo 9 se pasó del suyo por la isla de referencias y un bloque del SEN: la isla del
10 cuesta lo mismo.

## Verificación
- 24 reglas con `--con-salidas` en los doce capítulos.
- Recorrido en el navegador (arriba).
- Las citas, en «respalda»; las 331 afirmaciones, en estado final en el vault.
- La auditoría de cifras sobre el diff del commit, no sobre un parche anterior.

## Registro de ejecución (2026-12-03)

Aprobado tal cual el 2026-12-03. Las fases 0 a 5 están en `dd168fd`; el cierre, en el commit que sigue a este registro.

**Fase 0.** Se bajaron, con su SHA-256 en el vault (`Capítulos/Cap 10 - línea base/fuentes/`), el LCR (BCBS 238), el
NSFR (BCBS d295), el capítulo II de Macaulay (1938) en el NBER, la Ley 2578 de 2026 y la Resolución 1002, y se guardó
la ficha de SUAMECA de la serie 15272. **La tanda 10 a Zotero trajo una sola fuente, la Ley 2578**: lo demás ya estaba.
Los anexos 9 y 12 de la CBF **no** se bajaron. `<Referencias />` al final de la evaluación.

**Fase 1.** Tres lectores con contexto limpio (normas, software y el resto) copiaron los pasajes. Un verificador
independiente dejó **29 pares cita–pasaje en «respalda» tras cinco rondas**; la quinta juzgó los diez cuyo párrafo
cambió en el cierre y cuatro citas nuevas (los cierres del SEN, la Ley 51 con su fecha de contraste, el directorio de
calendarios de QuantLib y la ayuda de `FixedRateBond`). Las cuatro `FichaNorma` llevan `k` y `loc` con la fecha de
contraste.

**Fase 2.** C10-A (los dos DV01 nombrados, y `EJ_COBERTURA` imprime los 325 499 de la TIR al lado de los 326 781);
C10-B (la Ley 2578, del 1 de junio de 2026, rige desde su promulgación —Diario Oficial del 2 de junio—: el calendario del bloque la incluye y `EJ_SEN` imprime el día
hábil con ella, 26,1 %, y sin ella, 29,7 %); T+0 probado con T−1, T+1 y T+2 (ninguna operación cuadra); C10-E (las
versiones en `EJ_QUANTLIB`); C10-D (la sección 6 rehecha sobre el LCR y el NSFR leídos, con el R6 y el R7 alineados con
las fichas); C10-F (Macaulay citado con página; Redington ya no se nombra); la lista cerrada de la portada y las
secciones 1 a 5. **C10-C se hizo en el cierre**: el segundo R3 usa las tasas cero de la curva como TIR —480 591
millones, 1 696 menos— y su tipo es «supuesto no verificado».

**Fase 3.** La `Anatomia` del DV01 por la TIR, la duración modificada del tramo, las cuatro bases de conteo y la
conversión de RQuantLib como `Derivacion`; la `d` del sistema de tres bonos pasó a δ. El capítulo tiene hoy cuatro
derivaciones y tres anatomías.

**Fase 4.** `fuente` en las cinco gráficas; el pie de la de omisiones con cifras preformateadas; los «sabrá», los
encabezados repetidos y los distractores de la pregunta 3 y del R2. El reparto de letras quedó en a:6 · b:3 · c:2 · d:4
y las reglas 13 a 17 pasan.

**Fase 5.** `CLAUDE.md` (la fila del estado, lo que el 10 deja dicho, el reparto de letras y las tres capas) y el
26,1 % en el plan maestro. **El taller 10 queda para una sesión aparte.**

**Fase 6.** 24 reglas con `--con-salidas` en los doce capítulos. En pantalla: las ocho secciones sin errores de
consola; los dos R3 en Python y en R apuntan a la línea defectuosa y dan «¡Diagnóstico correcto!»; el laboratorio de
la sección 2 barrido en los cuatro bonos de −400 a +400 pb sin un `NaN`, con −17 154, −17 691 y −17 139 a +100 pb;
10/10 en el cuestionario; y ninguna fórmula escondida a 375 ni a 360 px tras partir la de las cuatro bases. La
auditoría de cifras de `dd168fd` dejó 9 hallazgos y se corrigieron los 9. Las dos de estados dejaron 15 y 32 frases en
«revisar», que se reescribieron o se ataron a una cita en los lotes 23 a 25. **Las 331 afirmaciones de la línea base
están en estado final** (324 resueltas, 7 eliminadas) y las 29 citadas, en `verificada`. La auditoría de cifras del
diff de cierre (48 cifras) encontró dos redondeos en el R3 nuevo —la spot a dos años es 11,9038 %, con lo que el
tramo da 480 591, y la distancia a diez años es 12,3 pb—, corregidos; está en el vault (`auditoria/`).

**Desviaciones.**
- Peso: 384 → 410 KB contra un presupuesto de 15; se gastaron unos 26.
- C10-C se hizo al cerrar y no en la fase 2: la primera pasada lo dejó sin hacer.
- Tres afirmaciones sobre lo que devuelve RQuantLib (la convexidad que no devuelve, la ayuda que no menciona la base de
  la curva) quedan resueltas por la lectura del código y la ayuda instaladas, sin `<Cita>` en su frase.
- «El IRL ajusta sus activos líquidos por liquidez de mercado» salió del R7 en vez de citarse, porque el anexo 9 no se
  bajó.
