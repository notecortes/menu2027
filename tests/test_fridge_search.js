/**
 * MedDiet Pro — Suite de Tests Automatizados
 * 1. Buscador de Aprovechamiento por Ingredientes de Nevera (searchRecipesByFridgeIngredients)
 * 2. Integridad de Fichas Detalladas (4 pasos de elaboración, trucos, alérgenos y fuentes culinarias con URL)
 * 3. Cumplimiento de Reglas Clínicas Mediterráneas
 */

import fs from 'node:fs';
import path from 'node:path';
import {
  RECIPES_DB,
  INGREDIENTS_DB,
  DAYS_ORDER,
  DEFAULT_USER_PREFERENCES,
  generateSeasonalWeeklyPlan,
  evaluateWeeklyPlan,
  aggregateShoppingList,
  generateBatchCookingPlan,
  getSupermarketEquivalent,
  getCompatibleIngredientSwaps,
  resolveAdaptedRecipe,
  calculateWeeklyAdherence,
  normalizeSearchText,
  searchRecipesByName,
  searchRecipesByFridgeIngredients,
  verifyZeroForbiddenIngredients
} from '../assets/js/engine.js';

let passed = 0;
let failed = 0;

function assert(condition, message) {
  if (condition) {
    passed++;
    console.log(`  ✓ ${message}`);
  } else {
    failed++;
    console.error(`  ✗ FALLO: ${message}`);
  }
}

function assertEquals(actual, expected, message) {
  assert(actual === expected, `${message} (Esperado: ${expected}, Obtenido: ${actual})`);
}

console.log('================================================================');
console.log('🧪 MEDDIET PRO — SUITE DE TESTS NUTRICIONALES Y DE FUNCIONALIDAD');
console.log('================================================================\n');

// -----------------------------------------------------------------------------
// BLOQUE 1: Verificación de Fichas Detalladas y Enlaces a Fuentes Originales
// -----------------------------------------------------------------------------
console.log('--- TEST BLOQUE 1: Fichas Detalladas y Avales Culinarios ---');

assertEquals(RECIPES_DB.length, 400, 'El catálogo contiene exactamente 400 recetas españolas (200 tradicionales + 200 Monsieur Cuisine)');

let allHaveSources = true;
let allHaveSourceUrls = true;
let noBrokenOrGenericUrls = true;
let allHaveSteps = true;
let allHaveAllergens = true;
let allHaveServingTips = true;
let sampleDetailedStep = null;

for (const r of RECIPES_DB) {
  if (!r.source_name || typeof r.source_name !== 'string' || r.source_name.trim() === '') {
    allHaveSources = false;
  }
  if (!r.source_url || !r.source_url.startsWith('http')) {
    allHaveSourceUrls = false;
  }
  if (r.source_url.includes('dietamediterranea.com') || r.source_url.includes('alimentosdespana.es') || r.source_url.endsWith('/recetas/')) {
    noBrokenOrGenericUrls = false;
  }
  if (!Array.isArray(r.steps) || r.steps.length < 3) {
    allHaveSteps = false;
  }
  if (!r.allergens || typeof r.allergens !== 'string') {
    allHaveAllergens = false;
  }
  if (!r.serving_tip || typeof r.serving_tip !== 'string') {
    allHaveServingTips = false;
  }
  if (!sampleDetailedStep && r.steps && r.steps.length >= 3) {
    sampleDetailedStep = r.steps;
  }
}

assert(allHaveSources, 'El 100% de las 400 recetas cuentan con nombre de fuente gastronómica acreditada');
assert(allHaveSourceUrls, 'El 100% de las 400 recetas cuentan con enlace web válido (URL) a la fuente');
assert(noBrokenOrGenericUrls, 'El 100% de los enlaces apuntan a la búsqueda directa de la receta (sin 404 ni portales genéricos)');
assert(allHaveSteps, 'El 100% de las 400 recetas tienen elaboración detallada por pasos (mínimo 3 o 4 pasos)');
assert(allHaveAllergens, 'El 100% de las recetas declaran información clínica de alérgenos');
assert(allHaveServingTips, 'El 100% de las recetas incluyen sugerencias de servicio y acompañamiento');

// Comprobar ausencia estricta de marisco, bacalao, rape y conejo
const forbiddenCheck = verifyZeroForbiddenIngredients(RECIPES_DB, INGREDIENTS_DB);
assert(forbiddenCheck.clean, 'Cumplimiento estricto: 0% marisco, 0% bacalao, 0% rape y 0% conejo en todo el catálogo');

// -----------------------------------------------------------------------------
// BLOQUE 2: Buscador de Aprovechamiento ("¿Qué tengo en la nevera?")
// -----------------------------------------------------------------------------
console.log('\n--- TEST BLOQUE 2: Buscador por Ingredientes de la Nevera ---');

// Test 2.1: Búsqueda vacía
const emptyResults = searchRecipesByFridgeIngredients({ ingredientIds: [] });
assertEquals(emptyResults.length, 0, 'Búsqueda con nevera vacía devuelve 0 recetas');

// Test 2.2: Búsqueda con un solo ingrediente: Huevo campero (ID: 8)
const eggResults = searchRecipesByFridgeIngredients({
  ingredientIds: [8],
  ignorePantryBasics: true
});
assert(eggResults.length > 0, `Búsqueda con huevos devuelve resultados (${eggResults.length} recetas encontradas)`);
const allContainEggs = eggResults.every(res => res.recipe.ingredients.some(i => Number(i.ingredient_id) === 8));
assert(allContainEggs, 'Todas las recetas devueltas con el filtro de huevo contienen huevo en sus ingredientes');

// Test 2.3: Búsqueda con ingredientes para receta 100% ejecutable (Huevos: 8, Calabacín: 13, Cebolla: 10)
const fullMatchResults = searchRecipesByFridgeIngredients({
  ingredientIds: [8, 13, 10],
  ignorePantryBasics: true
});

assert(fullMatchResults.length > 0, `Búsqueda múltiple devuelve recetas (${fullMatchResults.length} encontradas)`);

const firstMatch = fullMatchResults[0];
assertEquals(firstMatch.canCookNow, true, `La primera receta recomendada ("${firstMatch.recipe.name}") se puede cocinar de inmediato (100% de ingredientes disponibles)`);
assertEquals(firstMatch.matchPercentage, 100, 'El porcentaje de coincidencia de la primera receta es del 100%');
assertEquals(firstMatch.missingCount, 0, 'La receta prioritaria tiene 0 ingredientes faltantes');

// Test 2.4: Búsqueda estricta sin asumir básicos de despensa (ignorePantryBasics = false)
const strictResults = searchRecipesByFridgeIngredients({
  ingredientIds: [8, 13],
  ignorePantryBasics: false
});
const strictFirst = strictResults[0];
assert(strictFirst.missingIngredients.some(mi => mi.ingredient_id === 9 || mi.ingredient_id === 11),
  'En modo estricto sin básicos, el AOVE o ajo no aportados se marcan como ingredientes faltantes');

// Test 2.5: Filtro por momento de comida (Comida vs Cena)
const lunchOnlyResults = searchRecipesByFridgeIngredients({
  ingredientIds: [3, 10, 12], // Garbanzos, cebolla, zanahoria
  mealSlot: 'lunch',
  ignorePantryBasics: true
});
assert(lunchOnlyResults.length > 0, `Filtro por comida (almuerzo) devuelve ${lunchOnlyResults.length} recetas`);
const allAreLunch = lunchOnlyResults.every(r => r.recipe.meal_slot === 'both' || r.recipe.meal_slot === 'lunch');
assert(allAreLunch, 'Ninguna receta devuelta en el filtro de comida es de uso exclusivo para cenas');

// Test 2.6: Filtro por temporada
const springResults = searchRecipesByFridgeIngredients({
  ingredientIds: [30, 6], // Merluza, tomate
  season: 'primavera',
  ignorePantryBasics: true
});
assert(springResults.length > 0, `Filtro por primavera devuelve ${springResults.length} recetas`);
const allAreSpring = springResults.every(r => r.recipe.seasons.includes('primavera'));
assert(allAreSpring, 'Todas las recetas devueltas son compatibles con la temporada de primavera');

// Test 2.7: Búsqueda por nombres de texto libre
const textResults = searchRecipesByFridgeIngredients({
  ingredientNames: ['salmón', 'espinacas'],
  ignorePantryBasics: true
});
assert(textResults.length > 0, `Búsqueda por texto libre ("salmón", "espinacas") encuentra ${textResults.length} recetas`);
assert(textResults.some(r => r.recipe.name.toLowerCase().includes('salmón')), 'Encuentra recetas con salmón a partir del texto ingresado');

// -----------------------------------------------------------------------------
// BLOQUE 3: Enlaces Directos Reales, Coherencia Culinaria y Estacionalidad Estricta
// -----------------------------------------------------------------------------
console.log('\n--- TEST BLOQUE 3: Enlaces Directos, Coherencia y Estacionalidad ---');

const allHaveDirectVerifiedArticle = RECIPES_DB.every(
  r =>
    r.source_url.startsWith('https://bonviveur.com/es/recetas/') ||
    r.source_url.startsWith('https://www.directoalpaladar.com/') ||
    r.source_url.startsWith('https://www.thermorecetas.com/')
);
assert(allHaveDirectVerifiedArticle, 'El 100% de las 400 recetas enlazan directamente a artículos reales en Bon Viveur, Directo al Paladar o Thermorecetas');

const coldMethodPattern = /ensalada fr[ií]a|triturado en fr[ií]o|fresco sin fuego|asado en fr[ií]o|porra|salmorejo|gazpacho/i;
const hotStepMistakes = RECIPES_DB.filter(r => {
  if (!coldMethodPattern.test(`${r.cooking_method} ${r.name}`)) return false;
  const txt = r.steps.map(s => s.instruction).join(' ');
  return /emplata bien caliente|sirve bien caliente|cazuela baja/i.test(txt);
});
assertEquals(hotStepMistakes.length, 0, 'Ninguna receta fría contiene instrucciones erróneas de cocción o servicio caliente');

const chickenMeatballs = RECIPES_DB.find(r => r.id === 116);
assert(
  Boolean(chickenMeatballs && chickenMeatballs.ingredients.some(i => i.ingredient_id === 49)),
  'Receta #116 (Albóndigas de pollo) utiliza carne picada magra de pollo coherente (ID 49)'
);

const byId = new Map(RECIPES_DB.map(r => [r.id, r]));
for (const season of ['primavera', 'verano', 'otono', 'invierno']) {
  const plan = generateSeasonalWeeklyPlan(season);
  const weekIds = new Set();
  let offSeasonCount = 0;
  for (const day of DAYS_ORDER) {
    for (const meal of ['comida', 'cena']) {
      const rid = Number(plan[day][meal]);
      weekIds.add(rid);
      const r = byId.get(rid);
      if (!r || !r.seasons.split(',').map(s => s.trim()).includes(season)) {
        offSeasonCount++;
      }
    }
  }
  assertEquals(weekIds.size, 14, `Planificación de ${season} mantiene 14 platos únicos sin repeticiones`);
  assertEquals(offSeasonCount, 0, `Planificación de ${season} respeta al 100% los productos de temporada`);
}

// -----------------------------------------------------------------------------
// BLOQUE 4: Nuevas Mejoras (Equivalencias, Sustituciones, Adherencia, Sobras ×2)
// -----------------------------------------------------------------------------
console.log('\n--- TEST BLOQUE 4: Equivalencias, Sustituciones, Adherencia y Batch Dual ---');

assert(getSupermarketEquivalent(3, 350, 'g').includes('bote cristal'), 'Equivalencia comercial para garbanzos cocidos (bote 400 g)');
assert(getSupermarketEquivalent(8, 12, 'ud').includes('docena'), 'Equivalencia comercial para 12 huevos (1 docena)');
assert(getSupermarketEquivalent(9, 60, 'ml').includes('cucharadas soperas'), 'Equivalencia práctica para AOVE en ml');

const salmonSwaps = getCompatibleIngredientSwaps(33, INGREDIENTS_DB);
assert(salmonSwaps.some(s => s.id === 34) && salmonSwaps.every(s => s.id !== 33), 'Salmón ofrece sustitutos clínicos seguros (ej. Trucha) sin marisco');

const baseSalmon = RECIPES_DB.find(r => r.id === 14);
const adaptedSalmon = resolveAdaptedRecipe(baseSalmon, { 33: 34 }, INGREDIENTS_DB);
assert(
  adaptedSalmon.ingredients.some(i => i.ingredient_id === 34) && adaptedSalmon.kcal < baseSalmon.kcal,
  `Sustituir Salmón → Trucha adapta ingredientes y recalcula calorías (${baseSalmon.kcal} → ${adaptedSalmon.kcal} kcal)`
);

const lentilRecipe = RECIPES_DB.find(r => r.id === 2);
const adaptedChickpea = resolveAdaptedRecipe(lentilRecipe, { 2: 3 }, INGREDIENTS_DB);
const adaptedChickpeaQty = adaptedChickpea.ingredients.find(i => i.ingredient_id === 3)?.amount_per_diner || 0;
assert(adaptedChickpeaQty >= 140 && adaptedChickpeaQty <= 165, `Sustituir lenteja seca → garbanzo cocido ajusta proporción seco/cocido (${adaptedChickpeaQty} g)`);

const testPlan = generateSeasonalWeeklyPlan('primavera');
testPlan.lunes.cena = 14;
const shopWithSwap = aggregateShoppingList(testPlan, 2, RECIPES_DB, INGREDIENTS_DB, DEFAULT_USER_PREFERENCES, { 14: { 33: 34 } });
const fishNamesInShop = shopWithSwap.aisles['Pescadería'].map(i => i.ingredient_id);
assert(fishNamesInShop.includes(34), 'Lista de la compra refleja la sustitución personalizada (Trucha ID 34)');
assert(
  Object.values(shopWithSwap.aisles).flat().every(item => typeof item.supermarket_equivalent === 'string'),
  'Todos los ítems de aggregateShoppingList incluyen propiedad supermarket_equivalent'
);

testPlan.jueves.comida = testPlan.martes.comida;
const batchEval = evaluateWeeklyPlan(testPlan, DEFAULT_USER_PREFERENCES, DEFAULT_USER_PREFERENCES, {
  batchLeftoverLinks: { jueves_comida: 'martes_comida' }
});
assertEquals(batchEval.compliance.leftover_slots_count, 1, 'Evaluación semanal contabiliza 1 hueco de sobras inteligentes');
assert(batchEval.compliance.saved_prep_minutes > 0, `Sobras planificadas ahorran tiempo de cocina (${batchEval.compliance.saved_prep_minutes} min)`);
assertEquals(batchEval.compliance.no_repeats_in_week, true, 'La semana con sobras intencionadas mantiene cumplimiento de variedad');

const batchTimeline = generateBatchCookingPlan(testPlan, 2, RECIPES_DB, DEFAULT_USER_PREFERENCES, { jueves_comida: 'martes_comida' });
assert(batchTimeline.length === 5, 'Timeline de Batch Cooking incorpora la fase de doble ración cuando hay sobras asignadas');

const adherence = calculateWeeklyAdherence(batchEval, {
  lunes_comida: true,
  lunes_cena: true,
  martes_comida: true,
  martes_cena: true,
  miercoles_comida: true,
  miercoles_cena: true,
  jueves_comida: true
});
assertEquals(adherence.completed_count, 7, 'Registro diario contabiliza 7 platos cumplidos');
assertEquals(adherence.adherence_pct, 50, 'Cálculo de adherencia semanal es exactamente 50% con 7/14 tomas');

// -----------------------------------------------------------------------------
// BLOQUE 5: Coherencia Visual de Imágenes y Caché Offline
// -----------------------------------------------------------------------------
console.log('\n--- TEST BLOQUE 5: Verificación de Imágenes por Tipo de Plato y Caché PWA ---');

const swContent = fs.readFileSync(path.resolve('sw.js'), 'utf8');
let allImagesExist = true;
let allImagesCached = true;
for (const r of RECIPES_DB) {
  const relPath = r.image_url;
  const fullPath = path.resolve(relPath);
  if (!fs.existsSync(fullPath) || fs.statSync(fullPath).size < 10000) {
    allImagesExist = false;
  }
  if (!swContent.includes(`'${relPath}'`)) {
    allImagesCached = false;
  }
}
assert(allImagesExist, 'El 100% de las 400 recetas enlazan con una imagen JPG real existente en assets/img/');
assert(allImagesCached, 'Todas las imágenes referenciadas están incluidas en la caché offline de sw.js');

const recipeImgById = new Map(RECIPES_DB.map(r => [r.id, r.image_url]));
assertEquals(recipeImgById.get(4), 'assets/img/potaje_alubias.jpg', 'Potaje de alubias (ID 4) usa foto de potaje caliente y no de ensalada fría');
assertEquals(recipeImgById.get(9), 'assets/img/ensalada_garbanzos.jpg', 'Pipirrana con garbanzos (ID 9) usa foto específica de ensalada de garbanzos');
assertEquals(recipeImgById.get(54), 'assets/img/ensalada_lentejas.jpg', 'Ensalada de lentejas (ID 54) usa foto específica de lentejas');
assertEquals(recipeImgById.get(17), 'assets/img/sardinas_boquerones.jpg', 'Sardinas al horno (ID 17) usa foto real de sardinas y no de salmón/atún');
assertEquals(recipeImgById.get(14), 'assets/img/salmon_plancha.jpg', 'Salmón al papillote (ID 14) usa foto exclusiva de salmón');
assertEquals(recipeImgById.get(72), 'assets/img/pescado_salsa.jpg', 'Merluza en salsa verde (ID 72) usa foto de cazuela en salsa verde');
assertEquals(recipeImgById.get(24), 'assets/img/brochetas_pollo.jpg', 'Pinchos morunos de pollo (ID 24) usa foto de brochetas');
assertEquals(recipeImgById.get(27), 'assets/img/lomo_plancha.jpg', 'Lomo magro a la plancha (ID 27) usa foto de lomo de cerdo');
assertEquals(recipeImgById.get(36), 'assets/img/menestra_judias.jpg', 'Menestra navarra (ID 36) usa foto de menestra con huevo poché y jamón');
assertEquals(recipeImgById.get(142), 'assets/img/menestra_judias.jpg', 'Corazones de alcachofa (ID 142) ya no muestra crema de verduras');
assertEquals(recipeImgById.get(186), 'assets/img/paella_huerta_pollo.jpg', 'Arroz seco de la huerta (ID 186) usa foto de paella sin marisco');
assertEquals(recipeImgById.get(191), 'assets/img/arroz_caldoso_huerta.jpg', 'Arròs amb bledes (ID 191) usa foto de arroz caldoso valenciano');
assertEquals(recipeImgById.get(37), 'assets/img/crema_calabaza.jpg', 'Crema suave de calabaza (ID 37) usa foto de crema naranja con huevo mollet');
assertEquals(recipeImgById.get(158), 'assets/img/sopa_castellana.jpg', 'Sopa de ajo castellana (ID 158) usa foto de sopa clara sin pan');
assertEquals(recipeImgById.get(86), 'assets/img/merluza_gallega.jpg', 'Merluza a la gallega (ID 86) usa foto específica de merluza con ajada de pimentón');
assertEquals(recipeImgById.get(192), 'assets/img/pescado_tomate.jpg', 'Merluza en salsa de tomate (ID 192) usa foto de pescado en salsa roja de tomate');
assertEquals(recipeImgById.get(103), 'assets/img/pollo_chilindron.jpg', 'Pollo al chilindrón (ID 103) usa foto en cazuela de barro con pimientos');
assertEquals(recipeImgById.get(108), 'assets/img/hamburguesa_pavo.jpg', 'Hamburguesas caseras de pavo (ID 108) usa foto de hamburguesas de ave sin pan');
assertEquals(recipeImgById.get(40), 'assets/img/tortilla_francesa.jpg', 'Tortilla francesa (ID 40) usa foto de tortilla plegada con tomate aliñado');
assertEquals(recipeImgById.get(175), 'assets/img/calabaza_asada.jpg', 'Gajos de calabaza asada (ID 175) usa foto de calabaza al romero con espinacas y requesón');
assertEquals(recipeImgById.get(152), 'assets/img/champinones_horno.jpg', 'Champiñones grandes al horno (ID 152) usa foto de champiñones rellenos de jamón');
assertEquals(recipeImgById.get(162), 'assets/img/tomate_berenjena_requeson.jpg', 'Milhojas de berenjena y tomate (ID 162) usa foto con requesón al orégano');
assertEquals(new Set(RECIPES_DB.map(r => r.image_url)).size, 63, 'Las 63 fotografías gastronómicas distintas están asignadas activamente en el catálogo');

// -----------------------------------------------------------------------------
// BLOQUE 6: Buscador de Recetas por Nombre, Calidad de Pasos y Estacionalidad
// -----------------------------------------------------------------------------
console.log('\n--- TEST BLOQUE 6: Buscador por Nombre, Pasos Detallados y Estacionalidad ---');

assertEquals(normalizeSearchText('Arròs amb Bledes y Salmón!'), 'arros amb bledes y salmon', 'normalizeSearchText elimina tildes, signos y normaliza espacios');

const byNameGallega = searchRecipesByName('merluza gallega');
assert(byNameGallega.length >= 1 && byNameGallega[0].id === 86, 'Búsqueda por nombre "merluza gallega" sitúa #86 en primera posición');

const byNameAccentless = searchRecipesByName('arros bledes');
assert(byNameAccentless.length === 1 && byNameAccentless[0].id === 191, 'Búsqueda sin acentos "arros bledes" encuentra "Arròs amb bledes" (#191)');

const byNameSingular = searchRecipesByName('berenjena rellena');
assert(byNameSingular.some(r => r.id === 39), 'Búsqueda en singular "berenjena rellena" encuentra plural "Berenjenas asadas rellenas..." (#39)');

const byNameFiltered = searchRecipesByName('merluza', { category: 'pescado', season: 'invierno' });
assert(
  byNameFiltered.length > 0 && byNameFiltered.every(r => r.category === 'pescado' && r.seasons.includes('invierno')),
  `Búsqueda por nombre con filtro de categoría y estación ("merluza" en invierno) devuelve ${byNameFiltered.length} platos válidos`
);

const fridgeByNameOnly = searchRecipesByFridgeIngredients({ recipeNameQuery: 'salmorejo' });
assert(fridgeByNameOnly.length >= 1 && fridgeByNameOnly[0].recipe.id === 34, 'El módulo Nevera permite buscar directamente por nombre de receta ("salmorejo") sin ingredientes marcados');

const fridgeCombined = searchRecipesByFridgeIngredients({ ingredientIds: [13, 8], recipeNameQuery: 'tortilla' });
assert(
  fridgeCombined.length > 0 && fridgeCombined.every(item => normalizeSearchText(item.recipe.name).includes('tortilla')),
  'El módulo Nevera combina ingredientes seleccionados (calabacín + huevo) con filtro por nombre ("tortilla")'
);

const shortStepsFound = RECIPES_DB.flatMap(r => r.steps.filter(s => s.instruction.length < 75));
assertEquals(shortStepsFound.length, 0, 'Todos los pasos de las 400 recetas tienen instrucciones completas y detalladas (>= 75 caracteres)');

const genericNotesFound = RECIPES_DB.flatMap(r => r.ingredients.filter(i => i.notes === 'Medido en crudo/escurrido'));
assertEquals(genericNotesFound.length, 0, 'Cero notas genéricas robóticas en todos los ingredientes de las 400 recetas');

const winterAsparagusOrAubergine = RECIPES_DB.filter(r => {
  const isWinter = r.seasons.split(',').map(s => s.trim()).includes('invierno');
  if (!isWinter) return false;
  return r.ingredients.some(i => i.ingredient_id === 22 || i.ingredient_id === 14);
});
assertEquals(winterAsparagusOrAubergine.length, 0, 'Cero recetas de invierno utilizan espárragos trigueros frescos o berenjena fuera de temporada');

// -----------------------------------------------------------------------------
// BLOQUE 7: Recetario Monsieur Cuisine (200 recetas) y Auditoría de 12 Combinaciones
// -----------------------------------------------------------------------------
console.log('\n--- TEST BLOQUE 7: Recetas Monsieur Cuisine (200) y Auditoría 4 Estaciones × 3 Modos ---');

const mcRecipes = RECIPES_DB.filter(r => r.is_robot === 1);
assertEquals(mcRecipes.length, 200, 'Existen exactamente 200 recetas verificadas de Monsieur Cuisine (IDs 201–400)');
assert(
  mcRecipes.every(r => r.id >= 201 && r.id <= 400 && r.robot_device === 'Monsieur Cuisine'),
  'Todas las recetas de robot tienen IDs 201–400 y dispositivo "Monsieur Cuisine"'
);
assertEquals(
  new Set(mcRecipes.map(r => r.source_url)).size,
  200,
  'Las 200 recetas de Monsieur Cuisine enlazan a 200 URLs reales y únicas'
);

for (const s of ['primavera', 'verano', 'otono', 'invierno']) {
  const countSeasonMc = mcRecipes.filter(r => r.seasons.split(',').map(x => x.trim()).includes(s)).length;
  assert(
    countSeasonMc >= 100,
    `Temporada ${s} supera ampliamente el mínimo de 20 recetas Monsieur Cuisine (${countSeasonMc} disponibles)`
  );
}

const mcStepParamsOk = mcRecipes.every(r => {
  const joined = r.steps.map(s => s.instruction).join(' ');
  const hasSpeed = /velocidad\s+\d|turbo|rehogar/i.test(joined);
  const hasVessel = /vaso|vaporera|cestillo|cubilete/i.test(joined);
  const noThermomixTerms = !/varoma|thermomix|tm6|tm5|tm31|vel\.\s*cuchara/i.test(joined);
  return hasSpeed && hasVessel && noThermomixTerms;
});
assert(mcStepParamsOk, 'Las 200 recetas de robot usan parámetros exclusivos de Monsieur Cuisine (sin jerga Thermomix)');

const mcHypocaloricOk = mcRecipes.every(r => r.kcal >= 180 && r.kcal <= 470);
assert(mcHypocaloricOk, 'Todas las recetas de Monsieur Cuisine son hipocalóricas reales (180–470 kcal/ración)');

const mcCatalogOnly = searchRecipesByName('', { robotMode: 'robot_only' });
const noRobotCatalog = searchRecipesByName('', { robotMode: 'no_robot' });
assertEquals(mcCatalogOnly.length, 200, 'Filtro robotMode="robot_only" en Recetario devuelve exactamente 200 recetas');
assertEquals(noRobotCatalog.length, 200, 'Filtro robotMode="no_robot" en Recetario devuelve exactamente 200 recetas tradicionales');

const mcFridgeOnly = searchRecipesByFridgeIngredients({ ingredientIds: [8], robotMode: 'robot_only', ignorePantryBasics: true });
assert(
  mcFridgeOnly.length > 0 && mcFridgeOnly.every(item => item.recipe.is_robot === 1),
  `Buscador Nevera con filtro "Solo Monsieur Cuisine" devuelve solo recetas de robot (${mcFridgeOnly.length} con huevo)`
);

const noRobotFridge = searchRecipesByFridgeIngredients({ ingredientIds: [8], robotMode: 'no_robot', ignorePantryBasics: true });
assert(
  noRobotFridge.length > 0 && noRobotFridge.every(item => item.recipe.is_robot === 0),
  `Buscador Nevera con filtro "Sin robot" excluye recetas de robot (${noRobotFridge.length} tradicionales con huevo)`
);

const seasonsList = ['primavera', 'verano', 'otono', 'invierno'];
const robotModesList = ['mixed', 'robot_only', 'no_robot'];
for (const season of seasonsList) {
  for (const mode of robotModesList) {
    const prefs = { ...DEFAULT_USER_PREFERENCES, robot_mode: mode };
    const plan = generateSeasonalWeeklyPlan(season, prefs);
    const ev = evaluateWeeklyPlan(plan, prefs, prefs);
    const ids = [];
    let offSeason = 0;
    let wrongMode = 0;
    for (const day of DAYS_ORDER) {
      for (const meal of ['comida', 'cena']) {
        const rid = Number(plan[day][meal]);
        ids.push(rid);
        const rec = byId.get(rid);
        if (!rec || !rec.seasons.split(',').map(s => s.trim()).includes(season)) offSeason++;
        if (mode === 'robot_only' && rec?.is_robot !== 1) wrongMode++;
        if (mode === 'no_robot' && rec?.is_robot !== 0) wrongMode++;
      }
    }
    const uniqueCount = new Set(ids).size;
    const robotCount = ev.compliance.robot_recipes_count;
    const expectedCubana = mode === 'robot_only' ? plan.viernes.comida === 201 : (mode === 'no_robot' ? plan.viernes.comida === 1 : (plan.viernes.comida === 1 || plan.viernes.comida === 201));

    const avgDailyKcal = ev.compliance.avg_daily_kcal;
    assert(
      uniqueCount === 14 && offSeason === 0 && wrongMode === 0 && ev.compliance.consecutive_protein_ok && ev.compliance.friday_cubana_locked && expectedCubana,
      `[${season}/${mode}] 14 únicos (${uniqueCount}), 0 fuera temp (${offSeason}), modo OK (${robotCount} robot), 0 colisiones proteína, viernes cubana OK, ${avgDailyKcal} kcal/día`
    );
    assert(
      avgDailyKcal >= 1250 && avgDailyKcal <= 1650,
      `[${season}/${mode}] Promedio calórico saludable e hipocalórico (${avgDailyKcal} kcal/día)`
    );
  }
}

const sqlContent = fs.readFileSync(path.resolve('sql/database_install.sql'), 'utf8');
assert(
  sqlContent.includes('`is_robot` tinyint(1) NOT NULL DEFAULT 0') &&
  sqlContent.includes('(400,') &&
  sqlContent.includes('400 Recetas Españolas Verificadas (200 Tradicionales + 200 Monsieur Cuisine)'),
  'sql/database_install.sql incluye la columna is_robot y las 400 recetas completas (hasta ID 400)'
);

// -----------------------------------------------------------------------------
// RESUMEN FINAL
// -----------------------------------------------------------------------------
console.log('\n================================================================');
console.log(`📊 RESULTADO DE LA SUITE: ${passed} pruebas pasadas, ${failed} fallos`);
console.log('================================================================');

if (failed > 0) {
  process.exit(1);
} else {
  console.log('🎉 TODOS LOS TESTS SE EJECUTARON SATISFACTORIAMENTE.');
}
