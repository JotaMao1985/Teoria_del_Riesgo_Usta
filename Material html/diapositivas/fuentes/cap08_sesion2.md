---
modulo: ../../08_TDR_Optimizacion_CVaR.html
salida: ../08_TDR_Optimizacion_CVaR_sesion2.html
agenda: si
etiqueta: Sesión 2 de 2 · 90 min
asignatura: Teoría del Riesgo
subtitulo: ¿Vale la pena? — cuánto gana optimizar la cola sobre este fondo, por qué casi no cambia nada y sobre cuántos datos se apoya
objetivo: Al salir, usted sabrá cuánto gana de verdad la cartera de mínima CVaR y cuánto de eso se consigue cambiando de w′μ, por qué sobre cuatro acciones casi coincide con la de mínima varianza, cuándo dejaría de coincidir y cuántos escenarios deciden de verdad el número que se lleva al comité.
---

<!--
  Capítulo 8 · Optimización CVaR · sesión 2 de 2 (90 min).
  Retoma la sección 3 por la columna exacta y cubre las secciones 4 y 5, la
  decisión del comité y el taller 8.
  Toda cifra en millones que sale de los escenarios es de la convención w′μ;
  donde el capítulo imprime la exacta, va al lado. Los CVaR de las secciones 3 a 5
  salen del estadístico de orden.
  Las cifras llevan espacio de no separación (U+00A0) antes del % y en los miles.
-->

# Lo que la cartera vale en pesos {seccion=sec3}

> La cartera de mínima CVaR ya está calculada. Hoy la pregunta es otra: cuánto vale lo que gana, y si vale la pena.

???
Abrir preguntando quién movió el laboratorio del nivel α (R9 de la sección 4). Lo que hayan visto se retoma en la sección 4.

## El programa de la sesión 1 devolvió una cartera y un número

$$ \begin{aligned} \min_{w,\,\zeta,\,u} \;\; & \zeta + \frac{1}{(1-\alpha)S}\sum_{s} u_s \\[4pt] \text{sujeto a} \;\; & u_s \geq -w^\top r_s - \zeta, \quad u_s \geq 0, \\ & \mathbf{1}^\top w = 1, \quad w \geq 0 \end{aligned} $$

- Mínima CVaR: **19,36 · 34,61 · 16,43 · 29,60**, con ζ* = 2,7215 %
- CVaR al 97,5 %: **4,5815 %**, contra 4,6067 % de la mínima varianza y 4,7311 % de la declarada

???
Un repaso de tres minutos. Pedir a alguien que explique por qué cambiar el máximo por u es exacto: cada u entra con coeficiente positivo y el problema se minimiza. Si nadie lo recuerda, volver a esa diapositiva de la sesión 1 antes de seguir.

## Cada pieza del programa con lo que hace {.pregunta etiqueta="R6 · Emparejar" columnas=2:3}

1. La variable auxiliar ζ
2. Las variables de exceso u_s
3. El factor 1/((1 − α)S)
4. El par u_s ≥ L_s − ζ y u_s ≥ 0

|||

- **a.** Vuelve la suma de los excesos un promedio de cola
- **b.** Es el corte propuesto; en el óptimo resulta ser el VaR
- **c.** Existen para escribir el máximo sin la palabra máximo
- **d.** Traduce max(0, ·) a lenguaje lineal, porque el objetivo lo empuja hacia abajo

::: respuesta
1-b · 2-c · 3-a · 4-d
:::

???
Es el R6 de la sección 3, con las descripciones recortadas a su núcleo: el material las trae completas; la derecha va en el orden del material, que deja una sola pareja en su fila. Sirve de calentamiento: dos minutos, en parejas.

## Una cifra de los escenarios en millones no es dinero de nadie

| Cartera | Convención w′μ | Lo que el fondo cobra |
|---|---|---|
| Declarada | 37 849 | **35 982** |
| Mínima varianza | 36 854 | **35 016** |
| Mínima CVaR | 36 652 | **34 870** |

CVaR al 97,5 %, en millones sobre los 800 000. Los logarítmicos no agregan entre activos: la columna exacta sale de los retornos simples.

???
Es la séptima convención del curso, declarada en el capítulo 7. El bloque de la sección 3 imprime las dos columnas al lado. El capítulo conserva la convención, como el resto del curso, y añade la columna exacta, como hicieron el capítulo 1 y el 7. Y la pérdida exacta también es lineal en w, así que el mismo programa la puede minimizar: dos diapositivas más adelante.

## Optimizar la cola gana 201 millones; a igual w′μ, solo 7

::: tarjetas
### En la convención
**201 millones** de cola menos que la mínima varianza
### Sobre lo que el fondo cobra
**147 millones**: un 27 % menos
### Con el mismo w′μ
**7 millones**: lo demás solo se consigue con un w′μ más alto
:::

> La media misma explica unos 15 millones; los otros cerca de 180 son que la cartera de mayor w′μ tiene, además, una cola menos alejada de su media.

???
Las tres cifras salen del bloque de la sección 3: «201 millones en la convención, 147 exactos» y, en la línea siguiente, el mismo programa con la restricción de que rinda lo mismo que la mínima varianza, que gana 7. El programa de la sesión 1 no fija el w′μ, así que podía bajar la cola moviéndose a otro, y es lo que hizo: 6,78 % contra 6,32 %. Pero casi nada de eso es la media misma: subirla resta de la cola su valor diario, el w′μ diario por el fondo, unos 15 millones, que el mismo bloque imprime. Los otros cerca de 180 son la forma de la cola de esa cartera: otro punto de la frontera, que es lo que la sección 4 ve. Lo que pagó: 0,07 pp de volatilidad, 24,00 % contra 23,93 %. Y frente a la cartera vigente rinde menos, 6,78 % contra 7,69 %: el R7 del final lo usa. Pedir que anoten las tres: el R7 y el R8 hablan de «201 millones», y se refieren a la convención.

## Decidir con la convención cuesta 49 millones; reportar con ella se equivoca en 1 783 {.idea}

La pérdida exacta también es lineal en w, así que el mismo programa la optimiza: **17,93 · 33,44 · 17,80 · 30,83**. La convención es barata para elegir la cartera y cara para contar lo que se pierde con ella: **36 veces** más.

???
Es el mismo hallazgo del capítulo 1 con su acumulado: lo que sale barato sobre una dispersión puede ser ruinoso sobre un nivel. Preguntar qué cifra llevarían al comité. La respuesta es la exacta para reportar, y cualquiera de las dos para decidir.

# Media-CVaR contra media-varianza {seccion=sec4}

> Las dos fronteras se dibujan en el mismo par de ejes, y hay que mirar dos veces para ver que son dos.

???
El resultado honesto de esta sección es incómodo para el capítulo: sobre este panel, las dos casi no se distinguen.

## Los dos problemas comparten las restricciones; solo cambia el objetivo

$$ \begin{aligned} & \text{media-varianza:} && \min_{w}\; w^\top \Sigma\, w \\[6pt] & \text{media-CVaR:} && \min_{w,\,\zeta,\,u}\; \zeta + \tfrac{1}{(1-\alpha)S}\textstyle\sum_s u_s \\[6pt] & \text{los dos:} && \mu^\top w = \tau, \quad \mathbf{1}^\top w = 1, \quad w \geq 0 \\[6pt] & \text{solo el segundo:} && u_s \geq L_s - \zeta, \quad u_s \geq 0 \end{aligned} $$

Se fija un retorno objetivo τ, se resuelven los dos y se repite con siete valores, de 6,78 % a 12,88 %.

???
τ va en letra griega porque R ya es la matriz de escenarios en todos los bloques. El de arriba es cuadrático y el de abajo lineal: esa es la diferencia de forma. La de fondo es la de la siguiente diapositiva.

## Uno decide con diez números y el otro con 1 916 ruedas

| | Media-varianza | Media-CVaR |
|---|---|---|
| Objetivo | \(w^\top \Sigma\, w\) | \(\zeta + \tfrac{1}{(1-\alpha)S}\sum_s u_s\) |
| Qué usa del panel | las diez cifras de Σ | cada rueda por separado |
| Tamaño | 4 variables | 1 921 variables |
| Dos paneles con la misma Σ | la misma cartera | otra, si sus colas difieren |

???
Es la anatomía de la sección 4. Las dos usan la misma μ y la misma Σ, con la misma ventana declarada: la comparación mide el objetivo, no el estimador.

## Una frontera es una fila más: la del retorno objetivo

```python min_cvar() · sección 4 {resaltar=4-5}
def min_cvar(objetivo=None):
    w, z, u = cp.Variable(4), cp.Variable(), cp.Variable(S)
    restr = [u >= -(R @ w) - z, u >= 0, cp.sum(w) == 1, w >= 0]
    if objetivo is not None:
        restr.append(mu @ w == objetivo)
    cp.Problem(cp.Minimize(z + cp.sum(u) / ((1 - alfa) * S)),
               restr).solve(solver="HIGHS")
    return np.maximum(np.array(w.value).ravel(), 0)
```

`min_var()` es la misma función con `cp.quad_form(w, cp.psd_wrap(Sig))` como objetivo. Las dos carteras se miden después **con la misma vara**: el CVaR al 97,5 %.

???
La llamada a `solve` se partió en dos líneas para que quepa; el bloque entero está en la sección 4. La restricción es una igualdad, `==`, igual que en la fórmula. La cartera media-CVaR gana por construcción: la pregunta es por cuánto.

## Las dos fronteras van tan juntas que el trazo punteado apenas se separa

![Las dos fronteras, medidas en CVaR al 97,5 %. Rosa, la que optimiza la cola; morada punteada, la que optimiza la varianza. En el extremo derecho coinciden: 100 % en ISA.](recursos/cap08/cap8-fronteras.json){alto=440}

???
En el último retorno objetivo, el 12,88 %, coinciden exactamente porque al pedir el máximo retorno posible solo hay una cartera que lo consigue, y los dos problemas devuelven esa.

## Optimizar la cola gana entre 23 y 219 millones; dos ruedas defectuosas mueven 1 692

![Lo que gana optimizar la cola en vez de la varianza, para cada retorno objetivo, en millones de la convención w′μ.](recursos/cap08/cap8-brecha.json){alto=420}

???
El máximo, 219 millones, cae en el retorno objetivo del 10,85 %: el 0,03 % del fondo. Aquí sí se compara a igual retorno, y por eso las cifras son pequeñas: en el primer punto, el retorno de la mínima CVaR, son 23. Para calibrar, con la misma vara: quitar el par defectuoso del 19 y el 20 de febrero de 2025, dos ruedas de 1 916, mueve esta cola 1 692 millones al 97,5 %. Un defecto declarado del panel pesa casi ocho veces más que todo lo que gana cambiar de criterio. Aquí conviene abrir el laboratorio del nivel α (R9 de la sección 4): lo que gana optimizar la cola va de 1 millón en el 90,5 % a 3 976 en el 99,5 %, y la mínima varianza deja de proteger mejor que la declarada entre el 98,5 % y el 99 %.

## ¿Qué haría que dejaran de parecerse? {.pregunta etiqueta="R2 · Predice el efecto"}

Sobre este panel, las dos fronteras dan carteras que difieren, como mucho, en 219 millones de cola. ¿Qué cambio en el problema las separaría?

::: respuesta
Meter en la cartera un activo de **pago asimétrico**, como una opción vendida. Rompe la simetría sobre la que descansa la coincidencia, y ahí la varianza deja de describir el riesgo.
:::

???
Los distractores del material: bajar α al 90 %, alargar la ventana a veinte años o añadir el tope del 30 % por emisor. Si alguien propone subir el nivel, concederle la mitad: también las separa —en el laboratorio la brecha llega a 3 976 millones al 99,5 %—, pero por otra razón: con menos ruedas en la cola, la cartera la deciden unos pocos días y se vuelve frágil, no más informativa.

## Con retornos elípticos, las dos fronteras serían la misma

- Bajo una normal o una t multivariada, el CVaR vale −w′μ más un múltiplo fijo de la volatilidad
- **A igual retorno**, el CVaR y la varianza dan los mismos pesos
- Que este panel sea elíptico **no está demostrado ni descartado**
- Al 97,5 %, para elegir pesos, se comporta como si lo fuera

::: warn Cuándo dejarían de parecerse
Con pagos asimétricos la varianza describe mal el riesgo: en los dos bonos del capítulo 5, el VaR de la cartera excede la suma de los VaR en 102 000 millones.
:::

???
Es la caja «Por qué se parecen tanto, y cuándo dejarían de parecerse», de la sección 4. Ni la curtosis de 25,77 ni la asimetría de −0,512 del capítulo 1 lo descartan: una t multivariada también puede tener esa curtosis, y con colas tan pesadas esa asimetría muestral no se distingue de cero. El capítulo 12 trae uno de esos activos asimétricos: una call vendida, con su cobertura. Con cuatro acciones, la respuesta honesta es la que dice la gráfica.

## Con el mismo retorno, los dos dan casi la misma cartera

```python A · media-varianza (capítulo 7) {resaltar=5-6}
w = cp.Variable(4)
cp.Problem(cp.Minimize(cp.quad_form(w, Sig)),
           [cp.sum(w) == 1, w >= 0,
            mu @ w == 0.067839]).solve()
# ECO 21.50  BOG 34.21  SUR 15.92  ISA 28.37
# CVaR 97,5 % 4.5844 %   volatilidad 23.99 %
```

```python B · media-CVaR (este capítulo) {resaltar=6-7}
w, z, u = cp.Variable(4), cp.Variable(), cp.Variable(S)
cp.Problem(cp.Minimize(z + cp.sum(u)/((1-alfa)*S)),
           [u >= -(R @ w) - z, u >= 0,
            cp.sum(w) == 1, w >= 0,
            mu @ w == 0.067839]).solve()
# ECO 19.36  BOG 34.61  SUR 16.43  ISA 29.60
# CVaR 97,5 % 4.5815 %   volatilidad 24.00 %
```

???
Es el `Comparador` del R4 de la sección 4, con el retorno objetivo de la cartera de mínima CVaR, 6,7839 %. Uno tiene cuatro variables y una matriz de 4 × 4; el otro, 1 921 variables y una fila por rueda. Pedir que lean los pesos en voz alta y digan dónde está la diferencia: 2,14 pp en Ecopetrol.

## ¿Qué conclusión se sostiene? {.pregunta etiqueta="R4 · Comparación"}

Las dos carteras difieren en **2,14 pp** en Ecopetrol, y su CVaR, en **0,0029 pp**: unos 23 millones.

::: respuesta
Que sobre este panel y al 97,5 % las dos formulaciones dan casi la misma cartera, y que eso es un resultado **de estos datos**, no de las medidas. «No hace falta aquí» no es lo mismo que «no hace falta».
:::

???
Los distractores del material: «miden lo mismo y la diferencia es ruido numérico», «Rockafellar-Uryasev no aporta nada en la práctica» y «23 millones es despreciable, la elección es estética». Saberlo tiene valor: en este fondo y a este nivel, el programa de 1 921 variables se puede sustituir por el de cuatro perdiendo poco, entre 23 y 219 millones de cola. A niveles más altos la cola la deciden menos ruedas y las dos se separan. Lo que no se sostiene es generalizarlo.

# Cuántos escenarios mandan {seccion=sec5}

> La matriz de covarianzas usa las 1 916 ruedas para estimar diez números; la cola usa las 48 peores para estimar uno. El objetivo es mejor y el estimador, más pobre.

???
Esa es la asimetría que el capítulo declara antes de recomendar nada.

## Con 250 ruedas al 99 %, dos ruedas y media deciden la cartera del fondo {.idea}

Un fondo de 800 000 millones. Un promedio de dos ruedas y media es un estimador, pero uno que depende de muy pocas ruedas, y una sola puede moverlo mucho.

???
Es lo que produce un optimizador CVaR alimentado con la ventana regulatoria de 250 ruedas del capítulo 6. Dejar la frase en el aire unos segundos.

## La cola tiene cuarenta veces menos datos que la covarianza

$$ n_{\text{cola}} = (1-\alpha)\,S \qquad\text{frente a}\qquad n_{\Sigma} = S \qquad\Longrightarrow\qquad \frac{n_{\Sigma}}{n_{\text{cola}}} = \frac{1}{1-\alpha} $$

- No depende del panel, solo del nivel: **40** veces al 97,5 % y **100** al 99 %
- La medida que el capítulo defiende se estima con muchos menos datos que la que critica
- Las dos cosas son ciertas a la vez, y por eso el capítulo **no** termina con «adopte el CVaR»

???
Subir el nivel por prudencia reduce la fracción de la cola: la prudencia del nivel se paga en precisión del estimador. Y aumentar S con escenarios simulados de un modelo ajustado a los mismos datos agranda el panel sin añadir evidencia.

## Cuántos escenarios deciden el número, según la ventana y el nivel

| Ventana | 95 % | 97,5 % | 99 % |
|---|---|---|---|
| 250 ruedas | 12,5 | **6,3** | **2,5** |
| 500 | 25,0 | 12,5 | 5,0 |
| 1 000 | 50,0 | 25,0 | 10,0 |
| 1 916, el panel | 95,8 | **47,9** | 19,2 |

Es el conteo que el curso exige reportar junto a toda cifra estimada sobre una cola.

???
Es la primera tabla del bloque de la sección 5. Con la ventana de 250 ruedas al 97,5 %, la cola son 6,3 escenarios: el panel entero da 47,9, que ya es poco al lado de las 1 916 que alimentan una matriz de covarianzas.

## Año por año, las dos carteras se separan hasta 23 pp con seis ruedas en la cola

![Barras: distancia máxima entre la cartera de mínima CVaR y la de mínima varianza, por año. Línea: ruedas que caen en la cola de ese año, unas seis.](recursos/cap08/cap8-anos.json){alto=430}

???
Van de 5,14 pp en 2021 a 23,26 pp en 2025; la de 2025 contiene el par de febrero, y sin esas dos ruedas son 19,20. Con seis observaciones en la cola, esa separación dice más de esas seis ruedas que de la cola. Y la mínima varianza también se mueve, y no poco: su peso en el Banco de Bogotá va del 24,11 % de 2022 al 66,27 % de 2025. La separación de cada año mezcla dos estimadores frágiles, no uno.

## Dos ruedas de 1 916 mueven el CVaR al 99 % en 3 777 millones

| Nivel | Con el par | Sin el par | Brecha (millones) |
|---|---|---|---|
| 95 % | 3,6254 % | 3,5122 % | 905 |
| 97,5 % | 4,7311 % | 4,5196 % | 1 692 |
| 99 % | 6,7095 % | 6,2373 % | **3 777** |

El 19 de febrero de 2025 es la **segunda peor rueda** del panel; el 20, la mejor. Solo una de las dos entra en la cola.

???
Es el par de cotizaciones defectuosas del 19 y el 20 de febrero de 2025, declarado en el manifiesto y no corregido. Cartera declarada; millones de la convención w′μ. En términos relativos el par mueve más la varianza, un 11,0 % —pesa cuadrados, y esas dos ruedas están entre las más grandes del panel—, que la cola al 99 %, un 7,6 %; el capítulo 7 midió 1,27 pp de volatilidad sobre 25,02. Lo grave es la escala de lo que está en juego: 3 777 millones de cola al 99 % contra los 1 724 que gana optimizarla a ese nivel.

## Fuera de la muestra, la mínima CVaR no gana en ninguna de las ocho particiones

| Se estima en → se mide en | Gana al 97,5 % | Gana al 99 % |
|---|---|---|
| 1.ª mitad → 2.ª | declarada | declarada |
| 2.ª mitad → 1.ª | mínima varianza | mínima varianza |
| años pares → impares | mínima varianza | mínima varianza |
| años impares → pares | declarada | declarada |

Lo que la cola le enseña al optimizador dentro de la muestra no sobrevive a cambiar de muestra.

???
Es la cuarta parte del bloque de la sección 5: estima las tres carteras en una parte del panel y mide su CVaR en la otra, con cuatro particiones y a los dos niveles. La declarada gana cuatro y la de mínima varianza las otras cuatro. Preguntar antes de mostrar la tabla cuántas creen que gana la de mínima CVaR. Transición: si no gana fuera de muestra, ¿qué es lo que aprende dentro?

## Un optimizador de cola hereda concentrados los defectos del panel que son ruedas extremas

::: danger La consecuencia para quien tenga que firmar
En una cola solo hay ruedas extremas. La sesión 1 tiene el ejemplo: el resultado del 99 % lo decide la escisión del Banco de Bogotá, que el panel no ajusta.
:::

- La regla del capítulo 4 —diagnosticar el panel y declarar qué se hace con cada anomalía— deja de ser higiene y pasa a ser **parte del cálculo**
- La del capítulo 7 —declarar la ventana antes de estimar— se endurece: aquí se declaran la ventana **y el nivel**

???
Los dos juntos deciden cuántos datos hay de verdad detrás del número. Es la caja de la sección 5, que nombra los dos defectos de ese tipo: el par de febrero y las escisiones que el cierre ajustado no recoge.

## ¿Qué dos pasos, hechos tarde, arruinan una optimización de cola? {.pregunta etiqueta="R5 · Procedimiento"}

Un área de riesgo arma una cartera de mínima CVaR en nueve pasos: declarar, diagnosticar, construir los escenarios, contar la cola, resolver, verificar, comparar, repetir y llevarla al comité.

::: respuesta
**Contar la cola**: hacerlo al final es descubrir que se estimó un promedio con seis observaciones después de presentarlo. **Verificar la solución**: el óptimo del programa tiene que coincidir con el CVaR recalculado sobre los pesos; si no, se optimizó otra cosa, como en el R3 de la cola fijada.
:::

???
Es el R5 de la sección 3, convertido en pregunta abierta; el ordenamiento completo de los nueve pasos se hace en el material. Contar antes puede llevar a bajar el nivel o a alargar la ventana, y esa es una decisión metodológica, no un ajuste.

## ¿Qué hace mal este código? {.pregunta etiqueta="R3 · Audita a la IA"}

Se le pidió a un modelo una optimización CVaR **histórica** del fondo. Monta el programa de la sección 3 tal cual. ¿Qué línea falla, y qué error es?

```python Lo que devolvió el modelo
r = np.log(precios[acciones]).diff().dropna()
rng = np.random.default_rng(2026)
R = rng.multivariate_normal(r.mean(), r.cov(), 100_000) * 100

w = min_cvar(R, alfa)        # el programa lineal de la seccion 3
print("Optimizacion CVaR historica al 97,5 %:", (w * 100).round(2))
```

::: respuesta
La de `R`: los escenarios salen de una normal, y nadie comprobó ese supuesto contra una curtosis de 25,77. **Supuesto no verificado.** Peor: bajo una normal, **a igual retorno**, minimizar el CVaR es minimizar la varianza. Reporta 3,5142 % donde la historia da **4,6012 %**.
:::

???
Se quitaron los `import` y las líneas que leen el panel y fijan `alfa`; en el material la línea defectuosa es la 10. Devuelve 21,08 · 37,57 · 15,98 · 25,36, a 0,56 pp de la mínima varianza. De esa distancia, 0,45 pp son el término de la media —el bloque de la sección 5 resuelve sin simular el mínimo de la normal: 20,85 · 37,68 · 15,96 · 25,51— y el resto es error de simulación. Son 8 696 millones de cola sin reportar: el informe diría 28 114 donde los datos dicen 36 810. Y en R ni siquiera arranca: el andamio de `lpSolve` es denso, y con cien mil escenarios la matriz pide del orden de 80 GB. Los R3 son de nivel 1, sin IA.

## ¿Debe el fondo adoptar la optimización CVaR? {.pregunta etiqueta="R7 · Interpretación"}

El comité pregunta si conviene fijar los pesos con este criterio. Con todo lo medido, ¿qué respuesta se sostiene?

::: respuesta
Gana poco —**201 millones** en la convención, 7 a igual w′μ— sobre 47,9 ruedas, y fuera de la muestra no gana ninguna partición. La decisión no se toma con esa cifra, sino con lo que el fondo vaya a comprar mañana: si entran pagos asimétricos, cambia.
:::

???
Los distractores del material: «sí, sin reservas: el CVaR es coherente», «no, porque 201 millones no pagan el rebalanceo» y «posponerla hasta tener más eventos extremos». El segundo esconde una trampa: una reducción de una medida de riesgo y un gasto recurrente no se restan, y el capítulo no midió ese costo. Y hay un uso del CVaR que no depende de nada de esto: medirlo, sin optimizar.

## ¿Compensa la complejidad? Hay tres preguntas que se confunden {.pregunta etiqueta="R8 · Justifica"}

El área de inversiones propone adoptar la optimización CVaR como criterio permanente. Antes de responder, separe tres preguntas:

::: tarjetas {.paso}
### ¿Medir la cola?
Sí: el ES exacto es coherente y medirlo cuesta ordenar una serie. Basilea lo exige a los bancos con modelos internos, no al fondo.
### ¿Optimizarla con estas cuatro acciones?
No compensa: 201 millones, 7 a igual w′μ, sobre 47,9 ruedas y sin ganar fuera de la muestra.
### ¿Tener el programa escrito?
Sí, y es la que importa: el día que entre una opción vendida, la varianza no describirá esos pagos.
:::

???
Las tarjetas salen de una en una: pedir la respuesta a cada pregunta antes de revelarla. Lo que no es defendible: presentar los 201 millones sin decir sobre cuántas ruedas se calcularon, o descartar el método por su resultado en un panel de cuatro acciones. El fondo mide con el modelo estándar de la Superintendencia, y por eso el ES de Basilea no le obliga. Al 99 % la cifra crece, pero la deciden 19,2 ruedas. El R8 admite IA con bitácora.

## El criterio no se adopta por lo que gana hoy, sino por lo que hace posible mañana {.idea}

Montar el programa lineal es trabajo de una vez. No tenerlo, el día que la cartera traiga pagos asimétricos, deja al fondo sin forma de optimizar su cola, porque la varianza no describe esos pagos.

???
Es el cierre de la solución del R8. El capítulo 12 trae uno de esos activos: una call vendida.

# Cierre y taller {seccion=eval}

## Lo que se llevan hoy {.cierre}

- Lo que gana optimizar la cola se consigue casi todo cambiando de w′μ: 201 millones en la convención, **7** a igual w′μ, y ninguna partición ganada fuera de la muestra
- Una cifra de los escenarios no es dinero: decidir con la convención cuesta 49 millones, y reportar con ella se equivoca en 1 783
- Sobre cuatro acciones las dos fronteras casi coinciden: «no hace falta aquí» no es «no hace falta», y con pagos asimétricos dejan de coincidir
- Toda cifra de cola va con su conteo: 47,9 ruedas, o 2,5 con 250 ruedas al 99 %
- Un optimizador de cola hereda concentrados los defectos del panel que son ruedas extremas

???
Volver a la pregunta del principio, ¿vale la pena?: sobre este fondo, optimizar la cola no; medirla sí, y tener el programa escrito también. El cuestionario integrador de diez preguntas y el R7 «La nota que acompaña a la cartera» están en la sección de evaluación del material: dejarlos para antes del taller.

## El taller 8 pide reproducir, auditar y recomendar {columnas=3:2}

1. **Reproducir el capítulo**, tras declarar nivel, ventana y restricciones
2. **Su propio nivel y su propia ventana**, con el conteo de la cola
3. **Los dos errores** que el capítulo audita
4. **Lo que ninguna formulación promete**
5. **Auditar a la IA**
6. **La bitácora** de prompts
7. **La recomendación** y el acta

|||

::: info Nivel de IA 3, con bitácora
Puede usar IA para explorar, depurar y redactar si registra cada intercambio. La **parte 5** es de nivel 1: auditar a la IA no se le pide a la IA.
:::

???
Se entrega el HTML renderizado desde el `.qmd`, con todos los bloques ejecutados; se califica igual en R, con `lpSolve`, que en Python, con `cvxpy`. Un taller sin bitácora se califica sobre cero. Para la transición al capítulo 9: se acaban las acciones y empiezan los flujos con fecha; un bono no tiene precio hasta que alguien descuenta sus flujos con una curva.
