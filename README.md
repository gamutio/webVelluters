# Falla Velluters — web institucional

**Versión:** 0.4.0  
**Estado:** web institucional y gestión estructurada de contenidos.

Proyecto de web institucional estática para la Falla Avinguda de l’Oest – Els Velluters. Preparado con Astro, JavaScript y CSS, con rutas separadas para valenciano (`/va/`) y castellano (`/es/`).

## Requisitos

- Node.js 20.3.0 o superior (recomendado LTS actual).
- npm.
- Git.

## Cambios principales respecto a v0.1.0

- Aplicada la identidad azul marino, blanco y dorado.
- Añadida navegación bilingüe completa y menú móvil.
- Desarrolladas las páginas principales de portada, comisión, actividades, monumentos, actualidad, archivo, colaboradores y contacto.
- Incorporado el Belén dentro de Actividades.
- Añadidos recursos gráficos locales provisionales y componentes visuales reutilizables.
- Preparada la estructura para contenidos reales y para el CMS de versiones posteriores.

## Puesta en marcha

```bash
npm install
npm run dev
```

Abrir la URL local que indique Astro (normalmente `http://localhost:4321`).

## Contenido y comprobaciones

La web v0.4.0 utiliza colecciones tipadas de Astro bajo `src/content/`. Hay ejemplos provisionales claramente identificados. Las traducciones compartidas se gestionan dentro de `translations.va` y `translations.es`. Los estados editoriales usan `draft`, `pending`, `published` y `archived`.

Documentación:
- `GUIA_CONTENIDOS_V03.md`
- `CONTENIDO_PENDIENTE_VALIDAR_V03.md`

## Comprobaciones

```bash
npm run check
npm run validate:content
npm run build
```

`npm run build` ejecuta la comprobación de Astro y genera el sitio estático en `dist/`.

> Esta entrega contiene el código fuente inicial. No se afirma que se haya ejecutado una instalación/build en el hosting real: faltan confirmar el plan concreto de Dinahosting, el directorio de publicación y las credenciales de despliegue.

## Estructura

```text
src/
  components/       Componentes compartidos
  content/          Datos de ejemplo en JSON
  layouts/          Maquetación general
  pages/            Rutas /va/ y /es/
  styles/           Sistema visual inicial
public/
  images/           Recursos gráficos
  documents/        Documentos públicos
scripts/            Validación local
.github/workflows/  Build y despliegue por SFTP
```

## Idiomas

- Valenciano: `/va/` (idioma principal).
- Castellano: `/es/`.
- El selector enlaza a la portada equivalente. Al crear nuevas páginas, se deberá mantener la correspondencia entre idiomas.
- No hay traducción automática. El contenido debe redactarse y revisarse en ambos idiomas.

## Contenidos

Los ejemplos están en `src/content/`. Son datos provisionales para probar la estructura, no información oficial confirmada. Sustituirlos antes de publicar.

## CMS v0.4.0

Se ha seleccionado **Pages CMS** como CMS preferente y se incluye su configuración en `.pages.yml`. Edita los JSON existentes de `src/content/` mediante una interfaz gráfica y registra los cambios en GitHub. No requiere montar un backend OAuth propio ni sustituye Astro.

Documentación operativa:
- `CMS_V04.md`
- `GUIA_RAPIDA_CMS_V04.md`
- `PRUEBAS_ACEPTACION_V04.md`

Antes de abrir el CMS a la directiva:
- crear el proyecto en Pages CMS desde el repositorio privado;
- configurar invitaciones y roles según el plan contratado;
- proteger `main` y exigir el workflow de validación;
- comprobar los secretos SFTP y realizar una copia de seguridad;
- completar la prueba final con una persona no técnica.

Pages CMS no garantiza permisos editoriales granulares en su plan gratuito. Las limitaciones conocidas y el procedimiento seguro están documentados en `CMS_V04.md`.

## Despliegue previsto en Dinahosting

1. Crear repositorio privado en GitHub.
2. Añadir los secretos de GitHub Actions:
   - `SFTP_HOST`
   - `SFTP_USERNAME`
   - `SFTP_PRIVATE_KEY`
   - `SFTP_REMOTE_PATH`
   - `SFTP_PORT` (opcional; por defecto 22)
3. Confirmar en el panel Dinahosting que el plan es Linux, SFTP/SSH está disponible y cuál es el directorio público correcto.
4. Ajustar el workflow si el proveedor requiere un método/puerto distinto.
5. Hacer backup del sitio actual antes del primer despliegue.
6. Ejecutar el workflow manualmente y comprobar el dominio y los recursos.

El workflow compila en GitHub Actions y copia `dist/` al hosting. No requiere Node.js permanente en producción. **No se debe activar el despliegue hasta confirmar los datos reales del hosting y realizar una copia de seguridad.**

## Tienda

La arquitectura prevista es independiente:
- Web institucional: `fallavelluters.com` (Astro).
- Tienda: `tienda.fallavelluters.com` (WordPress + WooCommerce).

Esta versión solo incorpora una página informativa provisional de merchandising. No modifica ni migra la instalación WordPress existente.

## Próximos hitos

- 0.2.0: identidad visual y responsive final.
- 0.3.0: secciones institucionales y contenidos reales.
- 0.4.0: CMS y flujo editorial.
- 0.5.0: archivo histórico.
- 0.6.0: tienda y catálogo.
- 0.7.0: accesibilidad, SEO, rendimiento y seguridad.
- 1.0.0: publicación definitiva y formación editorial.

## Seguridad y mantenimiento

- Repositorio privado y MFA.
- Secretos solo en GitHub Actions, nunca en el código.
- Cuenta de despliegue con permisos mínimos.
- Backup antes de cada cambio relevante.
- Revisar dependencias y ejecutar las comprobaciones antes de publicar.
