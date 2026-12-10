# Activar el inicio de sesión y las opiniones (Team LMC)

La web ya trae todo el código. Solo falta conectar tu propio proyecto de **Firebase** (gratis en el plan Spark). Hasta entonces, la sección Opiniones muestra "todavía no está activado" y nada se rompe.

1. Entra a https://console.firebase.google.com y crea un proyecto.
2. **Authentication → Método de acceso**: activa **Google** y **Correo electrónico/contraseña**.
3. **Authentication → Configuración → Dominios autorizados**: agrega `team-lmc-oficial.github.io` (y tu dominio propio si usas uno).
4. **Firestore Database → Crear base de datos** (modo producción).
5. **Firestore → Reglas**: pega el contenido de `firestore.rules` y cambia `TU-CORREO@gmail.com` por el correo con el que vas a moderar. Publica.
6. **Configuración del proyecto → Tus apps → Web (`</>`)**: copia los datos (`apiKey`, `authDomain`, `projectId`, `appId`).
7. En `index.html` busca `window.LMC_FIREBASE` y pega esos datos. En `admins` pon el mismo correo de las reglas.
8. Ejecuta `python3 build_pages.py` (cada sección es una copia de `index.html`, así que hay que regenerarlas) y sube los cambios a GitHub.

## Cómo funciona
- Leer opiniones no requiere cuenta. Para escribir hay que iniciar sesión (Google o correo; con correo se pide verificarlo).
- Cada persona puede enviar **una** opinión. Queda **pendiente** y solo se publica cuando tú la apruebas.
- Si inicias sesión con tu correo de admin, en la sección Opiniones ves todas las opiniones con botones **Aprobar** y **Eliminar**.
- La `apiKey` de Firebase no es secreta; la seguridad la dan las reglas de Firestore.

## Opcional
- Imágenes de vista previa de `/faq/` y `/opiniones/`: corre `python3 tools/make_og.py` y agrega `faq` y `opiniones` al conjunto `OG_OK` de `build_pages.py`.
- Un login con Discord necesita un servidor propio; con Firebase solo está Google y correo.
