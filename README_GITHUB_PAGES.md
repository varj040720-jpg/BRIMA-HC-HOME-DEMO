# BRIMA HC HOME · Demo interactiva para GitHub Pages

BRIMA HC HOME es una demostración web pública de una propuesta de gestión clínica. Esta edición está preparada para publicarse como sitio estático en GitHub Pages: no requiere Python, SQLite, Firebase, servidor, compilación ni instalación.

## Probar en línea
1. Crea un repositorio en GitHub.
2. Sube **todo el contenido de esta carpeta** a la raíz del repositorio (incluidos `index.html`, `css/`, `js/`, `icons/`, `manifest.webmanifest` y `.nojekyll`).
3. Abre **Settings → Pages**.
4. En **Build and deployment**, selecciona **Deploy from a branch**.
5. Elige la rama `main` y la carpeta `/(root)`. Guarda.
6. Espera a que GitHub Pages publique el sitio y abre la URL que muestra esa sección.

## Cómo funciona
- La interfaz está construida con HTML, CSS y JavaScript.
- Los datos de ejemplo se guardan en `localStorage` del navegador.
- Cada visitante tiene su propio conjunto local de datos; no hay sincronización entre visitantes.
- Los perfiles de administración, recepción, enfermería y profesional clínico son perfiles simulados para explorar la interfaz.
- El botón **Reiniciar datos demo** restaura los registros de ejemplo.

## Funciones que puedes explorar
- Resumen con indicadores y actividad reciente.
- Registro, búsqueda, consulta y edición de pacientes ficticios.
- Flujo de atención: recepción, habilitación de enfermería, consulta y cierre.
- Solicitudes de interconsulta entre profesionales de demostración.
- Navegación y acciones distintas según el perfil seleccionado.
- Diseño adaptable a escritorio, tableta y móvil.

## Alcance y seguridad
**Esta versión es un prototipo demostrativo, no un expediente clínico de producción.** No cuenta con autenticación real, base de datos compartida, cifrado clínico, controles de acceso de servidor ni cumplimiento normativo validado. Los perfiles son una simulación visual y no deben considerarse medidas de seguridad. No introduzcas nombres, teléfonos, diagnósticos ni ningún dato real o sensible. Los datos se almacenan únicamente en el navegador del visitante y pueden borrarse al limpiar los datos del sitio.

## Estructura
```text
BRIMA-HC-HOME-DEMO/
├── index.html
├── css/styles.css
├── js/app.js
├── docs/DESCRIPCION_DEL_PROYECTO.md
├── icons/
├── favicon.ico
├── manifest.webmanifest
└── .nojekyll
```

Consulta `docs/DESCRIPCION_DEL_PROYECTO.md` para una descripción formal que puedes presentar junto al repositorio.
