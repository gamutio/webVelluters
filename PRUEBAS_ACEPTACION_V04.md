# Pruebas de aceptación v0.4.0

## Prueba funcional con una persona no técnica

Preparar una noticia temporal y realizar:

1. Iniciar sesión sin cuenta compartida.
2. Crear una noticia valenciana.
3. Subir una fotografía válida.
4. Completar el título, resumen y contenido valenciano.
5. Preparar su versión castellana.
6. Guardar como `Borrador`.
7. Solicitar revisión.
8. Cambiar a `Publicado` con un usuario autorizado y comprobar la web.
9. Modificar el resumen o el contenido.
10. Cambiar a `Archivado` sin eliminar el registro.

Criterios:

- No se muestra borrador ni pendiente en la web.
- No aparece una traducción incompleta.
- Se puede recuperar la noticia desde el histórico.
- La persona completa el flujo sin GitHub ni archivos locales.

## Permisos y seguridad

Comprobar que:

- Un colaborador sin permiso no publica ni modifica páginas técnicas.
- Los editores no ven secretos ni ajustes de GitHub Actions.
- Acceso individual y retirada de invitaciones.
- `main` rechaza cambios no validados.

## Contenido y construcción

Comprobar:

- JSON válido, referencias existentes y imágenes disponibles.
- Fecha final posterior a inicial en agenda.
- Solo un ejercicio marcado como actual.
- Traducciones valenciano/castellano presentes.
- Construcción y despliegue con el build correcto.
- Pull request no despliega al hosting.
- Una construcción defectuosa no sustituye la última versión funcional.

## Evidencia mínima

Guardar en el registro técnico:

- fecha de prueba;
- nombre del perfil probado;
- cuenta CMS utilizada;
- enlace o captura de la noticia publicada;
- enlace o evidencia del commit;
- resultado del workflow;
- incidencias y resolución.
