# BRIMA HC HOME
## Descripción general del proyecto

**BRIMA HC HOME** es una propuesta de plataforma web orientada a organizar procesos administrativos y de atención dentro de una clínica. Su objetivo es reunir en una interfaz clara el registro de pacientes, el seguimiento de su recorrido por las distintas áreas y la colaboración entre profesionales.

Esta entrega corresponde a una **demo interactiva pública**. Se diseñó para que cualquier persona pueda conocer el concepto, navegar por sus módulos y probar un flujo de trabajo con información ficticia directamente desde un navegador.

## Objetivo

Presentar de manera accesible la idea y las funcionalidades principales de BRIMA HC HOME, sin exigir instalaciones, cuentas externas, configuración de servicios en la nube ni una base de datos para ejecutar la demostración.

## Módulos demostrativos

### 1. Resumen general

Muestra indicadores de pacientes registrados, atenciones activas, personas en espera y atenciones concluidas. Incluye una bitácora de actividad para que el visitante observe los cambios que realiza durante la prueba.

### 2. Directorio de pacientes

Permite registrar pacientes ficticios, consultar su ficha resumida, buscar por nombre o folio y editar la información de demostración. Cada registro cuenta con un identificador de folio y datos básicos para ilustrar la organización de expedientes.

### 3. Sala de espera y flujo de atención

Representa las etapas generales del proceso:

1. **Recepción:** se registra al paciente y se indica el motivo de atención y la especialidad.
2. **Enfermería:** el perfil de enfermería habilita el paso a consulta.
3. **Profesional clínico:** el profesional asignado puede iniciar la atención.
4. **Cierre:** el profesional finaliza la atención y el registro pasa a estado atendido.

La demo permite cambiar de perfil para recorrer las acciones disponibles en cada etapa. El comportamiento es ilustrativo y no sustituye un control de acceso real.

### 4. Interconsultas

Permite crear una solicitud ficticia para que otro profesional de la lista realice una valoración. La solicitud queda visible en el módulo para mostrar el concepto de colaboración interdisciplinaria.

### 5. Equipo de trabajo

Presenta perfiles de ejemplo de administración, recepción, enfermería y profesionales clínicos, junto con su área de trabajo.

### 6. Acerca del proyecto

Describe el alcance de la demo, sus tecnologías y las precauciones de uso.

## Tecnologías utilizadas

- **HTML5:** estructura semántica de la aplicación.
- **CSS3:** diseño visual adaptable a distintos tamaños de pantalla.
- **JavaScript:** navegación, validación de formularios, reglas de interacción, cambios de estado y actualización dinámica de vistas.
- **LocalStorage:** persistencia local de los datos ficticios en el navegador.
- **GitHub Pages:** alojamiento estático del sitio para compartirlo públicamente.

No se requiere Firebase, SQLite, Python, Node.js, servidor propio ni proceso de compilación para ejecutar esta versión.

## Almacenamiento y funcionamiento

Los registros se guardan en el almacenamiento local del navegador mediante `localStorage`. Esto significa que cada visitante mantiene su propia demostración en su dispositivo y navegador. Los datos no se envían a un servidor, no se comparten con otras personas y no se sincronizan entre equipos. La opción **Reiniciar datos demo** recupera el conjunto inicial de registros ficticios.

## Alcance, limitaciones y seguridad

Esta entrega tiene fines de exhibición, aprendizaje y validación visual de flujos. No es un sistema clínico listo para operar en una institución. No incorpora autenticación de identidad, autorización segura en servidor, base de datos centralizada, respaldo remoto, cifrado de expedientes ni una certificación de cumplimiento legal o normativo. Los perfiles seleccionables únicamente simulan diferentes experiencias de navegación.

**No deben capturarse datos personales, identificables ni información clínica real.** Para convertir el prototipo en un producto operativo sería necesario diseñar e implementar una arquitectura de backend, controles de acceso, almacenamiento seguro, auditoría, respaldos y una revisión jurídica, clínica y de seguridad apropiada.

## Publicación

El proyecto puede publicarse directamente desde la raíz de un repositorio GitHub mediante GitHub Pages, seleccionando la rama `main` y la carpeta `/(root)`. Una vez desplegado, cualquier persona con el enlace podrá abrir y probar la demo desde su navegador.

## Resumen

BRIMA HC HOME busca mostrar cómo una plataforma digital puede ordenar la recepción, la preparación de enfermería, la atención profesional y la comunicación entre especialidades. Esta versión concentra el concepto en una experiencia web sencilla, dinámica y fácil de compartir, sin dependencias de infraestructura externa.
