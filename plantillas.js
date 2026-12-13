/* ============================================================
   RECREO · Plantillas de prompts
   ------------------------------------------------------------
   Cada plantilla:
     id   identificador único
     cat  categoría (ver CATS)
     t    título · d descripción
     man  minutos que lleva hacerlo a mano · ia minutos con IA
     c    'ca' = pide curso y área · 'c' = solo curso · '' = nada
     rol  (opcional) cómo debe actuar la IA
     f    campos: "clave|Etiqueta|tipo|opciones separadas por ;|ejemplo"
          tipos: text, area (texto largo), doc (texto largo que se puede cargar desde Word o PDF; con la opción «img» admite también fotos e imágenes), num, sel (desplegable)
     dest (opcional) 1 = ficha recomendada: sale la primera y destacada
     p    cuerpo del prompt. {clave} se sustituye por lo escrito.
          Si una línea solo tiene campos vacíos, se elimina sola.
   ============================================================ */

const CATS = [
  { id: 'programar',   n: 'Programar',               col: '#2f6fdb' },
  { id: 'materiales',  n: 'Materiales',              col: '#0f9b8e' },
  { id: 'inclusion',   n: 'Inclusión y DUA',         col: '#7a4cd9' },
  { id: 'aacc',        n: 'Altas capacidades (AACC)', col: '#b26b00' },
  { id: 'evaluar',     n: 'Evaluar',                 col: '#2e9d4f' },
  { id: 'feedback',    n: 'Corregir y feedback',     col: '#e0475b' },
  { id: 'tutoria',     n: 'Tutoría y familias',      col: '#ef7d22' },
  { id: 'convivencia', n: 'Convivencia y emociones', col: '#d14b9b' },
  { id: 'gestion',     n: 'Documentos y gestión',    col: '#5b6b8c' },
  { id: 'orientacion', n: 'EOA y orientación',       col: '#3d4db7' }
];

const ROL_EOA = 'orientador/a educativo/a de un Equipo de Orientación y Apoyo (EOA) de un CEIP';

/* Fichas que no salen en la pantalla de inicio (se ven con «Ver más herramientas», al buscar o al elegir su categoría).
   Según la función del perfil, algunos grupos pasan a la pantalla de inicio. */
const EXTRA={sda:'punt',trimestre:'punt',inicial:'punt',memoria:'dir',acta:'dir',correo:'dir',normativa:'dir',apoyos:'eoa',neaula:'eoa','estaciones-preparat':'prog','preparat-graduado':'prog','preparat-plan':'prog',aacc:'aacc','tool-deteccion':'aacc'};
const EXTRA_N={punt:'De uso puntual (una o dos veces al curso)',aacc:'Altas capacidades',eoa:'EOA y especialistas',dir:'Equipo directivo y coordinación',prog:'Programas (Prepara-T+)'};
const EXTRA_ROL={'Docente del programa Prepara-T+':['prog'],'Orientación educativa':['eoa','aacc','prog'],'Pedagogía Terapéutica (PT)':['eoa','aacc'],'Audición y Lenguaje (AL)':['eoa'],'Equipo directivo':['dir','punt']};

const PRE_EXAMEN={"Dificultad lectora o dislexia": {"formato": ["Formato para dislexia: Arial o Verdana 14, interlineado 1,5, alineado a la izquierda, sin cursiva ni subrayado", "Enunciados y textos en lectura fácil (lecturas y problemas)", "Imprimir en papel color crema (no blanco)", "Enunciados cortos, una orden por pregunta y palabra clave en negrita", "Preguntas cerradas: test, unir, verdadero o falso, completar", "Pocas preguntas por página y espacio para responder"], "aplic": ["Más tiempo (hasta un 35 % más)", "Leer los enunciados en voz alta", "Completar oralmente lo que no termine o no sepa escribir", "No penalizar la ortografía ni la letra (salvo si es lo que se evalúa)"]}, "Atención (TDAH)": {"formato": ["Pocas preguntas por página y espacio para responder", "Enunciados cortos, una orden por pregunta y palabra clave en negrita", "Preguntas largas divididas en pasos", "Indicar cuántas respuestas o líneas se esperan"], "aplic": ["Más tiempo (hasta un 35 % más)", "Comprobar que entiende cada pregunta", "Hacerlo en dos partes con un descanso", "Lugar tranquilo y sin distracciones", "Avisar del tiempo y recordar que revise antes de entregar"]}, "TEA": {"formato": ["Enunciados cortos, una orden por pregunta y palabra clave en negrita", "Un ejemplo resuelto en cada tipo de ejercicio", "Preguntas cerradas: test, unir, verdadero o falso, completar", "Indicar cuántas respuestas o líneas se esperan", "Apoyos visuales, pictogramas o banco de palabras"], "aplic": ["Lugar tranquilo y sin distracciones", "Comprobar que entiende cada pregunta", "Avisar del tiempo y recordar que revise antes de entregar", "Más tiempo (hasta un 35 % más)"]}, "Lenguaje (TEL o TDL)": {"formato": ["Enunciados y textos en lectura fácil (lecturas y problemas)", "Enunciados cortos, una orden por pregunta y palabra clave en negrita", "Preguntas cerradas: test, unir, verdadero o falso, completar", "Apoyos visuales, pictogramas o banco de palabras", "Glosario de palabras difíciles", "Pocas preguntas por página y espacio para responder"], "aplic": ["Leer los enunciados en voz alta", "Comprobar que entiende cada pregunta", "Más tiempo (hasta un 35 % más)", "Completar oralmente lo que no termine o no sepa escribir"]}, "Dificultades de aprendizaje o desfase": {"formato": ["Enunciados y textos en lectura fácil (lecturas y problemas)", "Preguntas largas divididas en pasos", "Un ejemplo resuelto en cada tipo de ejercicio", "Preguntas cerradas: test, unir, verdadero o falso, completar", "Apoyos visuales, pictogramas o banco de palabras"], "aplic": ["Leer los enunciados en voz alta", "Comprobar que entiende cada pregunta", "Más tiempo (hasta un 35 % más)"]}, "Discapacidad intelectual": {"formato": ["Enunciados y textos en lectura fácil (lecturas y problemas)", "Un ejemplo resuelto en cada tipo de ejercicio", "Preguntas cerradas: test, unir, verdadero o falso, completar", "Apoyos visuales, pictogramas o banco de palabras", "Preguntas largas divididas en pasos", "Letra grande y clara, con interlineado amplio"], "aplic": ["Leer los enunciados en voz alta", "Comprobar que entiende cada pregunta", "Más tiempo (hasta un 35 % más)", "Completar oralmente lo que no termine o no sepa escribir"]}, "Castellano en aprendizaje": {"formato": ["Enunciados y textos en lectura fácil (lecturas y problemas)", "Glosario de palabras difíciles", "Apoyos visuales, pictogramas o banco de palabras", "Enunciados cortos, una orden por pregunta y palabra clave en negrita", "Preguntas cerradas: test, unir, verdadero o falso, completar"], "aplic": ["Leer los enunciados en voz alta", "Comprobar que entiende cada pregunta", "No penalizar la ortografía ni la letra (salvo si es lo que se evalúa)"]}, "Escritura o motricidad": {"formato": ["Preguntas cerradas: test, unir, verdadero o falso, completar", "Pocas preguntas por página y espacio para responder", "Indicar cuántas respuestas o líneas se esperan"], "aplic": ["Más tiempo (hasta un 35 % más)", "Completar oralmente lo que no termine o no sepa escribir", "Calculadora, tablas u ordenador", "No penalizar la ortografía ni la letra (salvo si es lo que se evalúa)"]}, "Discapacidad visual": {"formato": ["Letra grande y clara, con interlineado amplio", "Pocas preguntas por página y espacio para responder"], "aplic": ["Más tiempo (hasta un 35 % más)", "Leer los enunciados en voz alta", "Lugar tranquilo y sin distracciones"]}, "Altas capacidades": {"formato": ["Alguna pregunta de reto o ampliación", "Alternar preguntas fáciles y difíciles"], "aplic": ["Avisar del tiempo y recordar que revise antes de entregar"]}};

const PLANTILLAS = [
/* ---------------- PROGRAMAR ---------------- */
{ id:'sda', cat:'programar', t:'Situación de aprendizaje completa', d:'SdA LOMLOE con competencias, criterios, saberes, sesiones, DUA y evaluación.', man:180, ia:30, c:'ca',
  f:['tema|Tema o título|text||Los oficios de mi pueblo','reto|Reto o producto final|area||Una guía ilustrada de oficios para la biblioteca','ses|Nº de sesiones|num||8','extra|Algo que deba tener en cuenta|area||Hay 2 alumnos con apoyo de PT'],
  p:`Diseña una situación de aprendizaje completa para {curso} en el área de {area}.
Tema: {tema}
Reto o producto final: {reto}
Número de sesiones: {ses}
Tenlo en cuenta: {extra}

Incluye, en este orden:
1. Título, justificación y conexión con el entorno del alumnado.
2. Competencias específicas, criterios de evaluación y saberes básicos del currículo de Castilla-La Mancha (cita el código si lo conoces; si no estás seguro, indícalo).
3. Descriptores operativos del Perfil de salida y ODS relacionados.
4. Secuencia de sesiones en tabla: sesión, objetivo, actividades (inicio, desarrollo, cierre), agrupamiento, recursos, tiempo.
5. Medidas DUA: implicación, representación, acción y expresión.
6. Evaluación: instrumentos, momentos y una rúbrica breve de 4 niveles.` },
{ id:'sda-exp', cat:'programar', t:'Situación de aprendizaje express', d:'Versión en una página, lista para usar mañana.', man:120, ia:15, c:'ca',
  f:['tema|Tema|text||El agua','ses|Nº de sesiones|num||4'],
  p:`Diseña una situación de aprendizaje breve (máximo una página) para {curso}, área de {area}, sobre «{tema}», en {ses} sesiones.
Estructura: título, reto, criterios de evaluación principales, una tabla de sesiones (actividad y agrupamiento), una medida DUA por principio y un instrumento de evaluación.` },
{ id:'sesion', cat:'programar', t:'Sesión detallada minuto a minuto', d:'Guion de una sesión con tiempos, agrupamientos y materiales.', man:45, ia:8, c:'ca',
  f:['obj|Qué quiero conseguir|area||Que distingan sustantivos comunes y propios','dur|Duración (min)|num||45','met|Metodología|sel|Aprendizaje cooperativo;Gamificación;Rincones;Clase invertida;Aprendizaje basado en proyectos;Instrucción directa con práctica guiada;Pensamiento visible (rutinas)|'],
  p:`Prepara el guion de una sesión de {dur} minutos para {curso}, área de {area}.
Objetivo: {obj}
Metodología: {met}
Dame una tabla con: minuto, qué hace el docente, qué hace el alumnado, agrupamiento y material. Añade una actividad de activación, el cierre con comprobación de lo aprendido y una alternativa para quien termine antes o necesite más apoyo.` },
{ id:'trimestre', cat:'programar', t:'Temporalización trimestral', d:'Reparto de unidades y situaciones por semanas, con festivos y eventos.', man:240, ia:25, c:'ca',
  f:['tri|Trimestre|sel|Primer trimestre;Segundo trimestre;Tercer trimestre|','uds|Unidades o contenidos a repartir|area||Números hasta el 1000, suma con llevadas, geometría plana','ev|Festivos y eventos del centro|area||Fiestas de Moros y Cristianos, Navidad, semana cultural'],
  p:`Elabora la temporalización del {tri} para {curso}, área de {area}.
Contenidos o unidades: {uds}
Festivos y eventos a respetar: {ev}
Dame una tabla semana a semana con: contenido, situación de aprendizaje o tarea, evaluación prevista y observaciones. Reserva sesiones de repaso y de evaluación, y señala qué semanas son más ligeras.` },
{ id:'abp', cat:'programar', t:'Proyecto interdisciplinar (ABP)', d:'Proyecto con fases, cronograma, roles y producto final que une varias áreas.', man:180, ia:20, c:'c',
  f:['areas|Áreas que se integran|text||Lengua, Conocimiento del Medio y Plástica','pregunta|Pregunta guía|text||¿Cómo podemos cuidar nuestro patio?','sem|Duración (semanas)|num||3','prod|Producto final|text||Una campaña con carteles y un vídeo'],
  p:`Diseña un proyecto interdisciplinar (ABP) para {curso} que integre: {areas}.
Pregunta guía: {pregunta}
Duración: {sem} semanas
Producto final: {prod}
Incluye: fases (lanzamiento, investigación, elaboración, difusión), cronograma, roles del alumnado en equipos cooperativos, criterios de evaluación de cada área implicada, evidencias, difusión a las familias y una rúbrica del producto final.` },
/* ---------------- MATERIALES ---------------- */
{ id:'fichas3', cat:'materiales', t:'Ficha en tres niveles', d:'La misma ficha en versión apoyo, estándar y avanzada.', man:90, ia:12, c:'ca',
  f:['cont|Contenido|text||Fracciones equivalentes','tipo|Tipo de ejercicios|text||Completar, unir y un problema'],
  p:`Crea una ficha de trabajo sobre «{cont}» para {curso}, área de {area}, en tres versiones:
- Apoyo: más andamiaje, ejemplos resueltos, menos ítems, letra grande.
- Estándar.
- Avanzada: mayor reto y transferencia.
Tipo de ejercicios: {tipo}
Las tres deben parecer iguales a simple vista para no señalar a nadie. Añade las soluciones al final.` },
{ id:'banco', cat:'materiales', t:'Banco de preguntas', d:'Preguntas ordenadas por niveles de pensamiento (Bloom).', man:60, ia:8, c:'ca',
  f:['tema|Tema|text||Los seres vivos','n|Nº de preguntas|num||20','tipo|Tipo|sel|Mezcla;Test de 3 opciones;Respuesta corta;Verdadero o falso justificado;Preguntas orales|'],
  p:`Genera un banco de {n} preguntas sobre «{tema}» para {curso}, área de {area}. Tipo: {tipo}.
Organízalas por los niveles de Bloom (recordar, comprender, aplicar, analizar, evaluar, crear), indica la respuesta correcta y marca cuáles sirven para evaluación inicial.` },
{ id:'lectura', cat:'materiales', t:'Texto de lectura con comprensión', d:'Texto original adaptado al nivel, con preguntas literales, inferenciales y críticas.', man:60, ia:10, c:'ca',
  f:['tema|Tema|text||Una excursión a la sierra','tipo|Tipo de texto|sel|Narrativo;Expositivo;Instructivo;Poético;Noticia;Cómic (guion)|','pal|Extensión aproximada (palabras)|num||250'],
  p:`Escribe un texto original {tipo} de unas {pal} palabras sobre «{tema}» para {curso}.
Después añade: vocabulario clave con definiciones sencillas, 3 preguntas literales, 3 inferenciales, 2 críticas o valorativas y una actividad de expresión escrita. Ajusta la complejidad al nivel lector del curso.` },
{ id:'gamif', cat:'materiales', t:'Actividades gamificadas', d:'Tres propuestas de juego con reglas, materiales y evaluación.', man:60, ia:10, c:'ca',
  f:['cont|Contenido a trabajar|text||Las tablas de multiplicar','ctx|Recursos disponibles|text||Pizarra digital, dados, cartulinas'],
  p:`Diseña tres actividades gamificadas originales para trabajar «{cont}» en {curso}, área de {area}.
Recursos disponibles: {ctx}
Para cada una: nombre, dinámica, reglas, materiales, duración, cómo participa todo el alumnado (también quien necesita apoyo) y cómo se recoge evidencia de aprendizaje.` },
{ id:'problemas', cat:'materiales', t:'Problemas contextualizados', d:'Problemas de matemáticas con situaciones del entorno del alumnado.', man:45, ia:8, c:'c',
  f:['cont|Contenido matemático|text||Restas con llevadas','n|Nº de problemas|num||8','ctx|Contexto cercano|text||El mercado, las fiestas del pueblo, el comedor'],
  p:`Redacta {n} problemas de matemáticas para {curso} sobre «{cont}», ambientados en: {ctx}.
Ordénalos de menor a mayor dificultad, incluye alguno de varios pasos y uno abierto o de invención. Añade las soluciones y una pista para cada problema.` },
{ id:'guia', cat:'materiales', t:'Guía de estudio para el alumnado', d:'Resumen visual con esquema, ideas clave y autoevaluación. Puedes partir de una foto del libro, una imagen o un documento.', man:45, ia:8, c:'ca',
  f:['tema|Tema|text||El sistema solar','mat|Material del tema (opcional)|doc|img|Si lo ves necesario, sube una foto de la página del libro, una imagen o un documento, o pega aquí el texto'],
  p:`Crea una guía de estudio sobre «{tema}» para {curso}, área de {area}.
Basa la guía en este material (respeta su contenido y su vocabulario; si es una imagen o una foto adjunta, léela con atención): «{mat}»
Incluye: ideas clave en frases cortas, un esquema o mapa conceptual en texto, vocabulario con la palabra para buscar su pictograma en ARASAAC, 3 trucos para recordar y 5 preguntas de autoevaluación con las soluciones al final. Lista para imprimir, con letra grande y apoyos visuales.` },
{ id:'cuento', cat:'materiales', t:'Cuento para trabajar un valor o contenido', d:'Relato original con preguntas y actividad posterior.', man:45, ia:8, c:'c',
  f:['tema|Valor o contenido|text||Aceptar las diferencias','pers|Personajes o ambientación|text||Animales del bosque'],
  p:`Escribe un cuento original para {curso} sobre «{tema}», con estos personajes o ambientación: {pers}.
Extensión adecuada a la edad, frases sencillas y un final abierto a la conversación. Después añade 5 preguntas para la asamblea o el debate y una actividad plástica o dramática.` },

/* ---------------- INCLUSIÓN Y DUA ---------------- */
{ id:'examen-nee', dest:1, cat:'inclusion', t:'Adaptar un examen', d:'Sube tu examen, marca para quién es y obtén la versión adaptada lista para imprimir, con soluciones y una hoja breve de cómo aplicarlo.', man:60, ia:10, c:'ca', pre:'PRE_EXAMEN',
  f:['ex|Examen original|doc||Pega aquí el examen o cárgalo desde Word o PDF (sin datos del alumnado)','perfil|¿Para quién es? (puedes marcar varios)|chk|Dificultad lectora o dislexia;Atención (TDAH);TEA;Lenguaje (TEL o TDL);Dificultades de aprendizaje o desfase;Discapacidad intelectual;Castellano en aprendizaje;Escritura o motricidad;Discapacidad visual;Altas capacidades|','nivel|Qué versión necesitas|sel|Una versión adaptada (mismos contenidos);Tres versiones con distinto grado de apoyo (mismos contenidos);Adaptación curricular significativa · MEDIDA EXTRAORDINARIA (contenidos de su plan de trabajo)|','pt|Solo con adaptación curricular: criterios y contenidos de su plan de trabajo|area||Ej.: suma y resta con llevadas (nivel de 2º), problemas de una operación, lectura de frases sencillas','formato|Cambios en el examen (se marcan solos según el perfil; puedes cambiarlos)|chk|Formato para dislexia: Arial o Verdana 14, interlineado 1,5, alineado a la izquierda, sin cursiva ni subrayado;Enunciados y textos en lectura fácil (lecturas y problemas);Letra grande y clara, con interlineado amplio;Pocas preguntas por página y espacio para responder;Enunciados cortos, una orden por pregunta y palabra clave en negrita;Preguntas largas divididas en pasos;Un ejemplo resuelto en cada tipo de ejercicio;Preguntas cerradas: test, unir, verdadero o falso, completar;Apoyos visuales, pictogramas o banco de palabras;Indicar cuántas respuestas o líneas se esperan;Alternar preguntas fáciles y difíciles;Glosario de palabras difíciles;Alguna pregunta de reto o ampliación;Imprimir en papel color crema (no blanco)|','aplic|Cómo aplicarlo (irá en la hoja del docente)|chk|Más tiempo (hasta un 35 % más);Leer los enunciados en voz alta;Comprobar que entiende cada pregunta;Completar oralmente lo que no termine o no sepa escribir;Hacerlo en dos partes con un descanso;Lugar tranquilo y sin distracciones;Avisar del tiempo y recordar que revise antes de entregar;Calculadora, tablas u ordenador;No penalizar la ortografía ni la letra (salvo si es lo que se evalúa)|','det|Algo más que debas saber (opcional, sin nombres)|area||Ej.: rinde mejor si le leen las preguntas; se bloquea con los problemas largos'],
  p:`Adapta este examen de {area} para {curso}.
Para quién: {perfil}
Versión: {nivel}
Criterios y contenidos de su plan de trabajo: {pt}
Cambios que quiero en el examen: {formato}
Cómo se aplicará: {aplic}
Más información: {det}

EXAMEN ORIGINAL
"""
{ex}
"""

CÓMO HACERLO
- Si la versión es «Adaptación curricular significativa · MEDIDA EXTRAORDINARIA»: el alumno o alumna tiene una adaptación curricular significativa, medida extraordinaria de inclusión según el Decreto 85/2018, recogida en su plan de trabajo. Solo en este caso cambia los contenidos: ajusta las preguntas a los criterios y contenidos de su plan de trabajo indicados arriba, sin infantilizar el formato y manteniendo el aspecto del examen del grupo. Pon en el encabezado del examen y de las soluciones: «Adaptación curricular significativa (medida extraordinaria). Evaluado según su plan de trabajo». En la hoja del docente recuerda que la calificación se refiere a los criterios de su plan de trabajo, no a los del curso.
- En cualquier otra versión, MISMOS CONTENIDOS: NO cambies lo que se evalúa. Mantén las mismas preguntas, los mismos contenidos, los mismos criterios y la misma puntuación; no quites ni añadas contenidos. Cambia solo cómo se presenta cada pregunta y cómo se responde. Adapta TODAS las preguntas.
- «Tres versiones»: el mismo examen, con las mismas preguntas, la misma numeración y la misma puntuación, en 3 versiones que solo cambian el grado de apoyo: 🟢 con apoyo (pistas, ejemplos, opciones para elegir), 🟡 base (como el original, bien presentado) y 🔵 reto (las mismas preguntas pidiendo justificar o explicar el razonamiento). Que a simple vista parezcan iguales.
- Si he marcado el formato para dislexia, sigue la guía de estilo para dislexia: Arial o Verdana a 14 puntos, interlineado 1,5, texto alineado a la izquierda sin justificar, sin cursiva, sin subrayado y sin frases enteras en mayúsculas (para destacar, negrita), párrafos cortos, viñetas o números en lugar de texto seguido, frases cortas en voz activa, sin dobles negaciones y una instrucción por línea. No le pidas copiar enunciados ni textos.
- Si he marcado lectura fácil, adapta TAMBIÉN todos los textos del examen (lecturas, textos de los problemas, tablas o fragmentos), no solo los enunciados:
  · Textos: frases cortas con una sola idea, en orden lógico, voz activa, palabras de uso frecuente, sin metáforas ni doble sentido, párrafos de 3 o 4 líneas y las palabras difíciles explicadas en un recuadro al lado. Conserva todos los datos y la información necesaria para responder. Pon debajo del título «Texto adaptado a lectura fácil».
  · Enunciados: cada uno empieza por el verbo de la orden en negrita (Rodea, Une, Escribe, Calcula…), una idea por frase y un ejemplo si la tarea es nueva.
  · Mantén las mismas preguntas y lo que se evalúa. Si una pregunta evalúa la comprensión de ese texto, ajusta las referencias al texto adaptado y avísalo en la hoja del docente, porque leer un texto adaptado es una medida de acceso que conviene dejar registrada.
- Aplica los cambios marcados. Si al cambiar el formato de una pregunta cambia lo que se evalúa, dilo.
- Sin teoría ni explicaciones largas. Escribe el examen completo, no lo describas.

ENTREGA
1. EL EXAMEN ADAPTADO listo para imprimir (o las 3 versiones), con espacio para el nombre y la fecha y sitio para responder.
2. SOLUCIONES Y PUNTUACIÓN sobre 10, pregunta a pregunta (sirve para «Corregir exámenes» de Recreo).
3. HOJA DEL DOCENTE, en 5 líneas como máximo: cómo aplicarlo según lo marcado y dónde anotar la medida (registro de medidas del aula o plan de trabajo).
4. QUÉ HE CAMBIADO: tabla breve con pregunta original, cambio y motivo.` },
{ id:'pt-acnee', cat:'inclusion', t:'Plan de trabajo del alumno (ACNEAE)', d:'Borrador del plan de trabajo con objetivos, medidas y seguimiento.', man:120, ia:15, c:'ca',
  f:['alum|Seudónimo o iniciales|text||Alumno A','ref|Nivel de competencia curricular|text||Lectoescritura de 1º, matemáticas de 2º','nec|Necesidades y punto de partida|area||Dificultad en atención sostenida y en comprensión lectora','med|Medidas y profesionales|area||Apoyo de PT 3 sesiones, AL 2 sesiones'],
  p:`Redacta el borrador del plan de trabajo de {alum}, de {curso}, para el área de {area}, conforme al Decreto 85/2018 de inclusión educativa de Castilla-La Mancha.
Nivel de competencia curricular: {ref}
Necesidades y punto de partida: {nec}
Medidas y profesionales implicados: {med}
Estructura: punto de partida, competencias y criterios de evaluación priorizados o adaptados, medidas (de aula, individualizadas o extraordinarias), metodología y recursos, coordinación con la familia y profesionales, seguimiento y evaluación trimestral. No inventes diagnósticos.` },
{ id:'aacc', cat:'aacc', t:'Enriquecimiento para altas capacidades', d:'Actividades de profundización y ampliación dentro del aula.', man:60, ia:10, c:'ca',
  f:['tema|Tema de la unidad|text||Los números romanos','int|Intereses del alumno o alumna|text||Astronomía y construir cosas'],
  p:`Diseña actividades de enriquecimiento curricular para alumnado con altas capacidades de {curso}, en {area}, sobre «{tema}».
Intereses: {int}
Incluye: 3 tareas de profundización (más complejidad, no más cantidad), un pequeño proyecto de investigación, una propuesta de pensamiento creativo y cómo compartir el resultado con el grupo. Indica cómo evaluarlas.` },
{ id:'material-dua', dest:1, cat:'inclusion', t:'Material DUA listo para usar', d:'Crea o transforma un material en varios formatos (visual, lectura fácil, manipulativo), con varias formas de responder y tres niveles de reto. Para que todo el grupo pueda aprender lo mismo.', man:120, ia:15, c:'ca',
  f:['tema|Tema o contenido|text||El ciclo del agua','obj|Qué deben aprender|area||Nombrar y ordenar las fases del ciclo del agua y explicar una con sus palabras','tipo|Tipo de material|sel|Ficha de trabajo;Tarjetas o láminas visuales;Presentación para la pizarra digital;Juego o actividad manipulativa;Texto con actividades de comprensión;Pack completo (varios de los anteriores)|','barr|Barreras o diversidad del grupo (sin nombres)|area||Dos alumnos con dificultad lectora, una alumna con TEA que necesita anticipación, un alumno que no domina el castellano, varios que acaban pronto','agr|Cómo se va a trabajar|sel|Individual;Por parejas;En pequeño grupo cooperativo;Por rincones o estaciones;Con dos docentes en el aula (codocencia)|','base|Material de partida (opcional)|doc||Si ya tienes una ficha, un texto o una actividad, cárgalo aquí y la IA lo transformará en material DUA en lugar de empezar de cero'],
  p:`Elabora un material completo siguiendo el Diseño Universal para el Aprendizaje (DUA, pautas de CAST 3.0) para {curso}, área de {area}.
Tema: {tema}
Qué deben aprender: {obj}
Tipo de material: {tipo}
Barreras o diversidad del grupo: {barr}
Organización: {agr}
MATERIAL DE PARTIDA que quiero transformar (mantén su contenido y objetivo; cambia la forma de presentarlo y de trabajarlo): «{base}»

PRINCIPIO CLAVE: el mismo objetivo de aprendizaje para todo el grupo; lo que cambia son los caminos para llegar a él. No hagas «una ficha fácil para algunos», sino un material con opciones que cualquiera pueda elegir.

Quiero el MATERIAL TERMINADO, no recomendaciones. Entrégalo así:
1. Objetivo en lenguaje del alumnado («Hoy aprendo a…») y vocabulario clave, con la palabra para buscar el pictograma de cada término en ARASAAC.
2. REPRESENTACIÓN · el mismo contenido en tres formatos: explicación breve con apoyo visual (indica qué imagen o esquema va en cada parte), versión en lectura fácil y un organizador gráfico (esquema, mapa o línea de pasos) listo para copiar. Si alguien no domina el castellano, añade el vocabulario clave con traducción.
3. ACCIÓN Y EXPRESIÓN · la actividad principal con al menos tres formas de responder (escribir, dibujar u ordenar tarjetas, explicarlo oralmente o con material manipulativo) y una lista de pasos con casillas para comprobar.
4. IMPLICACIÓN · un inicio motivador conectado con su entorno, posibilidad de elegir (qué actividad, con quién o cómo presentarlo) y una autoevaluación visual (semáforo o diana).
5. TRES NIVELES de la actividad: con más apoyo (andamiaje, ejemplos resueltos, menos texto), estándar y con más reto (abierta, de pensamiento crítico o creativo), indicando que el alumnado puede pasar de uno a otro.
6. AJUSTES para cada barrera indicada y cómo organizar el aula según «{agr}» (qué hace cada docente si hay codocencia).
7. TEXTOS LISTOS PARA IMPRIMIR (fichas o tarjetas) con letra grande sin serifa, una instrucción por línea, iconos y espacio para responder.
8. CÓMO COMPROBAR QUE HAN APRENDIDO: 3 evidencias observables y una pregunta final de comprobación en los tres formatos (oral, escrito y visual).
Usa tablas cuando ayuden y lenguaje claro adaptado a la edad.` },
{ id:'neaula', cat:'inclusion', t:'Evaluación de las necesidades de mi aula', d:'Autoevaluación del aula en dos bloques (organización y DUA) e informe con necesidades y respuesta. Modelo de Ana Murcia a partir del Informe NEAULA de A. Márquez.', man:90, ia:15, c:'ca',
  f:['grupo|Cómo es el grupo (sin nombres)|area||22 alumnos, 3 con apoyo de PT, varios con castellano en aprendizaje, grupo muy hablador','bien|Lo que ya funciona bien en mi aula|area||Trabajo cooperativo en matemáticas, rincón de lectura, buen clima','mejorar|Lo que me gustaría mejorar|area||Tiempos de las tareas, ruido en las transiciones, pocos textos adaptados','docencia|Docencia compartida en el aula|sel|No tengo;Con PT;Con AL;Con PT y AL;Con otro docente del centro;Con docente de un programa (Prepara-T+, PROA+…)|','foco|Dimensión en la que centrarse|sel|Todas;Espacios y tiempos;Materiales;Organización y docencia compartida;Metodologías;Gestión de aula;Compromiso y motivación;Presentación de la información;Expresión del alumnado|'],
  p:`Ayúdame a evaluar las necesidades de mi aula de {curso} ({area}) con el modelo «Evaluación de las necesidades del aula» de Ana Murcia Asensio, adaptación del Informe NEAULA de Antonio Márquez.
Cómo es el grupo: {grupo}
Lo que ya funciona bien: {bien}
Lo que me gustaría mejorar: {mejorar}
Docencia compartida: {docencia}
Dimensión en la que centrarse: {foco}

El modelo tiene dos bloques:
BLOQUE 1 · Aspectos estructurales y organizativos
- Espacios y tiempos: uso educativo de los espacios del centro (aula, pasillos, patio), distribución que facilita la interacción, el espacio como motivación, flexibilidad de tiempos para proyectos o sesiones con varios docentes, ajuste de los tiempos a los ritmos del alumnado y comodidad del alumnado con la distribución.
- Materiales: manipulativo, versátil (reto para todo el alumnado), lúdico, sensorial, digital, que promueva el razonamiento y la creatividad; elección del material según intereses o capacidades; expresión del aprendizaje con distintos materiales.
- Organización: docencia compartida (con quién y de qué tipo) y si ayuda a dar los distintos niveles de apoyo (modelo RTI).
- Metodologías: cuáles se usan (ABP, cooperativo, APS…).
- Gestión de aula: relaciones entre el alumnado, ambiente que favorece la participación, herramientas para gestionar el ruido y el movimiento, colaboración entre docentes dentro del aula.
BLOQUE 2 · Aspectos curriculares y de Diseño Universal (DUA)
- Compromiso y motivación: anticipar la tarea, posibilidad de elegir actividades y espacios, motivación, actividades multinivel, abiertas y multimodales.
- Presentación de la información: contenidos como reto, conocimientos previos, varios canales, cantidad de información ajustada, recursos para que el alumnado ajuste cómo accede, contenidos significativos y cercanos, textos en lectura fácil o con apoyos visuales.
- Expresión del alumnado: varios canales (escrito, oral, gestual, visual), momentos de expresión en grupo, recursos TIC, altas expectativas para todo el alumnado, ayudas para guiar la expresión (organizadores gráficos, guías de pasos, rutinas de pensamiento, listas de comprobación, control del tiempo), ambiente que acoge distintos formatos.

Dame, en este orden:
1. CUESTIONARIO DE AUTOEVALUACIÓN listo para imprimir, con las dimensiones de los dos bloques (o solo la elegida, si no es «Todas»), ítems en forma de pregunta adaptados a {curso} y a {area}, y una escala graduada en tabla: «Sí» · «Sí, aunque me gustaría mejorarlo» · «Depende del tipo de actividad / del área / del momento» · «No, y considero necesario mejorarlo». Al final de cada dimensión, un hueco para «¿Qué apoyo me vendría bien?».
2. PRIMERA LECTURA a partir de lo que te he contado: qué dimensiones parecen fuertes y cuáles necesitan mejora. Avisa de que es una autoevaluación y de que conviene contrastarla con observación en el aula.
3. INFORME FINAL en tabla con tres filas (aspectos estructurales y organizativos · aspectos curriculares y DUA · otros) y tres columnas: necesidades detectadas · apoyo que me vendría bien · respuesta planificada.
4. TRES MEDIDAS que pueda empezar la semana que viene con los recursos habituales de un centro público, cada una con un indicador sencillo para comprobar si funciona.
No inventes datos del alumnado que no te haya dado.` },
{ id:'visual', cat:'inclusion', t:'Agenda visual y anticipación', d:'Secuencia de pasos con apoyos visuales y guion de anticipación.', man:40, ia:6, c:'c',
  f:['sit|Situación o rutina|text||Ir al comedor / excursión al teatro','pasos|Nº de pasos aproximado|num||6'],
  p:`Elabora una agenda visual para alumnado con TEA o necesidad de anticipación en {curso} para la situación: {sit}.
Dame {pasos} pasos con: frase muy corta en presente, pictograma sugerido (descríbelo para buscarlo en ARASAAC) y posibles imprevistos con su frase de anticipación. Añade una historia social breve sobre la situación.` },

{ id:'preparat-graduado', cat:'inclusion', t:'Prepara-T+ · Actividades graduadas para todo el nivel', d:'Las mismas actividades en 3 niveles (con apoyo, base y reto) para todas las clases de 5º y 6º, escritas y listas para imprimir.', man:120, ia:12, c:'', nogrupo:1, rol:'maestro/a con experiencia en el programa Prepara-T+, práctico y directo',
  f:['niv|Para qué cursos|sel|5º y 6º;5º;6º|','grupos|Clases en las que lo usarás|text||5º A, 5º B, 5º C, 6º A, 6º B y 6º C','area|Área|sel|Lengua: comprensión lectora;Lengua: expresión escrita;Matemáticas: resolución de problemas;Matemáticas: cálculo;Lengua y Matemáticas|','tema|Qué quieres trabajar|text||Problemas de dos pasos con fracciones','tipo|Tipo de actividad|sel|Fichas de ejercicios;Problemas;Lectura con preguntas;Tarjetas de tarea;Reto o juego en equipo;Mezcla|','nact|Nº de actividades|num||6'],
  p:`Elabora actividades graduadas IGUALES para todas mis clases de {niv} ({grupos}) en el programa Prepara-T+ (refuerzo dentro del aula, con todo el grupo).
Área: {area}
Qué quiero trabajar: {tema}
Tipo de actividad: {tipo}
Número de actividades: {nact}

SIN TEORÍA: no expliques el programa, la normativa ni la metodología. Ve directo a qué hacer, cómo y los materiales escritos completos (no descritos), listos para imprimir.

Para cada curso entrega:
1. En una línea, qué se trabaja.
2. Las actividades (6 si no indico otro número) en 3 versiones con el mismo formato y la misma numeración, para que toda la clase trabaje a la vez: 🟢 con apoyo (pistas, ejemplo resuelto, menos texto), 🟡 base y 🔵 reto. Escribe todos los enunciados completos.
3. Las soluciones.
4. Cómo usarlas en la sesión, en 3 pasos.
Si son 5º y 6º, haz un juego completo para cada curso, con el mismo formato, para usarlo igual en todas sus clases.` },
{ id:'estaciones-preparat', cat:'inclusion', t:'Prepara-T+ · Sesión de estaciones en codocencia', d:'Plan de la sesión en una tabla y las tarjetas y fichas de cada estación, graduadas y listas para imprimir. Igual para todas las clases del nivel.', man:180, ia:20, c:'', nogrupo:1, rol:'maestro/a con experiencia en el programa Prepara-T+, práctico y directo',
  f:['niv|Para qué cursos|sel|5º y 6º;5º;6º|','grupos|Clases en las que lo usarás|text||5º A, 5º B, 5º C, 6º A, 6º B y 6º C','area|Área|sel|Lengua: comprensión lectora;Lengua: expresión escrita;Matemáticas: resolución de problemas;Matemáticas: cálculo;Lengua y Matemáticas|','tema|Tema ya trabajado|text||Fracciones y decimales','dif|Qué les cuesta (opcional, sin nombres)|area||Leer bien el enunciado y problemas de varios pasos','nest|Nº de estaciones|sel|4;3;5|','dur|Duración (min)|num||50'],
  p:`Prepara una sesión de estaciones en codocencia (dos docentes en el aula) del programa Prepara-T+ para {niv}. La repetiré igual en todas estas clases: {grupos}.
Área: {area}
Tema ya trabajado: {tema}
Lo que les cuesta: {dif}
Duración: {dur} minutos
Número de estaciones: {nest}

SIN TEORÍA: no expliques el programa, la normativa ni la metodología. Ve directo a qué hacer, cómo y los materiales escritos completos (no descritos), listos para imprimir.

Entrega:
1. PLAN EN UNA TABLA (50 minutos si no indico otra duración): minuto, qué se hace y quién lo lleva (docente Prepara-T+ o tutor/a).
2. LAS ESTACIONES: para cada una, nombre y color, qué hacen en 3 a 5 pasos cortos y qué material preparar (que se pueda preparar en menos de 15 minutos).
3. MATERIALES PARA IMPRIMIR de cada estación: la tarjeta de instrucciones y las fichas completas en 3 niveles (🟢 con apoyo, 🟡 base y 🔵 reto).
4. SOLUCIONES.
5. COMPROBACIÓN RÁPIDA: una lista de 4 cosas que observar para saber si lo han conseguido.
Si son 5º y 6º, haz un juego completo para cada curso, con el mismo formato.` },
{ id:'preparat-plan', cat:'inclusion', t:'Prepara-T+ · Planificación sencilla por grupos', d:'Calendario de sesiones por clase y semana, con qué hacer en cada una y qué materiales preparar (uno para todas las clases del nivel).', man:90, ia:10, c:'', nogrupo:1, rol:'maestro/a con experiencia en el programa Prepara-T+, práctico y directo',
  f:['ses|Mis sesiones de Prepara-T+ (día, hora y clase)|area||Lunes 9:00 5º A · Lunes 10:00 5º B · Martes 9:00 5º C · Miércoles 9:00 6º A…','per|Periodo|sel|2 semanas;1 semana;1 mes;1 trimestre|','t5|Qué toca en 5º|text||Fracciones, problemas de dos pasos y comprensión de textos expositivos','t6|Qué toca en 6º|text||Porcentajes, proporcionalidad y textos argumentativos','area|Área|sel|Lengua: comprensión lectora;Lengua: expresión escrita;Matemáticas: resolución de problemas;Matemáticas: cálculo;Lengua y Matemáticas|'],
  p:`Hazme una planificación SENCILLA del programa Prepara-T+ para {per}, con el mismo plan para todas las clases del mismo curso.
Mis sesiones: {ses}
Qué toca en 5º: {t5}
Qué toca en 6º: {t6}
Área: {area}

SIN TEORÍA: no expliques el programa, la normativa ni la metodología. Ve directo a qué hacer, cómo y los materiales escritos completos (no descritos), listos para imprimir.

Entrega:
1. CALENDARIO en una tabla: sesión por sesión y clase por clase, qué se hace (una actividad concreta en una línea).
2. MATERIALES A PREPARAR cada semana, indicando cuáles sirven para todas las clases del curso.
3. Qué observar en cada sesión (una línea).
Al final, ofréceme preparar los materiales de la primera semana.` },

/* ---------------- EVALUAR ---------------- */
{ id:'rubrica', cat:'evaluar', t:'Instrumento de evaluación', d:'Rúbrica, lista de cotejo o escala de valoración ligada a criterios, con la opción de pasarla a calificación.', man:45, ia:8, c:'ca',
  f:['tipo|Tipo de instrumento|sel|Rúbrica analítica;Lista de cotejo (sí/no) para todo el grupo;Escala de valoración (1 a 4)|','tarea|Qué se evalúa|text||Exposición oral sobre un animal','crit|Criterios de evaluación o aspectos|area||Expresión oral, contenido, apoyo visual','niv|Niveles de desempeño (rúbrica)|sel|4;3;5|','calif|Pasar a calificación del boletín|sel|No;Sí, explícame cómo pasarlo a la calificación|'],
  p:`Crea este instrumento de evaluación: {tipo}, para evaluar «{tarea}» en {curso}, área de {area}.
Criterios o aspectos: {crit}
Según el tipo:
- Rúbrica analítica: tabla con cada criterio, descriptores observables y en positivo para {niv} niveles de desempeño y su puntuación, más una versión en lenguaje sencillo para que el alumnado se autoevalúe.
- Lista de cotejo: 8 a 12 indicadores observables de sí/no en una tabla preparada para el grupo-clase (una columna por alumno o alumna con iniciales) y una fila de observaciones.
- Escala de valoración: 8 a 10 ítems claros con la descripción de cada valor del 1 al 4 y cómo convertirla en una valoración cualitativa.
Pasar a calificación: {calif}. Si es «Sí», propón cómo pasar los resultados a la calificación (Insuficiente, Suficiente, Bien, Notable, Sobresaliente) referida a los criterios de evaluación, con un ejemplo, y avisa de lo que debo comprobar en la normativa de evaluación de Castilla-La Mancha y en la propuesta curricular del centro.` },
{ id:'autoeval', cat:'evaluar', t:'Autoevaluación del alumnado', d:'Diana, ficha con metacognición o semáforo rápido para que el alumnado valore su aprendizaje.', man:40, ia:6, c:'ca',
  f:['tipo|Formato|sel|Diana de autoevaluación y coevaluación;Ficha de autoevaluación con metacognición;Semáforo o termómetro rápido para el final de la sesión|','tema|Unidad, tarea o sesión|text||Proyecto de los oficios'],
  p:`Crea una herramienta de autoevaluación para {curso} sobre «{tema}» ({area}). Formato: {tipo}.
- Diana: 5 o 6 sectores con frases en primera persona adaptadas a la edad, 4 niveles por sector e instrucciones para usarla también como coevaluación.
- Ficha: frases «Sé…/Puedo…» con caritas o niveles, preguntas de metacognición (qué me costó, qué hice para superarlo), un objetivo personal para la próxima unidad y espacio para la valoración del docente.
- Semáforo o termómetro: 3 o 4 frases muy cortas con apoyo visual para responder en un minuto y cómo usar los resultados para la siguiente sesión.
Lista para imprimir, con letra grande y apoyos visuales.` },
{ id:'inicial', cat:'evaluar', t:'Evaluación inicial', d:'Prueba y observación de inicio de curso con registro.', man:120, ia:15, c:'ca',
  f:['foco|Aspectos que quiero conocer|area||Comprensión lectora, cálculo, hábitos de trabajo'],
  p:`Diseña una evaluación inicial para {curso} en {area}.
Aspectos a conocer: {foco}
Incluye: actividades breves (no un examen largo), observaciones a registrar, una tabla de registro para el grupo y cómo usar los resultados para organizar apoyos y agrupamientos.` },
{ id:'sesion-ev', cat:'evaluar', t:'Síntesis para la sesión de evaluación', d:'Resumen del grupo y propuestas para el equipo docente.', man:90, ia:15, c:'c',
  f:['datos|Datos del grupo (anonimizados)|area||Pega aquí los datos con seudónimos'],
  p:`Con estos datos anonimizados del grupo de {curso}, prepara una síntesis para la sesión de evaluación: visión general del grupo, puntos fuertes, dificultades comunes, alumnado que necesita seguimiento (por seudónimo), propuestas de mejora y acuerdos a tomar.
Datos:
"""
{datos}
"""` },

/* ---------------- CORREGIR Y FEEDBACK ---------------- */
{ id:'feedforward', cat:'feedback', t:'Corrección con feedforward', d:'Comentario constructivo con lo logrado y el siguiente paso.', man:15, ia:3, c:'ca',
  f:['crit|Qué se evalúa|text||Redacción: estructura, ortografía y vocabulario','trab|Trabajo del alumno o alumna (sin nombre)|area||Pega aquí el texto'],
  p:`Corrige este trabajo de {curso} ({area}) valorando: {crit}.
Dame: 2 logros concretos, 1 o 2 aspectos a mejorar explicados con un ejemplo, y un «siguiente paso» que pueda hacer el alumno o alumna. Usa un tono cercano dirigido al alumnado, en segunda persona.
Trabajo:
"""
{trab}
"""` },
{ id:'boletin', cat:'feedback', t:'Comentarios de boletín en lote', d:'Comentarios individualizados a partir de notas breves.', man:60, ia:8, c:'ca',
  f:['lista|Alumnado (seudónimo: notas breves)|area||A1: participa mucho, le cuesta la ortografía\nA2: muy constante, mejorar la letra','tono|Tono|sel|Cercano y motivador;Formal;Muy breve (2 líneas)|'],
  p:`Redacta comentarios para el boletín de {area} de {curso}, uno por cada alumno o alumna de esta lista. Tono: {tono}.
Cada comentario: un logro, un aspecto a mejorar y una orientación para casa, sin etiquetas negativas.
Lista:
{lista}` },
{ id:'errores', cat:'feedback', t:'Análisis de errores frecuentes', d:'Patrones de error del grupo y actividades para corregirlos.', man:120, ia:15, c:'ca',
  f:['err|Errores que has visto (o producciones anonimizadas)|area||Confunden b y v, no separan párrafos, olvidan la mayúscula'],
  p:`Analiza estos errores o producciones del grupo de {curso} en {area}:
{err}
Agrupa los errores por tipo, explica su posible causa, ordénalos por prioridad y propón 2 actividades breves para cada tipo y una forma de comprobar si se han superado.` },
/* ---------------- TUTORÍA Y FAMILIAS ---------------- */
{ id:'reunion-fam', cat:'tutoria', t:'Reunión general con familias', d:'Guion y presentación de la reunión de inicio o de trimestre.', man:60, ia:10, c:'c',
  f:['tipo|Momento|sel|Inicio de curso;Primer trimestre;Segundo trimestre;Final de curso|','temas|Temas a tratar|area||Horario, evaluación, deberes, uso de EducamosCLM, excursiones'],
  p:`Prepara el guion de la reunión general con familias de {curso} ({tipo}).
Temas: {temas}
Incluye: orden del día, mensaje de bienvenida, explicación clara de cada tema, pautas de colaboración desde casa, turno de preguntas con respuestas a dudas frecuentes y un texto para 6 diapositivas.` },
{ id:'entrevista', cat:'tutoria', t:'Entrevista individual con la familia', d:'Guion para una tutoría individual difícil o de seguimiento.', man:30, ia:5, c:'c',
  f:['mot|Motivo (sin datos personales)|area||Bajada de rendimiento y conflictos en el recreo','obj|Qué quiero conseguir|text||Acordar pautas comunes casa-escuela'],
  p:`Prepara el guion de una entrevista individual con la familia de un alumno o alumna de {curso}.
Motivo: {mot}
Objetivo: {obj}
Incluye: cómo abrir la conversación, información a transmitir empezando por lo positivo, preguntas abiertas para escuchar, posibles reacciones y cómo responder, acuerdos concretos y cómo hacer el seguimiento.` },
{ id:'comunicado', cat:'tutoria', t:'Comunicado a familias', d:'Mensaje claro para EducamosCLM, agenda o circular.', man:20, ia:4, c:'c',
  f:['mot|Qué hay que comunicar|area||Excursión al museo el día 12, autorización y precio','tono|Tono|sel|Cercano;Formal;Recordatorio breve|','trad|Traducir también a|text||Árabe, rumano (opcional)'],
  p:`Redacta un comunicado para las familias de {curso}. Tono: {tono}.
Contenido: {mot}
Debe ser breve, claro y fácil de leer en el móvil, con la información esencial destacada (qué, cuándo, qué deben hacer).
Añade una traducción a: {trad}` },
{ id:'tutoria-gr', cat:'tutoria', t:'Sesión de tutoría grupal', d:'Actividad de tutoría con dinámica, reflexión y cierre.', man:45, ia:8, c:'c',
  f:['tema|Tema|text||Técnicas de estudio / uso responsable de pantallas'],
  p:`Diseña una sesión de tutoría grupal de 45 minutos para {curso} sobre «{tema}»: dinámica de inicio, actividad principal participativa, reflexión guiada con preguntas, compromiso del grupo y una propuesta para compartir con las familias.` },

/* ---------------- CONVIVENCIA Y EMOCIONES ---------------- */
{ id:'emociones', cat:'convivencia', t:'Sesión de educación emocional', d:'Actividad para identificar, expresar y regular emociones.', man:45, ia:8, c:'c',
  f:['emo|Emoción o habilidad|text||La frustración'],
  p:`Diseña una sesión de educación emocional para {curso} sobre «{emo}»: cuento o situación de partida, actividad vivencial, estrategias de regulación adecuadas a la edad, rincón o recurso para el aula y cómo implicar a las familias.` },
{ id:'delegado', cat:'convivencia', t:'Elección de delegado o delegada', d:'Proceso completo: sesión de tutoría, funciones, candidaturas, votación, actas y seguimiento.', man:90, ia:10, c:'c',
  f:['mod|Modalidad|sel|Votación secreta con candidaturas;Delegado o delegada rotativo (por meses o trimestres);Pareja de delegados (titular y subdelegado/a);Equipo de responsables con funciones repartidas|','fun|Funciones que tendrá en tu clase (opcional)|area||Representar al grupo, ayudar con los conflictos, llevar mensajes a jefatura…','mat|Qué necesitas|sel|Todo el proceso;Solo la sesión de tutoría;Solo los documentos (papeletas, actas, credencial)|','fecha|Fecha prevista (opcional)|text||Segunda semana de octubre'],
  p:`Prepara la elección de delegado o delegada del grupo de {curso}, como proceso educativo de participación democrática y convivencia, ajustado a la edad.
Modalidad: {mod}
Funciones en mi clase: {fun}
Qué necesito: {mat}
Fecha prevista: {fecha}

Incluye, según lo que necesito:
1. Sesión de tutoría previa (45 minutos): qué es representar al grupo, funciones y responsabilidades, cualidades de un buen delegado o delegada (escucha, respeto, trato igual a todos) y que no es un concurso de popularidad. Dinámica participativa y preguntas para la reflexión.
2. Ficha de candidatura sencilla (por qué me presento, qué propongo, cómo ayudaré) y guion para un discurso de 1 minuto.
3. Normas de la votación: voto secreto, mesa electoral formada por el propio alumnado (presidencia, secretaría y vocal), qué hacer en caso de empate, votos en blanco y nulos.
4. Papeletas para recortar y cómo hacer la urna con una caja.
5. Acta de escrutinio y acta de nombramiento para firmar, con fecha, resultados y firmas.
6. Credencial o diploma del delegado o delegada y compromiso firmado.
7. Seguimiento: cómo y cuándo valorar su función con el grupo (por ejemplo, cada trimestre) y qué hacer si no cumple o quiere dejarlo.
Cuida la inclusión: que puedan presentarse todos y todas, también el alumnado con necesidades educativas, con los apoyos que necesite. Ajusta el lenguaje a la edad y ten en cuenta las Normas de Convivencia, Organización y Funcionamiento del centro sin inventar artículos.` },
{ id:'normas', cat:'convivencia', t:'Normas de aula consensuadas', d:'Proceso para crear normas con el grupo y un sistema de refuerzo positivo.', man:40, ia:6, c:'c',
  f:[],
  p:`Diseña el proceso para elaborar normas de aula consensuadas con el grupo de {curso}: asamblea, redacción en positivo, cartel visual, responsabilidades del alumnado y un sistema de refuerzo positivo grupal que no compare ni etiquete.` },
/* ---------------- DOCUMENTOS Y GESTIÓN ---------------- */
{ id:'acta', cat:'gestion', t:'Acta de reunión', d:'Acta formal a partir de tus notas.', man:40, ia:6, c:'',
  f:['org|Órgano o reunión|sel|Equipo docente;Equipo de ciclo;Claustro;Consejo escolar;CCP;Reunión con familias;Coordinación con el EOA|','notas|Notas de la reunión (sin datos sensibles)|area||Pega aquí tus notas'],
  p:`Redacta el acta de la reunión de {org} a partir de estas notas: lugar, fecha y asistentes (deja huecos para completar), orden del día, desarrollo resumido de cada punto, acuerdos numerados con responsable y plazo, y cierre. Estilo formal y objetivo.
Notas:
"""
{notas}
"""` },
{ id:'memoria', cat:'gestion', t:'Memoria final', d:'Memoria de tutoría, área o ciclo con valoración y propuestas.', man:180, ia:30, c:'ca',
  f:['tipo|Tipo|sel|Memoria de tutoría;Memoria de área;Memoria de ciclo o equipo;Memoria de plan o proyecto|','datos|Datos y valoraciones (sin datos personales)|area||Resultados, lo que ha funcionado, dificultades'],
  p:`Redacta la {tipo} de {curso} ({area}) con esta información: {datos}
Estructura: introducción, grado de consecución de lo programado, resultados, metodología y medidas de atención a la diversidad, coordinación con familias y equipos, valoración, y propuestas de mejora concretas para el próximo curso (que puedan pasar a la Programación General Anual).` },
{ id:'informe-final', cat:'gestion', t:'Informe de evaluación de un alumno', d:'Informe individual claro para familia o cambio de etapa.', man:30, ia:5, c:'c',
  f:['alum|Seudónimo|text||Alumna B','datos|Notas sobre su evolución|area||Progresa en lectura, buena actitud, refuerzo en cálculo'],
  p:`Redacta un informe individual de evaluación de {alum}, de {curso}, a partir de: {datos}
Incluye: evolución por áreas, actitud y hábitos de trabajo, medidas aplicadas y recomendaciones para el próximo curso y para casa. Lenguaje respetuoso y comprensible para la familia.` },
{ id:'correo', cat:'gestion', t:'Correo o escrito formal', d:'Escrito para Inspección, ayuntamiento, servicios u otras entidades.', man:20, ia:4, c:'',
  f:['dest|Destinatario|text||Concejalía de Educación del ayuntamiento','asunto|Qué se solicita o comunica|area||Arreglo de la valla del patio de Infantil'],
  p:`Redacta un escrito formal dirigido a {dest} desde el centro.
Asunto: {asunto}
Con asunto, saludo, exposición breve de los hechos, solicitud clara, disponibilidad para ampliar información y despedida. Tono institucional y conciso.` },
{ id:'normativa', cat:'gestion', t:'Consulta de normativa con cita literal', d:'Para NotebookLM con la normativa cargada: respuesta con cita exacta.', man:30, ia:5, c:'',
  f:['preg|Mi pregunta|area||¿Quién decide la promoción de un alumno en 2º?'],
  p:`Responde solo con la información de los documentos que te he facilitado (normativa).
Pregunta: {preg}
Formato: respuesta breve, cita literal entre comillas con norma, artículo y apartado, y explicación práctica para un centro de Infantil y Primaria. Si los documentos no lo recogen, dilo claramente y no lo inventes.` },
{ id:'salida', cat:'gestion', t:'Programador y anticipador de la actividad', d:'Para excursiones, salidas y actividades complementarias: programación y anticipador visual (agenda, historia social y tarjetas) para quien lo necesite. Puedes generar solo el anticipador.', man:90, ia:15, c:'c',
  f:['que|¿Qué necesitas?|sel|Programación y anticipador de la actividad;Solo el anticipador de la actividad;Solo la programación|','dest|Destino y fecha|text||Granja escuela, 15 de mayo','obj|Para qué|text||Conocer el ciclo de los alimentos','transp|Transporte y horario|text||Autobús, salida 9:00 y vuelta 14:00','act|Qué vamos a hacer allí (en orden)|area||Visita a los animales, taller de pan, almuerzo, juego libre, vuelta','ant|Anticipador para…|sel|Alumnado con TEA o que necesita anticipación;Alumnado que no domina el castellano;Ambos y otros perfiles con apoyo visual;Todo el grupo|','nec|Necesidades a tener en cuenta (sin nombres)|area||2 alumnos con TEA, 1 alumna recién llegada que habla árabe, 1 alumno con movilidad reducida','idioma|Idioma de las familias, si hace falta traducir|text||Árabe y rumano','fotos|Fotos del lugar (opcional)|doc|img|Si tienes fotos o el folleto del sitio (de la web, sin personas), súbelas: el anticipador las usará para explicar cada paso'],
  p:`Prepara la actividad complementaria para {curso}: {dest}.
Lo que necesito: {que}
Finalidad: {obj}
Transporte y horario: {transp}
Qué vamos a hacer allí: {act}
Necesidades a tener en cuenta: {nec}
Fotos o información del lugar: «{fotos}»

Entrega solo las partes que correspondan a «lo que necesito».

PARTE 1 · PROGRAMACIÓN (si la pido)
Relación con el currículo, horario detallado, ratio de acompañantes, medidas de seguridad y de accesibilidad, actividades antes, durante y después, presupuesto aproximado y texto de autorización para las familias en lenguaje claro.

PARTE 2 · ANTICIPADOR DE LA ACTIVIDAD (si lo pido) para: {ant}
1. Agenda visual de la salida: secuencia de 8 a 12 pasos en orden (salir de clase, subir al autobús, el viaje, llegar, cada actividad, comer, baño, volver…). Para cada paso: frase muy corta en presente y primera persona («Subo al autobús»), hora aproximada, el pictograma que hay que buscar en ARASAAC (palabra clave de búsqueda) y, si he subido fotos del lugar, qué foto encaja con ese paso.
2. Historia social breve (6 a 10 frases sencillas) que explique qué va a pasar, qué puede sentir, qué puede hacer si algo le molesta (ruido, esperas, mucha gente) y a qué adulto puede acudir. Lenguaje literal, sin metáforas.
3. Posibles imprevistos (retraso, lluvia, cambio de actividad, perderse del grupo) con su frase de anticipación y un pictograma.
4. Tarjetas de comunicación para llevar en la salida: necesito ir al baño, tengo sed, tengo hambre, no me encuentro bien, necesito un descanso, quiero ir con mi profe, ayuda. Cada una con su pictograma.
5. Calendario de anticipación: qué enseñar y cuándo (una semana antes, el día anterior, la misma mañana) y una tira de «primero / después» para llevar durante la salida.
6. Para el alumnado que no domina el castellano: la agenda y las tarjetas con la frase en castellano y su traducción a {idioma}, y un glosario visual de 10 a 15 palabras clave de la salida.
7. Orientaciones para el profesorado acompañante: cómo usar el anticipador antes y durante la salida, señales de sobrecarga y cómo actuar, y un lugar tranquilo previsto.
8. Si he indicado idiomas, añade la autorización y un aviso breve para las familias también en esos idiomas, y una versión del anticipador para que la familia lo repase en casa.
Presenta el anticipador en tablas listas para imprimir (una columna para el pictograma o la foto y otra para el texto), con letra grande y una instrucción por línea.` },

/* ---------------- EOA Y ORIENTACIÓN ---------------- */
{ id:'pautas-casa', cat:'orientacion', t:'Pautas para las familias', d:'Recomendaciones sencillas para casa.', man:30, ia:5, c:'c',
  f:['tema|Tema|text||Rutinas de estudio y uso de pantallas'],
  p:`Redacta una hoja de pautas para las familias de alumnado de {curso} sobre «{tema}»: 6 a 8 pautas concretas y realistas, ejemplos de frases que pueden usar, qué evitar y cuándo pedir ayuda al centro. Lenguaje cercano y sin tecnicismos.` },
{ id:'apoyos', cat:'orientacion', t:'Organización de los apoyos PT y AL', d:'Propuesta de horario y criterios de los apoyos especializados.', man:90, ia:15, c:'', rol:ROL_EOA,
  f:['datos|Alumnado y necesidades (seudónimos)|area||A1 2º TEA: AL 3 sesiones…','hor|Disponibilidad horaria|area||PT a jornada completa, AL compartida 3 días'],
  p:`Propón la organización de los apoyos de PT y AL del centro con estos datos:
Alumnado y necesidades: {datos}
Disponibilidad: {hor}
Incluye: criterios de prioridad, propuesta de horario en tabla, modalidad (dentro del aula preferentemente, o fuera y por qué), coordinación con tutorías y seguimiento trimestral.` }
];
