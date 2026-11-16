# Plan de mejora del contenido del capítulo 5 — borrador para aprobar

> Escrito el 2026-11-14 por la sesión maestra, sobre la línea base del vault (el mismo proceso que los capítulos 1
> a 4). Archivo: `Material html/05_TDR_Expected_shortfall.html`, commit `45269e4`. **Nada de esto está hecho: es la
> propuesta que el docente aprueba, cambia o recorta.**

## Contexto

El capítulo 5 enseña los cuatro axiomas de coherencia, el contraejemplo de los dos bonos, el ES histórico,
paramétrico y de Montecarlo, el paso de VaR 99 % a ES 97,5 % y los horizontes de liquidez del FRTB. Fija la
**segunda convención declarada del curso** —el ES es el promedio simple de las ruedas que exceden el VaR—, que heredan
el 8, el 15, los talleres T1 y T3, `TDR-U1` y `TDR-08`. Pasa las 24 reglas del verificador con `--con-salidas`. No
tiene **ninguna cita** ni lista de referencias, y lo que la línea base encontró es de **sentido, fuentes y
coherencia**. La falla más seria es de concepto: la garantía que da el capítulo no cubre al estimador que el propio
curso adoptó.

| Medida (línea base, 2026-11-14) | Cifra |
|---|---|
| Afirmaciones inventariadas (tres inventarios, fusionadas por línea) | 337 (57 citadas, 34 criterio, 110 derivadas, 123 ejecutadas, 8 ilustrativas, 5 sin clasificar) |
| Contradichas por los datos, el código, la norma o el propio capítulo | **19** en el inventario, y 5 más que la sesión maestra encontró marcadas como dudosas |
| Dudosas o sin poder juzgar sin leer la fuente | 101 en `revisar` |
| Fórmulas | 23 inventariadas, 13 sin derivación; 13 `Eq` en las secciones, 2 `Derivacion`, 0 `Anatomia` |
| Ejercicios con un defecto de contenido | **4 altos**, 16 medios, 11 bajos |
| Hilos con otros capítulos | 75: 45 se cumplen, 20 a medias, **8 no**, 2 todavía no existen |
| `Cita` · `Referencias` | 0 · 0 |

El detalle está en el vault (etiqueta `linea-base-c05`; la evidencia y los guiones en `Capítulos/Cap 05 - línea
base/`). Lo más grave, **comprobado por la sesión maestra** sobre `datos/bvc_diario.csv` y el texto del FRTB
(`m_chk1.py` a `m_chk4.py`):

1. **La garantía de coherencia es del ES exacto, y el curso usa otro estimador** (`:4286`, `:4165`, `:4233`,
   `:4782`, `:4873`). El capítulo escribe E[L | L > VaR] = (1/(1−α))∫VaR_u du y dice que «son la misma cosa vista desde
   dos lados». Solo lo son si L es continua. La primera escritura —que es también la del `Termino` y la de la
   convención del curso— es la media condicionada, que **no es coherente** en general. Lo dice el propio capítulo sin
   verlo: en el ejemplo de los dos bonos calcula el ES con la segunda escritura (101 264 contra 159 200). Con la
   convención que declara saldría **200 000 contra 200 000**, sin holgura. Sobre 200 000 muestras discretas pequeñas,
   la convención deja de ser subaditiva en **316** y el ES exacto en **ninguna**. Sobre el panel no falla en ninguna
   partición. «Del ES se sabe de antemano que nunca fallará» es verdad de la medida, no de la cifra que el curso
   imprime.
2. **«La brecha crece con el nivel» es falso** (`:4331`). La brecha entre el ES simple y el exacto, con la fórmula
   del propio bloque, es de −120 millones al 97 %, −30 al 97,5 %, −266 al 98 %, −161 al 98,5 % y −884 al 99 %. No es
   monótona. Al 97,5 % sale barata porque la cola pedida, 47,90 ruedas, es casi un entero. Con las últimas 250 ruedas
   la brecha es de −2 367 y −5 217. La convención además **subestima**: el ES exacto al 99 % es 6,710 % y el simple,
   6,599 %.
3. **El capítulo trata al fondo como si le aplicara el FRTB** (`:4693`, `:4790`, `:4454`, `:4660`). Habla de
   «requerimiento», de «capital», de que el FRTB es «la norma» y de que adoptarlo «permite recomprar acciones». Un
   fondo de pensiones no recompra acciones, y no nombra en ningún sitio a la AFP, la Superintendencia ni el SIAR. El
   capítulo 4 ya dejó verificado con la norma vigente que una AFP mide con el **modelo estándar** (CBF 1.1.2.91 a.).
4. **El bloque del FRTB lleva el ES de un día a diez multiplicando por √10, y la norma lo prohíbe** (`:3700`). El
   FRTB de 2016 pide calcular el ES a diez días «over the time interval T without scaling from a shorter horizon».
   Con rendimientos de diez ruedas solapados, el ES plano a diez días son 138 301 millones y no 119 596. El del FRTB
   son 195 859 y no 184 901, y el recargo por iliquidez **+41,6 %** y no +54,6 %. Dos cosas más:
   - Los horizontes no son los de la tabla del FRTB. Esa tabla pone el precio de una acción a **10 días si es de gran
     capitalización y a 20 si no**, y con ella el recargo va de **0 % a 41,4 %**. El capítulo la llama «didáctica»
     en un recuadro, pero la motivación, la `CalloutPro`, la pregunta 10 y la pestaña «La norma» presentan el 54,6 %
     como lo que el FRTB le haría al fondo. Con las 24 asignaciones posibles de {10, 20, 40, 60} va de +49,1 % a
     +83,8 %.
   - «Reducir Banco de Bogotá baja el requerimiento mucho más que reducir cualquier otra del mismo tamaño» es falso con
     el propio bloque (`:4738`). Diez puntos menos de Grupo Sura bajan el total un 15,6 %, y de Banco de Bogotá un
     10,9 %.
5. **La convención `w′r` no se declara, y todo se lleva a pesos multiplicando** (`:3895`, `:4351`, y todas las
   cifras en millones). Con el fondo rebalanceado y componiendo, como ya imprime el capítulo 4:

   | Cifra | En el capítulo | Fondo rebalanceado |
   |---|---|---|
   | ES al 97,5 % | 37 820 | **35 954** |
   | ES al 99 % | 52 792 | **49 654** |
   | Costo de pasar a ES 97,5 % | 5 203 | **4 930** |
   | Lo que el VaR no ve | 20 175 | **18 629** |
   | Brecha de la convención al 99 % | 884 | **817** |

6. **Cifras de la prosa que los datos no sostienen**:
   - «al 97,5 % se queda a siete centésimas del histórico» son **0,345 pp** (`:4347`).
   - El VaR al 99 % «se apoya en una observación» (`:4356`, `:4440`, opción correcta del R4). Son **dos**, la 20.ª y
     la 21.ª peores, y la nota del propio R4 lo dice.
   - Ver los 20 175 millones exigiría un VaR al **99,74 %**, no al 99,58 % (`:4786`). El 99,58 % iguala el ES al
     97,5 %, no el ES al 99 %.
   - En la gráfica de la sección 3 las barras rojas cubren 44 ruedas y no 48 (`:4323`). El color va por el centro de
     cada barra.
   - «La independencia es el caso MÁS favorable a la diversificación» es falso (`:4095`). Con incumplimientos
     excluyentes, la desviación de la cartera baja de 28 267 a 27 672.
   - «El fallo del VaR necesita distribuciones con saltos» también es falso (`:4234`, `:4807`). Con dos Pareto de
     índice 0,5, que son continuas, el VaR al 95 % de la suma es de unos 1 609 contra 800 de la suma de los dos.
   - «Los otros tres axiomas los cumplen casi todas las medidas» lo contradice el acordeón de arriba (`:3999`), y «la
     cartera B recorta las pérdidas medianas» lo contradicen sus escenarios (`:4013`).
7. **Cuatro ejercicios con defecto grave**:
   - **El R1 de la sección 3 no hace en Python lo que la tabla dice.** `int(20 * (1 - 0.90))` vale 1 y no 2, porque
     el producto es 1,9999999999999996, y el ES sale 4,22 en vez de 3,285. En R sí da 2.
   - **El R3 de la sección 2 confunde la medida con su estimador** (punto 1), y su línea correcta es la única que es
     un comentario.
   - **El R5 tiene pares de pasos sin anclar**, y su pista casi resuelve el principio.
   - **La solución del R8 tiene tres afirmaciones falsas**: los «bonos con incumplimiento del capítulo 9», que no
     existen; el 99,58 % atribuido a los 20 175 millones; y «la norma» para el fondo.

   Cuatro más que no son de forma:
   - El laboratorio de la sección 3 pregunta qué pasaría si una de las 250 ruedas fuera el 19 de febrero de 2025, y
     **ya lo es**. Es una de las tres ruedas de la cola al 99 % y pesa el 58 % del ES de la ventana; sin el par de
     febrero, ese ES baja de 7,55 % a 4,57 %.
   - En la pregunta 1 del cuestionario, el distractor «en 99 de cada 100 ruedas la pérdida no superará el 6,599 %»
     es **cierto** sobre el panel (99,74 %).
   - En la pregunta 7, el +16 % se da sin incertidumbre. Con un bootstrap iid su intervalo al 90 % es [4,5 %; 36,0 %]
     (semilla 2026), y el distractor «el error de estimación es del orden del 15 %» no es claramente falso: el error
     estándar relativo del ES es del 10,6 %.
   - «Estimar el ES cuesta el doble de error estándar que el VaR» depende de la semilla. Con ocho semillas, la razón
     va de 1,34 a 2,52 con innovaciones t y de 0,91 a 1,60 con normales. Las dos pestañas dan 2,0 por casualidad.
8. **Lo que se atribuye a Basilea no está leído**:
   - «La condición está escrita en el documento», que el 97,5 % se eligió para que el cambio fuera neutro bajo
     normalidad (`:4601`, `:4606`, pregunta 6). El FRTB de 2016 solo dice que el ES capta la cola «more prudent[ly]».
     La razón del nivel está en los documentos de consulta de 2012–2013, que no están en Zotero.
   - En la línea de tiempo, que Artzner y coautores (1999) introdujeran «el Expected Shortfall» es dudoso: el ES como
     medida coherente general es de Acerbi y Tasche (2002). Y entre 1997 y 2016 van diecinueve años, no «veinte».
   - «En la crisis de 2008 varias mesas descubrieron…» (`:4690`) no tiene fuente.
   - «El ES… exige las pruebas de Acerbi y Székely» (`:4946`) y «es lo que se escribe en la industria» (`:4329`) son
     afirmaciones sobre el mundo.
9. **«En la evaluación del año pasado, la mayoría de los estudiantes calculó bien el ES y menos de uno de cada cuatro…»**
   (`:4838`). Es la misma frase que los capítulos 2 y 4 ya resolvieron: un material que se estrena en 2026-II no tiene
   año pasado.
10. **Tres capítulos dicen del 5 lo que el 5 no dice**:
    - El **6** aplica Z₁ = +0,2487 al «ES al 97,5 %, 37 820 millones» (`06:4811`, `06:5306`, `06:5353`). Ese Z₁ es
      del ES al 99 % móvil con ventanas de 250 ruedas.
    - El **7** afirma que el ES «no admite esta aritmética» y que la varianza es la única medida repartible
      (`07:5310`). El 5 dice lo contrario: el ES es homogéneo y el reparto de Euler vale para él.
    - El **taller 5** pide una tabla de cuatro métodos y tres niveles que el capítulo no tiene (`TDR-05.qmd:81`).
    - Además, el R8 no aparece en la tabla de niveles de IA de la evaluación.

## Decisiones que necesita el docente

| | Pregunta | Recomendación |
|---|---|---|
| **C5-A** | ¿Qué se hace con la convención del ES, ahora que se sabe que no es coherente? | **Se queda y se declara lo que es**, como en los capítulos 1, 7 y 8: el curso promedia las ruedas que exceden el VaR, que es la media condicionada. La garantía de coherencia es del ES exacto, que el bloque de la sección 3 ya imprime al lado. Cambiar la convención movería cifras que citan el 8, el 15, T1, T3, `TDR-U1` y `TDR-08`. Lo que sí cambia: (a) la ecuación de la sección 3 lleva la hipótesis de continuidad y las dos escrituras se separan; (b) el ejemplo de los bonos imprime las dos, 101 264 y 200 000, que es el mejor argumento del capítulo para no confundirlas; (c) «nunca fallará» se dice del ES, no de la cifra del curso, en las cinco frases que lo afirman; (d) «la brecha crece con el nivel» se reescribe con la tabla de niveles. |
| **C5-B** | ¿Cómo se habla del FRTB sobre un fondo de pensiones? | **Como lo que le pasaría a un banco con este portafolio**, dicho una vez en la sección 4 y respetado en adelante: el fondo mide con el modelo estándar de la CBF (lo que el capítulo 4 ya verificó), y el FRTB es el marco de los bancos con modelo interno. «Requerimiento» y «capital» quedan solo en esa hipótesis, y «recomprar acciones» sale. |
| **C5-C** | ¿El bloque del FRTB? | **Medir el ES a diez días como pide la norma**, con rendimientos de diez ruedas solapados (+41,6 %), e imprimir al lado lo que da la raíz (+54,6 %): es la misma lección del capítulo 4 con el ES en vez del VaR. Los horizontes didácticos se mantienen, pero el bloque imprime también los de la tabla (0 % a 41,4 %) y el rango de las 24 asignaciones, y la motivación, la `CalloutPro`, la pregunta 10 y la pestaña «La norma» dejan de presentar el recargo como el del FRTB. La frase sobre Banco de Bogotá se corrige con la cifra de Grupo Sura. |
| **C5-D** | ¿Se declara `w′r` y se añade la columna exacta? | **Sí, como en el 4**: la portada declara la convención y el bloque de la sección 3 imprime al lado el fondo rebalanceado (35 954 · 49 654 · 4 930 · 18 629 · 817). Ninguna cifra de la convención se toca. |
| **C5-E** | ¿Qué fuentes se leen? | Tanda 06. **Ya en Zotero y de acceso abierto**: el FRTB de 2016 y MAR33, ya leídos en parte, que respaldan el 97,5 %, la fórmula de agregación, la tabla de horizontes y el cálculo sin escalar; y Acerbi y Székely (2014), que tiene preimpresión. **Ya en Zotero sin acceso**: Artzner y coautores (1997 y 1999). Si el docente tiene el artículo de 1999 se citan los axiomas con su página; si no, se usa la preimpresión de los autores, declarada como tal. **Nuevas, a importar**: el documento de consulta del FRTB de 2013 (BCBS 265), que es donde vive la razón del 97,5 %, y Acerbi y Tasche (2002), *On the coherence of expected shortfall*, que es la fuente de la hipótesis de continuidad y de que la media condicionada no es coherente. Las dos tienen versión abierta. Lo que no se pueda leer sale del capítulo, como el 3 hizo con los «115 fondos». |
| **C5-F** | ¿Qué se hace con la incertidumbre de las cifras históricas? | **Imprimirla donde la conclusión depende de ella**: un bootstrap del +16 % en el bloque de la sección 4, y la razón de errores estándar del Montecarlo como rango sobre varias semillas, no como «el doble». Es la sexta convención del curso aplicada a la cifra que el capítulo más repite. |
| **C5-G** | ¿Lo que la línea base encontró fuera del 5? | Lo que es **una línea** se corrige aquí en la fase 7: el Z₁ del capítulo 6 (tres frases), la frase del 7 sobre el ES y la varianza, y la tabla de niveles de IA. El **taller 5** se revisa en una sesión aparte, después de este capítulo. |

## Fases

Mismo orden que en los cuatro anteriores: fuentes antes de la prosa, exactitud antes de la ampliación, y el capítulo
entero antes de la coherencia hacia afuera. Cada fase cierra con el verificador en verde y un commit.

### Fase 0 · Preparación
- Exportar `referencias.json` desde Zotero y poner `<Referencias />` al final de la evaluación.
- Reunir los pasajes ya verificados que el 5 puede reutilizar: el FRTB de 2016 (portada y párrafo 181(c)), la CBF
  (1.1.2.87 y 1.1.2.91) y la enmienda de Basilea de 1996.

### Fase 1 · Fuentes
- La tanda 06 (C5-E) por el circuito de siempre: lector con contexto limpio que copia el pasaje con página, frase con
  `<Cita>` y verificador independiente **hasta «respalda»**.
- Las 12 en `fuente-candidata` pasan a `verificada` o se reescriben, y las 101 en `revisar` se resuelven una por una.

### Fase 2 · Exactitud
Las contradichas y los cuatro ejercicios altos, sin ampliar nada. Una lista cerrada:
- **Portada:** la convención (C5-D); «veinte años»; el hito de 1999.
- **Sección 1:** «casi todas las medidas»; «recorta las pérdidas medianas».
- **Sección 2:**
  - la independencia como caso más favorable;
  - «el 4 % es la única cifra que importa»;
  - las dos escrituras del ES en el cierre de la derivación (C5-A b);
  - el R3 sobre medida y estimador;
  - «necesita saltos», en el impacto del R3.
- **Sección 3:**
  - la ecuación con su hipótesis;
  - «crece con el nivel»;
  - «siete centésimas»;
  - las 48 barras;
  - «una observación», en el R4 y en dos frases;
  - el R1 en Python, cambiando el `int()` por un redondeo que dé 2;
  - el laboratorio y su pregunta sobre el 19 de febrero;
  - el «doble» (C5-F).
- **Sección 4:** la razón del 97,5 % con su fuente o fuera; «requerimiento» (C5-B); el 99,58 % bien atribuido.
- **Sección 5:** el bloque (C5-C); Banco de Bogotá; la crisis de 2008 con fuente o fuera; «la norma» en el R8; el
  capítulo 9 en el R8; el R5 con sus pares anclados.
- **Evaluación:** «la evaluación del año pasado»; las preguntas 1, 7 y 10; el R8 en la tabla de IA.

### Fase 3 · Secciones 1 y 2
- Los axiomas sobre pérdidas, con su convención de signo, la mención de que Artzner los escribe sobre valores finales,
  y «casi seguramente» donde haga falta.
- La derivación de la franja 1 − √α < p < 1 − α, que hoy solo aparece en el laboratorio.
- Por qué la homogeneidad es la que hace que el reparto por componentes sume, con el puente a Euler del capítulo 4.

### Fase 4 · Sección 3
- La **`Derivacion` del ES exacto de una muestra**, que hoy solo existe en el código: completar la cola hasta la masa
  1 − α con el VaR. Es la que hace legible la convención y su brecha.
- Una **`Anatomia` de las dos escrituras del ES**, con lo que cada una vale sobre los bonos y sobre el panel.
- La t: la fórmula con t_α² sin ambigüedad y la escala dentro.
- μ como media de la pérdida, que en el 4 era la del rendimiento.

### Fase 5 · Secciones 4 y 5
- El bootstrap del +16 % (C5-F) y la equivalencia ES 97,5 ≈ VaR 99 bajo la normal, derivada en dos líneas: φ(z₀,₉₇₅)/0,025
  = 2,3378 contra z₀,₉₉ = 2,3263.
- El R2 de la sección 4: que ES 97,5 ≈ VaR 99 **no** implica cola normal, con un contraejemplo de cuerpo uniforme y saltos
  raros.
- La fórmula del FRTB con T y los LH_j definidos, y una `Anatomia` de sus sumandos.

### Fase 6 · Portada, cierre y evaluación
- La línea de tiempo con `<Cita>` en cada hito que se pueda leer; lo que no, fuera.
- Las pestañas del resumen y el `Pipeline` con cifras y destinos que existen.
- Volver a medir las reglas 13–17 y las pistas de forma. El 5 era el margen más estrecho de la regla 14 (la «d» en 7 de
  15) y quedó al límite de la 16 por el conector causal: **cualquier enunciado que se toque se vuelve a medir**.

### Fase 7 · Coherencia hacia afuera (C5-G)
- El Z₁ del capítulo 6; la frase del 7 sobre el ES y la varianza; la tabla de niveles de IA. Lo que no sea una línea va a
  una sesión aparte.

### Fase 8 · Cierre
- `verificar.py --con-salidas` con las 24 reglas.
- Recorrido en el navegador: las cinco secciones, los dos laboratorios barridos, las gráficas con su pie al lado, la
  consola y 375 px.
- Cada pareja cita–pasaje vuelve al verificador hasta quedar en «respalda».
- Un agente con contexto limpio audita **todas las cifras nuevas del diff del commit** que no sean salidas `#>`.
- Otro agente con contexto limpio decide **nota por nota** el estado final de las 337 afirmaciones, incluidas las que la
  mejora escriba.
- `CLAUDE.md` con lo que el capítulo 5 deja dicho para los otros.

## Auditoría del propio plan (2026-11-14)
Antes de pedir la aprobación, la sesión maestra recalculó todas las cifras de este plan que venían de los inventarios.
Los guiones son `m_chk1.py` a `m_chk4.py`, en la carpeta de la línea base del vault. Lo recalculado:
- el fondo rebalanceado y las cinco cifras de la tabla;
- la brecha por nivel con la fórmula del bloque;
- el ES a diez días solapado y el recargo, con la tabla real y con las 24 asignaciones;
- la reducción de diez puntos por emisor;
- la ventana de 250 ruedas con el par de febrero y sin él;
- el 99,74 % y el 0,345;
- el bootstrap;
- la razón de errores estándar con ocho semillas;
- las dos dependencias;
- el contraejemplo de Pareto;
- el int() del R1;
- el contraejemplo de subaditividad de la convención, que se reejecutó.

El pasaje del FRTB sobre «without scaling from a shorter horizon» y la tabla de horizontes de las acciones se leyeron
en el texto descargado de la norma. Todas se sostienen, con tres matices:
- El bootstrap depende de la semilla: los inventarios dieron [3,8 %; 35,4 %] y aquí [4,5 %; 36,0 %]. El plan da el de
  la semilla 2026.
- Hay **dos fórmulas** de «ES exacto». La del bloque completa la cola con el VaR, y la alternativa, con la rueda
  siguiente. En el panel completo casi no difieren, pero con 250 ruedas dan −2 367 y −2 340. Este plan usa la del
  bloque.
- El contraejemplo de Pareto da 1 609 y no 1 599, que es simulación.

Queda dicho: la razón del 97,5 % la cité de memoria al razonar y **no** la he leído; el plan no le atribuye nada
hasta que la tanda 06 la lea.

## Modelos y agentes
| Trabajo | Quién |
|---|---|
| Redacción, integración, cada punto de control | Sesión maestra (Opus) |
| Leer y verificar cada pareja afirmación–pasaje, en contexto limpio | Opus, esfuerzo alto (D07) |
| Barridos y recálculo de cifras | Sonnet |
| Recorrido en el navegador y medición de pistas | Sesión maestra |

## Peso
El capítulo pesa **351 KB** contra el tope de 420: quedan **69 KB**. Los capítulos 1 a 4 crecieron entre 24 y 55 KB con
un trabajo parecido, así que el presupuesto es de **45 KB**, medido al cerrar cada fase.

## Verificación
- Verificador en verde con las 24 reglas, con el intérprete del entorno.
- Toda cifra nueva sale de un bloque ejecutado o de un recálculo archivado en el vault, y **toda cifra que la prosa
  afirme la imprime un bloque**.
- Cada `<Cita>` con su fila en el registro y su pasaje leído; ninguna pareja se queda sin «respalda».
- Ninguna afirmación de la línea base en `revisar` ni en `sin-clasificar`.
- En pantalla:
  - las cinco secciones y los dos R3 en los dos lenguajes;
  - los dos R1 reproducibles a mano, y el de la sección 3 ejecutado en Python;
  - el laboratorio de los bonos barrido;
  - el cuestionario con la respuesta (10/10) y con las estrategias de la opción más corta, el «:», el conector causal y
    la negación (3–4 de 10);
  - 375 px.

## Registro de ejecución (2026-11-16)
Aprobado tal cual el 2026-11-14. Las ocho fases están hechas en la rama `claude/course-content-improvement-4a310a`:
`7fd5096` (fases 0–7) y `276e35e` (cierre).

**Lo que salió distinto del plan, y por qué:**
- **C5-E.** Artzner y coautores (1999) no se pudo leer: la descarga se denegó y no se buscó otra vía. Los axiomas y
  la línea de tiempo se citan con Acerbi y Tasche (2002), que los enuncian. La tanda quedó como la **05** (no la 06,
  que el plan suponía) con `bcbs2013frtb` y `acerbi2002`; MAR33 se leyó en bis.org, en Chrome, el 2026-11-16.
- **C5-C.** MAR33.12 dice que la tabla de horizontes es un **piso** que se puede alargar mesa por mesa con la razón
  documentada y la aprobación del supervisor: la asignación del capítulo cabe ahí, y se mantuvo con esa base en vez
  de presentarla como ajena a la norma. Lo que sí estaba mal era escalar el ES de un día por √10.
- **C5-F.** En lugar del bootstrap del +16 %, que habría sido un tercer bloque que simula con cifras distintas en cada
  pestaña, el bloque deja fuera un año a la vez (determinista): de +8,0 % a +28,4 %. Y el Montecarlo pone a prueba la
  segunda razón del documento de 2013: el ES al 97,5 % no sale más estable que el VaR al 99 % (1,0 a 1,4 veces su
  error estándar).
- **La «brecha exacta» del bloque es una cota.** La primera ronda del verificador mostró que la expresión del
  corolario 4.3 con el VaR interpolado no es el ES exacto sino una cota superior (263 y 159 donde el bloque dice 266
  y 161 al 98 y 98,5 %). No se cambió la fórmula, porque es la del capítulo 8; se dice y se imprime la otra.
- **La media condicionada son dos.** La segunda ronda encontró que la de la literatura incluye los casos justo en el
  VaR y sí se rompe en los dos bonos (2 080, 4 160, 100 082); la convención del curso es la estricta. El bloque de la
  sección 2 imprime las dos.

**Verificación, punto por punto:**
- 24 reglas con `--con-salidas` en los doce capítulos; 395 KB.
- 16 pares (clave, loc) citados, sus 23 apariciones en «respalda» tras cinco rondas de un verificador independiente
  con contexto limpio.
- Toda cifra nueva sale de un bloque: las que vivían en la prosa (la partición del R3, la ventana de 250 ruedas, las
  dos medias, el fondo rebalanceado, la brecha a cinco niveles, el año por año) se imprimen ahora.
- Las 337 afirmaciones de la línea base en estado final (326 resueltas, 11 eliminadas, ninguna en `revisar` ni sin
  clase), decididas por dos auditores con contexto limpio; 34 que quedaron por reescribir o revisar se corrigieron en
  `276e35e`.
- Auditoría de cifras sobre el diff de `7fd5096`: 180 entradas, 151 coinciden, 3 discrepaban y 2 no tenían bloque,
  todas corregidas. Auditoría de cierre sobre el diff de `276e35e`: 53 entradas, ninguna cifra mal; corregidos el
  comentario ambiguo sobre la calibración a tensión, la opción correcta del cuestionario que era la única con «:»
  de su pregunta, la «enmienda de 1996» que el capítulo no citaba (ahora con la cita del capítulo 4, verificada otra
  vez en una quinta ronda) y tres frases sobre el mundo sin fuente.
- El registro `05.yaml` tiene 43 filas: las 16 notas de cita y 27 notas de la línea base cubiertas por ellas.
- En pantalla: los dos R3 de la sección 2 en Python y en R, el R5 en orden, el cuestionario 10/10 con la respuesta y
  3/10 marcando la más corta, y a 375 px ninguna fórmula ni casilla fuera de la pantalla. Las cuatro fórmulas con
  `\;` de una sola contrabarra se cazaron ahí.
- Capítulos 6 y 7: el Z₁ y la frase del reparto corregidos. Queda para la mejora del 6: sus 0,385 % y 0,325 % sin
  bloque. El taller 5 (`TDR-05.qmd:81` pide una tabla de cuatro métodos y tres niveles que el capítulo no tiene)
  queda para una sesión aparte.
