# BRIMA HC HOME · Demo interactiva 0.3.17

Esta carpeta conserva la aplicación web completa de BRIMA HC HOME 0.3.17 y sustituye el backend de Firebase por un adaptador de demostración que trabaja únicamente en el almacenamiento local del navegador.

## Publicar en GitHub Pages

1. Crea un repositorio independiente para la demo.
2. Sube **todo el contenido de esta carpeta** a la raíz del repositorio (incluidos `index.html`, `css/`, `js/`, `icons/`, `manifest.webmanifest`, `sw.js` y `.nojekyll`).
3. Abre **Settings → Pages**.
4. En **Build and deployment**, elige **Deploy from a branch**, selecciona `main` y `/(root)`, y guarda.
5. Abre la URL que GitHub Pages muestre para ese repositorio.

## Acceso de demostración

Todos los perfiles utilizan la contraseña `brima-demo`. Puedes entrar con los accesos rápidos de la pantalla inicial o escribir una de estas cuentas:

| Perfil | Correo |
|---|---|
| Administración | `admin@demo.brima` |
| Recepción | `recepcion@demo.brima` |
| Enfermería | `enfermeria@demo.brima` |
| Medicina | `medicina@demo.brima` |
| Fisioterapia | `fisioterapia@demo.brima` |
| Nutrición | `nutricion@demo.brima` |
| Psicología | `psicologia@demo.brima` |

## Qué incluye

- La interfaz y los módulos de la aplicación original 0.3.17: sala de espera, recepción, directorio de pacientes, historia clínica, usuarios, formatos clínicos configurables, personalización, interconsultas, inventario, respaldos demo, auditoría, establecimiento, perfil y privacidad.
- Pacientes, visitas, profesionales, notas y datos de inventario completamente ficticios.
- Acciones distintas según el perfil: Administración, Recepción, Enfermería y profesionales clínicos.
- Edición y guardado de cambios en el navegador mediante `localStorage`.
- Exportación local de datos demo en JSON y restablecimiento de los registros iniciales.
- PWA con caché del shell local; la demo y los datos ficticios continúan disponibles sin conexión después de cargarla una vez.

## Importante sobre seguridad y alcance

Esta versión **no importa ni utiliza la configuración de tu proyecto Firebase**. No realiza llamadas a Firebase Authentication, Firestore, Storage ni Realtime Database. Los perfiles simulan el inicio de sesión; no son autenticación de producción. Los datos permanecen en el navegador del visitante, no se sincronizan entre dispositivos y no están protegidos como una historia clínica real.

**No introduzcas información real, personal o clínica de pacientes.** La demostración es solo para enseñar y probar la interfaz y los flujos de trabajo.
