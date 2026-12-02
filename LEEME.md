# Recreo · la IA que te devuelve el recreo

App web instalable (PWA) para el profesorado del CEIP: perfil docente, 40 plantillas de prompts en 9 categorías con el ahorro de tiempo, favoritos, historial, plantillas propias compartibles, detección de altas capacidades (escalas para docentes y familias en la línea de Tourón) y compactación curricular (hoja de Renzulli y Reis), corrección de exámenes escaneados (la app tapa el nombre y pone un código; varios formatos de pregunta; versiones adaptadas; corrección directa con Gemini con la clave de cada docente o con cualquier IA copiando el prompt; notas sobre 10 y análisis de preguntas), registro de observación en el aula (lista de control, anecdótico A-B-C y frecuencia, imprimible en PDF) y anonimizador local de .docx / .xlsx / .csv / .txt.

## Publicar en GitHub Pages
1. Crea un repositorio público (por ejemplo `RECREO`) y sube **todos** estos archivos a la raíz.
2. Settings → Pages → Source: *Deploy from a branch* → rama y carpeta `/ (root)` → Save.
3. En 1–2 minutos estará en `https://TU-USUARIO.github.io/RECREO/`. Comparte ese enlace con el claustro; cada persona la instala desde su navegador.

## Editar o añadir plantillas
Todas están en `plantillas.js`, explicadas al principio del archivo. Tras cambiarlo, sube el archivo y cambia `VERSION` en `sw.js` (recreo-v2, v3…) para que los móviles cojan la novedad.

## Privacidad
Todo (perfil, historial, diccionario de nombres) se guarda solo en el navegador de cada docente. El anonimizador no envía nada a internet. El diccionario de nombres no se guarda salvo que se marque la casilla, y nunca se incluye en las copias de seguridad.


## Librerías incluidas (carpeta `lib/`)
Se cargan solo al usar «Corregir exámenes»: PDF.js 3.11 (Mozilla, licencia Apache 2.0) para leer los PDF escaneados y jsPDF 2.5 (licencia MIT) para crear el PDF anonimizado.

## Conexión con Gemini (opcional)
Cada docente puede guardar su clave gratuita de Gemini en «Mi perfil». Con ella, todas las fichas muestran «Generar aquí con Gemini» y «Corregir exámenes» corrige los escaneos sin copiar ni pegar. Antes de enviar nada, Recreo pasa el texto por el anonimizador, quita el nombre del centro, la localidad y el del docente, y pregunta por los posibles nombres de personas que encuentre. El docente puede ver exactamente lo que se envía.
