# Activar el inicio de sesión y las opiniones (Team LMC)

La web ya trae todo el código. Solo falta conectar tu proyecto de **Firebase** (plan Spark, gratis).

1. Crea un proyecto en https://console.firebase.google.com
2. **Authentication → Método de acceso**: activa **Google** y **Correo electrónico/contraseña**.
3. **Authentication → Configuración → Dominios autorizados**: agrega `team-lmc.github.io`.
4. **Firestore Database → Crear base de datos** (modo producción).
5. **Firestore → Reglas**: pega `firestore.rules`, cambia `TU-CORREO@gmail.com` por tu correo de moderador y publica.
6. **Configuración del proyecto → Tus apps → Web (`</>`)**: copia `apiKey`, `authDomain`, `projectId` y `appId`.
7. Abre `assets/js/config.js`, pega esos datos y en `admins` pon el mismo correo de las reglas.
8. Sube los cambios a GitHub.

## Cómo funciona
- Leer opiniones no requiere cuenta. Para escribir hay que iniciar sesión (Google o correo).
- Cada persona envía **una** opinión. Queda pendiente hasta que la apruebes.
- Con tu correo de admin ves todas las opiniones con los botones **Aprobar** y **Eliminar**.
- La `apiKey` de Firebase no es secreta; la seguridad la dan las reglas de Firestore.

## Estructura
- `index.html`: contenido de la página.
- `assets/css/estilos.css`: todos los estilos.
- `assets/js/`: `app.js` (navegación, datos y secciones), `idioma.js`, `tema.js`, `opiniones.js`, `config.js`, `luces.js`.
- `build_pages.py`: genera una copia de `index.html` por sección. Ejecútalo con `python3 build_pages.py` después de editar los textos de `DD` o `MB` en `assets/js/app.js`.

## Solicitud de ingreso (Team LMC)
- El formulario de `/firma/` ya **no usa FormSubmit**. Para enviar hay que iniciar sesión (Google o correo verificado).
- La solicitud se guarda en Firestore: colección `solicitudes`, documento = uid de la persona (una por persona; si reenvía, se actualiza).
- Campos: `uid`, `email`, `alias`, `nom`, `con` (contacto), `why` (motivo), `sig` (firma en PNG base64), `ver` (versión del contrato) y `t` (fecha del servidor).
- Solo tu correo de admin puede leerlas (Firebase Console → Firestore → `solicitudes`). Para ver la firma, copia el valor de `sig` y pégalo en la barra de direcciones del navegador.
- Necesitas **publicar `firestore.rules`** (ya incluye la regla de `solicitudes`) y tener activados Google y Correo/contraseña en Authentication.
- El código está en `assets/js/solicitud.js`. Detecta solo la configuración de `assets/js/config.js`; si no la encuentra, pega los datos en `FIREBASE_CONFIG_MANUAL` al inicio de ese archivo.
