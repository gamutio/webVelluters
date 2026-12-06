# Guía técnica de contenidos — v0.3.0

Los datos se encuentran en `src/content/` y se validan con `npm run validate:content` y durante `npm run build`.

## Añadir una noticia
Crear un archivo JSON en `src/content/news/` con:
- `slug`
- `date`
- `category`
- `featured`
- `published`
- `translations.va` y `translations.es`, con título y resumen.

El detalle se genera automáticamente en `/va/actualitat/<slug>/` y `/es/actualitat/<slug>/`.

## Añadir una actividad
Crear un JSON en `src/content/activities/` con `slug`, `category`, `exerciseIds`, `active`, `featured` y las traducciones valenciana/castellana.

La página general y el detalle se generan automáticamente.

## Añadir un monumento
Crear un JSON en `src/content/monuments/` con `exerciseId`, `type` (`major` o `infantil`), artista, lema, imágenes y traducciones.

El modelo exige que el ejercicio referenciado exista en `src/content/exercises/`.

## Traducciones
No se duplican entidades por idioma. Los campos traducidos se encuentran dentro de `translations.va` y `translations.es` bajo el mismo identificador lógico.

## Validación
- Ejecutar `npm run validate:content`.
- Ejecutar `npm run build`.
- Los datos provisionales deben identificarse antes de sustituirlos por datos oficiales.
