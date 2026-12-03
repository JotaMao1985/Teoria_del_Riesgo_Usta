# Plan de mejora del contenido del capítulo 9 — borrador para aprobar

> Escrito el 2026-12-02 por la sesión maestra, sobre la línea base del vault (el mismo proceso que los capítulos 1
> a 8). Archivo: `Material html/09_TDR_Bonos_y_curvas.html`, commit `58dd1c6` (el capítulo no cambia desde
> `65ac6b5`). **Nada de esto está hecho: es la propuesta que el docente aprueba, cambia o recorta.**

## Contexto

El capítulo 9 abre la renta fija:

- valora el tramo de TES del fondo (tres bonos de estudio a 2, 5 y 10 años);
- separa la TIR, el cupón y el precio;
- construye la spot, la forward y la par;
- recupera la curva por bootstrapping y por Nelson-Siegel;
- termina leyendo 23 años de la curva del Banco de la República.

Ya pasó por dos auditorías (2026-09-30 y 2026-10-07), que cambiaron la convención de la curva a efectiva anual y
cerraron 5 graves y 13 medios. Tiene explicación de fórmulas (18 `<Eq>`, cinco `Derivacion` y tres `Anatomia`) y
pasa las 24 reglas con `--con-salidas`. No tiene **ninguna cita** ni lista de referencias.

Lo que encontró la línea base es menos grave que en el 8 —ningún resultado del capítulo se da vuelta— y se
concentra en tres frentes:

- **la evidencia de la octava convención** descansa en diez tasas copiadas de un informe sin fuente;
- **lo que el capítulo dice del Banco** —cómo construye hoy su curva— se apoya en un documento de 2002 que el
  mismo capítulo dice que ya no describe la serie;
- **dos lecturas de cifras** que no dicen lo que el capítulo les hace decir: un error de índices en la sección 5 y
  la pendiente de la curva presentada como riesgo del tramo.

| Medida (línea base, 2026-12-02) | Cifra |
|---|---|
| Afirmaciones inventariadas (tres inventarios, fusionadas por línea) | 329 (68 citadas, 26 criterio, 114 derivadas, 109 ejecutadas, 8 ilustrativas, 4 sin clasificar) |
| Contradichas por los datos, el código o el propio capítulo | **3** |
| Dudosas o sin poder juzgar sin leer la fuente | 72 en `revisar` (27 dudosas, 45 sin poder juzgar) |
| Fórmulas | 23 inventariadas, 8 sin derivación |
| Ejercicios con un defecto de contenido | 0 altos, **3 medios**, 8 bajos (de 24 revisados) |
| Hilos con otros capítulos | 60: 55 se cumplen, 4 a medias, **1 no** |
| `Cita` · `Referencias` | 0 · 0 |
| Peso | **392 KB** de 420 |

El detalle está en el vault: etiqueta `linea-base-c09`, con la evidencia y los guiones en `Capítulos/Cap 09 - línea
base/`. Lo más grave lo **recalculó la sesión maestra**, en `m_chk1.py` y `m_chk2.py`.

### 1. La prueba de la octava convención usa tasas que no están en ninguna parte

La sección 1 (`:4484–4510`) y el bloque `EJ_SEN` sostienen que la curva del Banco se lee en efectiva valorando diez
TES el 30/09/2025 contra sus tasas del SEN: −8 pb de error medio en el tramo 2030–2033 en efectiva, +56 en continua.
Esas diez tasas van **literales en el código**, con la nota «informe MarTES del 30/09/2025, Banco de Bogotá, con
fuente Banco de la República». El informe no está en Zotero ni en `datos/`. Los vencimientos y los cupones sí
cuadran con el archivo de diciembre.

El repositorio ya tiene algo mejor: las **6 199 operaciones del SEN de diciembre de 2025**, congeladas en
`datos/sen_tes_dic2025.csv` y en Zotero (`banrep-sen-2025`). La prosa ya las usa —«+6 pb de media contra +89 en
continua» y «50 pb de raíz del error cuadrático medio hasta diez años y 19 más allá»—, pero **ningún bloque del 9
las imprime**. `m_chk1.py` las rehace con los dieciséis TES del 30/12/2025:

| Error medio de la TIR de la curva contra la del SEN | Efectiva | Continua | RMSE ≤ 10 años · > 10 |
|---|---|---|---|
| Mediana de las operaciones del día, 16 TES | **+6,4** | +89,4 | 50 · 19 |
| Ídem, sin el TES de 2026 (una sola operación, +130 pb) | −1,9 | +82,4 | 31 · 19 |
| Ponderada por nominal, 16 TES | +5,8 | +88,8 | 50 · 20 |
| Última operación del día, 16 TES | +0,7 | +83,6 | 50 · 19 |
| Última, sin el TES de 2026 | −8,0 | +76,3 | 30 · 19 |

**La convención resiste cualquier agregación**: efectiva entre −8 y +6 pb, continua entre +76 y +89. Lo que no
resiste es la cifra suelta: el «+6» exige la mediana, y el «50 pb» lo hace un TES con una operación.

### 2. Lo que el capítulo dice que hace el Banco

Tres frases en presente describen cómo construye hoy el Banco su curva: «parte de los precios de los TES que se
negocian en el SEN y busca la curva que mejor los reproduce» (`:4430`), y «ajusta sobre todos los TES a la vez»
(`:4505`, `:5199`, `:5271`). La única fuente nombrada es Arango, Melo y Vásquez (2002), y el mismo capítulo dice
(`:5179`) que ese documento ya no describe la serie, porque pedía estimar los cuatro parámetros a diario y hoy τ
viene fijo. Al documento se le atribuyen además cuatro ecuaciones (A.1.2.2, A.1.2.3, A.1.2.4 y A.1.2.6) y que «fundó
su metodología». Su nota en el vault está en nivel «metadatos»: nadie lo ha leído con página.

### 3. Dos lecturas de cifras que no dicen lo que el texto dice

**El error de índices de la sección 5** (`:5260–5263`, contradicha). `B5.familia` guarda
`[τ, β0, β1, β2, s(0,5), s(2), s(20), s(30), tramo]`, y la prosa lee el índice 6 —s(20)— como «la tasa a dos años»
y el 5 —s(2)— como «la de seis meses». El navegador pinta «la tasa a dos años va de 10,7085 % a 13,2743 %» en una
frase que dice que las curvas «casi no se separan». Lo correcto: s(2) va de **11,8227 a 12,0628 %** y s(0,5) de
**10,6621 a 10,9994 %**. Los índices del tramo y de s(30) del mismo párrafo están bien. Ninguna regla lo ve: el JSX
interpola cifras que sí existen.

**La pendiente como riesgo del tramo** (`:5433` y la pregunta 10, `:5674`). El capítulo dice que el segundo
componente —12,63 % de la varianza desde 2018, 16,18 % desde 2003— «es el movimiento que deja más expuesto a quien
se cubre solo contra el nivel». Esos porcentajes son de la varianza de los **tres vértices**. `m_chk2.py` regresa el
P&L mensual del tramo sobre los componentes:

| P&L mensual del tramo | Con el 1.º | Con el 1.º y el 2.º | Con los tres |
|---|---|---|---|
| Desde 2018 (95 meses) | R² 0,954 | 0,965 | 0,971 |
| Desde 2003 (275 meses) | 0,959 | 0,962 | 0,971 |

La pendiente le añade **un punto** de R² al P&L del tramo. El capítulo 10 cubre con un solo bono el 94,5 % de la
varianza mensual, que es lo mismo visto desde la cobertura.

### 4. Ejercicios

| Ejercicio | Defecto |
|---|---|
| Pregunta 10 (`:5673`) | La justificación del punto 3. |
| Pregunta 7 (`:5643`) | El distractor «bootstrapping y Nelson-Siegel son equivalentes» es casi cierto en el experimento —el mercado sale de una curva Nelson-Siegel, y ajustar Nelson-Siegel la devuelve con 0,006 pb—, y la justificación dice que un índice corrido daría «puntos enteros» (medido: de 0,60 a 6,1 pp). |
| R7 de la sección 1 (`:4533`) | Pide «tres o cuatro frases» y la solución trae cuatro párrafos; nombra a Precia y PiP Colombia sin fuente; «tramo» en dos sentidos (el del fondo y el de 2030–2033). |
| Bajos | La pregunta 5 dice «el solapamiento no lo explica» (más fuerte que la sección 3: 15 de 22 tiene p = 0,0669); la pregunta 1 dice «unos 60 pb» y la prosa «unos 70» (medido: 43 a 72, media 61,5); la pregunta 6 afirma la UVR en efectiva como hecho; el 12,2747 % del R6 sale de la spot redondeada (sin redondear, 12,2746); el segundo R2 de la sección 2 apunta a un punto que la gráfica no marca. |

### 5. Otras contradicciones, dudas e hilos

- **El precio «es lo único que se negocia»** (`:4436`, contradicha): el propio capítulo dice que el TES se cotiza por
  su TIR (`:4514`, `:4637`), y el SEN registra las dos.
- **«Los extremos fallan también»** (`:4504`): el TES de 2027 no es un extremo (el corto es el de 2026) y el de 2036
  falla más que el de 2050.
- **La UVR leída en efectiva** (`:5503`, pregunta 6): la convención se contrastó contra precios solo para la curva de
  pesos; la inflación implícita depende de ese supuesto.
- **La forward instantánea** (`:4846–4857`, `:5208`): 13,68 % y «sube hasta 9,6 años» los calcula solo el navegador;
  ningún bloque.
- **Cifras que solo viven en la prosa**: junio de 2023 (+23, +152 y −358 millones), 154 de 192 meses, 9,739 % y 1 440
  millones, el Sharpe de Grupo Sura, +50,46 y −50,23 pb, los 1 026 y 1 695 millones del R3. Todas reproducidas y
  correctas; ninguna la imprime un bloque.
- **La portada**: «no es un pronóstico» contra «no es un pronóstico insesgado» de la sección 3; «veintidós años» (el
  archivo cubre 23; los 22 son de los pares); D-D «la usan los capítulos 3 y 7» y tres líneas más abajo el 11 y el 12;
  «bootstrapping(construcción secuencial)» sin espacio en pantalla; «pb» nunca se define y aparece 115 veces.
- **Notación**: f(m) es la forward instantánea en la sección 3 (r + m·r′) y la forward de la forma Nelson-Siegel en la
  5; «carga», «nivel», «pendiente» y «curvatura» se usan para Nelson-Siegel y para los componentes principales; s va
  como fracción en las fórmulas y en porcentaje en el código; la tasa par se usa en la sección 2 y se define en la 4.
- **Hilo que no se cumple**: la tarjeta del capítulo 3 (`03_TDR_CAPM.html:5017`) promete que el 9 trae «un activo que
  baja el suelo de la sección 4», y el 9 no trata diversificación.
- **Sin fuente**: Precia y PiP Colombia; la encuesta de expectativas y la inflación implícita «que el Banco publica»;
  la IBR; Litterman y Scheinkman; la fecha de emisión de los TES de 2028, 2030 y 2034; la prima por plazo; el cupón
  semestral de los bonos del Tesoro de EE. UU. Nelson y Siegel (1987) y Hull (2022) están en Zotero **sin acceso**.
- **La resolución de los TES** (1002 de 2026, art. 5, numerales 3, 10 y 11) respalda el cupón anual, NL/365 y la TIR
  efectiva, y el capítulo **no la cita**.

### 6. Lo que pedía la segunda revisión y sigue pendiente

- **M14 · el mercado de TES**. El capítulo no nombra al Ministerio de Hacienda, ni las subastas, ni los creadores de
  mercado, ni a los inversionistas extranjeros, y «qué mueve la curva» se responde solo con componentes principales.
- **M15 · la carga**. D-D ocupa unas 600 palabras (portada `:4341–4348` y sección 6 `:5448–5497`); la sección 5
  «no ajusta nada»; el R7 de la sección 6 pregunta si hay que rehacer los capítulos 3 y 7, que es una decisión del
  curso y no del comité.

## Decisiones que necesita el docente

| | Pregunta | Recomendación |
|---|---|---|
| **C9-A** | ¿Con qué se prueba la octava convención? | **Con el SEN de diciembre, que está congelado y en Zotero.** `EJ_SEN` pasa a leer `datos/sen_tes_dic2025.csv` el 30/12/2025 e imprime el error medio en efectiva y en continua con la mediana del día, con y sin el TES de 2026, y la RMSE por tramos. Las diez tasas de septiembre salen del código y de la prosa, y con ellas el −8 / +56. Es casi neutro en peso: cambia un bloque por otro. *Alternativa*: dar de alta el informe MarTES en Zotero si es público y conservar septiembre como segunda fecha. |
| **C9-B** | ¿Qué se le atribuye al Banco? | **Se lee Arango, Melo y Vásquez (2002) con página**, y se le atribuye solo lo que dice, en pasado: el método con que el Banco empezó. Lo que el Banco hace hoy se dice con la ficha de la serie en SUAMECA (`banrep-curva-tes`) o **no se dice**: «la curva se comporta como efectiva» es lo que se midió; «el Banco ajusta sobre todos los TES negociados» queda solo si una fuente vigente lo dice. |
| **C9-C** | ¿La pendiente? | **Se mide sobre el tramo, no sobre los vértices.** El bloque de la sección 6 imprime el R² del P&L mensual del tramo con uno, dos y tres componentes, y la prosa y la pregunta 10 dicen lo que eso significa: para **este** tramo el nivel es casi todo el riesgo, y la pendiente importa a quien tenga posiciones en sentidos opuestos a lo largo de la curva. |
| **C9-D** | ¿El mercado de TES (M14)? | **Un plegable corto en la sección 1, solo con lo que se pueda citar**: quién emite y qué dice la resolución vigente (Resolución 1002 de 2026), dónde se negocia (SEN y MEC, Banco de la República) y quién valora (los proveedores de precios, con la CBF parte 3, cap. 4). Subastas, creadores de mercado y extranjeros entran solo si hay fuente oficial abierta (el Ministerio de Hacienda publica el programa de creadores de mercado); si no, se nombran como pendiente. Unos 3 KB. «Qué mueve la curva» con inflación y tasa de política **no** se añade: pide datos que el panel no tiene. |
| **C9-E** | ¿La carga (M15)? | **Plegar D-D** en un `Accordion` con `EJ_DD` dentro (el T2 usa `rf_6m_*`: se pliega, no se quita), y **reescribir el R7 de la sección 6 para el comité**. El ajuste real de Nelson-Siegel sobre los 16 TES del SEN **no**: es lo más pertinente para Estadística, pero cuesta de 6 a 8 KB y no hay sitio (ver C9-G). Queda propuesto para el taller 9. |
| **C9-F** | ¿La UVR? | **Se declara como supuesto no contrastado**, en la frase de `:5503` y en la pregunta 6. Contrastarla exigiría congelar los TES UVR del SEN, que es otra descarga y otro bloque. |
| **C9-G** | ¿Y el peso? | El capítulo pesa 392 KB: quedan **28**. Presupuesto de **12 KB** netos, para citas, referencias, el plegable de C9-D y las líneas nuevas de los bloques (C9-A neutro, C9-C ~1 KB, las cifras que hoy solo viven en la prosa ~3 KB). Si no cabe, se hace como en el 7: un commit aparte que reduce la sangría, sin tocar ningún carácter que no sea espacio. |
| **C9-H** | ¿Lo que la línea base encontró fuera del 9? | **Aquí**, en la fase 5: la tarjeta del capítulo 3 (una línea) y `CLAUDE.md` (la evidencia de la octava convención y «tres anatomías»). **Sesión aparte**: el taller 9, que pide las tasas de septiembre. |

## Fases

Mismo orden que en los ocho anteriores: fuentes antes de la prosa, exactitud antes de la ampliación, y el capítulo
entero antes de la coherencia hacia afuera. Cada fase cierra con el verificador en verde, el peso medido y un commit.

### Fase 0 · Preparación
- Descargas (con esta aprobación): el PDF de Arango, Melo y Vásquez (2002), *Borradores de Economía* 196, desde el
  repositorio del Banco de la República; la Resolución 1002 de 2026 desde el Ministerio de Hacienda; y, si existe, el
  documento del programa de creadores de mercado. Cada uno en su carpeta del vault, con su SHA-256.
- Tanda 09 a Zotero, solo con lo que falte (la resolución y Arango ya están): las fuentes de C9-D.
- Exportar `referencias.json` y poner `<Referencias />` al final de la evaluación.

### Fase 1 · Fuentes
- Un lector con contexto limpio copia cada pasaje con página; la frase recibe su `<Cita>`; un verificador
  independiente la revisa **hasta «respalda»**.
- Las 68 citadas pasan a `verificada` o se reescriben, y las 72 en `revisar` se resuelven una por una.
- Nelson y Siegel (1987) y Hull (2022) sin acceso: se nombran sin atribuirles frases, como Christoffersen en el 6.

### Fase 2 · Exactitud
Las 3 contradichas y los tres ejercicios medios, sin ampliar nada. Una lista cerrada:
- **Portada:** «no es un pronóstico»; veintidós/veintitrés años; los capítulos de D-D; el espacio de
  «bootstrapping»; «pb» definido la primera vez.
- **Sección 1:** `EJ_SEN` y su prosa (C9-A); el Banco en presente (C9-B); «lo único que se negocia»; «los extremos»;
  «unos 70 pb»; «cotizan bajo la par»; el R7.
- **Sección 2:** «la resta no tiene sentido»; «en buena parte»; la tasa par antes de definirla; el punto sin marcar.
- **Sección 3:** la forward instantánea impresa por un bloque; el conteo por año de origen contra por mes en que rige.
- **Sección 4:** «el primero que se enseña»; «cuatro decimales» como decisión del experimento.
- **Sección 5:** los índices de `B5.familia`; τ «dice a qué plazo» (la joroba está en 1,79 τ).
- **Sección 6:** la pendiente (C9-C); la UVR (C9-F); la tasa de política en 2023.
- **Evaluación:** las preguntas 1, 5, 6, 7 y 10; el R6 sin redondeo; el recuadro «todo lo que se pregunta salió de un
  bloque», con las cifras de las justificaciones impresas por un bloque.

### Fase 3 · Fórmulas y notación
- f(m) con un nombre por sentido; «carga» y «nivel/pendiente/curvatura» dichos de qué modelo; s como fracción o
  porcentaje declarado una vez; A_τ definida; la fórmula de la tasa par escrita donde se usa.

### Fase 4 · Portada, cierre, evaluación y ampliación
- El plegable del mercado de TES (C9-D) y el pliegue de D-D (C9-E).
- Volver a medir las reglas 13–17 y las pistas de forma: **cualquier enunciado que se toque se vuelve a medir**, y el
  R6 se vuelve a barrer si cambian sus cifras.

### Fase 5 · Coherencia hacia afuera (C9-H)
- La tarjeta del capítulo 3 y `CLAUDE.md`. El taller 9, a una sesión aparte.

### Fase 6 · Cierre
- `verificar.py --con-salidas` con las 24 reglas.
- Recorrido en el navegador: las seis secciones, los laboratorios barridos (τ de 0,5 a 15 y los desplazamientos del
  tramo), las gráficas con su pie al lado, la consola y 375 px.
- Cada pareja cita–pasaje vuelve al verificador hasta quedar en «respalda».
- Un agente con contexto limpio audita **todas las cifras nuevas del diff del commit** que no sean salidas `#>`.
- Otros dos deciden **nota por nota** el estado final de las 329 afirmaciones, incluidas las que escriba la mejora.
- `CLAUDE.md` con lo que el capítulo 9 deja dicho para los otros.

## Auditoría del propio plan (2026-12-02)
Antes de pedir la aprobación, la sesión maestra recalculó las dos cifras de este plan que más pesan:

| Guion | Qué recalcula |
|---|---|
| `m_chk1.py` | La curva del 30/12/2025 contra los 16 TES del SEN, en efectiva y en continua, con tres agregaciones de la TIR del día y con y sin el TES de 2026 |
| `m_chk2.py` | El R² del P&L mensual del tramo sobre los componentes principales de los cambios de los tres vértices, desde 2003 y desde 2018 |

Las dos confirman a los inventarios. El error de índices de la sección 5 se comprobó leyendo `B5.familia` contra la
prosa. **No** se recalcularon, y vienen de un inventario: el Newey-West de la forward (t = 2,86), los 0,006 pb de la
pregunta 7, la joroba en 1,79 τ, y las cifras sin bloque de la lista del punto 5, que los inventarios A y C
reprodujeron por separado.

## Modelos y agentes
| Trabajo | Quién |
|---|---|
| Redacción, integración, cada punto de control | Sesión maestra (Opus) |
| Leer y verificar cada pareja afirmación–pasaje, en contexto limpio | Opus, esfuerzo alto (D07) |
| Barridos y recálculo de cifras | Sonnet |
| Recorrido en el navegador y medición de pistas | Sesión maestra |

## Peso
El capítulo pesa **392 KB** contra el tope de 420: quedan **28 KB**. El presupuesto es de **12 KB** netos (C9-G),
medido al cerrar cada fase.

## Verificación
- Verificador en verde con las 24 reglas, con el intérprete del entorno.
- Toda cifra nueva sale de un bloque ejecutado o de un recálculo archivado en el vault, y **toda cifra que la prosa
  afirme la imprime un bloque**.
- Toda cita en «respalda» por un verificador independiente; `verificada` solo para citas.
- Las 329 afirmaciones de la línea base en estado final, sin ninguna en `revisar`.
- Los R3 respondidos en pantalla en los dos lenguajes, el R5 en orden y el R6 emparejado.
- El cuestionario: 10/10 con la respuesta, y 3 o 4 de 10 marcando la más corta y la de dos puntos.
- 375 px sin fórmulas fuera.

## Registro de ejecución (2026-12-02)

Aprobado tal cual el 2026-12-02. Todo en el commit que sigue a este plan.

**Fase 0.** Se descargaron, con su SHA-256 en el vault (`Capítulos/Cap 09 - línea base/fuentes/`), el PDF de Arango,
Melo y Vásquez (2002) y la Resolución 1002 de 2026, y se guardaron las fichas de SUAMECA de las series 15272, 15275,
15278 y 15281. **No hizo falta ninguna fuente nueva en Zotero**: el plegable del mercado se cita entero con la
resolución y la ficha. `<Referencias />` al final de la evaluación.

**Fase 1.** Un lector con contexto limpio copió los pasajes (70 afirmaciones, 16 temas). Lo que cambió el plan: **la
ficha de SUAMECA ya declara la capitalización** («términos efectivos anuales»), así que C9-A pasó de «probar» a
«confirmar» y **C9-F dejó de ser un supuesto**: la ficha de la UVR dice lo mismo, y se cita. 17 pares cita–pasaje en
«respalda» tras tres rondas de un verificador independiente (22 de 27 en la primera; los cinco parciales y dos matices
de exactitud volvieron).

**Fase 2.** `EJ_SEN` lee el SEN del 30/12/2025 (C9-A); el Banco en presente se ata a su ficha y Arango se dice en
pasado (C9-B); los índices de `B5.familia`; `EJ_HISTORIA` imprime el R² del P&L del tramo (C9-C); `EJ_FORWARD` imprime
la forward instantánea máxima y el 2020–2024 sin 2021; las preguntas 1, 2, 3, 5, 6, 7 y 10; las siete gráficas con su
fuente; la portada.

**Fase 3.** A_τ definida donde se usa. **No se renombró f(m)**: la de la sección 3 y la de Nelson-Siegel son la misma
forward instantánea continua.

**Fase 4.** El plegable «El mercado de TES en una página» (C9-D) y la tasa del curso plegada, con el R7 de la sección 6
reescrito para el comité (C9-E). El ajuste real de Nelson-Siegel, no.

**Fase 5.** La tarjeta del capítulo 3; `datos/MANIFIESTO.md` y su plantilla en `descargar.py` (la ficha que «no lo
dice», el contraste de septiembre, el ajuste de 2021); `CLAUDE.md`. **El taller 9 queda para una sesión aparte.**

**Fase 6.** 24 reglas con `--con-salidas` en los doce capítulos; en pantalla, las ocho secciones sin errores de
consola, el plegable y la lista de referencias, 10/10 en el cuestionario (la más corta acierta 2 de 10) y ninguna
fórmula fuera de su caja a 375 px. La auditoría de cifras (34 recálculos) no encontró ningún error numérico y dejó cinco
redacciones; las dos de estados, 25 frases de la línea base y 5 nuevas por reescribir, y se reescribieron. **Las 329
afirmaciones en estado final** (316 resueltas, 13 eliminadas): 34 citadas cubiertas por las citas nuevas —el registro
`09.yaml` tiene 51 filas— y 27 reclasificadas como derivadas.

**Desviaciones.**
- Peso: 392 → 407 KB contra un presupuesto de 12 KB; se gastaron unos 15.
- C9-F: cita en lugar de supuesto declarado (arriba).
- Precia y PiP Colombia salieron sin reemplazo, y la Circular Básica Financiera ya no se cita en el R7: no hizo falta
  abrir el visor.
- La auditoría de cifras se hizo sobre el diff anterior a las reescrituras de las auditorías de estados; esas
  reescrituras no traen cifras nuevas salvo los 24 y 34 pb de la sección 5 (diferencias de cifras que el capítulo
  imprime) y el +0,70 que imprime `EJ_FORWARD`.
