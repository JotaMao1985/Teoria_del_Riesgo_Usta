/* ============================================================================
   CONTENIDO DEL TALLER DE LA UNIDAD 3 · «Cubrir, prestar, aguantar»
   Se ensambla con `armar_taller.py --taller T4`. Las cifras que el enunciado
   muestra salen de `D`, que el constructor genera con su lista blanca: **ninguna
   se escribe aquí a mano**. A diferencia del T3, este taller se resuelve
   programando sobre los datos públicos del curso: casi ninguna cifra viaja.

   ⚠️ Los comentarios de este archivo VIAJAN AL HTML que abre el estudiante:
   Babel corre en el navegador y el JSX se embebe como texto. Aquí no se escribe
   nunca qué le sale a un fondo, a un emisor o a una partición. Eso vive en
   `talleres/clave/T4/`.

   ⚠️ Un enunciado o un pie de gráfica solo afirma lo que vale para todas las
   combinaciones: la tabla de hechos de la clave de cifras dice cuáles. Es la
   zona ciega 6 del material.
============================================================================ */

const CONFIG = {
    numero: 'T4',
    titulo: 'Cubrir, prestar, aguantar',
    subtitulo: 'Taller calificado de la unidad 3 · una cobertura con derivados, un modelo de crédito validado y la cola del fondo',
    unidad: 'Unidad 3 · capítulos 11 a 15',
    horas: 6,
    ra: 'RA7 a RA9',
    docente: 'Javier Mauricio Sierra',
    storageKey: 'tdr_t4_seccion',
};

/* Lo que `Entrega` comprueba. Cada id tiene que existir como componente y tener
   entrada en la clave y en la rúbrica. P7.3 pesa cero: es un requisito. */
const INVENTARIO = [
    { id: 'P0.1', tipo: 'abierta', bloque: 0, peso: 3, minPalabras: 80 },
    { id: 'P0.2', tipo: 'abierta', bloque: 0, peso: 2, minPalabras: 60 },
    { id: 'P1.1', tipo: 'abierta', bloque: 1, peso: 3, minPalabras: 50 },
    { id: 'P1.2', tipo: 'abierta', bloque: 1, peso: 4, minPalabras: 80 },
    { id: 'P1.3', tipo: 'abierta', bloque: 1, peso: 4, minPalabras: 70 },
    { id: 'P1.4', tipo: 'abierta', bloque: 1, peso: 4, minPalabras: 70 },
    { id: 'P2.1', tipo: 'abierta', bloque: 2, peso: 7, minPalabras: 100 },
    { id: 'P2.2', tipo: 'abierta', bloque: 2, peso: 8, minPalabras: 100 },
    { id: 'P3.1', tipo: 'abierta', bloque: 3, peso: 2, minPalabras: 30 },
    { id: 'P3.2', tipo: 'abierta', bloque: 3, peso: 6, minPalabras: 90 },
    { id: 'P3.3', tipo: 'abierta', bloque: 3, peso: 4, minPalabras: 60 },
    { id: 'P3.4', tipo: 'abierta', bloque: 3, peso: 3, minPalabras: 60 },
    { id: 'P4.1', tipo: 'abierta', bloque: 4, peso: 6, minPalabras: 90 },
    { id: 'P4.2', tipo: 'abierta', bloque: 4, peso: 5, minPalabras: 80 },
    { id: 'P4.3', tipo: 'abierta', bloque: 4, peso: 4, minPalabras: 50 },
    { id: 'P5.1', tipo: 'abierta', bloque: 5, peso: 5, minPalabras: 80 },
    { id: 'P5.2', tipo: 'abierta', bloque: 5, peso: 5, minPalabras: 70 },
    { id: 'P5.3', tipo: 'abierta', bloque: 5, peso: 5, minPalabras: 80 },
    { id: 'P6.1', tipo: 'abierta', bloque: 6, peso: 9, minPalabras: 220 },
    { id: 'P6.2', tipo: 'abierta', bloque: 6, peso: 3, minPalabras: 70 },
    { id: 'P7.1', tipo: 'abierta', bloque: 7, peso: 6, minPalabras: 150 },
    { id: 'P7.2', tipo: 'abierta', bloque: 7, peso: 2, minPalabras: 60 },
    { id: 'P7.3', tipo: 'abierta', bloque: 7, peso: 0, minPalabras: 12 },
];

/* ---------------------------------------------------------------- utilidades
   `miles` con espacio, como los capítulos 7 y 11, y el signo menos tipográfico. */
const dec = (x, n = 2) => {
    const s = Number(x).toFixed(n).replace('.', ',');
    return s.startsWith('-') && Number(s.replace(',', '.')) !== 0 ? '−' + s.slice(1) : s.replace('-', '');
};
const miles = (x) => {
    const n = Math.round(x);
    const s = Math.abs(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
    return n < 0 ? '−' + s : s;
};
/* `dec` con espacio de miles, para cifras con decimales de cuatro o más dígitos enteros. */
const decm = (x, n = 2) => {
    const [e, f] = dec(x, n).split(',');
    return e.replace(/\B(?=(\d{3})+(?!\d))/g, ' ') + (f !== undefined ? ',' + f : '');
};
const fecha = (iso) => {
    const [a, m, d] = iso.split('-');
    return `${d.padStart(2, '0')}/${m.padStart(2, '0')}/${a}`;
};

const FONDO = D.meta.fondo_mm;          // millones
const CORTOS = D.mercado.cortos;
const NOMBRES = { ECO: 'Ecopetrol', BOG: 'Banco de Bogotá', SUR: 'Grupo Sura', ISA: 'ISA' };
const TICKERS = ['ECOPETROL.CL', 'BOGOTA.CL', 'GRUPOSURA.CL', 'ISA.CL'];
const REPO = 'https://github.com/JotaMao1985/Teoria_del_Riesgo_Usta/tree/main/datos';
const pesosTexto = (p) => CORTOS.map((c, i) => `${NOMBRES[c]} ${dec(p[i], 0)} %`).join(' · ');
const indiceEmisor = (tic) => TICKERS.indexOf(tic);
const escisionDe = (tic) => D.meta.escisiones[D.emisor[tic].corto];


const PALETA = { primario: '#3D008D', secundario: '#ED1E79', agua: '#0E7490', gris: '#94A3B8', oro: '#B45309', verde: '#15803D' };
const EJES = (extra = {}) => ({
    margin: { l: 64, r: 16, t: 12, b: 48 },
    paper_bgcolor: 'rgba(0,0,0,0)', plot_bgcolor: 'rgba(0,0,0,0)',
    font: { family: 'Inter, system-ui, sans-serif', size: 11 },
    separators: ', ',
    ...extra,
});

/* Una ficha de dos o tres columnas: rótulo y valores. */
const Ficha = ({ titulo, filas, nota }) => (
    <div className="my-5 rounded-xl border border-gray-200 overflow-hidden">
        {titulo && <div className="px-4 py-2 text-sm font-bold text-navy" style={{ background: '#F5F3FF' }}>{titulo}</div>}
        <div style={{ overflowX: 'auto' }}>
            <table className="w-full text-[0.88rem] border-collapse">
                <tbody>
                    {filas.map((f, i) => (
                        <tr key={i} className="border-t border-gray-100">
                            <td className="px-4 py-1.5 text-gray-700">{f[0]}</td>
                            {f.slice(1).map((c, j) => {
                                /* Un valor largo envuelve y se alinea a la izquierda: con `nowrap` se salía de la caja
                                   y la ficha mostraba rótulos sin valores (revisión del T3, a 1024 y a 375 px). */
                                const largo = String(c).length > 28;
                                return (
                                    <td key={j} className={`px-4 py-1.5 ${largo ? 'text-left' : 'text-right'} ${j ? 'text-gray-500' : 'font-semibold text-navy'}`}
                                        style={{ fontFamily: largo ? 'inherit' : "'Fira Code', monospace", whiteSpace: largo ? 'normal' : 'nowrap', minWidth: largo ? '12rem' : undefined }}>{c}</td>
                                );
                            })}
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
        {filas.some(f => f.length > 2) && (
            <p className="sm:hidden px-4 pt-1 text-[0.72rem] text-gray-400" style={{ margin: 0 }}>
                Deslice la tabla hacia la izquierda: a la derecha hay más columnas.
            </p>
        )}
        {nota && <p className="px-4 py-2 text-[0.78rem] text-gray-500 border-t border-gray-100" style={{ margin: 0 }}>{nota}</p>}
    </div>
);

/* Una tabla con cabecera. `filas` es una lista de listas. */
const Tabla = ({ cabecera, filas, nota }) => (
    <div className="my-5">
        <div style={{ overflowX: 'auto' }}>
            <table className="w-full text-[0.86rem] border-collapse">
                <thead>
                    <tr style={{ background: '#F5F3FF' }}>
                        {cabecera.map((c, i) => <th key={i} className={`px-3 py-2 text-navy font-bold ${i && i < cabecera.length - 1 ? 'text-left' : (i ? 'text-right' : 'text-left')}`}
                            style={i ? {} : { position: 'sticky', left: 0, background: '#F5F3FF', minWidth: '6.5rem', zIndex: 1 }}>{c}</th>)}
                    </tr>
                </thead>
                <tbody>
                    {filas.map((f, i) => (
                        <tr key={i} className="border-t border-gray-100">
                            {/* La primera columna queda fija al deslizar: en un teléfono, sin ella, se perdía de qué
                                fila era cada cifra (revisión del T3). */}
                            {/* Una celda de prosa envuelve y se alinea a la izquierda, como en `Ficha`: con `nowrap`
                                la tabla de convenciones medía 3 387 px y mostraba las filas en blanco (revisión del T4). */}
                            {f.map((c, j) => {
                                const largo = String(c).length > 28;
                                return <td key={j} className={`px-3 py-1.5 ${j ? (largo ? 'text-left text-gray-700' : 'text-right') : 'text-left text-gray-700'}`}
                                    style={j ? (largo ? { minWidth: '11rem' } : { fontFamily: "'Fira Code', monospace", whiteSpace: 'nowrap' }) : { position: 'sticky', left: 0, background: '#FFFFFF', minWidth: '6.5rem', zIndex: 1 }}>{c}</td>;
                            })}
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
        <p className="sm:hidden text-[0.72rem] text-gray-400" style={{ margin: '0.3rem 0 0' }}>Deslice la tabla hacia la izquierda si no cabe.</p>
        {nota && <p className="text-[0.78rem] text-gray-500 mt-2" style={{ margin: '0.5rem 0 0' }}>{nota}</p>}
    </div>
);


const Afirmacion = ({ n, children }) => (
    <p className="text-[0.92rem] text-gray-800 flex gap-3" style={{ margin: '0 0 0.7rem' }}>
        <span className="flex-shrink-0 font-bold text-white rounded px-1.5 h-fit text-[0.7rem] py-0.5"
            style={{ background: '#64748B' }}>{n}</span>
        <span>{children}</span>
    </p>
);


/* La tabla de convenciones del enunciado. Cada fila fija una decisión que mueve
   una respuesta; el porqué de cada una está en los capítulos que cita. */
const CONVENCIONES = [
    ['La put', 'Del dinero: el precio de ejercicio es el cierre de su emisor el 30/12/2025, a seis meses (T = 0,5). Europea y americana.', '11, 12'],
    ['Tasa y dividendo', 'Tasa libre de riesgo r = ln(1,07) en continua (el ejercicio del bloque 2 la redondea a 0,0677); tasa de dividendo q = 0, declarada en el capítulo 11, que también mide cuánto cambia el precio con la curva del Banco a seis meses.', '11'],
    ['σ', 'Desviación estándar muestral (ddof = 1) de los rendimientos logarítmicos diarios, por √252. «Del panel»: todos los rendimientos. «De 250»: los 250 últimos.', '11, 12'],
    ['Panel tal cual', 'El panel sin tocar, con el par y con las escisiones. Toda cifra va con el panel tal cual salvo que el enunciado pida otra variante.', '4'],
    ['Sin el par', 'Quitar del panel los rendimientos del 19 y el 20 de febrero de 2025. La ventana de 250 sigue siendo la de los 250 últimos rendimientos del panel y, sin esos dos, queda con 248. La tabla de la raíz del tiempo del capítulo 12 usa otra definición (la rueda del 19 igual a la del 18); aquí no se usa esa.', '4, 11, 12'],
    ['Escisiones', 'La de marzo de 2022 en Banco de Bogotá, cuya rueda en el panel es el 31/03/2022, y la del 21/07/2025 en Grupo Sura. Donde el enunciado lo pide (P2.1 y P5.3): con el rendimiento de esa rueda igual a cero, sin quitarla de la muestra. Es una cota: supone que lo distribuido valía toda la caída.', '8, 15'],
    ['Árbol', 'Binomial de n pasos con u = e^(σ√Δt) y d = 1/u. El límite es el promedio de los árboles de 991 a 1 000 pasos; su amplitud, el mayor menos el menor de esos diez.', '11, 12'],
    ['Prima de ejercicio anticipado', 'Put americana menos put europea, las dos del mismo árbol de 500 pasos, como el capítulo 11.', '11'],
    ['Deriva del precio', 'Media de los rendimientos logarítmicos diarios por 252, más σ²/2, como el capítulo 11.', '11'],
    ['Razón de varianzas', 'Como el capítulo 12. Puntual: la varianza de las sumas de h ruedas en ventanas solapadas, sobre h veces la varianza diaria. Por fases: el mismo cociente con ventanas disjuntas, una vez por cada rueda de arranque, de 0 a h − 1.', '12'],
    ['Crédito', 'El German Credit con la tabla de códigos corregida del capítulo 13 (su diccionario NIVELES). Los dos modelos usan las seis variables del capítulo 13 —meses, monto en miles, edad, cuenta, historial y ahorro—, con su matriz de diseño (la primera categoría de cada lista de NIVELES como base): la logística sin penalización, y XGBoost con la configuración del capítulo. Prueba: los registros cuya posición dentro de su clase, pos, cumple ((pos − o) mod 10) ∈ {2, 5, 8}, con o su partición; el resto es entrenamiento. La prevalencia del 5 % se declara con el ajuste del intercepto del capítulo 13.', '13'],
    ['Validación', 'Hosmer-Lemeshow para cada modelo: diez grupos de 30 créditos de la prueba ordenados por su PD (los empates, por su orden en el archivo), con las PD que da el modelo con la prevalencia del archivo, sin llevarlas al 5 %. PSI de la logística: cortes en los deciles de las PD de entrenamiento. Sin cambio de población, el PSI se distribuye como (1/n_entrenamiento + 1/n_prueba) por una ji cuadrado de 9 grados de libertad; de ahí salen su percentil 95 y el p-valor, como en el capítulo 14.', '14'],
    ['Cola', 'L = −100 · r, en % del fondo; para el fondo, r es la suma de los rendimientos logarítmicos ponderados por sus pesos (la convención w′r), y por esa convención la cifra no se pasa a pesos (capítulo 15). El umbral es el cuantil 95 de tipo 7 de L y los excesos son las pérdidas que lo superan. GPD por máxima verosimilitud, error estándar de ξ por la información observada, intervalo al 95 % como ξ ± 1,96 errores estándar, VaR y ES al 99,9 % con las fórmulas del capítulo 15. El VaR muestral es el cuantil de tipo 7.', '15'],
    ['Aproximación', 'Todo método aproximado reporta su aproximación al lado: el árbol su amplitud, el remuestreo su semilla y sus réplicas, el cuantil muestral las dos ruedas que lo deciden y sus pesos.', '12'],
    ['Formato', 'Salvo que el enunciado diga otra cosa: precios en COP por acción con cuatro decimales; σ, VaR y ES en % con dos; ξ, AUC, PSI y p-valores con cuatro; millones de pesos sin decimales.', '—'],
];

/* ============================================================================
   BLOQUE 0 · El encargo y lo que decide antes de mirar
============================================================================ */
const Bloque0 = () => {
    const { datos } = usePersistencia();
    const ejes = datos.ejes;
    const em = D.emisor[ejes.emisor];
    const n = D.mercado.fechas.length;
    return (
        <div>
            <SectionHeader title="Bloque 0 · El encargo" />

            <Motivacion icon="fa-building-columns"
                gancho="Las tres preguntas del comité tienen respuesta en los capítulos 11 a 15, y las tres dependen de decisiones que los capítulos no toman por usted.">
                Es diciembre de 2025. El comité de inversiones del fondo quiere tres cosas antes de cerrar el
                año: proteger la posición en un emisor por seis meses, saber si el modelo de crédito que le
                propone un banco aliado se sostiene y saber cuánto puede perder el fondo en un mal día de los
                que llegan una vez cada mil ruedas, unos cuatro años. Le toca a usted.
            </Motivacion>

            <h3>Su fondo, su emisor y su partición</h3>
            <p>
                <strong>Su fondo</strong> es el <strong>{ejes.fondo}</strong> del taller de la unidad 2:{' '}
                {miles(FONDO)} millones en los cuatro emisores del curso, con <strong>{pesosTexto(ejes.pesos)}</strong>.{' '}
                <strong>Su emisor</strong> es <strong>{em.rotulo}</strong>: la posición del fondo en él es la que
                se cubre en los bloques 1 y 2, y su cola es la de la pregunta P5.3. <strong>Su partición</strong>{' '}
                del German Credit es la <strong>o = {ejes.particion}</strong>: con ella se estiman y se validan
                los modelos de crédito de los bloques 3 y 4. Las valoraciones son al {fecha(D.meta.fecha_valoracion)}.
            </p>

            <CalloutPro tema="warn" titulo="Este taller se resuelve programando"
                subtitulo="Con el código de los capítulos y los datos del curso">
                <p style={{ margin: 0 }}>
                    A diferencia del taller integrador, aquí <strong>las cifras las calcula usted</strong>, en
                    Python o en R, sobre los dos archivos congelados del curso: el panel de cierres{' '}
                    (<code>bvc_diario.csv</code>, {miles(n)} cierres del {fecha(D.mercado.fechas[0])} al{' '}
                    {fecha(D.mercado.fechas[n - 1])}) y el German Credit (<code>german_credit.csv</code>). Están en{' '}
                    <a href={REPO} target="_blank" rel="noopener">la carpeta <code>datos</code> del repositorio del
                    curso</a>. Puede partir del código de los capítulos 11 a 15: cada bloque trae Python y R. El
                    archivo de entrega no lleva su código; la sustentación sí lo mira.
                </p>
            </CalloutPro>

            <h3>Las convenciones que fija el taller</h3>
            <p>
                Cada fila es una decisión que mueve una respuesta. Están fijadas para que su cifra se pueda
                comparar con la clave; si cree que otra es mejor, úsela además y diga qué cambia.
            </p>
            <Tabla cabecera={['Qué', 'Cómo se calcula en este taller', 'Cap.']}
                filas={CONVENCIONES} />

            <h3>Las reglas</h3>

            <NivelIA nivel={1} nota="Este bloque es de nivel 1 · No AI: una decisión y una predicción solo valen si son suyas y anteriores a los datos. Nivel 3, con bitácora, en los bloques 1 a 5 y 7; nivel 1 · No AI en el 0 y el 6." />

            <Accordion items={[
                {
                    titulo: 'Qué puntúa y qué no',
                    contenido: <>
                        Puntúan las <strong>respuestas escritas</strong>, con sus cifras. El ejercicio con botón de
                        «Comprobar» del bloque 2 <strong>vale cero</strong>: lleva la respuesta dentro del archivo.
                        Está al final del bloque 2 para que compruebe su código de la fórmula; conviene resolverlo
                        antes de P1.2. Y{' '}
                        <strong>sus intentos quedan registrados en la entrega</strong>.
                    </>,
                },
                {
                    titulo: 'Dónde están las respuestas',
                    contenido: <>
                        No en este archivo. Salen de su código, de los capítulos y de lo que usted decida. Un modelo
                        al que le pegue este taller le contestará el manual, y el manual no conoce las convenciones
                        de la tabla de arriba, ni su emisor, ni su partición.
                    </>,
                },
                {
                    titulo: 'Su taller no es el de al lado',
                    contenido: <>
                        De su documento salen <strong>el fondo</strong>, <strong>el emisor</strong> y{' '}
                        <strong>la partición</strong>. Las cifras y varias de las conclusiones cambian con ellos.
                        Comparar el procedimiento con un compañero es buena idea; copiar la cifra o la conclusión,
                        no, porque no es la suya.
                    </>,
                },
                {
                    titulo: 'La entrega y la sustentación',
                    contenido: <>
                        El último bloque genera un archivo con todo lo que escribió, las marcas de tiempo y un
                        código de verificación. <strong>Descárguelo al terminar cada bloque</strong> —el botón está
                        en el bloque 7—, no solo al final. La sustentación oral de quince minutos se hace sin IA,
                        sobre lo que entregó y con su código abierto. Tiene tres partes: una cifra suya que elige
                        quien califica, un cálculo rehecho con una variación y una de las tres preguntas que usted
                        escriba en el bloque 7. <strong>Lo escrito no puede valer más de un punto por encima de lo que sostenga
                        en voz alta</strong>: con 3,0 en la sustentación, el taller cuenta como mucho 4,0. Y{' '}
                        <strong>sin la bitácora de IA del bloque 7 el taller no se califica</strong>.
                    </>,
                },
            ]} />

            <h3>Antes de abrir el bloque 1</h3>

            <RespuestaAbierta id="P0.1" etiqueta="P0.1 · Lo que decide antes de mirar"
                minPalabras={80} filas={7}
                enunciado={<>
                    <p style={{ marginTop: 0 }}>
                        Antes de calcular nada, decida tres cosas y diga <strong>por qué</strong>, con razones
                        suyas. Responda lo que usted haría, aunque la tabla de arriba fije otra cosa:
                    </p>
                    <ol className="text-[0.92rem] text-gray-700" style={{ listStyleType: 'lower-alpha', paddingLeft: '1.4rem' }}>
                        <li>¿Con qué ventana de σ valoraría usted la cobertura de seis meses de su posición, y qué alternativa reportaría al lado?</li>
                        <li>¿Desde qué umbral modelaría la cola del fondo con la EVT, y qué arriesga con uno más alto o uno más bajo?</li>
                        <li>¿Con qué criterio elegiría entre la logística y XGBoost, decidido antes de ver cuál gana?</li>
                    </ol>
                    <p style={{ marginBottom: 0 }}>
                        El taller fija sus propias convenciones para poder calificar. Que su decisión no coincida
                        no es un error: es un hallazgo, si lo dice y lo usa. Lo que no vale es volver aquí a
                        reescribirla; el archivo registra cuándo escribió cada cosa.
                    </p>
                </>}
                ayuda="Tres decisiones, tres porqués. Se califica que sean suyas, anteriores a los datos, y que después las contraste: P2.1, P3.2 y P5.1 se lo piden." />

            <RespuestaAbierta id="P0.2" etiqueta="P0.2 · Lo que espera ver"
                minPalabras={60} filas={5}
                enunciado={<>
                    <p style={{ marginTop: 0 }}>También antes de mirar, tres predicciones con su porqué:</p>
                    <ol className="text-[0.92rem] text-gray-700" style={{ listStyleType: 'lower-alpha', paddingLeft: '1.4rem' }}>
                        <li>Valorar la put de {em.rotulo} con la σ de los 250 últimos rendimientos en lugar de la del panel, con el panel tal cual, ¿la encarece o la abarata?</li>
                        <li>En su partición, ¿XGBoost le gana en AUC a la logística? ¿Se podrá distinguir la diferencia del azar con su conjunto de prueba?</li>
                        <li>Con el panel tal cual, el intervalo al 95 % de ξ de la cola de su fondo, ¿contendrá el 0,5, el valor desde el que la varianza deja de existir?</li>
                    </ol>
                    <p style={{ marginBottom: 0 }}>
                        Se califica el razonamiento y que sea previo, no el acierto. Los bloques 2, 3 y 5 le van a
                        dar la respuesta.
                    </p>
                </>}
                ayuda="Una predicción que acierta sin razón vale menos que una que falla con una razón que después se puede corregir." />
        </div>
    );
};


/* ============================================================================
   BLOQUE 1 · La cobertura de su posición (capítulo 11)
============================================================================ */
const marcas = (tic) => {
    const lineas = D.meta.par.map(f => ({ fecha: f, color: PALETA.secundario }));
    const e = escisionDe(tic);
    if (e) lineas.push({ fecha: e, color: PALETA.oro });
    return lineas.map(l => ({
        type: 'line', xref: 'x', yref: 'paper', x0: l.fecha, x1: l.fecha, y0: 0, y1: 1,
        line: { color: l.color, width: 1.5, dash: 'dot' },
    }));
};

const GraficaEmisor = ({ tic }) => {
    const i = indiceEmisor(tic);
    usePlotly('g-emisor',
        () => [{
            x: D.mercado.fechas, y: D.mercado.cierres[i], type: 'scatter', mode: 'lines',
            name: D.emisor[tic].rotulo, line: { color: PALETA.primario, width: 1.4 },
            hovertemplate: '%{x}<br>%{y:,.0f} COP<extra></extra>',
        }],
        () => EJES({
            xaxis: { type: 'date', automargin: true, hoverformat: '%d/%m/%Y' },
            yaxis: { title: 'Cierre ajustado, COP', tickformat: ',.0f', automargin: true },
            showlegend: false,
            shapes: marcas(tic),
        }), [tic]);
    const e = escisionDe(tic);
    return <ChartFrame id="g-emisor" height="chart-h-360"
        caption={`Cierre ajustado de ${D.emisor[tic].rotulo} en el panel congelado del curso. La línea punteada fucsia marca el par del 19 y el 20 de febrero de 2025${e ? `, y la dorada la rueda del ${fecha(e)}, en que el cierre ajustado registra la escisión como una caída` : ''}. La gráfica solo ilustra: las cifras salen de su código.`} />;
};

const Bloque1 = () => {
    const { datos } = usePersistencia();
    const ejes = datos.ejes;
    const em = D.emisor[ejes.emisor];
    const peso = ejes.pesos[indiceEmisor(ejes.emisor)];
    return (
        <div>
            <SectionHeader title="Bloque 1 · La cobertura de su posición" />

            <Motivacion icon="fa-shield-halved"
                gancho="El forward no exige pagar nada hoy y la put sí. Lo que cada una le quita al fondo después es otra cuenta, y es la que el comité tiene que entender.">
                El comité quiere proteger por seis meses la posición del fondo en {em.rotulo}. La mesa le ofrece
                dos caminos: vender la acción a plazo con un forward o comprar una put del dinero. Antes de
                discutir cuál, hay que ponerles precio.
            </Motivacion>

            <NivelIA nivel={3} nota="Con bitácora. Un modelo le ayudará con el código del árbol; la convención de cada cifra y la lectura son suyas." />

            <Ficha titulo={`Su posición · ${em.rotulo}`}
                filas={[
                    ['Peso de su fondo en el emisor', `${dec(peso, 0)} %`],
                    ['Posición, millones', miles(FONDO * peso / 100)],
                    [`Cierre del ${fecha(D.meta.fecha_valoracion)}, COP (S₀ = K)`, miles(em.S0)],
                    ['Plazo', 'seis meses (T = 0,5)'],
                ]}
                nota="Tasa ln(1,07) y q = 0, como el capítulo 11. Las demás convenciones están en la tabla del bloque 0." />

            <GraficaEmisor tic={ejes.emisor} />

            <RespuestaAbierta id="P1.1" etiqueta="P1.1 · La posición y el forward"
                minPalabras={50} filas={5}
                enunciado={<>
                    ¿Cuántas acciones de su emisor tiene el fondo? ¿Cuánto vale el forward a seis meses y cuánto es su prima
                    sobre el contado, por acción y en millones sobre la posición? Diga qué deja fijo el forward
                    vendido y qué le quita al fondo.
                </>}
                ayuda="Tres cifras con su unidad y dos frases." />

            <RespuestaAbierta id="P1.2" etiqueta="P1.2 · La put por la fórmula y por el árbol"
                minPalabras={80} filas={7}
                enunciado={<>
                    Valore la put europea del dinero con la σ del panel: por la fórmula de Black-Scholes y por un
                    árbol de 500 pasos. Después, el límite del árbol con los de 991 a 1 000 pasos y su amplitud.
                    ¿La fórmula cae dentro del rango de esos diez árboles? ¿De dónde sale esa amplitud? ¿Qué
                    reportaría al lado de cada uno de los tres precios —fórmula, árbol de 500 pasos y límite—?
                </>}
                ayuda="Tres precios con cuatro decimales, una amplitud, un sí o un no con su porqué, y la aproximación de cada cifra." />

            <RespuestaAbierta id="P1.3" etiqueta="P1.3 · El ejercicio anticipado"
                minPalabras={70} filas={6}
                enunciado={<>
                    Valore la put americana con el mismo árbol de 500 pasos y dé su prima de ejercicio anticipado,
                    por acción y en millones sobre su posición. Con q = 0 y la tasa positiva, ¿la call americana
                    sobre {em.rotulo} vale más, igual o menos que la europea? Explique por qué y diga qué supuesto
                    tendría que cambiar para que la respuesta cambiara.
                </>}
                ayuda="Dos cifras, un porqué y un supuesto." />

            <RespuestaAbierta id="P1.4" etiqueta="P1.4 · Dónde se cruzan las dos coberturas"
                minPalabras={70} filas={6}
                enunciado={<>
                    Encuentre el precio de {em.rotulo} al vencimiento en que el forward vendido y la put europea
                    comprada —la de P1.2, por la fórmula— dejan al fondo el mismo resultado, con la prima de la put
                    pagada hoy y llevada al vencimiento con la tasa del curso. Dé ese precio y su distancia al
                    contado en %. Dé la probabilidad de terminar por encima de él bajo la medida neutral al riesgo
                    y bajo la medida real, con la deriva del precio, las dos con la σ del panel. ¿Por qué ninguna de las dos es un
                    pronóstico que el comité pueda usar para escoger?
                </>}
                ayuda="Un precio con su distancia al contado, dos probabilidades y un porqué." />
        </div>
    );
};

/* ============================================================================
   BLOQUE 2 · La σ decide (capítulo 12)
============================================================================ */
const Bloque2 = () => {
    const { datos } = usePersistencia();
    const ejes = datos.ejes;
    const em = D.emisor[ejes.emisor];
    const a = Object.fromEntries(em.andamio);
    const e = escisionDe(ejes.emisor);
    return (
        <div>
            <SectionHeader title="Bloque 2 · La σ decide" />

            <Motivacion icon="fa-wave-square"
                gancho="El capítulo 12 midió que la ventana de σ vale más que cualquier refinamiento numérico. Aquí se mide sobre su emisor.">
                La fórmula de Black-Scholes pide un solo número que nadie observa: σ. La mesa usó la del
                panel entero; un analista propone la del último año, porque «es la de hoy». Con la misma
                fórmula, las dos dan precios distintos para la misma put.
            </Motivacion>

            <NivelIA nivel={3} nota="Con bitácora. La lectura de cada variante es suya." />

            <RespuestaAbierta id="P2.1" etiqueta="P2.1 · La put con cuatro σ"
                minPalabras={100} filas={9}
                enunciado={<>
                    <p style={{ marginTop: 0 }}>
                        Valore la put europea del dinero por la fórmula con cuatro σ: la del panel y la de los 250
                        últimos rendimientos, en dos variantes del panel, con el par y sin él. En cada variante dé
                        las dos σ, los dos precios y la diferencia —precio con 250 menos precio con el panel—, por
                        acción y en millones sobre su posición.
                        {e ? <> Como {em.rotulo} tuvo una escisión cuya rueda en el panel es el {fecha(e)}, haga
                            además la variante con el par con el rendimiento de esa rueda igual a cero.</> : null}
                    </p>
                    <p style={{ marginBottom: 0 }}>
                        ¿La ventana corta encarece la put o la abarata, en cada variante? Si la diferencia es menor
                        que el 1 % del precio con el panel, o cambia de signo al usar 252 rendimientos en lugar de
                        250, dígalo y no la llame de ninguna de las dos maneras. Contraste con su predicción de
                        P0.2(a) y diga cuál de estas σ se parece más a la ventana que declaró en P0.1(a).
                    </p>
                </>}
                ayuda="Una tabla de σ y precios, una diferencia en millones por variante, un veredicto por variante —el que no se pueda dar, dicho como tal— y el contraste con el bloque 0." />

            <RespuestaAbierta id="P2.2" etiqueta="P2.2 · La raíz del tiempo en su emisor"
                minPalabras={100} filas={9}
                enunciado={<>
                    Calcule la razón de varianzas de {em.rotulo} a 10 y a 105 ruedas: la puntual, cuántas de
                    las fases dan una razón menor que 1 y entre qué valores van, y el número de ventanas
                    disjuntas que tiene cada horizonte; con el par y sin él. El capítulo 12 midió otros
                    horizontes sobre Ecopetrol; estos son distintos a propósito. ¿Qué puede afirmar de la raíz
                    del tiempo en su emisor a cada horizonte, y qué no? Con lo que encontró, ¿escalaría por √T
                    la σ diaria para la put de seis meses, o la corregiría? ¿Por qué?
                </>}
                ayuda="Dos horizontes por dos paneles, con su número de ventanas; una afirmación que el dato sostiene y una que no." />

            <h3>Para comprobar su código, no puntúa</h3>

            <Andamio id="A1" nota="La put del dinero con una σ que no es la de su emisor. No puntúa.">
                <TablaTraza
                    titulo="A1 · La put del dinero, paso a paso"
                    enunciado={<>Con S₀ = K = <strong>{miles(em.S0)}</strong>, σ = <strong>{dec(D.meta.sigma_andamio, 2)}</strong>{' '}
                        (30 % anual; no es la de {em.rotulo}), T = 0,5 y r = 0,0677 (ln 1,07 redondeado: use 0,0677
                        tal cual), complete las casillas. <strong>Redondee los pasos 1 a 6 a cuatro decimales</strong>{' '}
                        y use ese valor redondeado en el paso siguiente; en el paso 7 use los pasos 4 a 6 tal cual,
                        sin redondear el producto de dentro, y redondee solo el precio, a dos decimales.</>}
                    codigo={{
                        python: `import math
from scipy.stats import norm
S0, s, T, r = ${em.S0}, ${D.meta.sigma_andamio}, 0.5, 0.0677

sT = round(s * math.sqrt(T), 4)
d1 = round((r + s**2 / 2) * T / sT, 4)
d2 = round(d1 - sT, 4)
n1 = round(norm.cdf(-d1), 4)
n2 = round(norm.cdf(-d2), 4)
desc = round(math.exp(-r * T), 4)
put = round(S0 * (desc * n2 - n1), 2)`,
                        r: `S0 <- ${em.S0}; s <- ${D.meta.sigma_andamio}; T <- 0.5; r <- 0.0677

sT <- round(s * sqrt(T), 4)
d1 <- round((r + s^2 / 2) * T / sT, 4)
d2 <- round(d1 - sT, 4)
n1 <- round(pnorm(-d1), 4)
n2 <- round(pnorm(-d2), 4)
desc <- round(exp(-r * T), 4)
put <- round(S0 * (desc * n2 - n1), 2)`,
                    }}
                    columnas={[
                        { clave: 'paso', titulo: 'Paso' },
                        { clave: 'instruccion', titulo: 'Qué se calcula' },
                        { clave: 'valor', titulo: 'Valor' },
                    ]}
                    filas={[
                        { paso: '1', instruccion: 'σ√T', valor: dec(a.sT, 4) },
                        { paso: '2', instruccion: 'd₁ = (r + σ²/2)·T / σ√T  (con K = S₀ el logaritmo vale cero)', valor: dec(a.d1, 4) },
                        { paso: '3', instruccion: 'd₂ = d₁ − σ√T', valor: dec(a.d2, 4) },
                        { paso: '4', instruccion: 'N(−d₁)', valor: dec(a.Nm1, 4) },
                        { paso: '5', instruccion: 'N(−d₂)', valor: dec(a.Nm2, 4) },
                        { paso: '6', instruccion: 'e^(−rT)', valor: dec(a.desc, 4) },
                        { paso: '7', instruccion: 'Put = S₀ · (e^(−rT) · N(−d₂) − N(−d₁)), COP', valor: decm(a.precio, 2) },
                    ]}
                    ocultas={['valor']}
                    pista="Si d₂ no coincide, mire si restó los valores ya redondeados de d₁ y σ√T. Si el precio no coincide, mire si redondeó el producto de dentro del paso 7."
                />
            </Andamio>
        </div>
    );
};


/* ============================================================================
   BLOQUE 3 · El modelo de crédito del banco aliado (capítulo 13)
============================================================================ */
const Bloque3 = () => {
    const { datos } = usePersistencia();
    const o = datos.ejes.particion;
    return (
        <div>
            <SectionHeader title="Bloque 3 · El modelo de crédito" />

            <Motivacion icon="fa-hand-holding-dollar"
                gancho="Con mil créditos, la partición puede decidir qué modelo gana. La de usted no es la del capítulo.">
                Un banco aliado le propone al fondo comprar una cartera de créditos de consumo y le ofrece su
                modelo de probabilidad de incumplimiento, un XGBoost, «porque le gana a la logística». El
                comité quiere saber si eso se sostiene antes de pagar por el modelo. El escenario es
                hipotético: si el fondo puede comprar esa cartera lo decide su régimen de inversión, que aquí no
                se discute.
            </Motivacion>

            <NivelIA nivel={3} nota="Con bitácora. El código del capítulo 13 le sirve casi entero; la partición, el remuestreo y la lectura son suyos." />

            <Ficha titulo={`Su partición · o = ${o}`}
                filas={[
                    ['Prueba', `los registros con ((pos − ${o}) mod 10) ∈ {2, 5, 8}, por clase`],
                    ['Entrenamiento', 'los demás'],
                    ['Modelos', 'la logística sin penalización y XGBoost, con las seis variables y la configuración del capítulo 13'],
                    ['Prevalencia declarada', '5 %, con el ajuste del intercepto del capítulo 13'],
                ]}
                nota="pos es la posición del registro dentro de su clase (buenos y malos por separado), contando desde 0 en el orden del archivo. La partición o = 0 es la del capítulo y no se asigna; la suya es una de o = 1 a 9." />

            <RespuestaAbierta id="P3.1" etiqueta="P3.1 · Los dos AUC"
                minPalabras={30} filas={3}
                enunciado={<>
                    El AUC de la logística y el de XGBoost en su prueba, con cuatro decimales, y cuál gana. Diga
                    cuántos créditos y cuántos malos tiene su prueba.
                </>}
                ayuda="Dos AUC, un ganador y el tamaño de la prueba. Es la cifra de control del bloque." />

            <RespuestaAbierta id="P3.2" etiqueta="P3.2 · ¿Se distingue la diferencia?"
                minPalabras={90} filas={8}
                enunciado={<>
                    El error estándar de la diferencia de AUC (XGBoost menos logística) por DeLong y por remuestreo
                    de la prueba, con 2 000 réplicas y la semilla que usted declare, y el intervalo al 95 % de esa
                    diferencia por percentiles. ¿La diferencia se distingue del azar? ¿Coinciden las dos vías? ¿Qué
                    le diría al comité si el banco insiste en que su modelo gana? Si su predicción P0.2(b) no se
                    cumplió, diga en qué se equivocó, y diga si el criterio que declaró en P0.1(c) lo habría hecho
                    elegir otro modelo.
                </>}
                ayuda="Dos errores estándar, un intervalo con su semilla, un veredicto y una frase para el comité." />

            <RespuestaAbierta id="P3.3" etiqueta="P3.3 · La PD que se lleva a la cartera"
                minPalabras={60} filas={5}
                enunciado={<>
                    La PD media de la logística en su prueba con la prevalencia del archivo (30 % de malos) y,
                    aparte, el promedio de esas mismas PD después de llevar cada una al 5 % con el ajuste del
                    intercepto del capítulo 13. ¿Por qué este segundo promedio no queda en 0,05? Si su prueba
                    tuviera un 5 % de malos, ¿quedaría? ¿Qué más haría falta?
                </>}
                ayuda="Dos promedios y un porqué que no sea el redondeo." />

            <RespuestaAbierta id="P3.4" etiqueta="P3.4 · La edad"
                minPalabras={60} filas={5}
                enunciado={<>
                    El coeficiente de la edad por año, sin estandarizar, en la logística estimada con su
                    entrenamiento y la matriz de diseño de la tabla del bloque 0, su error estándar y el p-valor de
                    la prueba de Wald. ¿Qué decide ese p-valor sobre quitar la edad del modelo y qué no decide? Piense en lo
                    que el capítulo 14 midió al quitarla.
                </>}
                ayuda="Tres cifras, lo que el p-valor permite decir y lo que no." />
        </div>
    );
};

/* ============================================================================
   BLOQUE 4 · Validar antes de comprar (capítulo 14)
============================================================================ */
const Bloque4 = () => {
    const { datos } = usePersistencia();
    const o = datos.ejes.particion;
    return (
        <div>
            <SectionHeader title="Bloque 4 · Validar antes de comprar" />

            <Motivacion icon="fa-clipboard-check"
                gancho="Dos pruebas, dos p-valores, y en cada una hay que decidir contra qué distribución se comparan.">
                Que un modelo ordene bien no dice que sus probabilidades valgan lo que dicen, ni que la población
                de mañana sea la de ayer. El capítulo 14 lo midió con una partición; usted lo mide con la suya.
            </Motivacion>

            <NivelIA nivel={3} nota="Con bitácora. Los grados de libertad y la lectura del PSI son el centro del bloque." />

            <RespuestaAbierta id="P4.1" etiqueta="P4.1 · Hosmer-Lemeshow sobre la prueba"
                minPalabras={90} filas={8}
                enunciado={<>
                    El estadístico de Hosmer-Lemeshow de los dos modelos en su prueba (o = {o}), con las PD que da
                    cada modelo con la prevalencia del archivo, sin llevarlas al 5 %, y su p-valor contra una ji
                    cuadrado de g = 10 grados de libertad y contra una de g − 2 = 8. ¿Cuál corresponde aquí, y por qué? Con
                    los grados que corresponden, ¿algún modelo se rechaza al 5 %? ¿Y al 10 %? ¿Cambia algún
                    veredicto al usar los otros grados?
                </>}
                ayuda="Dos estadísticos, cuatro p-valores, los grados con su porqué y los veredictos a dos niveles." />

            <RespuestaAbierta id="P4.2" etiqueta="P4.2 · El PSI entre entrenamiento y prueba"
                minPalabras={80} filas={7}
                enunciado={<>
                    El PSI de la logística entre su entrenamiento y su prueba, su p-valor y el percentil 95 del PSI
                    cuando la población no cambia, con la convención del bloque 0. ¿Está su PSI por encima de ese
                    percentil? ¿Qué umbral habría usado si solo conociera el 0,1 y el 0,25 de la práctica, y qué
                    habría concluido? Diga además un cambio de la población que el PSI no ve.
                </>}
                ayuda="Tres cifras, una comparación, la conclusión con el umbral de la práctica y un cambio invisible para el PSI." />

            <RespuestaAbierta id="P4.3" etiqueta="P4.3 · Lo que le pide la norma al fondo"
                minPalabras={50} filas={5}
                enunciado={<>
                    ¿Le obliga la Circular Básica Financiera a una administradora de fondos de pensiones a validar
                    un modelo de riesgo de crédito como el de este bloque? Diga el número del párrafo o de los
                    párrafos, copie <strong>dos líneas</strong> del texto vigente tal como las lee en el visor de la
                    circular, en el sitio de la Superintendencia Financiera (parte 1, capítulo 1), y escriba la
                    fecha en que las leyó. La circular rige desde el 1 de junio de 2026: cite la de hoy. Después, en
                    una frase, qué le diría al comité sobre validar o no un modelo así.
                </>}
                ayuda="Un párrafo, dos líneas copiadas, una fecha y una frase." />
        </div>
    );
};

/* ============================================================================
   BLOQUE 5 · La cola del fondo (capítulo 15)
============================================================================ */
const GraficaFondo = ({ pesos }) => {
    usePlotly('g-fondo',
        () => {
            const C = D.mercado.cierres;
            const n = D.mercado.fechas.length;
            /* Un índice de la convención w′r, no el valor de un fondo: acumular w′r se queda por debajo del
               fondo rebalanceado de verdad (zona ciega 10), y el eje en millones lo hacía pasar por dinero. */
            const y = [100];
            for (let t = 1; t < n; t++) {
                let r = 0;
                for (let i = 0; i < 4; i++) r += pesos[i] / 100 * Math.log(C[i][t] / C[i][t - 1]);
                y.push(y[t - 1] * Math.exp(r));
            }
            return [{
                x: D.mercado.fechas, y, type: 'scatter', mode: 'lines', name: 'Su fondo',
                line: { color: PALETA.primario, width: 1.4 },
                hovertemplate: '%{x}<br>%{y:,.1f}<extra></extra>',
            }];
        },
        () => {
            const lineas = [...D.meta.par.map(f => [f, PALETA.secundario]),
                ...Object.values(D.meta.escisiones).map(f => [f, PALETA.oro])];
            return EJES({
                xaxis: { type: 'date', automargin: true, hoverformat: '%d/%m/%Y' },
                yaxis: { title: 'Índice w′r, base 100', tickformat: ',.0f', automargin: true },
                showlegend: false,
                shapes: lineas.map(([f, c]) => ({
                    type: 'line', xref: 'x', yref: 'paper', x0: f, x1: f, y0: 0, y1: 1,
                    line: { color: c, width: 1.5, dash: 'dot' },
                })),
            });
        }, [pesos.join(',')]);
    return <ChartFrame id="g-fondo" height="chart-h-360"
        caption={`Índice de su fondo con la convención w′r del curso, base 100 el ${fecha(D.mercado.fechas[0])}: acumula, rueda a rueda, la suma de los rendimientos logarítmicos ponderados por sus pesos. No es el valor de un fondo rebalanceado, que terminaría más arriba; muestra la forma de la serie y dónde caen las anomalías. La línea fucsia marca el par de febrero de 2025 y las doradas las ruedas en que el cierre ajustado registra las dos escisiones como caídas. La cola se mide con su código.`} />;
};

const Bloque5 = () => {
    const { datos } = usePersistencia();
    const ejes = datos.ejes;
    const em = D.emisor[ejes.emisor];
    const e = escisionDe(ejes.emisor);
    return (
        <div>
            <SectionHeader title="Bloque 5 · La cola del fondo" />

            <Motivacion icon="fa-mountain"
                gancho="Una rueda de cada mil es menos de dos de los rendimientos del panel: la cifra la da un modelo de la cola o la deciden dos ruedas.">
                El comité pregunta cuánto puede perder el fondo en un mal día de los que llegan una vez cada mil
                ruedas, unos cuatro años: es el 99,9 %. Con {miles(D.mercado.fechas.length - 1)} rendimientos, o se
                modela la cola o se lee un cuantil. El capítulo 15 hizo las dos cosas sobre la cartera declarada; usted, sobre
                su fondo.
            </Motivacion>

            <NivelIA nivel={3} nota="Con bitácora. Ajustar la GPD es una línea; decir qué sostiene la cifra es el trabajo." />

            <GraficaFondo pesos={ejes.pesos} />

            <RespuestaAbierta id="P5.1" etiqueta="P5.1 · ξ y la varianza"
                minPalabras={80} filas={7}
                enunciado={<>
                    Ajuste la GPD a los excesos de las pérdidas de su fondo sobre su cuantil 95, con el panel tal
                    cual y sin el par. Para cada uno: el umbral, el número de excesos, ξ, su error estándar y su
                    intervalo al 95 %. ¿Qué puede afirmar sobre la existencia de la varianza de las pérdidas de su
                    fondo, y qué no? Contraste con su predicción P0.2(c). Si el umbral que declaró en P0.1(b) no es
                    el cuantil 95, diga si con él esperaría un intervalo más ancho o más angosto, y por qué.
                </>}
                ayuda="Dos ajustes con cinco cifras cada uno y una afirmación que el intervalo sostiene." />

            <RespuestaAbierta id="P5.2" etiqueta="P5.2 · El 99,9 % por dos vías"
                minPalabras={70} filas={6}
                enunciado={<>
                    Con el panel tal cual, el VaR y el ES al 99,9 % de su fondo por la GPD y el VaR muestral de
                    tipo 7, los tres en % del fondo. Para el muestral: entre qué dos ruedas interpola, con sus
                    fechas, sus pérdidas y su peso en la interpolación. ¿Alguna de ellas es una de las ruedas del
                    par o de las escisiones? ¿Qué cambia en el VaR muestral si se quita el par?
                </>}
                ayuda="Tres cifras, dos ruedas con su fecha y su peso, y lo que pasa al quitar el par." />

            <RespuestaAbierta id="P5.3" etiqueta="P5.3 · La cola de su emisor"
                minPalabras={80} filas={7}
                enunciado={<>
                    Repita el ajuste de P5.1 sobre las pérdidas de {em.rotulo} únicamente: ξ con su error estándar,
                    con el panel tal cual y sin el par{e ? <>, y con el rendimiento de la rueda de la escisión
                    ({fecha(e)}) igual a cero</> : null}. ¿Cuánto mueve ξ {e ? 'cada anomalía' : 'el par'}, medido en
                    errores estándar del ajuste con el panel tal cual? ¿{e ? 'Alguna lo mueve' : 'Lo mueve'} más de un
                    error estándar? Si {e ? 'ninguna' : 'no'}, dígalo. ¿Basta con mirar ξ para decir que una cifra al
                    99,9 % de este emisor no depende del panel?
                </>}
                ayuda={`Un ξ por variante, cada cambio en errores estándar y una conclusión sobre si ${e ? 'alguna anomalía' : 'el par'} pesa.`} />
        </div>
    );
};


/* ============================================================================
   BLOQUE 6 · El informe de la mesa (sin IA)
============================================================================ */
const Bloque6 = () => {
    const { datos } = usePersistencia();
    const ejes = datos.ejes;
    const em = D.emisor[ejes.emisor];
    const ie = D.informe.emisor[ejes.emisor];
    const dif = D.informe.particion[String(ejes.particion)].a5;
    const lado = D.informe.fondo[ejes.fondo].a8;
    const [a9a, a9b] = D.informe.comun.a9;
    const gana = dif >= 0 ? 'XGBoost supera a la logística' : 'La logística supera a XGBoost';
    return (
        <div>
            <SectionHeader title="Bloque 6 · El informe de la mesa" />

            <Motivacion icon="fa-file-signature"
                gancho="Nueve afirmaciones, todas con sus cifras bien calculadas. No todas dicen lo que el comité cree.">
                La mesa le dejó al comité un informe de una página sobre los tres encargos, con las cifras de su
                fondo, su emisor y su partición. El comité lo va a firmar mañana. Antes, usted lo audita.
            </Motivacion>

            <NivelIA nivel={1} nota="Este bloque es de nivel 1 · No AI. Se responde con lo que usted calculó en los bloques 1 a 5 y con los capítulos." />

            <div className="my-5 rounded-xl border border-gray-200 p-4" style={{ background: '#FAFAFA' }}>
                <p className="text-[0.75rem] uppercase tracking-wider font-bold text-gray-500" style={{ margin: '0 0 0.8rem' }}>
                    Informe de la mesa · fondo {ejes.fondo} · {em.rotulo} · partición o = {ejes.particion}
                </p>
                <Afirmacion n="1">
                    La put europea del dinero de {em.rotulo} se valoró en un árbol de 500 pasos, con la σ del panel y la
                    tasa del curso, poniendo en la probabilidad de subida la deriva del precio que el emisor tuvo en el
                    panel, que es la que de verdad tuvo y no una supuesta: sale en {decm(ie.a1, 2)} COP por acción.
                </Afirmacion>
                <Afirmacion n="2">
                    Con la tasa de dividendo en cero, como declara el curso, y la tasa libre de riesgo positiva, r = ln(1,07),
                    la call americana sobre {em.rotulo} vale lo mismo que la europea: ejercerla antes nunca conviene.
                </Afirmacion>
                <Afirmacion n="3">
                    Los árboles de 991 a 1 000 pasos de la put a seis meses (T = 0,5) se separan entre sí más de lo que su
                    promedio se separa de la fórmula, así que el cuarto decimal de la put es ruido del árbol.
                </Afirmacion>
                <Afirmacion n="4">
                    En la put del dinero de {em.rotulo}, con la σ del panel, N(d₁) vale {dec(ie.a4, 2)}, que es la
                    probabilidad neutral al riesgo de que la put no se ejerza; la de que se ejerza es su complemento.
                </Afirmacion>
                <Afirmacion n="5">
                    {gana} en {dec(Math.abs(dif), 4)} de AUC sobre la prueba de la partición o = {ejes.particion}, y no hay
                    ninguna otra evidencia que pesar: el comité adopta el modelo que gana.
                </Afirmacion>
                <Afirmacion n="6">
                    La calibración se probó con Hosmer-Lemeshow sobre los créditos de prueba, en diez grupos de 10 % de los
                    créditos cada uno, contra una ji cuadrado de ocho grados: diez grupos menos los dos parámetros que la
                    prueba consume.
                </Afirmacion>
                <Afirmacion n="7">
                    El PSI entre entrenamiento y prueba, calculado con los deciles de las PD de cada muestra, vale{' '}
                    {dec(D.informe.comun.a7, 4)}: la población de prueba no cambió respecto de la de entrenamiento.
                </Afirmacion>
                <Afirmacion n="8">
                    Con el panel tal cual, el ξ estimado de la cola de las pérdidas del fondo, con la GPD sobre el cuantil 95,
                    queda por {lado} de 0,5, así que la varianza de esas pérdidas {lado === 'encima' ? 'no existe' : 'existe'} y{' '}
                    {lado === 'encima' ? 'no tiene sentido' : 'tiene sentido'} medir su volatilidad.
                </Afirmacion>
                <Afirmacion n="9">
                    La exposición por riesgo operativo de una administradora de fondos de pensiones es el {a9a} % del
                    promedio de tres años de sus comisiones de administración netas de custodia, factor que la
                    Superintendencia puede bajar hasta el {a9b} %: no sale de su registro de eventos.
                </Afirmacion>
            </div>

            <Accordion items={[{
                titulo: 'Los siete tipos de defecto del curso',
                contenido: <ul className="text-[0.9rem]" style={{ margin: 0, paddingLeft: '1.2rem' }}>
                    {TIPOS_ERROR_RIESGO.map((t, i) => <li key={i}>{t}</li>)}
                </ul>,
            }]} />

            <RespuestaAbierta id="P6.1" etiqueta="P6.1 · Los defectos del informe"
                minPalabras={220} filas={14}
                enunciado={<>
                    Encuentre los defectos. Para cada uno: el número de la afirmación, <strong>qué está mal</strong>{' '}
                    en una frase, <strong>su tipo</strong>, uno de los siete del curso, y <strong>lo que le cuesta
                    al comité creerla</strong>: la diferencia entre lo que dice el informe y lo que usted calculó en
                    este taller, en la unidad de la afirmación o en millones. Si no calculó esa cifra, diga su orden
                    de magnitud y de qué depende su signo. Una afirmación puede tener un defecto aunque cada número
                    que trae esté bien calculado, y marcar como defecto una afirmación que está bien resta puntos.
                </>}
                ayuda="Se califica cada defecto encontrado con su tipo y su costo. Señalar como defecto una afirmación correcta resta, salvo que lo sostenga una cifra de este taller que de verdad la contradiga." />

            <RespuestaAbierta id="P6.2" etiqueta="P6.2 · Las que suenan a error y no lo son"
                minPalabras={70} filas={6}
                enunciado={<>
                    Escoja dos afirmaciones del informe que un lector apurado tacharía y que están bien. Para cada
                    una, por qué suena a error y por qué no lo es, con una cifra suya o un pasaje de un capítulo.
                </>}
                ayuda="Dos afirmaciones y dos porqués, cada uno con su prueba." />
        </div>
    );
};

/* ============================================================================
   BLOQUE 7 · La nota al comité y la entrega
============================================================================ */
const BloqueEntrega = () => (
    <div>
        <SectionHeader title="Bloque 7 · La nota al comité y la entrega" />

        <Motivacion icon="fa-paper-plane"
            gancho="Si el navegador pierde lo guardado —pasa—, el archivo que ya descargó sigue valiendo. La pestaña abierta, no.">
            El comité lee una página. Después viene la sustentación, que se hace sobre lo que usted entregue y
            con su código abierto. Lo que se califica es el archivo de entrega, no lo que quedó en el navegador.
        </Motivacion>

        <NivelIA nivel={3} nota="Con bitácora. La nota y las tres preguntas son suyas; la bitácora es la condición para que se califique todo lo demás." />

        <RespuestaAbierta id="P7.1" etiqueta="P7.1 · La nota al comité"
            minPalabras={150} maxPalabras={300} filas={10}
            enunciado={<>
                Una nota para personas que no leen estadística, de 150 a 300 palabras, sobre los tres encargos:
                con qué cubrir la posición y cuánto cuesta, si confiar en el modelo de crédito del banco aliado
                para comprar la cartera y cuánto puede perder el fondo en un mal día de los que llegan una vez
                cada cuatro años. Cada asunto con su cifra y con lo que
                la limita. Sin σ, ξ, AUC ni «cuantil». Si una cifra no cabe en una frase que entienda un miembro
                del comité, no va.
            </>}
            ayuda="Tres asuntos, una cifra y un límite por cada uno, en lenguaje de comité." />

        <RespuestaAbierta id="P7.2" etiqueta="P7.2 · Las tres preguntas que no quiere que le hagan"
            minPalabras={60} filas={5}
            enunciado={<>
                Escriba las tres preguntas que menos le gustaría recibir en la sustentación sobre su fondo, su
                emisor y su partición, y diga por qué cada una. Una de ellas se la van a hacer.
            </>}
            ayuda="Una buena pregunta incómoda apunta a una cifra suya o a una decisión que usted tomó." />

        <RespuestaAbierta id="P7.3" etiqueta="P7.3 · Bitácora de IA"
            minPalabras={12} filas={12}
            enunciado={<>
                <p style={{ marginTop: 0 }}>
                    Una entrada por intercambio con un modelo de lenguaje, en orden, con estas cuatro cosas:
                </p>
                <ol className="text-[0.92rem] text-gray-700" style={{ listStyleType: 'decimal', paddingLeft: '1.4rem' }}>
                    <li><strong>En qué pregunta</strong> estaba trabajando.</li>
                    <li><strong>Qué le pidió</strong>: el prompt, resumido pero reconocible.</li>
                    <li><strong>Qué le devolvió</strong>, y si era correcto.</li>
                    <li><strong>Qué hizo usted con eso</strong>: lo usó, lo corrigió o lo descartó, y por qué.</li>
                </ol>
                <p style={{ margin: '0 0 0.5rem' }}>
                    Los bloques 0 y 6 son de nivel 1 · No AI. Si usó IA en ellos, dígalo aquí:{' '}
                    <strong>declararlo cuesta mucho menos que no declararlo</strong>.
                </p>
                <p style={{ margin: 0 }}>
                    <strong>Si no usó IA en absoluto</strong>, escriba «No usé IA en ningún paso» y firme con su
                    nombre. Eso también es una bitácora.
                </p>
            </>}
            ayuda="Sin bitácora el taller no se califica. No es una sanción por sospecha: es un requisito para calificar, declarado desde la primera pantalla." />

        <h3>Antes de entregar</h3>

        <Accordion items={[
            {
                titulo: 'Qué se califica, y con qué peso',
                contenido: <>
                    Las decisiones previas 5 % · la cobertura 15 % · la σ 15 % · el modelo de crédito 15 % · la
                    validación 15 % · la cola 15 % · el informe 12 % · la nota y las tres preguntas 8 %. Eso reparte
                    el <strong>taller escrito</strong>, que pesa el <strong>65 % de la nota</strong>; el{' '}
                    <strong>35 % restante</strong> es la <strong>sustentación oral de quince minutos</strong>, sin
                    IA y sobre lo que entregue. El taller escrito <strong>no puede valer más de un punto por
                    encima</strong> de la sustentación: si lo escrito no se sostiene en voz alta, cuenta como mucho
                    la nota de la sustentación más un punto.
                </>,
            },
            {
                titulo: 'Qué NO se califica',
                contenido: <>
                    El ejercicio con botón de «Comprobar» del bloque 2 vale cero: lleva la respuesta dentro del
                    archivo. Sus intentos quedan registrados y se miran en la sustentación, pero no suman ni restan.
                </>,
            },
            {
                titulo: 'Qué lleva el archivo',
                contenido: <>
                    Su nombre y documento, su fondo, su emisor y su partición, todas sus respuestas con la hora en que escribió cada
                    una por primera vez, los intentos del andamio y un código de verificación.{' '}
                    <strong>Ese código detecta un archivo corrupto o truncado; no es una firma</strong>: el código
                    que lo calcula está en esta misma página. Su código de Python o de R no va en el archivo:
                    tráigalo a la sustentación.
                </>,
            },
        ]} />

        <Entrega inventario={INVENTARIO} />
    </div>
);


/* ============================================================================
   APP
============================================================================ */
const curriculum = [
    { id: 'b0', title: 'Bloque 0 · El encargo', icon: 'BookOpen', component: Bloque0 },
    { id: 'b1', title: 'Bloque 1 · La cobertura', icon: 'Scale', component: Bloque1 },
    { id: 'b2', title: 'Bloque 2 · La σ decide', icon: 'Activity', component: Bloque2 },
    { id: 'b3', title: 'Bloque 3 · El modelo de crédito', icon: 'Layers', component: Bloque3 },
    { id: 'b4', title: 'Bloque 4 · Validar antes de comprar', icon: 'Table', component: Bloque4 },
    { id: 'b5', title: 'Bloque 5 · La cola del fondo', icon: 'BarChart', component: Bloque5 },
    { id: 'b6', title: 'Bloque 6 · El informe de la mesa', icon: 'Bug', component: Bloque6 },
    { id: 'entrega', title: 'Bloque 7 · Nota y entrega', icon: 'Award', component: BloqueEntrega },
];

const App = () => {
    /* ⚠️ Con `localStorage` bloqueado, `getItem` LANZA: aquí va dentro de un
       `try`, como en el T1. Una pantalla en blanco sería el taller entero. */
    const leerSeccion = () => {
        try {
            const g = parseInt(localStorage.getItem(CONFIG.storageKey), 10);
            return Number.isInteger(g) && g >= 0 ? g : 0;
        } catch (e) { return 0; }
    };
    const [idx, setIdx] = useState(leerSeccion);
    const [menu, setMenu] = useState(() => window.innerWidth >= 1024);
    const { datos } = usePersistencia();
    const listo = !!(datos && datos.ejes);

    const seguro = Math.min(idx, curriculum.length - 1);
    const Activa = curriculum[seguro].component;

    useEffect(() => {
        try { localStorage.setItem(CONFIG.storageKey, String(seguro)); } catch (e) { }
        typesetMath();
        const c = document.getElementById('contenido-scroll');
        if (c) c.scrollTo({ top: 0, behavior: 'smooth' });
    }, [seguro]);

    useEffect(() => {
        document.title = `Taller de la unidad 3 · ${CONFIG.titulo} — Teoría del Riesgo`;
    }, []);

    const irA = (i) => { setIdx(i); if (window.innerWidth < 1024) setMenu(false); };

    return (
        <div className="flex h-screen overflow-hidden relative">
            {listo && (
                <button onClick={() => setMenu(p => !p)}
                    className="fixed top-4 left-4 z-50 p-2.5 rounded-full shadow-lg text-white transition-all hover:scale-110 tr-gradient"
                    title={menu ? 'Ocultar menú' : 'Mostrar menú'} aria-label={menu ? 'Ocultar menú' : 'Mostrar menú'}>
                    <i className={`fas ${menu ? 'fa-times' : 'fa-bars'} text-sm`}></i>
                </button>
            )}

            {listo && menu && <div className="fixed inset-0 bg-black/20 z-30 lg:hidden" onClick={() => setMenu(false)} />}

            {listo && (
                <aside className="flex-shrink-0 overflow-y-auto z-40 flex flex-col tr-header"
                    style={{
                        width: menu ? '18rem' : '0', minWidth: menu ? '18rem' : '0',
                        opacity: menu ? 1 : 0, transition: 'width 0.3s ease, min-width 0.3s ease, opacity 0.25s ease',
                        overflow: menu ? 'visible auto' : 'hidden',
                    }}>
                    <div className="p-6 pt-16 border-b border-white/10">
                        <p className="text-[0.65rem] uppercase tracking-widest text-gold font-bold">Universidad Santo Tomás</p>
                        <h1 className="text-white font-bold text-lg tracking-tight mt-1">Teoría del Riesgo</h1>
                        <p className="text-xs text-white/60 mt-1">
                            Taller calificado · <span className="text-secondary font-semibold">{CONFIG.titulo}</span>
                        </p>
                    </div>
                    <nav className="p-4 space-y-2 flex-1">
                        {curriculum.map((s, i) => (
                            <button key={s.id} onClick={() => irA(i)}
                                className={`w-full flex items-start gap-3 px-3 py-3 text-sm rounded-lg transition-all text-left ${seguro === i ? 'text-white shadow-lg tr-gradient' : 'text-white/60 hover:text-white hover:bg-white/10'}`}>
                                <span className="flex-shrink-0 mt-0.5" style={{ width: 18, height: 18 }}>{renderIcon(s.icon, 18)}</span>
                                <span className="font-medium leading-tight break-words">{s.title}</span>
                            </button>
                        ))}
                    </nav>
                    <div className="p-4 text-[10px] text-white/40 border-t border-white/10">
                        <p>{CONFIG.unidad}</p>
                        <p>{CONFIG.ra} · {CONFIG.horas} horas</p>
                    </div>
                </aside>
            )}

            <main id="contenido-scroll" className="flex-1 overflow-y-auto">
                <div className="max-w-4xl mx-auto px-6 py-10">
                    <Identificacion>
                        <Activa />
                    </Identificacion>
                </div>
            </main>
        </div>
    );
};

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<App />);
    </script>
</body>

</html>
