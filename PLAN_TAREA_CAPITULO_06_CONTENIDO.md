# Plan de mejora del contenido del capítulo 6 — borrador para aprobar

> Escrito el 2026-11-16 por la sesión maestra, sobre la línea base del vault (el mismo proceso que los capítulos 1
> a 5). Archivo: `Material html/06_TDR_Backtesting.html`, commit `b296f87`. **Nada de esto está hecho: es la
> propuesta que el docente aprueba, cambia o recorta.**

## Contexto

El capítulo 6 pone a prueba, rueda a rueda, cuatro VaR del curso —histórico, normal, t de 4,23 y EWMA 0,94— con
Kupiec, Christoffersen y Acerbi-Székely, los lleva a la zona semáforo y al multiplicador de Basilea, cuenta qué pide la
Superintendencia y qué hacer cuando el backtest falla. Fija la **tercera convención declarada del curso** —el backtest
reestima con las 250 ruedas anteriores, nunca con la muestra completa—, que heredan el 14, los talleres T1 y T3,
`TDR-U1` y `TDR-06`. Pasa las 24 reglas del verificador con `--con-salidas` y sus seis bloques se reproducen
exactos. No tiene **ninguna cita** en el cuerpo ni lista de referencias, y lo que la línea base encontró es, otra vez,
de **sentido, fuentes y coherencia**. Lo más serio es que dos de las cifras que más repite —la paradoja de los
61 823 millones y el «Kupiec rechaza» del histórico— dependen de una sola cotización defectuosa o de una convención
sin declarar, y que el capítulo presenta como vigente una tabla de Basilea que ya no lo es.

| Medida (línea base, 2026-11-16) | Cifra |
|---|---|
| Afirmaciones inventariadas (tres inventarios, fusionadas por línea) | 361 (71 citadas, 58 criterio, 130 derivadas, 88 ejecutadas, 7 ilustrativas, 7 sin clasificar) |
| Contradichas por los datos, el código, la norma o el propio capítulo | **15** |
| Dudosas o sin poder juzgar sin leer la fuente | 122 en `revisar` (74 dudosas, 48 sin poder juzgar) |
| Fórmulas | 19 inventariadas, 14 sin derivación; 4 `Eq` de sección, 1 `Derivacion` (la de LR_uc, con otras 4), 0 `Anatomia` |
| Ejercicios con un defecto de contenido | **3 altos**, 13 medios, 12 bajos |
| Hilos con otros capítulos | 84: 39 se cumplen, 30 a medias, **9 no**, 6 todavía no existen |
| `Cita` · `Referencias` | 0 · 0 |

El detalle está en el vault (etiqueta `linea-base-c06`; la evidencia y los guiones en `Capítulos/Cap 06 - línea
base/`). Lo más grave, **recalculado por la sesión maestra** sobre `datos/bvc_diario.csv` y el texto vigente de
Basilea (`m_chk1.py` a `m_chk3.py`, `m_mar32.md`):

1. **La tabla del multiplicador es la de 1996 y el capítulo dice que sigue vigente** (`:4884`, `:3587`, `:4908`).
   La ficha la presenta como «recogida en el marco MAR de Basilea III». MAR32.9, vigente desde el 1/1/2023, conserva
   las **zonas** —verde 0–4, ámbar 5–9, roja 10 o más, sobre 250 ruedas al 99 %—, pero el multiplicador ya no es
   3 + recargo: es **1,50** en verde, 1,70 · 1,76 · **1,83** · 1,88 · 1,92 en ámbar y 2,00 en rojo (MAR33.42), y se
   aplica al **ES**, no al VaR. Con 7 excepciones el capítulo cobra m = 3,65. La fórmula del bloque omite además el
   máximo con la observación más reciente (MAR33.41, y antes la enmienda de 1996). El marco de 1996 está en Zotero
   (`bcbs1996backtesting`), pero el vault solo tiene sus metadatos: nadie ha leído el PDF.
2. **El capital «del fondo» es el de un banco hipotético** (`:4146`, `:4150`, `:5068`, `:5102`, `:5412`, R9 de la
   sección 5). La motivación dice que del resultado «depende cuánto capital exige el regulador» y el resumen dice «el
   fondo está en amarilla… 371 675 millones de capital». La sección 6 del propio capítulo dice lo contrario: una AFP
   mide con el **modelo estándar** (CBF 1.1.2.91 a., ya verificada en el capítulo 4). Es el mismo defecto que el 5
   corrigió con C5-B.
3. **La paradoja de la sección 5 la produce la cotización defectuosa del 19–20 de febrero de 2025** (`:4886`, R7 de
   la sección 5 en `:4968`, pregunta 4 del cuestionario). El capítulo enseña que el modelo normal, que mide peor la
   cola, cae en verde con 4 excepciones y paga **61 823 millones menos** que el histórico, en amarilla con 7. Tras el
   par defectuoso la σ de la ventana del normal se infla (VaR 4,03 % contra 2,29 % del histórico), y las tres
   excepciones que solo hace el histórico caen todas después. Con el par fuera de la serie:

   | Modelo | Excepciones en la ventana | Zona | Sobrecosto (convención) |
   |---|---|---|---|
   | Histórico | 7 → **6** | amarilla | 66 189 → **43 829** |
   | Normal | 4 → **7** | verde → **amarilla** | 0 → **43 062** |

   La paradoja se invierte. Es justo la lección de la sección 7 («¿se excluye la rueda defectuosa o no?»), y la
   sección 5 la enseña sin decirlo.
4. **El «Kupiec rechaza» del histórico es frágil, y el capítulo solo muestra una de las dos razones** (`:4150`,
   `:5062`, `:5137`–`:5232`). Con la convención `w′r` el histórico hace 26 excepciones en 1 666 ruedas y p = 0,0336.
   Hay dos cambios que lo voltean:
   - sacar el par de febrero da 25 excepciones y p = 0,0552, y el capítulo lo dice;
   - medir el fondo rebalanceado exacto también da **25 y p = 0,0559**, y el capítulo no lo dice.
   El 6 **no declara la séptima convención**, que el 1, el 4, el 5 y el 8 llevan en la portada, y todas sus cifras en
   pesos multiplican `w′r` por 800 000. Con el fondo exacto el capital del histórico queda entre 360 089 y 367 386
   millones, según se mida la pérdida (simple o logarítmica). Y la solución del R7 de la sección 6 dice que «la
   frecuencia está cerca de lo prometido» justo después de decir que Kupiec la rechaza.
5. **El t no se reestima entero: ν = 4,23 sale de las 1 916 ruedas** (`:4223`, `:4360`, `:4566`, `:3142`). El
   capítulo dice tres veces que todo se estima «con las 250 anteriores» y que «ninguno se ajusta con datos
   posteriores», y el enunciado del R3 de la sección 3 dice «sin fuga de información». El capítulo 4 prometió que el
   6 mediría lo que cuesta fijar ν (`04:4187`), y no lo hace. Medido, reestimando ν = 6/κ̂ + 4 en cada ventana:
   **23 excepciones y no 21**, Kupiec p = **0,1399** y no 0,3044, LR_ind 20,29. Ningún veredicto cambia. En 12
   ventanas de julio de 2023 la curtosis es negativa y la receta no da una t, que es la razón para no hacerlo en el
   bloque.
6. **Los valores críticos de Acerbi-Székely son de la normal y se aplican a los cuatro modelos** (`:4772`–`:4781`,
   `:4800`, `:5163`). El comentario dice que salen «bajo la distribución predictiva». Con la normal se reproducen: Z₁
   0,052 con dos semillas, contra el 0,0515 del capítulo. **El de Z₂ no es estable en la tercera cifra**: 0,419 a
   0,428, contra 0,4217 «comprobado con tres semillas». Con la t de 4,23 los críticos son **0,163** y **0,447**.
   Ahí el EWMA-t de la sección 7 (Z₁ +0,0974) pasaría, y «pasa 1 de 4» sería 2. El capítulo 8 dice que el 6 declara
   la semilla (`08:3820`), y no la declara.
7. **Las «19 excepciones» del GARCH del capítulo 2 no salen de ningún lado** (`:4243`, R2 de la sección 1). Dos
   inventarios independientes, con `arch` y con `rugarch`, dan 18 con el GARCH(1,1)-t del capítulo 2, 17 sin media,
   30 con cuantil normal y 20 con simulación histórica filtrada. Solo da 19 con la σ desfasada un día. Es el
   pendiente que el capítulo 5 dejó escrito.
8. **Cifras de la prosa que los datos o el propio capítulo no sostienen**:
   - «No coinciden en ningún extremo» (`:4890`). El semáforo y Kupiec **sí coinciden** con N = 4 (verde, p = 0,3805)
     y con N = 10 (roja, p = 0,0003). Discrepan en 0, 5 y 6.
   - La justificación de la pregunta 9 atribuye los **66 189 millones al episodio de 2020–2021** (`:5324`), y son
     el sobrecosto de la ventana de 2025. En 2020 fue de 59 736 el 18/03 y de 224 244 el 30/06.
   - «La conjunta es la que mira el supervisor» (`:4571`, `:5391`). Contradice la línea de tiempo y la tarjeta «La
     norma» del propio capítulo: el semáforo cuenta, no mira LR_cc.
   - La sección 6 dice que la volatilidad condicional «habría anticipado» el agrupamiento (`:5088`), y la 7 que
     «ninguna familia paramétrica» puede anticiparlo (`:5168`). Las dos son falsas como están:
     - el EWMA del capítulo hace 32 excepciones y rechaza la independencia;
     - un EWMA-t con λ = 0,90–0,92 pasa las tres pruebas, aunque elegirlo después de mirar es justo lo que el
       capítulo prohíbe.
   - «Los cuatro emisores caen entre 10 % y 20 %» (`:5187`, R8). Son de 9,3 % a 18,4 % en simples, como dicen el 4
     y el manifiesto; de 9,7 % a 20,3 % es en logarítmicos.
   - La pregunta 7 dice que la tasa de excedencia del ES «depende de la forma de la cola, no del nivel». También
     depende del nivel: 0,385 % al 99 % y cerca de 0,97 % al 97,5 % bajo la normal. Y las dos tasas, 0,385 % y
     0,325 %, siguen sin imprimirlas ningún bloque.
   - El tramo de TES no es «la mayor parte» del fondo combinado (`:4964`): es el 37,6 %.
9. **Tres ejercicios con defecto grave**:
   - **El R3 de la sección 3** apunta bien en los dos lenguajes, pero su enunciado dice «sin fuga» sobre un código
     con ν del panel entero (punto 5). Su impacto atribuye al multiplicador los 18 617 millones, que son la
     diferencia neta de capital.
   - **El R7 de la sección 5** enseña la paradoja del punto 3 como si fuera del mercado.
   - **La solución del R7 de la sección 6** contradice a la sección 7 y a Kupiec (puntos 4 y 8).

   Medios:
   - El R5 tiene los pasos 2, 3 y 4 sin anclar entre sí, y su pista, que siempre se ve, resuelve dos posiciones. La
     pregunta 10 remite al «segundo paso» del R5 para la regla de exclusión, que es el tercero, y su clave empieza
     por «Depende».
   - La justificación del R4 cita las cifras del histórico para el vector del t.
   - El R2 de la sección 4 tiene un distractor verdadero en su primera mitad.
   - La pregunta del laboratorio del R9 de la sección 5 supone un año calendario donde la zona se cuenta en ventana
     móvil.
10. **Lo que se atribuye a otros no está leído**:
    - Kupiec (1995) y Christoffersen (1998) están en Zotero **sin acceso**: la prueba de cobertura, la de
      independencia y la aditividad LR_cc = LR_uc + LR_ind (exacta solo sobre las mismas T − 1 transiciones) no
      tienen pasaje copiado.
    - Acerbi y Székely (2014) tiene preimpresión abierta, pero el vault solo guarda sus metadatos.
    - El marco de 1996, solo metadatos (punto 1).
    - La línea de tiempo atribuye a la enmienda de 1996 que «inventa la zona semáforo» y que «el supervisor no audita
      el modelo». La sección 6 dice que la CBF pide «pruebas de estrés cada trimestre», y nadie ha leído el pasaje.
    - El comentario de la Φ del navegador nombra la fórmula 26.2.17 de Abramowitz y Stegun, y los coeficientes son
      los de la 7.1.26.
11. **Lo que la línea base encontró fuera del 6**:
    - `talleres/TDR-06.qmd` pide comprobar que los críticos de Acerbi-Székely son «notablemente insensibles» a la
      distribución supuesta, con una t de 4,23 (`TDR-06.qmd:153`), y no lo son: 0,052 contra 0,163.
    - El capítulo 2 promete que el 6 «pone a prueba» su modelo, y el 6 solo prueba el EWMA.
    - El capítulo 8 dice que el 6 declara la semilla de sus críticos.
    - El capítulo 5 dice que «el 6 lo vuelve a pagar» la convención del ES (`05:4973`). El 6 usa la media estricta
      con tres ruedas por ventana, donde la cola pedida es de 2,5, sin decirlo: con el ES exacto Z₁ pasa de +0,2487
      a +0,2050 y Z₂ de +0,9487 a +0,8805, y los dos siguen rechazando.

## Decisiones que necesita el docente

| | Pregunta | Recomendación |
|---|---|---|
| **C6-A** | ¿ν fijo en 4,23 o reestimado en cada ventana? | **Fijo y declarado**, como hizo el 5 con su convención: la portada dice que ν se toma del panel entero —la única excepción a la tercera convención— y el bloque de Kupiec imprime al lado lo que da reestimarlo (23 excepciones, p = 0,1399) y cuántas ventanas no admiten la receta (12). Reestimarlo en el bloque exige decidir qué hacer en esas 12 ventanas y movería cifras que citan T1, T3 y `TDR-06`. Las tres frases que dicen «con las 250 anteriores» se acotan, y el enunciado del R3 deja de decir «sin fuga»: la fuga de ν pasa a ser parte de lo que el estudiante audita. |
| **C6-B** | ¿Cómo se habla del semáforo y del capital? | **Como lo que le pasaría a un banco con modelo interno y con la tabla de 1996**, dicho en la sección 5 y respetado en adelante; el fondo mide con el modelo estándar (sección 6). La ficha cita `bcbs1996backtesting` para la tabla y MAR32.9 y MAR33.42 para lo vigente. El bloque imprime al lado el multiplicador vigente con los mismos conteos (1,50 · 1,83), con la advertencia de que hoy se aplica a un ES a diez días y no al VaR. «Capital del fondo», «el regulador exige» y «el fondo está en amarilla» salen o pasan a la hipótesis del banco. **Alternativa**: pasar el bloque entero al marco vigente. No la recomiendo: sería calcular el ES del FRTB con horizontes de liquidez, que es el capítulo 5 otra vez. |
| **C6-C** | ¿La paradoja del normal que paga menos? | **Se queda y se dice de dónde sale**: el bloque de la sección 5 imprime la ventana con y sin el par de febrero (la tabla del punto 3), y el R7 de la sección 5 y la pregunta 4 se reescriben para que la lección sea la doble: el semáforo premia al modelo que peor mide la cola **en esta ventana**, y en esta ventana eso lo decide una sola cotización defectuosa. Enlaza con la sección 7. |
| **C6-D** | ¿Se declara `w′r` y se añade la columna exacta? | **Sí, como en el 1, el 4, el 5 y el 8**: la portada declara la convención; el bloque de Kupiec imprime el conteo y la p del fondo exacto (25, 0,0559) y el del semáforo el capital exacto. La pérdida exacta se mide con la misma definición que el capítulo 4 —que resolverá la fase 2, porque los inventarios dieron 360 089 y la sesión maestra 367 386 con dos medidas—. Ninguna cifra de la convención se toca, y la tabla de sensibilidades de la sección 7 suma la convención como segunda razón que voltea a Kupiec. |
| **C6-E** | ¿Los valores críticos de Acerbi-Székely? | **Imprimir los dos juegos y declarar cuál se usa**: los críticos van literales, como hoy, pero con su semilla, el número de réplicas y el rango entre semillas (Z₂ de 0,419 a 0,428), y con los de la t de 4,23 al lado. El texto dice que el histórico y el EWMA se juzgan con el de la normal como aproximación. El veredicto del EWMA-t de la sección 7 se dice con los dos. Y se declara que el ES de las ventanas es la convención del 5, la media estricta de tres ruedas, con lo que da el ES exacto (Z₁ +0,2050). |
| **C6-F** | ¿Las «19 excepciones» del GARCH? | **18, impresas por un bloque**: una línea en el bloque de la sección 1 (o uno nuevo, corto) ajusta el GARCH(1,1)-t del capítulo 2 sobre las 1 916 ruedas, en `arch` y en `rugarch`, y cuenta. Los dos dan 18. El enunciado del R2 nombra el modelo y el cuantil. |
| **C6-G** | ¿Qué fuentes se leen? | Tanda 07. **De acceso abierto**: MAR32 y MAR33 vigentes (MAR32 entra a Zotero), el marco de 1996 (`bcbs1996backtesting`, PDF de BIS), la preimpresión de Acerbi y Székely (2014) y la CBF (los pasajes de 1.1.2.91–1.1.2.98 ya están copiados del capítulo 4; falta el de las pruebas de estrés). **Sin acceso**: Kupiec (1995) y Christoffersen (1998). Si el docente tiene los PDF, se citan con página; si no, el capítulo los nombra como autores de las pruebas sin atribuirles ninguna frase, y las fórmulas se sostienen como derivadas (fase 3), no como citadas. McNeil, Frey y Embrechts tampoco tienen PDF. |
| **C6-H** | ¿Lo que la línea base encontró fuera del 6? | Lo que es **una línea** se corrige aquí, en la fase 7: la promesa del capítulo 2, la semilla que cita el 8 y el «lo vuelve a pagar» del 5. El **taller 6** se revisa en una sesión aparte, como el taller 5: su pregunta sobre los críticos «insensibles» tiene la respuesta al revés. |

## Fases

Mismo orden que en los cinco anteriores: fuentes antes de la prosa, exactitud antes de la ampliación, y el capítulo
entero antes de la coherencia hacia afuera. Cada fase cierra con el verificador en verde y un commit.

### Fase 0 · Preparación
- Importar MAR32 a Zotero (tanda 07), exportar `referencias.json` y poner `<Referencias />` al final de la evaluación.
- Reunir los pasajes ya verificados que el 6 puede reutilizar: la CBF (1.1.2.87, 1.1.2.91 y 1.1.2.93–1.1.2.98, del
  capítulo 4), la enmienda de 1996 (del capítulo 4) y MAR33 (del capítulo 5).

### Fase 1 · Fuentes
- La tanda 07 (C6-G) por el circuito de siempre: lector con contexto limpio que copia el pasaje con página, frase con
  `<Cita>` y verificador independiente **hasta «respalda»**.
- Las 18 en `fuente-candidata` y las 4 `sin-fuente` pasan a `verificada` o se reescriben, y las 122 en `revisar` se
  resuelven una por una.

### Fase 2 · Exactitud
Las 15 contradichas y los tres ejercicios altos, sin ampliar nada. Una lista cerrada:
- **Portada:** la convención `w′r` (C6-D); la excepción de ν (C6-A); «capital que exige el regulador» (C6-B); la
  línea de tiempo con lo que se pueda leer.
- **Sección 1:** «todos con las 250 anteriores»; el R2 con 18 (C6-F); el R5 con sus pasos anclados y una pista que
  no resuelva.
- **Sección 2:** «ninguno se ajusta con datos posteriores»; la binomial «p = 0,19» dicha como bilateral.
- **Sección 3:** el R3 (C6-A); «la conjunta es la que mira el supervisor»; el R4 con las cifras de su vector; el «no
  por casualidad» de la matriz igual del histórico y el normal.
- **Sección 4:** los críticos (C6-E); las tasas 0,385 % y 0,325 % impresas por un bloque; el distractor del R2.
- **Sección 5:** la ficha y el multiplicador (C6-B); la paradoja (C6-C); «en ningún extremo»; el laboratorio del R9
  y su año calendario.
- **Sección 6:** la solución del R7 (frecuencia y volatilidad condicional); las pruebas de estrés con su párrafo o
  fuera; el tramo de TES.
- **Sección 7:** «ninguna familia paramétrica»; el 10–20 % del R8; la segunda razón que voltea a Kupiec (C6-D).
- **Evaluación:** las preguntas 4, 7, 9 y 10; el comentario de la Φ.

### Fase 3 · Secciones 1 a 3
- La hipótesis que la χ² de Kupiec exige —excepciones independientes— escrita junto a la fórmula, con lo que pasa
  cuando falla: con π₁₁ ≈ 19 % el Kupiec nominal al 5 % rechaza en cerca del 11 % de las simulaciones.
- La **`Derivacion` de LR_ind** desde la cadena de Markov, como la de LR_uc que ya existe, con los estimadores con
  sombrero y la probabilidad común π definida.
- Una **`Anatomia` de la matriz de transición**: n₀₀, n₀₁, n₁₀, n₁₁ con las cifras del histórico.
- Por qué LR_cc = LR_uc + LR_ind solo es exacta sobre las mismas T − 1 transiciones.

### Fase 4 · Secciones 4 y 5
- Una **`Derivacion` de E[Z₁] = 0 y E[Z₂] = 0 bajo H₀**, que es la que deja ver por qué el crítico depende de la
  predictiva (C6-E).
- Una **`Anatomia` del capital**: m, el promedio de 60 días, el máximo con la última observación, la raíz de diez,
  con las cifras del histórico y los dos marcos.
- La fórmula de la tasa de excedencia del ES bajo la normal y la t, que es de donde salen el 0,385 % y el 0,325 %.

### Fase 5 · Secciones 6 y 7
- La sección 6 contra el localizador de la CBF: cada cosa que atribuya a la norma con su párrafo.
- La sección 7 con la tabla de sensibilidades completa: el par de febrero, la convención y ν.

### Fase 6 · Portada, cierre y evaluación
- La línea de tiempo con `<Cita>` en cada hito que se pueda leer; lo que no, fuera.
- Las pestañas del resumen y el `Pipeline` con cifras y destinos que existen. El 14 y el 15 todavía no existen, y el
  plan del 14 no trae reestimación rueda a rueda: «se hereda entera» se dice como promesa, no como hecho.
- Volver a medir las reglas 13–17 y las pistas de forma: **cualquier enunciado que se toque se vuelve a medir**.

### Fase 7 · Coherencia hacia afuera (C6-H)
- La promesa del capítulo 2, la semilla que cita el 8 y el «lo vuelve a pagar» del 5. Lo que no sea una línea va a
  una sesión aparte.

### Fase 8 · Cierre
- `verificar.py --con-salidas` con las 24 reglas.
- Recorrido en el navegador: las siete secciones, los laboratorios barridos (el de la sección 3 tiene 170
  combinaciones), las gráficas con su pie al lado, la consola y 375 px.
- Cada pareja cita–pasaje vuelve al verificador hasta quedar en «respalda».
- Un agente con contexto limpio audita **todas las cifras nuevas del diff del commit** que no sean salidas `#>`.
- Otro agente con contexto limpio decide **nota por nota** el estado final de las 361 afirmaciones, incluidas las que
  la mejora escriba.
- `CLAUDE.md` con lo que el capítulo 6 deja dicho para los otros.

## Auditoría del propio plan (2026-11-16)
Antes de pedir la aprobación, la sesión maestra recalculó las cifras de este plan que venían de los inventarios. Los
guiones son `m_chk1.py` a `m_chk3.py`, en la carpeta de la línea base del vault. Lo recalculado:
- el t con ν reestimado: 23 excepciones, p = 0,1399, 12 ventanas con curtosis negativa;
- el semáforo con y sin el par de febrero, en el histórico y en el normal (la tabla del punto 3);
- el fondo exacto: 25 excepciones y p = 0,0559 en los dos modelos;
- Kupiec con 250 ruedas en N = 0, 4, 5, 6 y 10;
- los críticos de Z₁ y Z₂ con la normal y con la t de 4,23, con dos semillas de 20 000 réplicas.

La tabla vigente de Basilea se leyó en MAR32, MAR33 y MAR99 (`m_mar32.md`, 2026-11-16). Todas se sostienen, con dos
matices:
- El capital exacto depende de cómo se mida la pérdida del fondo: 367 386 millones con la pérdida logarítmica del
  fondo rebalanceado (sesión maestra) y 360 089 con la simple (inventarios). La fase 2 elige la del capítulo 4.
- Las 18 excepciones del GARCH, el ES exacto en Z₁ y Z₂ (+0,2050 y +0,8805) y el barrido del EWMA-t los midieron dos
  inventarios independientes, y la sesión maestra **no** los recalculó.

## Modelos y agentes
| Trabajo | Quién |
|---|---|
| Redacción, integración, cada punto de control | Sesión maestra (Opus) |
| Leer y verificar cada pareja afirmación–pasaje, en contexto limpio | Opus, esfuerzo alto (D07) |
| Barridos y recálculo de cifras | Sonnet |
| Recorrido en el navegador y medición de pistas | Sesión maestra |

## Peso
El capítulo pesa **375 KB** contra el tope de 420: quedan **45 KB**, el margen más estrecho de los seis. Los capítulos
1 a 5 crecieron entre 24 y 55 KB con un trabajo parecido, así que el presupuesto es de **35 KB**, medido al cerrar cada
fase. Si no alcanza, lo primero que se recorta son las anatomías de la fase 4, no las correcciones.

## Verificación
- Verificador en verde con las 24 reglas, con el intérprete del entorno.
- Toda cifra nueva sale de un bloque ejecutado o de un recálculo archivado en el vault, y **toda cifra que la prosa
  afirme la imprime un bloque**.
- Toda cita en «respalda» por un verificador independiente; `verificada` solo para citas.
- Las 361 afirmaciones de la línea base en estado final, sin ninguna en `revisar`.
- Los R3 respondidos en pantalla en los dos lenguajes, el R5 en orden, el cuestionario 10/10 con la respuesta y 3 o 4
  de 10 marcando la más corta y la de dos puntos; 375 px sin fórmulas fuera.

## Registro de ejecución (2026-11-16)
Aprobado «tal cual» el mismo día. Fases 0 a 8 hechas en la rama `claude/course-content-improvement-4a310a`
(commit `9743a2b` y el de cierre); el vault en su git local.

- **Fuentes (C6-G).** MAR32 entró a Zotero en la **tanda 06** (el plan decía 07: la numeración siguió a la 05). Se
  leyeron el marco de backtesting y la enmienda de 1996, MAR32, MAR33 y MAR99 vigentes, Kupiec en su documento de
  trabajo FEDS 95-24, Acerbi y Székely en la reimpresión de MSCI del artículo de Risk (con su URL y fecha de consulta
  corregidas en Zotero por la regla 21), la CBF en el visor oficial y la CE 018 de 2021 completa. Christoffersen (1998)
  no tiene versión abierta oficial: se nombra sin atribuirle frases. **26 apariciones de cita en «respalda» tras cuatro
  rondas** de un verificador independiente (15 · 6 · 4 · 2 en cada una; ninguna «no-respalda» en ninguna ronda).
- **C6-A.** ν fijo y declarado en la portada y en la sección 1; el bloque de Kupiec imprime 23 excepciones y p = 0,1399
  con ν reestimado, y 12 ventanas sin t.
- **C6-B.** El semáforo es el de 1996 en la ficha y en el bloque, con el multiplicador vigente al lado (MAR32.9, MAR33.42);
  todo capital es el de un banco con este portafolio. Fórmula del capital con el máximo de la víspera y su anatomía.
- **C6-C.** Desviación: la paradoja **no** se invierte entera sin el par de febrero. Se invierten las zonas (7 y 6), pero
  el normal sigue pidiendo 64 995 millones menos, por su VaR; el bloque imprime ahora el capital sin el par, y las cuatro
  frases que decían otra cosa se corrigieron tras la auditoría de cifras.
- **C6-D.** Portada con la convención; el fondo rebalanceado da 25 excepciones y p = 0,0559 en Kupiec y 360 089 millones
  de capital (pérdida simple, la misma del capítulo 5).
- **C6-E.** Críticos de la normal con semillas y rango, los de la t al lado, el EWMA-t juzgado con los dos; el ES exacto
  del 5 da Z₁ = +0,1981 (el plan decía +0,2050, de otra fórmula del ES exacto: se usó la del capítulo 5).
- **C6-F.** Bloque `EJ_FUGA` en la sección 1: 18 excepciones con `arch` y `rugarch`.
- **C6-H.** La promesa del capítulo 2 se corrigió; la semilla que cita el 8 ya existe en el 6; el «lo vuelve a pagar» del 5
  se sostiene ahora que el 6 declara la convención del ES. El **taller 6** queda para una sesión aparte.
- **Fases 3–5.** Derivaciones de LR_ind y de E[Z₁] = E[Z₂] = 0; la de LR_uc ya existía. No se escribió la anatomía de la
  matriz de transición: el presupuesto de peso no alcanzaba (414 KB al cerrar).
- **Cierre.** 24 reglas con `--con-salidas` en los doce capítulos; en pantalla, los dos R3 en Python y en R, el R5 en
  orden, el cuestionario 10/10, 3 de 10 marcando la más corta y 3,83 la de dos puntos, y ninguna fórmula fuera a 375 ni a
  360 px. Tres auditorías con contexto limpio: la de cifras del diff (198 entradas, 7 discrepancias, todas corregidas) y
  dos de estados, que dejaron 42 frases por reescribir —reescritas— y las 361 notas de la línea base en estado final
  (352 resueltas, 9 eliminadas). Registro `06.yaml` con 69 filas.
