import fs from 'node:fs';
import path from 'node:path';

const root = path.resolve('src/content');
let failed = false;
const ids = new Map();
const exerciseIds = new Set();
const records = [];

function walk(dir) {
  return fs.existsSync(dir)
    ? fs.readdirSync(dir, { withFileTypes: true }).flatMap((entry) =>
        entry.isDirectory() ? walk(path.join(dir, entry.name)) : [path.join(dir, entry.name)])
    : [];
}

for (const file of walk(root).filter((item) => item.endsWith('.json'))) {
  let data;
  try {
    data = JSON.parse(fs.readFileSync(file, 'utf8'));
  } catch (error) {
    console.error(`ERROR JSON ${path.relative(root, file)}: ${error.message}`);
    failed = true;
    continue;
  }

  const rel = path.relative(root, file).replace(/\\/g, '/');
  const collection = rel.split('/')[0];
  const id = path.basename(file, '.json');
  if (!ids.has(collection)) ids.set(collection, new Set());
  if (ids.get(collection).has(id)) {
    console.error(`ERROR DUPLICADO ${collection}/${id}`);
    failed = true;
  } else {
    ids.get(collection).add(id);
  }
  if (collection === 'exercises') exerciseIds.add(id);
  records.push({ rel, collection, id, data });
}

for (const { rel, collection, data } of records) {
  const status = data.status || (data.published === false ? 'archived' : 'published');
  if (!['draft', 'pending', 'published', 'archived'].includes(status)) {
    console.error(`ERROR ESTADO ${rel}: estado inválido ${status}`);
    failed = true;
  }

  if (['news', 'events', 'activities', 'monuments'].includes(collection) && data.translations) {
    for (const lang of ['va', 'es']) {
      if (!data.translations[lang]) console.warn(`AVISO TRADUCCIÓN ${rel}: falta ${lang}`);
    }
  }

  for (const key of ['image', 'mainImage', 'coverImage', 'photo', 'logo', 'sketchImage']) {
    const value = data[key];
    if (typeof value === 'string' && value.startsWith('/')) {
      if (!fs.existsSync(path.resolve(`public${value}`))) {
        console.error(`ERROR ARCHIVO ${rel}: no existe ${value}`);
        failed = true;
      }
    }
  }
  if (typeof data.file === 'string' && data.file.startsWith('/') && !fs.existsSync(path.resolve(`public${data.file}`))) {
    console.error(`ERROR DOCUMENTO ${rel}: no existe ${data.file}`);
    failed = true;
  }
  if (Array.isArray(data.images)) {
    for (const image of data.images) {
      if (typeof image.src === 'string' && image.src.startsWith('/') && !fs.existsSync(path.resolve(`public${image.src}`))) {
        console.error(`ERROR GALERÍA ${rel}: no existe ${image.src}`);
        failed = true;
      }
      if (!image.alt?.trim()) console.warn(`AVISO ACCESIBILIDAD ${rel}: falta texto alternativo`);
    }
  }

  const refs = [data.exerciseId, data.startExerciseId, data.endExerciseId, ...(data.exerciseIds || [])].filter(Boolean);
  for (const ref of refs) {
    if (!exerciseIds.has(ref)) {
      console.error(`ERROR REFERENCIA ${rel}: ejercicio inexistente ${ref}`);
      failed = true;
    }
  }

  if (collection === 'events') {
    const start = data.startDateTime ? new Date(data.startDateTime) : null;
    const end = data.endDateTime ? new Date(data.endDateTime) : null;
    if (!start || Number.isNaN(start.valueOf())) {
      console.error(`ERROR AGENDA ${rel}: falta una fecha de inicio válida`);
      failed = true;
    } else if (end && end.valueOf() < start.valueOf()) {
      console.error(`ERROR AGENDA ${rel}: la fecha final es anterior a la inicial`);
      failed = true;
    }
  }

  if (collection === 'monuments') {
    if (!data.exerciseId) {
      console.error(`ERROR MONUMENTO ${rel}: falta ejercicio`);
      failed = true;
    }
    if (!['major', 'minor', 'infantil'].includes(data.type)) {
      console.error(`ERROR MONUMENTO ${rel}: tipo inválido ${data.type}`);
      failed = true;
    }
  }
}

const currentExercises = records.filter(({ collection, data }) =>
  collection === 'exercises' && data.featured === true);
if (currentExercises.length > 1) {
  console.error(`ERROR EJERCICIOS: hay ${currentExercises.length} ejercicios marcados como actuales`);
  failed = true;
}

console.log(`Contenido validado: ${ids.size} colecciones, ${records.length} registros`);
if (failed) process.exit(1);
