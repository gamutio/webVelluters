# CMS v0.4.0 — Administración editorial

## CMS seleccionado

Se ha seleccionado **Pages CMS** como candidato de implementación. Se conecta a GitHub y edita los JSON existentes sin convertir Astro en una aplicación CMS. La configuración viva está en `.pages.yml` y media se publica bajo `public/images` y `public/documents`.

## Activación

1. Mantener el repositorio privado en GitHub.
2. Abrir https://app.pagescms.org y autorizar la GitHub App Pages CMS.
3. Crear el proyecto desde el repositorio y seleccionar la rama protegida `main`.
4. Confirmar que Pages CMS reconoce `.pages.yml` sin errores.
5. Invitar a cada miembro con su identidad individual.

No se crea un OAuth propio ni se añade backend. Pages CMS gestiona usuarios externos; los administradores técnicos deben seguir siendo usuarios GitHub con permisos mínimos.

## Permisos

La plataforma distingue:

- **Managers:** usuarios GitHub con permiso de escritura. Deben quedar limitados a técnicos y administración editorial responsable.
- **Collaborators:** invitados sin acceso GitHub. En la edición alojada pueden limitarse mediante roles Pro. Las capacidades reales disponibles dependen del plan contratado.

La versión gratuita permite edición completa de los recursos visibles y no garantiza perfiles granulares equivalentes a Administrador/Editor/Colaborador. Para separación segura, se recomienda Pages CMS Pro con roles o reducir temporalmente las personas autorizadas. Ningún editor recibe acceso a secretos o configuración técnica por este flujo.

La rama `main` debe estar protegida con:

- revisión obligatoria para cambios fuera de la interfaz editorial;
- comprobación `build-and-deploy` requerida;
- prohibición de pushes directos de usuarios editoriales;
- autorización mínima de GitHub Actions.

## Contenido

Las colecciones configuradas son:

- Noticias.
- Agenda.
- Actividades.
- Monumentos.
- Exercicios.
- Representantes.
- Presidentes.
- Falleras mayores.
- Galerías.
- Historia.
- Colaboradores.
- Documentos.
- Páginas institucionales.

Los archivos siguen siendo JSON válido bajo `src/content/`. No se usan formatos propietarios.

## Estados

Todos los recursos relevantes usan `status`: `draft`, `pending`, `published` o `archived`. Para compatibilidad, los campos antiguos `published` y `active` se mantienen temporalmente.

La publicación pública exige estado `published`. Los borradores y archivados no generan rutas públicas ni aparecen en listados.

## Traducciones

Las colecciones traducibles mantienen `translations.va` y `translations.es`. El CMS no genera traducción automática. La validación advierte cuando falta una traducción. Los estados pueden diferir entre recursos, pero no se deben publicar enlaces a rutas inexistentes.

## Publicación

Pages CMS guarda cada cambio como commit. Los pushes a `main` y los workflows manuales ejecutan:

1. validación de contenido;
2. comprobación Astro;
3. construcción estática;
4. despliegue SFTP si existen secretos y el evento no es una revisión de pull request.

La acción **Publicar y desplegar** inicia `deploy.yml`. Si la construcción falla, el workflow no continúa al despliegue y la versión anterior permanece disponible.

## Limitaciones conocidas

- El granular role-based access necesita Pro según Pages CMS; confirmar el plan antes de conceder perfiles diferenciados.
- Pages CMS no sustituye GitHub como sistema de revisión ni como seguridad del repositorio.
- El borrador del navegador no es una propuesta visible hasta guardar; para una revisión formal conviene trabajar en una rama o usar revisión GitHub.
- El despliegue requiere que `main` tenga GitHub Actions y secretos SFTP válidos.
- Las vistas previas dependen de la plataforma o de un entorno de revisión disponible; no se comparte información sensible en contenido de prueba.

## Copias y recuperación

GitHub conserva el histórico de los archivos editados. Además:

1. Crear un backup privado periódico del repositorio completo, incluyendo `public/images` y `public/documents`.
2. Etiquetar o guardar una copia antes de cambios estructurales.
3. Para recuperar un archivo: localizar el commit anterior en GitHub y restaurarlo desde Pages CMS o GitHub.
4. Para revertir una publicación: cambiar `status` a `archived` y guardar; esto dispara una nueva construcción.
5. Para recuperar una publicación defectuosa: revertir el commit, comprobar el build y volver a publicar.

Consultar la documentación técnica y los registros de GitHub Actions cuando falle una construcción.
