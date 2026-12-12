/**
 * MedDiet Pro — Controlador SPA Principal en Vanilla JavaScript (ES6+)
 * Conecta con los endpoints PHP (/api/*.php) en servidor Apache/Docker (puerto 6666)
 * y dispone de sincronización relacional instantánea para entorno sin servidor PHP.
 * Catálogo: 200 recetas mediterráneas españolas hipocalóricas verificadas (0% marisco, 0% bacalao, 0% rape).
 */

import {
  RECIPES_DB,
  INGREDIENTS_DB,
  DEFAULT_WEEKLY_PLAN,
  DEFAULT_USER_PREFERENCES,
  DEFAULT_SAVED_MENUS,
  DAYS_ORDER,
  DAY_LABELS,
  CATEGORY_LABELS,
  AISLES_ORDER,
  formatGastronomicAmount,
  sortRecipesList,
  evaluateWeeklyPlan,
  calculateClinicalTargets,
  calculateWeeklyAdherence,
  getCompatibleIngredientSwaps,
  resolveAdaptedRecipe,
  getCompatibleAlternatives,
  generateSeasonalWeeklyPlan,
  aggregateShoppingList,
  generateBatchCookingPlan,
  normalizeSearchText,
  searchRecipesByName,
  searchRecipesByFridgeIngredients,
  matchesQuickFilters,
  matchesRobotMode,
  resolveCubanaRecipeId,
  encodeFamilySyncPayload,
  decodeFamilySyncPayload,
  generateFamilyShortCode
} from './engine.js';
import { generateQrCodeSvg } from './qr_svg.js';

const STORAGE_KEYS = {
  THEME: 'meddiet_theme_v1',
  SEASON: 'meddiet_season_v1',
  DINERS: 'meddiet_diners_v1',
  PLAN: 'meddiet_weekly_plan_v2',
  PREFS: 'meddiet_user_prefs_v2',
  FAVORITES: 'meddiet_favorites_v2',
  SAVED_MENUS: 'meddiet_saved_menus_v1',
  CHECKED_ITEMS: 'meddiet_checked_shopping_v1',
  LOCKED_SLOTS: 'meddiet_locked_slots_v1',
  CUSTOM_SHOPPING: 'meddiet_custom_shopping_v1',
  CLINICAL_PROFILE: 'meddiet_clinical_profile_v1',
  FRIDGE_INGREDIENTS: 'meddiet_fridge_ingredients_v1',
  COMPLETED_SLOTS: 'meddiet_completed_slots_v1',
  INGREDIENT_OVERRIDES: 'meddiet_ingredient_overrides_v1',
  BATCH_LEFTOVERS: 'meddiet_batch_leftovers_v1',
  PENDING_SYNC: 'meddiet_pending_offline_sync_v1',
  FAMILY_CODE: 'meddiet_family_code_v1'
};

// Ingredientes básicos de despensa que suelen tenerse en casa
const PANTRY_BASIC_INGREDIENT_IDS = new Set([9, 11, 46, 47]);

const state = {
  theme: localStorage.getItem(STORAGE_KEYS.THEME) || 'light',
  activeView: 'planner', // 'planner' | 'catalog' | 'fridge' | 'shopping' | 'batch'
  season: localStorage.getItem(STORAGE_KEYS.SEASON) || 'primavera',
  diners: Math.max(1, Math.min(12, parseInt(localStorage.getItem(STORAGE_KEYS.DINERS) || '2', 10))),
  selectedMobileDay: 'lunes',
  catalogCategoryFilter: 'all',
  catalogRobotMode: 'mixed',
  catalogSeasonOnly: false,
  catalogSortBy: 'recommended',
  catalogSearchQuery: '',
  alternativesSortBy: 'recommended',
  alternativesRobotMode: null,
  alternativesSearchQuery: '',
  activeAlternativeSlot: null, // { day, mealType }
  preferences: loadStoredPreferences(),
  favorites: loadStoredFavorites(),
  lockedSlots: loadStoredLockedSlots(),
  customShoppingItems: loadStoredCustomShopping(),
  hidePantryBasics: false,
  showCompletedInShoppingList: false,
  familySyncCode: localStorage.getItem(STORAGE_KEYS.FAMILY_CODE) || '',
  clinicalProfile: loadStoredClinicalProfile(),
  completedSlots: loadStoredObject(STORAGE_KEYS.COMPLETED_SLOTS),
  ingredientOverrides: loadStoredObject(STORAGE_KEYS.INGREDIENT_OVERRIDES),
  batchLeftoverLinks: loadStoredObject(STORAGE_KEYS.BATCH_LEFTOVERS),
  fridgeIngredients: loadStoredFridgeIngredients(),
  fridgeIgnorePantry: true,
  fridgeMealSlotFilter: 'all',
  fridgeSeasonFilter: 'all',
  fridgeRobotFilter: 'mixed',
  fridgeRecipeNameQuery: '',
  slottingFridgeRecipeId: null,
  planMap: null,
  savedMenus: loadStoredSavedMenus(),
  checkedIngredients: loadCheckedIngredients(),
  phpBackendAvailable: null,
  activePdfMode: 'fridge-landscape', // 'fridge-landscape' | 'recipes-booklet'
  // Borrador temporal dentro del modal de preferencias
  draftPrefs: null,
  // Estado para Modo Cocina, Temporizador, Wake Lock y Voz
  cookingRecipe: null,
  cookingStepIndex: 0,
  timerRemainingSec: 0,
  timerIntervalId: null,
  timerRunning: false,
  wakeLockEnabled: true,
  wakeLockSentinel: null,
  speechActive: false
};

state.planMap = loadStoredPlan(state.preferences);

function loadStoredPreferences() {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.PREFS);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed && typeof parsed === 'object') {
        return {
          arroz_cubana_day: parsed.arroz_cubana_day || 'viernes',
          legume_days: Array.isArray(parsed.legume_days) ? parsed.legume_days : ['martes', 'jueves'],
          meat_days: Array.isArray(parsed.meat_days) ? parsed.meat_days : ['lunes', 'miercoles', 'sabado'],
          fish_nights: Array.isArray(parsed.fish_nights) ? parsed.fish_nights : ['martes', 'jueves'],
          wanted_keywords: typeof parsed.wanted_keywords === 'string' ? parsed.wanted_keywords : '',
          excluded_keywords: typeof parsed.excluded_keywords === 'string' ? parsed.excluded_keywords : '',
          filter_fast_15: Boolean(parsed.filter_fast_15),
          filter_no_oven: Boolean(parsed.filter_no_oven),
          filter_work_tupper: Boolean(parsed.filter_work_tupper),
          robot_mode: ['mixed', 'robot_only', 'no_robot'].includes(parsed.robot_mode) ? parsed.robot_mode : 'mixed'
        };
      }
    }
  } catch (_) {
    // fallback
  }
  return structuredClone(DEFAULT_USER_PREFERENCES);
}

function savePreferencesToStorage() {
  localStorage.setItem(STORAGE_KEYS.PREFS, JSON.stringify(state.preferences));
}

function loadStoredFavorites() {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.FAVORITES);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) {
        return parsed.map(Number).filter(n => n >= 1 && n <= 400);
      }
    }
  } catch (_) {
    // fallback
  }
  return [1, 2, 11, 21, 32];
}

function saveFavoritesToStorage() {
  localStorage.setItem(STORAGE_KEYS.FAVORITES, JSON.stringify(state.favorites));
}

function isFavoriteRecipe(recipeId) {
  return state.favorites.includes(Number(recipeId));
}

function toggleFavoriteRecipe(recipeId) {
  const id = Number(recipeId);
  const idx = state.favorites.indexOf(id);
  const recipe = RECIPES_DB.find(r => r.id === id);
  if (idx >= 0) {
    state.favorites.splice(idx, 1);
    saveFavoritesToStorage();
    if (recipe) showToast(`"${recipe.name}" quitado de tus favoritas.`);
  } else {
    state.favorites.push(id);
    saveFavoritesToStorage();
    if (recipe) showToast(`★ "${recipe.name}" añadido a tus comidas favoritas.`);
  }
  renderPlannerView();
  renderCatalogView();
  if (state.activeAlternativeSlot) {
    renderAlternativesModalContent();
  }
}

function loadStoredPlan(prefs) {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.PLAN);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed && parsed.lunes && parsed.viernes) {
        const arrozDay = prefs?.arroz_cubana_day ?? 'viernes';
        if (arrozDay !== 'ninguno' && DAYS_ORDER.includes(arrozDay)) {
          parsed[arrozDay].comida = resolveCubanaRecipeId(prefs, parsed[arrozDay].comida);
        }
        // Si el plan guardado tenía alguna colisión de proteínas consecutivas antigua, lo corregimos automáticamente
        const checkEval = evaluateWeeklyPlan(parsed, prefs);
        if (checkEval.compliance.consecutive_protein_ok) {
          return parsed;
        }
      }
    }
  } catch (_) {
    // fallback
  }
  return generateSeasonalWeeklyPlan(
    localStorage.getItem(STORAGE_KEYS.SEASON) || 'primavera',
    prefs || DEFAULT_USER_PREFERENCES
  );
}

function savePlanToStorage() {
  const arrozDay = state.preferences.arroz_cubana_day;
  if (arrozDay !== 'ninguno' && DAYS_ORDER.includes(arrozDay)) {
    state.planMap[arrozDay].comida = resolveCubanaRecipeId(state.preferences, state.planMap[arrozDay].comida);
  }
  localStorage.setItem(STORAGE_KEYS.PLAN, JSON.stringify(state.planMap));
}

function loadStoredSavedMenus() {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.SAVED_MENUS);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed) && parsed.length > 0) return parsed;
    }
  } catch (_) {
    // fallback
  }
  return structuredClone(DEFAULT_SAVED_MENUS);
}

function saveMenusToStorage() {
  localStorage.setItem(STORAGE_KEYS.SAVED_MENUS, JSON.stringify(state.savedMenus));
}

function loadCheckedIngredients() {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.CHECKED_ITEMS);
    if (raw) return JSON.parse(raw) || {};
  } catch (_) {
    // fallback
  }
  return {};
}

function saveCheckedIngredients() {
  localStorage.setItem(STORAGE_KEYS.CHECKED_ITEMS, JSON.stringify(state.checkedIngredients));
}

function loadStoredFridgeIngredients() {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.FRIDGE_INGREDIENTS);
    if (raw) {
      const arr = JSON.parse(raw);
      if (Array.isArray(arr) && arr.length > 0) return new Set(arr);
    }
  } catch (_) {}
  // Ingredientes habituales predeterminados para inspirar: Huevos (8), Tomate (6), Calabacín (13)
  return new Set([8, 6, 13]);
}

function saveFridgeIngredients() {
  localStorage.setItem(STORAGE_KEYS.FRIDGE_INGREDIENTS, JSON.stringify(Array.from(state.fridgeIngredients)));
}

function loadStoredLockedSlots() {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.LOCKED_SLOTS);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed && typeof parsed === 'object') return parsed;
    }
  } catch (_) {}
  return {};
}

function saveLockedSlots() {
  localStorage.setItem(STORAGE_KEYS.LOCKED_SLOTS, JSON.stringify(state.lockedSlots));
}

function toggleSlotLock(day, mealType) {
  const arrozDay = state.preferences.arroz_cubana_day;
  if (arrozDay !== 'ninguno' && day === arrozDay && mealType === 'comida') {
    showToast(`El Arroz a la cubana del ${DAY_LABELS[day]} ya está fijado por regla semanal.`);
    return;
  }
  const key = `${day}_${mealType}`;
  if (state.lockedSlots[key]) {
    delete state.lockedSlots[key];
    saveLockedSlots();
    renderPlannerView();
    showToast(`🔓 Desbloqueado ${DAY_LABELS[day]} (${mealType}).`);
  } else {
    const currentRecipeId = Number(state.planMap[day]?.[mealType] || 0);
    if (currentRecipeId > 0) {
      state.lockedSlots[key] = currentRecipeId;
      saveLockedSlots();
      renderPlannerView();
      const rec = RECIPES_DB.find(r => r.id === currentRecipeId);
      showToast(`🔒 Fijado "${rec?.name || 'Plato'}" en ${DAY_LABELS[day]} (${mealType}). No cambiará al regenerar semana.`);
    }
  }
}

function loadStoredCustomShopping() {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.CUSTOM_SHOPPING);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) return parsed;
    }
  } catch (_) {}
  return [];
}

function saveCustomShopping() {
  localStorage.setItem(STORAGE_KEYS.CUSTOM_SHOPPING, JSON.stringify(state.customShoppingItems));
}

function loadStoredClinicalProfile() {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.CLINICAL_PROFILE);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed && typeof parsed === 'object') return parsed;
    }
  } catch (_) {}
  return {
    sex: 'female',
    age: 42,
    weight_kg: 74,
    height_cm: 166,
    activity_factor: 1.375,
    deficit_kcal: 450
  };
}

function saveClinicalProfile() {
  localStorage.setItem(STORAGE_KEYS.CLINICAL_PROFILE, JSON.stringify(state.clinicalProfile));
}

/**
 * Carga de forma segura un objeto JSON almacenado en localStorage.
 *
 * @param {string} key - Clave de almacenamiento
 * @returns {Object} Objeto recuperado o diccionario vacío
 */
function loadStoredObject(key) {
  try {
    const raw = localStorage.getItem(key);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed && typeof parsed === 'object' && !Array.isArray(parsed)) {
        return parsed;
      }
    }
  } catch (_) {}
  return {};
}

/**
 * Persiste en localStorage los platos marcados como cumplidos esta semana.
 */
function saveCompletedSlots() {
  localStorage.setItem(STORAGE_KEYS.COMPLETED_SLOTS, JSON.stringify(state.completedSlots));
}

/**
 * Persiste las sustituciones personalizadas de ingredientes por receta.
 */
function saveIngredientOverrides() {
  localStorage.setItem(STORAGE_KEYS.INGREDIENT_OVERRIDES, JSON.stringify(state.ingredientOverrides));
}

/**
 * Persiste los enlaces de sobras inteligentes (cocinado doble ración).
 */
function saveBatchLeftoverLinks() {
  localStorage.setItem(STORAGE_KEYS.BATCH_LEFTOVERS, JSON.stringify(state.batchLeftoverLinks));
}

/**
 * Elimina cualquier vínculo de sobras asociado a un hueco cuando este se modifica.
 *
 * @param {string} day - Día de la semana
 * @param {string} mealType - 'comida' o 'cena'
 */
function clearLeftoverLinksForSlot(day, mealType) {
  const targetKey = `${day}_${mealType}`;
  let changed = false;
  if (state.batchLeftoverLinks[targetKey]) {
    delete state.batchLeftoverLinks[targetKey];
    changed = true;
  }
  for (const [dstKey, srcKey] of Object.entries(state.batchLeftoverLinks)) {
    if (srcKey === targetKey) {
      delete state.batchLeftoverLinks[dstKey];
      changed = true;
    }
  }
  if (changed) saveBatchLeftoverLinks();
}

/**
 * Alterna el registro de plato cumplido/cocinado hoy, descuenta automáticamente sus
 * ingredientes de la Lista de la Compra y actualiza métricas de adherencia.
 *
 * @param {string} day - Día de la semana
 * @param {string} mealType - 'comida' o 'cena'
 */
function toggleCompletedSlot(day, mealType) {
  const key = `${day}_${mealType}`;
  if (state.completedSlots[key]) {
    delete state.completedSlots[key];
  } else {
    state.completedSlots[key] = true;
  }
  saveCompletedSlots();
  renderPlannerView();
  renderShoppingListView();
  pushFamilySyncToServer();
  const isNowDone = Boolean(state.completedSlots[key]);
  showToast(
    isNowDone
      ? `✓ Plato de ${DAY_LABELS[day]} (${mealType}) cumplido y descontado de la Lista de la Compra.`
      : `Plato de ${DAY_LABELS[day]} (${mealType}) desmarcado: sus ingredientes vuelven a la Lista de la Compra.`
  );
}

/**
 * Actualiza el indicador visual del botón de sincronización multidispositivo en la cabecera.
 */
function updateSyncStatusButton() {
  const syncBtn = document.getElementById('sync-devices-btn');
  if (!syncBtn) return;
  const hasPending = localStorage.getItem(STORAGE_KEYS.PENDING_SYNC) === '1';
  if (state.familySyncCode) {
    syncBtn.classList.add('is-synced');
    syncBtn.textContent = `📲 QR: ${state.familySyncCode}`;
    syncBtn.title = `Código familiar activo (${state.familySyncCode}). Pulsa para ver el QR o compartir enlace.`;
  } else if (state.phpBackendAvailable === true && !hasPending) {
    syncBtn.classList.add('is-synced');
    syncBtn.textContent = '📲 QR Familiar / Sync';
    syncBtn.title = 'Compartir menú y lista de la compra mediante Código QR familiar o enlace corto sin registro';
  } else {
    syncBtn.classList.remove('is-synced');
    syncBtn.textContent = '📲 QR Familiar / Sync';
  }
}

/**
 * Intenta consultar el backend PHP (/api/*.php) cuando corre bajo Apache/PHP (Docker o cPanel).
 * Tolera caídas puntuales de cobertura móvil permitiendo reintentos y registrando cambios offline.
 */
async function apiFetch(endpoint, options = {}) {
  const { forceRetry = false, ...fetchOptions } = options;
  const isMutation = String(fetchOptions.method || 'GET').toUpperCase() === 'POST';

  if (state.phpBackendAvailable === false && !forceRetry) {
    if (isMutation) {
      localStorage.setItem(STORAGE_KEYS.PENDING_SYNC, '1');
      updateSyncStatusButton();
    }
    return null;
  }

  try {
    const res = await fetch(endpoint, {
      headers: { 'Accept': 'application/json', 'Content-Type': 'application/json' },
      ...fetchOptions
    });
    const contentType = res.headers.get('content-type') || '';
    if (!contentType.includes('application/json') || res.status >= 500) {
      state.phpBackendAvailable = false;
      if (isMutation) localStorage.setItem(STORAGE_KEYS.PENDING_SYNC, '1');
      updateSyncStatusButton();
      return null;
    }
    const data = await res.json();
    if (!res.ok) {
      if (data && typeof data.ok === 'boolean') {
        state.phpBackendAvailable = true;
      }
      updateSyncStatusButton();
      return null;
    }
    if (data && typeof data.ok === 'boolean') {
      state.phpBackendAvailable = true;
      if (isMutation && data.ok) {
        localStorage.removeItem(STORAGE_KEYS.PENDING_SYNC);
      }
      updateSyncStatusButton();
      return data;
    }
    state.phpBackendAvailable = false;
    updateSyncStatusButton();
    return null;
  } catch (_) {
    state.phpBackendAvailable = false;
    if (isMutation) localStorage.setItem(STORAGE_KEYS.PENDING_SYNC, '1');
    updateSyncStatusButton();
    return null;
  }
}

/**
 * Envuelve una función para evitar múltiples ejecuciones seguidas durante tecleo rápido.
 *
 * @param {Function} fn - Función a diferir
 * @param {number} [delayMs=150] - Retardo en milisegundos
 * @returns {Function}
 */
function createDebounce(fn, delayMs = 150) {
  let timer = null;
  return (...args) => {
    clearTimeout(timer);
    timer = setTimeout(() => fn(...args), delayMs);
  };
}

function showToast(message) {
  const toastEl = document.getElementById('app-toast');
  if (!toastEl) return;
  toastEl.textContent = message;
  toastEl.classList.add('is-visible');
  clearTimeout(toastEl._hideTimer);
  toastEl._hideTimer = setTimeout(() => {
    toastEl.classList.remove('is-visible');
  }, 3200);
}

/**
 * Normaliza y resuelve la ruta de las imágenes de recetas.
 * Garantiza compatibilidad tanto en la raíz de un dominio como en subdirectorios
 * de hosting compartido (ej: https://ncoge.com/mio/menu/), eliminando barras
 * iniciales que forzarían la resolución errónea desde la raíz del dominio del servidor.
 *
 * @param {string} relPath - Ruta relativa o URL remota de la imagen
 * @returns {string} Ruta relativa utilizable por el elemento <img>
 */
function resolveImagePath(relPath) {
  if (!relPath || typeof relPath !== 'string') {
    return 'assets/img/verduras.jpg';
  }
  const clean = relPath.trim();
  if (clean.startsWith('http://') || clean.startsWith('https://') || clean.startsWith('data:')) {
    return clean;
  }
  // Si la ruta comienza con una barra diagonal (/), la quitamos para que
  // el navegador la resuelva de forma relativa al directorio actual (ej. /mio/menu/)
  const withoutLeadingSlash = clean.replace(/^\/+/, '');
  return withoutLeadingSlash || 'assets/img/verduras.jpg';
}

function applyTheme(theme) {
  state.theme = theme === 'dark' ? 'dark' : 'light';
  document.documentElement.setAttribute('data-theme', state.theme);
  localStorage.setItem(STORAGE_KEYS.THEME, state.theme);

  const toggleBtn = document.getElementById('theme-toggle-btn');
  if (toggleBtn) {
    toggleBtn.setAttribute(
      'aria-label',
      state.theme === 'dark' ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro'
    );
    toggleBtn.textContent = state.theme === 'dark' ? 'Modo Claro' : 'Modo Oscuro';
  }
}

function switchView(viewName) {
  state.activeView = viewName;

  document.querySelectorAll('.view-section').forEach(sec => {
    sec.classList.toggle('is-active', sec.id === `view-${viewName}`);
  });

  document.querySelectorAll('[data-nav-view]').forEach(btn => {
    const isMatch = btn.getAttribute('data-nav-view') === viewName;
    btn.classList.toggle('is-active', isMatch);
    btn.setAttribute('aria-current', isMatch ? 'page' : 'false');
  });

  if (viewName === 'planner') {
    renderPlannerView();
  } else if (viewName === 'catalog') {
    renderCatalogView();
  } else if (viewName === 'fridge') {
    renderFridgeView();
  } else if (viewName === 'shopping') {
    renderShoppingListView();
  } else if (viewName === 'batch') {
    renderBatchCookingView();
  }
}

/**
 * Combina los menús guardados procedentes del servidor MySQL con cualquier menú local
 * creado sin conexión para que móvil, tablet y ordenador compartan el mismo listado.
 *
 * @param {Array<Object>} serverMenus - Menús devueltos por api/get_menu.php
 * @param {Array<Object>} localMenus - Menús almacenados en localStorage
 * @returns {Array<Object>} Lista unificada sin duplicados
 */
function mergeSavedMenusAcrossDevices(serverMenus, localMenus) {
  if (!Array.isArray(serverMenus) || serverMenus.length === 0) {
    return Array.isArray(localMenus) ? localMenus : [];
  }
  const normalizedServer = serverMenus.map(m => ({
    ...m,
    id: Number(m.id),
    plan_json: typeof m.plan_json === 'string' ? JSON.parse(m.plan_json) : m.plan_json
  })).filter(m => m.plan_json && m.plan_json.lunes);

  const serverIds = new Set(normalizedServer.map(m => Number(m.id)));
  const serverNames = new Set(normalizedServer.map(m => normalizeSearchText(m.menu_name)));

  const extraLocal = (Array.isArray(localMenus) ? localMenus : []).filter(localItem => {
    const numId = Number(localItem.id);
    const normName = normalizeSearchText(localItem.menu_name);
    // Conservar únicamente menús locales offline (timestamp grande) que aún no existan en servidor
    return numId > 1000000000 && !serverIds.has(numId) && !serverNames.has(normName);
  });

  return [...extraLocal, ...normalizedServer];
}

/**
 * Sincroniza el plan semanal activo y los menús guardados con el backend PHP/MySQL
 * para mantener coherencia entre ordenador, tablet y teléfono móvil.
 *
 * @param {boolean} [isManual=false] - True cuando el usuario pulsa el botón "Sincronizar"
 */
async function syncWithServerDevices(isManual = false) {
  let hasPendingOffline = localStorage.getItem(STORAGE_KEYS.PENDING_SYNC) === '1';

  // Si hubo cambios hechos sin cobertura, primero los subimos al servidor
  if (hasPendingOffline) {
    const pushRes = await apiFetch('api/swap_recipe.php', {
      forceRetry: true,
      method: 'POST',
      body: JSON.stringify({
        action: 'sync_plan',
        season: state.season,
        arroz_cubana_day: state.preferences.arroz_cubana_day,
        plan: state.planMap
      })
    });
    if (pushRes && pushRes.ok) {
      localStorage.removeItem(STORAGE_KEYS.PENDING_SYNC);
      hasPendingOffline = false;
    }
  }

  const apiData = await apiFetch(
    `api/get_menu.php?season=${encodeURIComponent(state.season)}&diners=${state.diners}`,
    { forceRetry: true }
  );

  if (apiData && apiData.ok && apiData.days) {
    if (!hasPendingOffline) {
      for (const day of DAYS_ORDER) {
        if (apiData.days[day]?.comida && apiData.days[day]?.cena) {
          state.planMap[day] = {
            comida: Number(apiData.days[day].comida.recipe_id),
            cena: Number(apiData.days[day].cena.recipe_id)
          };
        }
      }
      savePlanToStorage();
    }

    if (Array.isArray(apiData.saved_menus)) {
      const merged = mergeSavedMenusAcrossDevices(apiData.saved_menus, state.savedMenus);
      if (merged.length > 0) {
        state.savedMenus = merged;
        saveMenusToStorage();
      }
    }

    renderAll();
    if (document.getElementById('saved-menus-modal')?.classList.contains('is-open')) {
      renderSavedMenusList();
    }
    if (isManual) {
      showToast('✓ Menú activo y menús guardados sincronizados con el servidor multidispositivo.');
    }
  } else {
    renderAll();
    if (isManual) {
      showToast('Modo local activo: tus cambios están guardados en este dispositivo.');
    }
  }
  updateSyncStatusButton();
}

async function syncInitialData() {
  await syncWithServerDevices(false);
}

function renderAll() {
  updateControlsUI();
  renderPlannerView();
  renderCatalogView();
  renderShoppingListView();
  renderBatchCookingView();
  renderHiddenPrintContainers();
}

function updateControlsUI() {
  const dinersValEl = document.getElementById('diners-count-display');
  if (dinersValEl) {
    dinersValEl.textContent = `${state.diners}`;
  }
  const decBtn = document.getElementById('diners-dec-btn');
  const incBtn = document.getElementById('diners-inc-btn');
  if (decBtn) decBtn.disabled = state.diners <= 1;
  if (incBtn) incBtn.disabled = state.diners >= 12;

  document.querySelectorAll('[data-season-btn]').forEach(btn => {
    const s = btn.getAttribute('data-season-btn');
    btn.classList.toggle('is-active', s === state.season);
    btn.setAttribute('aria-pressed', s === state.season ? 'true' : 'false');
  });
}

/**
 * Renderiza la vista principal del Planificador Semanal (7 días, 14 tomas) + auditoría nutricional.
 */
function renderPlannerView() {
  const evaluation = evaluateWeeklyPlan(state.planMap, state.preferences, state.preferences, {
    ingredientOverrides: state.ingredientOverrides,
    batchLeftoverLinks: state.batchLeftoverLinks
  });
  const { days, compliance } = evaluation;
  const adherence = calculateWeeklyAdherence(evaluation, state.completedSlots, state.clinicalProfile);
  const prefs = state.preferences;
  const meatDaysList = Array.isArray(prefs.meat_days) ? prefs.meat_days : ['lunes', 'miercoles', 'sabado'];

  // Actualizar barra de resumen de preferencias
  const prefSummaryEl = document.getElementById('active-preferences-summary');
  if (prefSummaryEl) {
    const arrozTxt = prefs.arroz_cubana_day === 'ninguno'
      ? 'Libre'
      : DAY_LABELS[prefs.arroz_cubana_day] || 'Viernes';
    const legTxt = prefs.legume_days.length
      ? prefs.legume_days.map(d => DAY_LABELS[d]).join(', ')
      : 'Ninguno';
    const meatTxt = meatDaysList.length
      ? meatDaysList.map(d => DAY_LABELS[d]).join(', ')
      : 'Libre';
    const fishTxt = prefs.fish_nights.length
      ? prefs.fish_nights.map(d => DAY_LABELS[d]).join(', ')
      : 'Ninguno';
    const quickActive = [
      prefs.filter_fast_15 ? '⚡ ≤15 min' : '',
      prefs.filter_no_oven ? '❄️ Sin horno' : '',
      prefs.filter_work_tupper ? '🥡 Táper' : ''
    ].filter(Boolean);
    const quickNote = quickActive.length ? ` · Filtros: ${quickActive.join(', ')}` : '';
    const wantedNote = prefs.wanted_keywords.trim()
      ? ` · Priorizando: ${escapeHtml(prefs.wanted_keywords.trim())}`
      : '';
    const excludedNote = prefs.excluded_keywords.trim()
      ? ` · Evitando: ${escapeHtml(prefs.excluded_keywords.trim())}`
      : '';

    const robotModeLabelMap = {
      mixed: '🥘 Mixto (Tradicional + Monsieur Cuisine)',
      robot_only: '🤖 Solo Monsieur Cuisine',
      no_robot: '🍳 Sin robot (Tradicional)'
    };
    const robotModeTxt = robotModeLabelMap[prefs.robot_mode || 'mixed'] || robotModeLabelMap.mixed;

    prefSummaryEl.innerHTML = `
      <strong>Distribución personalizada:</strong>
      ${robotModeTxt} (${compliance.robot_recipes_count}/14 robot) ·
      Legumbres (${legTxt}) ·
      Carne magra/Aves (${meatTxt}) ·
      Pescado (${fishTxt}) ·
      Arroz cubana (${arrozTxt})${quickNote}${wantedNote}${excludedNote}
    `;
  }

  // Renderizar el selector rápido previo a generar semana (Legumbres, Carne y Pescado + Filtros rápidos)
  const pregenPanelEl = document.getElementById('planner-pregen-panel');
  if (pregenPanelEl) {
    const SHORT_DAY = {
      lunes: 'Lun',
      martes: 'Mar',
      miercoles: 'Mié',
      jueves: 'Jue',
      viernes: 'Vie',
      sabado: 'Sáb',
      domingo: 'Dom'
    };

    pregenPanelEl.innerHTML = `
      <div class="pregen-top-row">
        <div>
          <span class="pregen-title">🎯 Elige qué días quieres Legumbres, Carne magra y Pescado antes de generar tu semana:</span>
          <span class="slot-meta-line" style="margin-left: 0.4rem;">(El motor evita repetir la misma proteína en cena y comida del día siguiente)</span>
        </div>
        <button type="button" class="btn-primary" id="pregen-apply-generate-btn" style="padding: 0.42rem 0.85rem; font-size: 0.8rem;">
          ✨ Generar Semana Equilibrada Ahora
        </button>
      </div>

      <div class="pregen-groups-grid">
        <div class="pregen-group-box">
          <div class="pregen-group-label">
            <span>🫘 Días de Legumbres (Comida)</span>
            <span class="slot-meta-line tabular-nums">${prefs.legume_days.length} días</span>
          </div>
          <div class="pregen-mini-days">
            ${DAYS_ORDER.map(d => {
              const isSel = prefs.legume_days.includes(d);
              return `<button type="button" class="pregen-day-btn ${isSel ? 'is-selected' : ''}" data-quick-day-legume="${d}" aria-pressed="${isSel}">${SHORT_DAY[d]}</button>`;
            }).join('')}
          </div>
        </div>

        <div class="pregen-group-box">
          <div class="pregen-group-label">
            <span>🍗 Días de Carne Magra / Aves</span>
            <span class="slot-meta-line tabular-nums">${meatDaysList.length} días</span>
          </div>
          <div class="pregen-mini-days">
            ${DAYS_ORDER.map(d => {
              const isSel = meatDaysList.includes(d);
              return `<button type="button" class="pregen-day-btn ${isSel ? 'is-selected' : ''}" data-quick-day-meat="${d}" aria-pressed="${isSel}">${SHORT_DAY[d]}</button>`;
            }).join('')}
          </div>
        </div>

        <div class="pregen-group-box">
          <div class="pregen-group-label">
            <span>🐟 Días de Pescado (Cena)</span>
            <span class="slot-meta-line tabular-nums">${prefs.fish_nights.length} noches</span>
          </div>
          <div class="pregen-mini-days">
            ${DAYS_ORDER.map(d => {
              const isSel = prefs.fish_nights.includes(d);
              return `<button type="button" class="pregen-day-btn ${isSel ? 'is-selected' : ''}" data-quick-day-fish="${d}" aria-pressed="${isSel}">${SHORT_DAY[d]}</button>`;
            }).join('')}
          </div>
        </div>
      </div>

      <div class="pregen-robot-row">
        <div class="sort-options-group" aria-label="Modo de robot Monsieur Cuisine para la semana">
          <span class="slot-meta-line"><strong>🤖 Modo de cocina (Monsieur Cuisine):</strong></span>
          <div class="robot-mode-segmented">
            <button type="button" class="sort-chip robot-mode-chip ${(prefs.robot_mode || 'mixed') === 'mixed' ? 'is-active' : ''}" data-planner-robot-mode="mixed" aria-pressed="${(prefs.robot_mode || 'mixed') === 'mixed'}">
              🥘 Mixto (Tradicional + Robot)
            </button>
            <button type="button" class="sort-chip robot-mode-chip ${prefs.robot_mode === 'robot_only' ? 'is-active' : ''}" data-planner-robot-mode="robot_only" aria-pressed="${prefs.robot_mode === 'robot_only'}">
              🤖 Solo Monsieur Cuisine
            </button>
            <button type="button" class="sort-chip robot-mode-chip ${prefs.robot_mode === 'no_robot' ? 'is-active' : ''}" data-planner-robot-mode="no_robot" aria-pressed="${prefs.robot_mode === 'no_robot'}">
              🍳 Sin robot (Tradicional)
            </button>
          </div>
        </div>
        <span class="slot-meta-line tabular-nums">En esta semana: <strong>${compliance.robot_recipes_count}/14</strong> con Monsieur Cuisine</span>
      </div>

      <div class="pregen-quick-filters-row">
        <div class="sort-options-group">
          <span class="slot-meta-line"><strong>Filtros rápidos para la semana y el recetario:</strong></span>
          <button type="button" class="sort-chip quick-filter-chip ${prefs.filter_fast_15 ? 'is-active' : ''}" data-quick-filter="fast_15" aria-pressed="${Boolean(prefs.filter_fast_15)}">
            ⚡ ≤ 15 min
          </button>
          <button type="button" class="sort-chip quick-filter-chip ${prefs.filter_no_oven ? 'is-active' : ''}" data-quick-filter="no_oven" aria-pressed="${Boolean(prefs.filter_no_oven)}">
            ❄️ Sin encender horno
          </button>
          <button type="button" class="sort-chip quick-filter-chip ${prefs.filter_work_tupper ? 'is-active' : ''}" data-quick-filter="work_tupper" aria-pressed="${Boolean(prefs.filter_work_tupper)}">
            🥡 Táper para llevar al trabajo
          </button>
        </div>
        <span class="slot-meta-line">0% Conejo · 0% Marisco · 0% Bacalao · 0% Rape</span>
      </div>
    `;
  }

  // Actualizar métricas de cumplimiento clínico
  const avgKcalEl = document.getElementById('metric-avg-kcal');
  const legumeEl = document.getElementById('metric-legumes');
  const legumeSubEl = document.getElementById('metric-legumes-sub');
  const meatEl = document.getElementById('metric-meat');
  const meatSubEl = document.getElementById('metric-meat-sub');
  const fishEl = document.getElementById('metric-fish');
  const fishSubEl = document.getElementById('metric-fish-sub');
  const exclusionsEl = document.getElementById('metric-exclusions');
  const exclusionsSubEl = document.getElementById('metric-exclusions-sub');
  const adherenceEl = document.getElementById('metric-adherence');
  const adherenceSubEl = document.getElementById('metric-adherence-sub');

  if (avgKcalEl) avgKcalEl.textContent = `${compliance.avg_daily_kcal} kcal / día`;
  if (legumeEl) legumeEl.textContent = `${compliance.legume_lunches} de ${prefs.legume_days.length} comidas`;
  if (legumeSubEl) {
    legumeSubEl.textContent = prefs.legume_days.length
      ? prefs.legume_days.map(d => DAY_LABELS[d]).join(', ')
      : 'Sin días de legumbre fijados';
  }
  if (meatEl) {
    meatEl.textContent = `${compliance.meat_meals ?? meatDaysList.length} tomas magras`;
  }
  if (meatSubEl) {
    meatSubEl.textContent = meatDaysList.length
      ? meatDaysList.map(d => DAY_LABELS[d]).join(', ')
      : 'Pollo, pavo y lomo magro';
  }
  if (fishEl) fishEl.textContent = `${compliance.fish_dinners} de ${prefs.fish_nights.length} cenas`;
  if (fishSubEl) {
    fishSubEl.textContent = prefs.fish_nights.length
      ? prefs.fish_nights.map(d => DAY_LABELS[d]).join(', ')
      : 'Pescados permitidos';
  }
  if (exclusionsEl) {
    exclusionsEl.textContent = compliance.consecutive_protein_ok
      ? `0% Conejo · 0 Colisiones`
      : `0% Conejo · ${compliance.unique_recipes_count}/14 únicas`;
  }
  if (exclusionsSubEl) {
    exclusionsSubEl.textContent = compliance.consecutive_protein_ok
      ? 'Rotación cena→comida verificada ✓'
      : 'Sin repetir proteína consecutiva';
  }
  if (adherenceEl) {
    adherenceEl.textContent = `${adherence.completed_count}/14 cumplidos (${adherence.adherence_pct}%)`;
  }
  if (adherenceSubEl) {
    adherenceSubEl.textContent = adherence.completed_count > 0
      ? `Descontados ${adherence.completed_count} platos de la Compra`
      : 'Al cumplir se descuenta de Compra';
  }

  // Renderizar pestañas de día para móvil
  const mobileStrip = document.getElementById('mobile-day-tabs');
  if (mobileStrip) {
    mobileStrip.innerHTML = DAYS_ORDER.map(day => `
      <button
        type="button"
        class="mobile-day-tab ${state.selectedMobileDay === day ? 'is-active' : ''}"
        data-mobile-day="${day}"
      >
        ${DAY_LABELS[day]}
      </button>
    `).join('');
  }

  // Renderizar cuadrícula de 7 columnas (Lunes a Domingo)
  const gridEl = document.getElementById('weekly-planner-grid');
  if (!gridEl) return;

  gridEl.innerHTML = DAYS_ORDER.map(day => {
    const dayData = days[day];
    const hiddenMobileClass = state.selectedMobileDay !== day ? 'is-hidden-mobile' : '';

    return `
      <article class="day-column ${hiddenMobileClass}" data-day-col="${day}">
        <header class="day-header">
          <h2 class="day-name">${DAY_LABELS[day]}</h2>
          <span class="day-kcal tabular-nums" title="Incluye desayuno y tentempié hipocalórico pautado (+690 kcal)">${dayData.daily_kcal} kcal</span>
        </header>
        ${renderMealSlotHTML(day, 'comida', dayData.comida)}
        ${renderMealSlotHTML(day, 'cena', dayData.cena)}
      </article>
    `;
  }).join('');

  renderHiddenPrintContainers();
}

function renderMealSlotHTML(day, mealType, recipe) {
  const arrozDay = state.preferences.arroz_cubana_day;
  const isFixedCubanaSlot = arrozDay !== 'ninguno' && day === arrozDay && mealType === 'comida';
  const slotKey = `${day}_${mealType}`;
  const isUserLocked = Boolean(state.lockedSlots[slotKey]);
  const isCompleted = Boolean(state.completedSlots[slotKey]);
  const leftoverFrom = state.batchLeftoverLinks[slotKey] || null;
  const isDoubleCookSource = Object.values(state.batchLeftoverLinks).includes(slotKey);
  const hasIngredientSwaps = Boolean(recipe.active_swaps && recipe.active_swaps.length > 0);
  const mealLabel = mealType === 'comida' ? 'Comida' : 'Cena';
  const isFav = isFavoriteRecipe(recipe.id);

  const shortCategoryMap = {
    arroz_fijo: 'Arroz Cubana',
    legumbre: 'Legumbres',
    pescado: 'Pescado',
    ave_carne_magra: 'Ave / Magro',
    verdura_huevo: 'Huerta / Huevo'
  };

  let ruleNotice = '';
  if (leftoverFrom) {
    const [srcDay] = leftoverFrom.split('_');
    ruleNotice = `<span class="slot-rule-tag is-leftover" title="Sobras del ${DAY_LABELS[srcDay] || srcDay}: solo recalentar">♻️ Sobras ${DAY_LABELS[srcDay] || srcDay}</span>`;
  } else if (isDoubleCookSource) {
    ruleNotice = `<span class="slot-rule-tag is-batch-double" title="Cocinar doble ración para aprovechar en otro día">🍲 Cocinar ×2</span>`;
  } else if (isFixedCubanaSlot) {
    ruleNotice = `<span class="slot-rule-tag is-fixed-friday">Fijo ${DAY_LABELS[day]}</span>`;
  } else if (isUserLocked) {
    ruleNotice = `<span class="slot-rule-tag is-fixed-friday">🔒 Fijado</span>`;
  } else if (mealType === 'comida' && recipe.category === 'legumbre') {
    ruleNotice = `<span class="slot-rule-tag">Legumbre</span>`;
  } else if (mealType === 'cena' && recipe.category === 'pescado') {
    ruleNotice = `<span class="slot-rule-tag">Pescado</span>`;
  } else {
    ruleNotice = `<span class="slot-meta-line">${shortCategoryMap[recipe.category] || 'Mediterráneo'}</span>`;
  }

  return `
    <div class="meal-slot ${isCompleted ? 'is-completed' : ''} ${leftoverFrom ? 'is-leftover-slot' : ''}" data-slot="${day}-${mealType}">
      <div>
        <div class="slot-kicker">
          <span class="slot-type-label">${mealLabel}</span>
          ${ruleNotice}
        </div>
        <div class="slot-thumb-wrap">
          ${!isFixedCubanaSlot ? `
            <button
              type="button"
              class="fav-star-btn fav-star-overlay ${isUserLocked ? 'is-fav' : ''}"
              style="left: 6px; right: auto; font-size: 0.78rem;"
              data-toggle-lock="${day}:${mealType}"
              aria-label="${isUserLocked ? 'Desbloquear plato de' : 'Fijar con candado plato de'} ${DAY_LABELS[day]} ${mealType}"
              title="${isUserLocked ? 'Plato fijado (no cambiará al generar nueva semana). Clic para desbloquear' : 'Fijar este plato para que no cambie al generar nueva semana'}"
            >
              ${isUserLocked ? '🔒' : '🔓'}
            </button>
          ` : ''}
          <button
            type="button"
            class="fav-star-btn fav-star-overlay ${isFav ? 'is-fav' : ''}"
            data-toggle-favorite="${recipe.id}"
            aria-label="${isFav ? 'Quitar de favoritos' : 'Añadir a favoritos'} ${escapeHtml(recipe.name)}"
            title="${isFav ? 'Quitar de favoritos' : 'Guardar en favoritos'}"
          >
            ${isFav ? '★' : '☆'}
          </button>
          <button
            type="button"
            class="slot-thumb-btn"
            data-open-recipe="${recipe.id}"
            aria-label="Ver ficha completa de ${escapeHtml(recipe.name)}"
            style="height: 100%;"
          >
            <img
              src="${resolveImagePath(recipe.image_url)}"
              alt="${escapeHtml(recipe.name)}"
              loading="lazy"
              referrerpolicy="no-referrer"
            />
          </button>
          ${recipe.is_robot === 1 ? `<span class="robot-badge robot-badge-overlay" title="Receta paso a paso para Monsieur Cuisine">🤖 Monsieur Cuisine</span>` : ''}
        </div>
        <button
          type="button"
          class="slot-thumb-btn"
          data-open-recipe="${recipe.id}"
        >
          <h3 class="slot-recipe-title">${escapeHtml(recipe.name)}</h3>
        </button>
        <p class="slot-meta-line tabular-nums">
          ${recipe.kcal} kcal · ${leftoverFrom ? '3m (recalentar)' : `${recipe.prep_minutes}m`} · ★${recipe.rating || '4.8'}${hasIngredientSwaps ? ' · 🔄' : ''}
        </p>
      </div>

      <div class="slot-actions slot-actions-extended">
        <button
          type="button"
          class="slot-btn ${isCompleted ? 'is-done' : ''}"
          data-toggle-completed="${day}:${mealType}"
          title="${isCompleted ? 'Desmarcar plato cumplido' : 'Marcar como plato cumplido hoy'}"
          aria-pressed="${isCompleted}"
        >
          ${isCompleted ? '✓ Hecho' : '○ Cumplir'}
        </button>
        ${leftoverFrom ? `
          <button
            type="button"
            class="slot-btn"
            data-clear-leftover="${day}:${mealType}"
            title="Volver a asignar una receta distinta en este hueco"
          >
            ♻️ Quitar sobras
          </button>
        ` : `
          <button
            type="button"
            class="slot-btn"
            data-quick-swap="${day}:${mealType}"
            aria-label="Cambiar plato de ${DAY_LABELS[day]} ${mealType}"
          >
            Cambiar
          </button>
          <button
            type="button"
            class="slot-btn"
            data-open-alternatives="${day}:${mealType}"
            aria-label="Ver todas las opciones para ${DAY_LABELS[day]} ${mealType}"
          >
            Opciones
          </button>
          ${!isFixedCubanaSlot ? `
            <button
              type="button"
              class="slot-btn ${isDoubleCookSource ? 'is-batch-active' : ''}"
              data-open-double-batch="${day}:${mealType}"
              title="Cocinar doble ración aquí y aprovechar las sobras otro día de la semana"
            >
              🍲 ×2
            </button>
          ` : ''}
        `}
      </div>
    </div>
  `;
}

/**
 * Cambio rápido aleatorio compatible ("Swap Engine") garantizando 0 repeticiones en la semana.
 */
async function handleQuickSwap(day, mealType) {
  const arrozDay = state.preferences.arroz_cubana_day;
  if (arrozDay !== 'ninguno' && day === arrozDay && mealType === 'comida') {
    showToast(`El ${DAY_LABELS[day]} a mediodía tiene fijado el Arroz a la cubana. Puedes cambiar el día en "Configurar Días y Gustos".`);
    return;
  }
  if (state.lockedSlots[`${day}_${mealType}`]) {
    showToast(`🔒 Este plato está fijado con candado. Pulsa primero 🔓 sobre la foto si deseas cambiarlo.`);
    return;
  }

  const compat = getCompatibleAlternatives(
    day,
    mealType,
    state.planMap,
    state.season,
    state.preferences,
    state.favorites,
    state.alternativesSortBy
  );
  const pool = compat.alternatives.filter(r => r.id !== compat.current_recipe_id);
  if (pool.length === 0) return;

  const preferredPool = pool.filter(r => r.matches_season === 1 || r.matches_wanted === 1);
  const targetPool = preferredPool.length > 0 ? preferredPool : pool;
  const chosen = targetPool[Math.floor(Math.random() * Math.min(12, targetPool.length))];

  clearLeftoverLinksForSlot(day, mealType);
  state.planMap[day][mealType] = chosen.id;
  savePlanToStorage();

  await apiFetch('api/swap_recipe.php', {
    method: 'POST',
    body: JSON.stringify({
      action: 'apply_swap',
      day,
      meal: mealType,
      recipe_id: chosen.id,
      season: state.season
    })
  });

  renderPlannerView();
  renderShoppingListView();
  renderBatchCookingView();
  showToast(`${DAY_LABELS[day]} (${mealType}): cambiado a "${chosen.name}"`);
}

/**
 * Abre el modal con TODAS las alternativas compatibles que NO estén repetidas en la semana.
 */
function openAlternativesModal(day, mealType) {
  state.activeAlternativeSlot = { day, mealType };
  state.alternativesSearchQuery = '';
  state.alternativesRobotMode = state.preferences.robot_mode || 'mixed';
  const searchInput = document.getElementById('alternatives-search-input');
  if (searchInput) searchInput.value = '';

  const modal = document.getElementById('alternatives-modal');
  if (!modal) return;

  renderAlternativesModalContent();
  modal.classList.add('is-open');
}

function renderAlternativesModalContent() {
  if (!state.activeAlternativeSlot) return;
  const { day, mealType } = state.activeAlternativeSlot;
  const activeAltRobotMode = state.alternativesRobotMode || state.preferences.robot_mode || 'mixed';

  const compat = getCompatibleAlternatives(
    day,
    mealType,
    state.planMap,
    state.season,
    state.preferences,
    state.favorites,
    state.alternativesSortBy,
    new Set(state.favorites),
    { robot_mode: activeAltRobotMode }
  );

  const titleEl = document.getElementById('alternatives-modal-title');
  const subEl = document.getElementById('alternatives-modal-subtitle');
  const bodyEl = document.getElementById('alternatives-modal-list');
  if (!bodyEl) return;

  // Actualizar chips de ordenación, modo robot y filtros rápidos activos
  document.querySelectorAll('[data-alt-sort]').forEach(btn => {
    btn.classList.toggle('is-active', btn.getAttribute('data-alt-sort') === state.alternativesSortBy);
  });
  document.querySelectorAll('[data-alt-robot-mode]').forEach(btn => {
    const isAct = btn.getAttribute('data-alt-robot-mode') === activeAltRobotMode;
    btn.classList.toggle('is-active', isAct);
    btn.setAttribute('aria-pressed', String(isAct));
  });
  syncQuickFilterButtonsUI();

  const q = state.alternativesSearchQuery.trim();
  const baseAlts = compat.alternatives.filter(r => matchesQuickFilters(r, state.preferences));
  const filteredAlts = q
    ? searchRecipesByName(q, {
        recipes: baseAlts,
        ingredients: INGREDIENTS_DB,
        robotMode: activeAltRobotMode,
        fast15Only: state.preferences.filter_fast_15,
        noOvenOnly: state.preferences.filter_no_oven,
        workTupperOnly: state.preferences.filter_work_tupper
      })
    : (baseAlts.length > 0 ? baseAlts : compat.alternatives);

  const catExplain =
    compat.required_category === 'arroz_fijo'
      ? `Este hueco corresponde al día elegido para el Arroz a la cubana (${DAY_LABELS[day]}). Puedes elegir entre la versión tradicional y la versión Monsieur Cuisine o cambiar el día en Configurar Días.`
      : compat.required_category === 'legumbre'
        ? `Mostrando los ${filteredAlts.length} platos de Legumbres disponibles que NO están repetidos ni chocan con la toma contigua.`
        : compat.required_category === 'pescado'
          ? `Mostrando los ${filteredAlts.length} Pescados permitidos (0% marisco, bacalao ni rape) sin colisión de proteína consecutiva.`
          : compat.required_category === 'ave_carne_magra'
            ? `Día seleccionado para Carne Magra / Aves (pollo, pavo o lomo magro; 0% conejo) evitando repetir la proteína de la toma anterior o siguiente.`
            : `Mostrando los ${filteredAlts.length} platos compatibles que NO están repetidos en tu semana ni repiten proteína consecutiva.`;

  if (titleEl) {
    titleEl.textContent = `Opciones para el ${DAY_LABELS[day]} (${mealType === 'comida' ? 'Comida' : 'Cena'}) — ${filteredAlts.length} platos disponibles`;
  }
  if (subEl) {
    subEl.textContent = catExplain;
  }

  if (filteredAlts.length === 0) {
    bodyEl.innerHTML = `
      <div class="aisle-block" style="padding: 1.5rem; text-align: center;">
        <p class="slot-meta-line">No hay platos que coincidan con el filtro seleccionado${q ? ` ("${escapeHtml(q)}")` : ''}.</p>
      </div>
    `;
    return;
  }

  bodyEl.innerHTML = `
    <div class="catalog-grid">
      ${filteredAlts.map(r => {
        const isCurrent = r.id === compat.current_recipe_id;
        const isFav = isFavoriteRecipe(r.id);
        const seasonTag = r.matches_season ? `Ideal en ${capitalize(state.season)}` : 'Todo el año';
        const quickTags = [
          r.is_fast_15 ? '⚡ ≤15m' : '',
          r.is_no_oven ? '❄️ Sin horno' : '',
          r.is_work_tupper ? '🥡 Táper' : ''
        ].filter(Boolean).join(' · ');
        return `
          <article class="recipe-card">
            <div class="recipe-card-media" style="position: relative;">
              <button
                type="button"
                class="fav-star-btn"
                style="position: absolute; top: 8px; right: 8px; z-index: 3;"
                data-toggle-favorite="${r.id}"
                aria-label="Favorito ${escapeHtml(r.name)}"
              >
                ${isFav ? '★' : '☆'}
              </button>
              <img src="${resolveImagePath(r.image_url)}" alt="${escapeHtml(r.name)}" loading="lazy" referrerpolicy="no-referrer" />
              ${r.is_robot === 1 ? `<span class="robot-badge robot-badge-overlay">🤖 Monsieur Cuisine</span>` : ''}
            </div>
            <div class="recipe-card-body">
              <p class="recipe-card-kicker tabular-nums">
                ★ ${r.rating || 4.8} · ${r.difficulty || 'Fácil'} · ${r.prep_minutes} min · ${r.kcal} kcal
              </p>
              <h3 class="recipe-card-title">${escapeHtml(r.name)}</h3>
              <p class="slot-meta-line">${CATEGORY_LABELS[r.category]} · ${seasonTag}${quickTags ? ` · ${quickTags}` : ''}</p>
              <p class="recipe-card-tip">${escapeHtml(r.chef_tip)}</p>
            </div>
            <div class="recipe-card-footer">
              <button type="button" class="btn-ghost" data-open-recipe="${r.id}">
                Ver receta
              </button>
              <button
                type="button"
                class="btn-primary"
                data-select-alternative="${day}:${mealType}:${r.id}"
                ${isCurrent ? 'disabled' : ''}
              >
                ${isCurrent ? 'Plato actual' : 'Elegir este plato'}
              </button>
            </div>
          </article>
        `;
      }).join('')}
    </div>
  `;
}

async function applyAlternativeSelection(day, mealType, recipeId) {
  const numericId = Number(recipeId);
  // Si el usuario reemplaza el plato del día que tenía asignado el Arroz a la cubana por otro plato distinto de 1 o 201, actualizamos la preferencia automáticamente
  if (
    state.preferences.arroz_cubana_day === day &&
    mealType === 'comida' &&
    numericId !== 1 &&
    numericId !== 201
  ) {
    state.preferences.arroz_cubana_day = 'ninguno';
    savePreferencesToStorage();
  }
  clearLeftoverLinksForSlot(day, mealType);
  state.planMap[day][mealType] = numericId;
  savePlanToStorage();

  await apiFetch('api/swap_recipe.php', {
    method: 'POST',
    body: JSON.stringify({
      action: 'apply_swap',
      day,
      meal: mealType,
      recipe_id: numericId,
      season: state.season
    })
  });

  closeAllModals();
  renderPlannerView();
  renderShoppingListView();
  renderBatchCookingView();

  const chosen = RECIPES_DB.find(r => r.id === numericId);
  if (chosen) {
    showToast(`Seleccionado "${chosen.name}" para el ${DAY_LABELS[day]}.`);
  }
}

/**
 * Abre el Configurador de Días (Arroz a la cubana, Legumbres, Pescado) y Gustos (Quiero / No quiero).
 */
function openPreferencesModal() {
  state.draftPrefs = structuredClone(state.preferences);
  const modal = document.getElementById('preferences-modal');
  if (!modal) return;
  renderPreferencesModalBody();
  modal.classList.add('is-open');
}

function renderPreferencesModalBody() {
  const bodyEl = document.getElementById('preferences-modal-body');
  if (!bodyEl || !state.draftPrefs) return;

  const draft = state.draftPrefs;
  if (!Array.isArray(draft.meat_days)) {
    draft.meat_days = ['lunes', 'miercoles', 'sabado'];
  }
  const arrozOptions = [...DAYS_ORDER, 'ninguno'];
  const draftRobotMode = draft.robot_mode || 'mixed';

  bodyEl.innerHTML = `
    <div class="pref-section">
      <h3 class="pref-section-title">0. Modo de Robot de Cocina (Monsieur Cuisine)</h3>
      <p class="pref-section-desc">
        Elige si quieres generar tu semana combinando recetas tradicionales y de Monsieur Cuisine, solo con Monsieur Cuisine (200 recetas españolas verificadas) o sin robot.
      </p>
      <div class="day-chips-row">
        <button type="button" class="day-chip-btn ${draftRobotMode === 'mixed' ? 'is-selected' : ''}" data-pref-robot-mode="mixed">
          🥘 Mixto (Tradicional + Monsieur Cuisine) ${draftRobotMode === 'mixed' ? '✓' : ''}
        </button>
        <button type="button" class="day-chip-btn ${draftRobotMode === 'robot_only' ? 'is-selected' : ''}" data-pref-robot-mode="robot_only">
          🤖 Solo Monsieur Cuisine ${draftRobotMode === 'robot_only' ? '✓' : ''}
        </button>
        <button type="button" class="day-chip-btn ${draftRobotMode === 'no_robot' ? 'is-selected' : ''}" data-pref-robot-mode="no_robot">
          🍳 Sin robot (Tradicional) ${draftRobotMode === 'no_robot' ? '✓' : ''}
        </button>
      </div>
    </div>

    <div class="pref-section">
      <h3 class="pref-section-title">1. Días de Legumbres para Comer (Mediodía) — Seleccionados: ${draft.legume_days.length}</h3>
      <p class="pref-section-desc">
        Elige qué días quieres comer platos de cuchara o ensaladas de legumbres españolas (recomendado: 2 o 3 días por semana).
      </p>
      <div class="day-chips-row">
        ${DAYS_ORDER.map(d => {
          const isSel = draft.legume_days.includes(d);
          return `
            <button
              type="button"
              class="day-chip-btn ${isSel ? 'is-selected' : ''}"
              data-pref-legume-day="${d}"
            >
              ${DAY_LABELS[d]} ${isSel ? '✓' : ''}
            </button>
          `;
        }).join('')}
      </div>
    </div>

    <div class="pref-section">
      <h3 class="pref-section-title">2. Días de Carne Magra / Aves (Pollo, Pavo y Lomo Magro · 0% Conejo) — Seleccionados: ${draft.meat_days.length}</h3>
      <p class="pref-section-desc">
        Elige qué días quieres priorizar carnes blancas o magras españolas. El planificador comprobará automáticamente que nunca cenes una proteína (ej. pechuga de pollo) y la comas al día siguiente.
      </p>
      <div class="day-chips-row">
        ${DAYS_ORDER.map(d => {
          const isSel = draft.meat_days.includes(d);
          return `
            <button
              type="button"
              class="day-chip-btn ${isSel ? 'is-selected' : ''}"
              data-pref-meat-day="${d}"
            >
              ${DAY_LABELS[d]} ${isSel ? '✓' : ''}
            </button>
          `;
        }).join('')}
      </div>
    </div>

    <div class="pref-section">
      <h3 class="pref-section-title">3. Días / Noches de Pescado Permitido — Seleccionados: ${draft.fish_nights.length}</h3>
      <p class="pref-section-desc">
        Elige qué días quieres cenar pescado blanco o azul de temporada española (0% marisco, 0% bacalao, 0% rape).
      </p>
      <div class="day-chips-row">
        ${DAYS_ORDER.map(d => {
          const isSel = draft.fish_nights.includes(d);
          return `
            <button
              type="button"
              class="day-chip-btn ${isSel ? 'is-selected' : ''}"
              data-pref-fish-night="${d}"
            >
              ${DAY_LABELS[d]} ${isSel ? '✓' : ''}
            </button>
          `;
        }).join('')}
      </div>
    </div>

    <div class="pref-section">
      <h3 class="pref-section-title">4. Día para el "Arroz blanco a la cubana (versión ligera)" (Mediodía)</h3>
      <p class="pref-section-desc">
        Por tradición se coloca el Viernes al mediodía, pero puedes moverlo al día de la semana que prefieras o dejarlo libre.
      </p>
      <div class="day-chips-row">
        ${arrozOptions.map(d => {
          const isSel = draft.arroz_cubana_day === d;
          const label = d === 'ninguno' ? 'Ningún día fijo' : DAY_LABELS[d];
          return `
            <button
              type="button"
              class="day-chip-btn ${isSel ? 'is-selected-terracotta' : ''}"
              data-pref-arroz-day="${d}"
            >
              ${label}
            </button>
          `;
        }).join('')}
      </div>
    </div>

    <div class="pref-section">
      <h3 class="pref-section-title">5. Filtros Rápidos por Tiempo Máximo y Utensilios</h3>
      <p class="pref-section-desc">
        Activa cualquiera de estos filtros para que al generar la semana (y en el Recetario) se prioricen recetas rápidas, sin horno o ideales para llevar en táper al trabajo.
      </p>
      <div class="day-chips-row">
        <button
          type="button"
          class="day-chip-btn ${draft.filter_fast_15 ? 'is-selected' : ''}"
          data-pref-toggle-quick="filter_fast_15"
        >
          ⚡ ≤ 15 min ${draft.filter_fast_15 ? '✓' : ''}
        </button>
        <button
          type="button"
          class="day-chip-btn ${draft.filter_no_oven ? 'is-selected' : ''}"
          data-pref-toggle-quick="filter_no_oven"
        >
          ❄️ Sin encender horno ${draft.filter_no_oven ? '✓' : ''}
        </button>
        <button
          type="button"
          class="day-chip-btn ${draft.filter_work_tupper ? 'is-selected' : ''}"
          data-pref-toggle-quick="filter_work_tupper"
        >
          🥡 Táper para llevar al trabajo ${draft.filter_work_tupper ? '✓' : ''}
        </button>
      </div>
    </div>

    <div class="pref-input-grid">
      <div class="pref-section">
        <label for="pref-wanted-input" class="pref-section-title">6. Ingredientes o platos que SÍ quieres priorizar</label>
        <p class="pref-section-desc">Separa por comas ingredientes o platos que te apetezcan (ej. gazpacho, salmón, garbanzos, tortilla).</p>
        <textarea
          id="pref-wanted-input"
          class="pref-textarea"
          placeholder="Ej. salmorejo, lubina, lentejas, calabacín..."
        >${escapeHtml(draft.wanted_keywords)}</textarea>
      </div>

      <div class="pref-section">
        <label for="pref-excluded-input" class="pref-section-title">7. Ingredientes que NO quieres ver esta semana</label>
        <p class="pref-section-desc">El conejo, marisco, bacalao y rape ya están 100% excluidos del catálogo. Añade aquí cualquier otro ingrediente que prefieras evitar.</p>
        <textarea
          id="pref-excluded-input"
          class="pref-textarea"
          placeholder="Ej. alcachofa, sardinas, berenjena..."
        >${escapeHtml(draft.excluded_keywords)}</textarea>
      </div>
    </div>

    <div style="display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 0.75rem; padding-top: 0.5rem;">
      <button type="button" class="btn-ghost" id="reset-default-prefs-btn">
        Restaurar distribución clásica (Mar/Jue Legumbres y Pescado · Lun/Mié/Sáb Carne magra)
      </button>
      <div style="display: flex; flex-wrap: wrap; gap: 0.65rem;">
        <button type="button" class="btn-secondary" id="save-prefs-only-btn">
          Guardar Preferencias
        </button>
        <button type="button" class="btn-primary" id="save-prefs-and-regenerate-btn">
          Aplicar y Generar Semana Equilibrada
        </button>
      </div>
    </div>
  `;
}

function captureDraftPrefInputs() {
  if (!state.draftPrefs) return;
  const wantedEl = document.getElementById('pref-wanted-input');
  const excludedEl = document.getElementById('pref-excluded-input');
  if (wantedEl) state.draftPrefs.wanted_keywords = wantedEl.value.trim();
  if (excludedEl) state.draftPrefs.excluded_keywords = excludedEl.value.trim();
}

async function applyPreferences(shouldRegenerateWeek) {
  captureDraftPrefInputs();
  if (!state.draftPrefs) return;

  // Si el día elegido para el Arroz a la cubana coincide con un día de legumbres a mediodía, quitamos ese día de legumbres para no colisionar
  if (state.draftPrefs.arroz_cubana_day !== 'ninguno') {
    state.draftPrefs.legume_days = state.draftPrefs.legume_days.filter(
      d => d !== state.draftPrefs.arroz_cubana_day
    );
  }

  state.preferences = structuredClone(state.draftPrefs);
  savePreferencesToStorage();

  if (shouldRegenerateWeek) {
    // Limpiar candados que no cumplan el modo robot seleccionado
    const byId = new Map(RECIPES_DB.map(r => [r.id, r]));
    for (const [k, rid] of Object.entries(state.lockedSlots)) {
      if (!matchesRobotMode(byId.get(Number(rid)), state.preferences.robot_mode)) {
        delete state.lockedSlots[k];
      }
    }
    saveLockedSlots();

    state.planMap = generateSeasonalWeeklyPlan(
      state.season,
      state.preferences,
      state.favorites,
      new Set(state.favorites),
      state.lockedSlots
    );
  } else if (
    state.preferences.arroz_cubana_day !== 'ninguno' &&
    DAYS_ORDER.includes(state.preferences.arroz_cubana_day)
  ) {
    state.planMap[state.preferences.arroz_cubana_day].comida = resolveCubanaRecipeId(
      state.preferences,
      state.planMap[state.preferences.arroz_cubana_day].comida
    );
  }

  savePlanToStorage();

  await apiFetch('api/swap_recipe.php', {
    method: 'POST',
    body: JSON.stringify({
      action: 'sync_plan',
      plan: state.planMap,
      arroz_cubana_day: state.preferences.arroz_cubana_day
    })
  });

  closeAllModals();
  renderAll();
  showToast(
    shouldRegenerateWeek
      ? 'Semana regenerada con tus días de legumbres, pescado, arroz a la cubana y gustos.'
      : 'Preferencias semanales guardadas.'
  );
}

/**
 * Abre la Ficha Completa de Receta (Modal Dinámico) con ingredientes escalados a state.diners.
 */
function openRecipeDetailModal(recipeId) {
  const numericId = Number(recipeId);
  const baseRecipe = RECIPES_DB.find(r => r.id === numericId);
  if (!baseRecipe) return;

  const recipeOverrides = state.ingredientOverrides[baseRecipe.id] || {};
  const recipe = resolveAdaptedRecipe(baseRecipe, recipeOverrides, INGREDIENTS_DB);
  const hasSwaps = Boolean(recipe.active_swaps && recipe.active_swaps.length > 0);

  const ingById = new Map(INGREDIENTS_DB.map(i => [i.id, i]));
  const modal = document.getElementById('recipe-detail-modal');
  const titleEl = document.getElementById('recipe-modal-title');
  const bodyEl = document.getElementById('recipe-modal-body');

  if (!modal || !bodyEl) return;

  const isFav = isFavoriteRecipe(recipe.id);

  if (titleEl) {
    titleEl.textContent = hasSwaps ? `${recipe.name} (Adaptada)` : recipe.name;
  }

  const swappableControls = [];
  const scaledIngredientsHTML = recipe.ingredients.map(ri => {
    const ing = ingById.get(ri.ingredient_id);
    if (!ing) return '';
    const scaled = formatGastronomicAmount(ri.amount_per_diner * state.diners, ing.unit, ing.rounding_step);
    const origId = Number(ri.swapped_from_id || ri.ingredient_id);
    const currentId = Number(ri.ingredient_id);
    const swapOptions = getCompatibleIngredientSwaps(origId, INGREDIENTS_DB);

    if (swapOptions.length > 0) {
      const origMeta = ingById.get(origId);
      const allGroupOptions = [origMeta, ...swapOptions].filter(Boolean);
      swappableControls.push(`
        <div class="ing-swap-row">
          <span class="ing-swap-label">Cambiar <strong>${escapeHtml((origMeta?.name || ing.name).split(' (')[0])}</strong> por:</span>
          <div class="ing-swap-chips">
            ${allGroupOptions.map(opt => {
              const isSelected = Number(opt.id) === currentId;
              const shortLabel = opt.name.split(' (')[0].replace(/^(Lomos de |Filetes de |Pechuga de |Solomillo o pechuga de |Lomo de |Corazones de )/i, '');
              return `
                <button
                  type="button"
                  class="ing-swap-chip ${isSelected ? 'is-active' : ''}"
                  data-swap-recipe-ing="${baseRecipe.id}:${origId}:${opt.id}"
                  aria-pressed="${isSelected}"
                >
                  ${isSelected ? '✓ ' : ''}${escapeHtml(shortLabel)}
                </button>
              `;
            }).join('')}
          </div>
        </div>
      `);
    }

    return `
      <li class="ing-row">
        <div>
          <strong>${escapeHtml(ing.name)}</strong>
          ${ri.notes ? `<span class="slot-meta-line"> · ${escapeHtml(ri.notes)}</span>` : ''}
        </div>
        <span class="tabular-nums"><strong>${scaled} ${escapeHtml(ing.unit)}</strong></span>
      </li>
    `;
  }).join('');

  const stepsHTML = recipe.steps.map(step => {
    const mins = Math.round(step.timer_seconds / 60);
    return `
      <li class="step-item">
        <div class="step-top">
          <span class="step-index">Paso 0${step.step_number}</span>
          ${step.timer_seconds > 0 ? `<span class="slot-meta-line tabular-nums">Tiempo estimado: ${mins} min (${step.timer_seconds}s)</span>` : ''}
        </div>
        <p>${escapeHtml(step.instruction)}</p>
      </li>
    `;
  }).join('');

  bodyEl.innerHTML = `
    <div class="recipe-hero-split">
      <div class="recipe-hero-img-wrap">
        <img src="${resolveImagePath(recipe.image_url)}" alt="${escapeHtml(recipe.name)}" referrerpolicy="no-referrer" />
      </div>
      <div class="recipe-macros-panel">
        <div>
          <p class="slot-meta-line" style="margin-bottom: 0.65rem; display: flex; flex-wrap: wrap; align-items: center; gap: 0.4rem;">
            ${recipe.is_robot === 1 ? `<span class="robot-badge">🤖 Monsieur Cuisine</span>` : ''}
            <span>${CATEGORY_LABELS[recipe.category]} · ${escapeHtml(recipe.cooking_method)} · Dificultad: <strong>${recipe.difficulty || 'Fácil'}</strong> · ★ ${recipe.rating || 4.8}</span>
          </p>
          <div class="macros-grid">
            <div class="macro-item">
              <div class="macro-label">Energía por comensal</div>
              <div class="macro-val tabular-nums">${recipe.kcal} kcal</div>
            </div>
            <div class="macro-item">
              <div class="macro-label">Proteína magra</div>
              <div class="macro-val tabular-nums">${recipe.protein_g} g</div>
            </div>
            <div class="macro-item">
              <div class="macro-label">Hidratos complejos</div>
              <div class="macro-val tabular-nums">${recipe.carbs_g} g</div>
            </div>
            <div class="macro-item">
              <div class="macro-label">Tiempo activo</div>
              <div class="macro-val tabular-nums">${recipe.prep_minutes} min</div>
            </div>
          </div>
        </div>

        <div class="chef-tip-box">
          <div class="chef-tip-title">Truco Hipocalórico del Chef</div>
          <p class="chef-tip-text">${escapeHtml(recipe.chef_tip)}</p>
        </div>

        <div class="recipe-source-badge" style="display: flex; flex-direction: column; gap: 0.5rem; align-items: flex-start;">
          <div style="width: 100%; display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 0.5rem;">
            <div>
              <span class="slot-meta-line" style="display: block; font-size: 0.72rem; text-transform: uppercase; letter-spacing: 0.05em; color: var(--text-muted); font-weight: 700;">Referencia Culinaria Verificada:</span>
              <strong style="color: var(--text-primary); font-size: 0.88rem;">${escapeHtml(recipe.source_name || 'Bon Viveur / Directo al Paladar')}</strong>
            </div>
            <div style="display: flex; gap: 0.4rem; flex-wrap: wrap;">
              ${recipe.source_url ? `
                <a href="${escapeHtml(recipe.source_url)}" target="_blank" rel="noopener noreferrer" class="btn-secondary" style="font-size: 0.78rem; padding: 0.35rem 0.65rem;" title="Abrir receta completa verificada en ${escapeHtml(recipe.source_site || 'fuente culinaria')}">
                  📖 Ver receta en ${escapeHtml(recipe.source_site || 'Fuente original')} ↗
                </a>
              ` : ''}
              <a href="${escapeHtml(recipe.cookpad_url || ('https://cookpad.com/es/buscar/' + encodeURIComponent(recipe.name || '')))}" target="_blank" rel="noopener noreferrer" class="btn-secondary" style="font-size: 0.78rem; padding: 0.35rem 0.65rem;" title="Explorar variantes caseras de ${escapeHtml(recipe.name)} en Cookpad">
                🔎 Variantes en Cookpad ↗
              </a>
            </div>
          </div>
        </div>

        <div style="margin-top: 0.65rem; padding: 0.55rem 0.8rem; background: var(--bg-canvas); border: 1px dashed var(--border-hairline); border-radius: var(--radius-sm); font-size: 0.82rem;">
          <strong>💡 Sugerencia de Servicio:</strong> ${escapeHtml(recipe.serving_tip || 'Servir templado o recién preparado.')}
        </div>

        <div style="margin-top: 0.45rem; margin-bottom: 0.75rem; font-size: 0.78rem; color: var(--text-muted);">
          🛡️ <strong>Alérgenos e información clínica:</strong> ${escapeHtml(recipe.allergens || 'Sin gluten')}
        </div>

        <div style="display: flex; flex-wrap: wrap; gap: 0.65rem;">
          <button type="button" class="btn-primary" data-start-cooking="${recipe.id}">
            Abrir Modo Cocina (Temporizador)
          </button>
          <button type="button" class="btn-secondary" data-toggle-favorite="${recipe.id}">
            ${isFav ? '★ En tus Favoritas' : '☆ Guardar en Favoritas'}
          </button>
          <a
            href="${escapeHtml(recipe.youtube_url || ('https://www.youtube.com/results?search_query=' + encodeURIComponent('receta casera ' + (recipe.name || '') + ' tradicional')))}"
            target="_blank"
            rel="noopener noreferrer"
            class="btn-secondary"
            title="Ver videorreceta paso a paso en YouTube"
          >
            ▶️ Ver Videorreceta
          </a>
        </div>
      </div>
    </div>

    <div class="recipe-columns">
      <section>
        <div style="display: flex; justify-content: space-between; align-items: baseline; gap: 0.5rem; margin-bottom: 0.6rem; flex-wrap: wrap;">
          <h3 class="aisle-title" style="margin: 0;">
            Ingredientes exactos para <span class="tabular-nums">${state.diners}</span> ${state.diners === 1 ? 'comensal' : 'comensales'}
          </h3>
          ${hasSwaps ? `
            <button type="button" class="inline-reset-link" data-reset-recipe-swaps="${baseRecipe.id}">
              Restaurar originales
            </button>
          ` : ''}
        </div>
        <ul class="ing-list">
          ${scaledIngredientsHTML}
        </ul>
        ${swappableControls.length > 0 ? `
          <div class="ing-swap-panel">
            <div class="ing-swap-panel-title">🔄 Sustituciones rápidas (alergias, gustos o ahorro)</div>
            <p class="slot-meta-line" style="margin-bottom: 0.5rem;">Cambia un ingrediente equivalente manteniendo el equilibrio calórico y se actualizará automáticamente tu lista de la compra.</p>
            ${swappableControls.join('')}
          </div>
        ` : ''}
      </section>

      <section>
        <h3 class="aisle-title" style="margin-bottom: 0.6rem;">
          ${recipe.is_robot === 1 ? 'Elaboración paso a paso · Monsieur Cuisine' : 'Elaboración paso a paso'}
        </h3>
        ${recipe.is_robot === 1 ? `
          <div class="mc-steps-callout">
            <strong>🤖 Indicaciones para Monsieur Cuisine:</strong> tiempos, temperaturas (°C), velocidades (1–10), <em>Marcha atrás</em>, <em>Rehogar</em>, <em>Cestillo</em> y <em>Vaporera</em> verificados para cocina mediterránea ligera.
          </div>
        ` : ''}
        <ol class="steps-list">
          ${stepsHTML}
        </ol>
      </section>
    </div>
  `;

  modal.classList.add('is-open');
}

/**
 * Solicita Screen Wake Lock API para impedir que la pantalla se apague en Modo Cocina.
 */
async function requestCookingWakeLock() {
  if (!state.wakeLockEnabled || !('wakeLock' in navigator)) return;
  try {
    if (state.wakeLockSentinel) return;
    state.wakeLockSentinel = await navigator.wakeLock.request('screen');
    state.wakeLockSentinel.addEventListener('release', () => {
      state.wakeLockSentinel = null;
      if (document.getElementById('cooking-mode-modal')?.classList.contains('is-open')) {
        renderCookingModeStep();
      }
    });
    if (document.getElementById('cooking-mode-modal')?.classList.contains('is-open')) {
      renderCookingModeStep();
    }
  } catch (_) {
    state.wakeLockSentinel = null;
  }
}

/**
 * Libera el bloqueo de pantalla activa (Wake Lock API) al salir del Modo Cocina.
 */
async function releaseCookingWakeLock() {
  if (state.wakeLockSentinel) {
    try {
      await state.wakeLockSentinel.release();
    } catch (_) {}
    state.wakeLockSentinel = null;
  }
}

/**
 * Lee en voz alta (español) el paso actual mediante Web Speech Synthesis API.
 *
 * @param {string} text - Texto del paso culinario
 */
function speakCookingStep(text) {
  if (!('speechSynthesis' in window) || typeof SpeechSynthesisUtterance === 'undefined') {
    showToast('Tu navegador no soporta lectura por voz nativa.');
    return;
  }
  stopCookingSpeech();
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = 'es-ES';
  utterance.rate = 0.96;
  utterance.onend = () => {
    state.speechActive = false;
    if (document.getElementById('cooking-mode-modal')?.classList.contains('is-open')) {
      renderCookingModeStep();
    }
  };
  utterance.onerror = () => {
    state.speechActive = false;
    if (document.getElementById('cooking-mode-modal')?.classList.contains('is-open')) {
      renderCookingModeStep();
    }
  };
  state.speechActive = true;
  window.speechSynthesis.speak(utterance);
  renderCookingModeStep();
}

/**
 * Detiene cualquier locución de voz activa de forma segura.
 */
function stopCookingSpeech() {
  if ('speechSynthesis' in window) {
    try {
      window.speechSynthesis.cancel();
    } catch (_) {}
  }
  state.speechActive = false;
}

/**
 * MODO COCINA (Pantalla Completa + Temporizadores + Wake Lock + Lectura por Voz).
 */
function startCookingMode(recipeId) {
  const baseRecipe = RECIPES_DB.find(r => r.id === Number(recipeId));
  if (!baseRecipe || !baseRecipe.steps.length) return;
  const recipe = resolveAdaptedRecipe(baseRecipe, state.ingredientOverrides[baseRecipe.id] || {}, INGREDIENTS_DB);

  stopActiveTimer();
  stopCookingSpeech();
  state.cookingRecipe = recipe;
  state.cookingStepIndex = 0;
  state.timerRemainingSec = recipe.steps[0].timer_seconds || 60;

  closeAllModals();
  const modal = document.getElementById('cooking-mode-modal');
  if (modal) {
    modal.classList.add('is-open');
    renderCookingModeStep();
    requestCookingWakeLock();
  }
}

function renderCookingModeStep() {
  const recipe = state.cookingRecipe;
  if (!recipe) return;

  const step = recipe.steps[state.cookingStepIndex];
  const titleEl = document.getElementById('cooking-modal-title');
  const bodyEl = document.getElementById('cooking-modal-body');

  if (titleEl) {
    titleEl.textContent = `Modo Cocina · ${recipe.name}`;
  }
  if (!bodyEl) return;

  const formattedTime = formatSecondsMMSS(state.timerRemainingSec);
  const wakeSupported = 'wakeLock' in navigator;
  const speechSupported = 'speechSynthesis' in window;
  const wakeLabel = !wakeSupported
    ? '🔆 Pantalla activa (no disponible aquí)'
    : state.wakeLockSentinel
      ? '🔆 Pantalla siempre encendida (ON)'
      : state.wakeLockEnabled
        ? '🔆 Pantalla encendida (Solicitando...)'
        : '🌙 Pantalla encendida (OFF)';

  bodyEl.innerHTML = `
    <div class="cooking-mode-stage">
      <p class="slot-rule-tag">
        Paso ${state.cookingStepIndex + 1} de ${recipe.steps.length} · Para ${state.diners} ${state.diners === 1 ? 'comensal' : 'comensales'}
      </p>
      <p class="cooking-step-Instruction">${escapeHtml(step.instruction)}</p>

      <div class="timer-display tabular-nums" id="cooking-timer-readout">${formattedTime}</div>

      <div style="display: flex; flex-wrap: wrap; gap: 0.65rem; justify-content: center;">
        <button type="button" class="btn-primary" id="cooking-timer-toggle-btn">
          ${state.timerRunning ? 'Pausar temporizador' : 'Iniciar temporizador'}
        </button>
        <button type="button" class="btn-secondary" id="cooking-timer-reset-btn">
          Reiniciar paso (${Math.round(step.timer_seconds / 60)} min)
        </button>
        ${speechSupported ? `
          <button type="button" class="btn-secondary ${state.speechActive ? 'is-speaking' : ''}" id="cooking-speech-btn">
            ${state.speechActive ? '⏹️ Detener lectura' : '🔊 Leer paso en voz alta'}
          </button>
        ` : ''}
        <button type="button" class="btn-ghost" id="cooking-wakelock-btn" ${wakeSupported ? '' : 'disabled'}>
          ${wakeLabel}
        </button>
      </div>

      <div class="chef-tip-box" style="max-width: 620px; text-align: left;">
        <div class="chef-tip-title">Consejo de Batch Cooking y Conservación</div>
        <p class="chef-tip-text">${escapeHtml(recipe.batch_prep_tip)}</p>
      </div>

      <div style="display: flex; justify-content: space-between; width: 100%; max-width: 620px; padding-top: 0.75rem; border-top: 1px solid var(--border-hairline);">
        <button
          type="button"
          class="btn-secondary"
          id="cooking-prev-step-btn"
          ${state.cookingStepIndex === 0 ? 'disabled' : ''}
        >
          Paso anterior
        </button>
        <button
          type="button"
          class="btn-primary"
          id="cooking-next-step-btn"
        >
          ${state.cookingStepIndex < recipe.steps.length - 1 ? 'Siguiente paso' : 'Finalizar receta'}
        </button>
      </div>
    </div>
  `;
}

function toggleCookingTimer() {
  if (state.timerRunning) {
    stopActiveTimer();
    renderCookingModeStep();
    return;
  }

  state.timerRunning = true;
  renderCookingModeStep();

  state.timerIntervalId = setInterval(() => {
    if (state.timerRemainingSec > 0) {
      state.timerRemainingSec -= 1;
      const readout = document.getElementById('cooking-timer-readout');
      if (readout) {
        readout.textContent = formatSecondsMMSS(state.timerRemainingSec);
      }
    } else {
      stopActiveTimer();
      playKitchenChime();
      showToast('¡Tiempo del paso completado!');
      renderCookingModeStep();
    }
  }, 1000);
}

function stopActiveTimer() {
  if (state.timerIntervalId) {
    clearInterval(state.timerIntervalId);
    state.timerIntervalId = null;
  }
  state.timerRunning = false;
}

function playKitchenChime() {
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const now = ctx.currentTime;

    [523.25, 659.25, 783.99].forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now + idx * 0.16);
      gain.gain.setValueAtTime(0.15, now + idx * 0.16);
      gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.16 + 0.35);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now + idx * 0.16);
      osc.stop(now + idx * 0.16 + 0.36);
    });
  } catch (_) {
    // Web Audio no disponible
  }
}

function formatSecondsMMSS(totalSec) {
  const mins = Math.floor(totalSec / 60);
  const secs = totalSec % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

function syncQuickFilterButtonsUI() {
  document.querySelectorAll('[data-quick-filter]').forEach(btn => {
    const key = btn.getAttribute('data-quick-filter');
    const isActive =
      (key === 'fast_15' && Boolean(state.preferences.filter_fast_15)) ||
      (key === 'no_oven' && Boolean(state.preferences.filter_no_oven)) ||
      (key === 'work_tupper' && Boolean(state.preferences.filter_work_tupper));
    btn.classList.toggle('is-active', isActive);
    btn.setAttribute('aria-pressed', String(isActive));
  });
}

/**
 * Renderiza el Catálogo Completo de 200 Recetas Españolas ("Recetario") con ordenación y filtros rápidos.
 */
function renderCatalogView() {
  const gridEl = document.getElementById('catalog-recipes-grid');
  const countEl = document.getElementById('catalog-count-label');
  if (!gridEl) return;

  const q = state.catalogSearchQuery.trim();
  const cat = state.catalogCategoryFilter;
  const favSet = new Set(state.favorites.map(Number));

  const catalogInputEl = document.getElementById('catalog-search-input');
  if (catalogInputEl && document.activeElement !== catalogInputEl && catalogInputEl.value !== state.catalogSearchQuery) {
    catalogInputEl.value = state.catalogSearchQuery;
  }
  const globalInputEl = document.getElementById('global-recipe-name-search');
  if (globalInputEl && document.activeElement !== globalInputEl && globalInputEl.value !== state.catalogSearchQuery) {
    globalInputEl.value = state.catalogSearchQuery;
  }

  document.querySelectorAll('[data-catalog-sort]').forEach(btn => {
    btn.classList.toggle('is-active', btn.getAttribute('data-catalog-sort') === state.catalogSortBy);
  });
  document.querySelectorAll('[data-catalog-robot-mode]').forEach(btn => {
    const isAct = btn.getAttribute('data-catalog-robot-mode') === state.catalogRobotMode;
    btn.classList.toggle('is-active', isAct);
    btn.setAttribute('aria-pressed', String(isAct));
  });
  syncQuickFilterButtonsUI();

  const seasonToggleBtn = document.getElementById('catalog-season-only-btn');
  if (seasonToggleBtn) {
    seasonToggleBtn.classList.toggle('is-active', state.catalogSeasonOnly);
    seasonToggleBtn.setAttribute('aria-pressed', String(state.catalogSeasonOnly));
    seasonToggleBtn.textContent = state.catalogSeasonOnly
      ? `🌱 Solo temporada: ${capitalize(state.season)} (activo)`
      : `🌱 Solo temporada (${capitalize(state.season)})`;
  }

  const baseRecipesPool = cat === 'favorites'
    ? RECIPES_DB.filter(r => favSet.has(r.id))
    : RECIPES_DB;

  const matchedByName = searchRecipesByName(q, {
    category: (cat === 'all' || cat === 'favorites') ? 'all' : cat,
    season: state.catalogSeasonOnly ? state.season : 'all',
    robotMode: state.catalogRobotMode,
    fast15Only: Boolean(state.preferences.filter_fast_15),
    noOvenOnly: Boolean(state.preferences.filter_no_oven),
    workTupperOnly: Boolean(state.preferences.filter_work_tupper),
    recipes: baseRecipesPool,
    ingredients: INGREDIENTS_DB
  });

  // Si el usuario está buscando por nombre y mantiene el orden "Recomendadas", respetamos la relevancia del título
  const sorted = (q !== '' && state.catalogSortBy === 'recommended')
    ? matchedByName
    : sortRecipesList(matchedByName, state.catalogSortBy, state.season, favSet);

  if (countEl) {
    countEl.textContent = q !== ''
      ? `${sorted.length} coincidencia(s) para "${q}"`
      : (state.catalogSeasonOnly
          ? `${sorted.length} recetas de ${capitalize(state.season)}`
          : `${sorted.length} de ${RECIPES_DB.length} recetas verificadas`);
  }

  if (sorted.length === 0) {
    gridEl.innerHTML = `
      <div class="aisle-block" style="grid-column: 1 / -1; padding: 2rem; text-align: center;">
        <h3 class="aisle-title">No se encontraron recetas con ese filtro</h3>
        <p class="slot-meta-line" style="margin: 0.5rem 0 1rem;">Prueba a desactivar alguno de los filtros rápidos o muestra todas las ${RECIPES_DB.length} recetas mediterráneas.</p>
        <button type="button" class="btn-secondary" id="reset-catalog-filters-btn">Mostrar las ${RECIPES_DB.length} recetas</button>
      </div>
    `;
    return;
  }

  gridEl.innerHTML = sorted.map(r => {
    const isFav = favSet.has(r.id);
    const inSeason = (r.seasons || '').split(',').map(s => s.trim()).includes(state.season);
    const quickTags = [
      r.is_fast_15 ? '⚡ ≤15m' : '',
      r.is_no_oven ? '❄️ Sin horno' : '',
      r.is_work_tupper ? '🥡 Apto táper' : ''
    ].filter(Boolean).join(' · ');
    return `
      <article class="recipe-card">
        <div class="recipe-card-media" style="position: relative;">
          <button
            type="button"
            class="fav-star-btn ${isFav ? 'is-fav' : ''}"
            style="position: absolute; top: 8px; right: 8px; z-index: 3;"
            data-toggle-favorite="${r.id}"
            aria-label="${isFav ? 'Quitar de favoritos' : 'Añadir a favoritos'} ${escapeHtml(r.name)}"
          >
            ${isFav ? '★' : '☆'}
          </button>
          <img src="${resolveImagePath(r.image_url)}" alt="${escapeHtml(r.name)}" loading="lazy" referrerpolicy="no-referrer" />
          ${r.is_robot === 1 ? `<span class="robot-badge robot-badge-overlay">🤖 Monsieur Cuisine</span>` : ''}
        </div>
        <div class="recipe-card-body">
          <p class="recipe-card-kicker tabular-nums">
            ★ ${r.rating || 4.8} · ${r.difficulty || 'Fácil'} · ${r.prep_minutes} min · ${r.kcal} kcal
          </p>
          <h3 class="recipe-card-title">${escapeHtml(r.name)}</h3>
          <p class="slot-meta-line">${CATEGORY_LABELS[r.category]} · ${r.protein_g}g prot · ${inSeason ? `🌱 En temporada` : `Otra estación`}</p>
          ${quickTags ? `<p class="slot-meta-line" style="color: var(--accent-primary); font-weight: 600;">${quickTags}</p>` : ''}
          <p class="recipe-card-tip">${escapeHtml(r.chef_tip)}</p>
        </div>
        <div class="recipe-card-footer" style="flex-wrap: wrap;">
          <button type="button" class="btn-ghost" style="padding: 0.35rem 0.55rem; font-size: 0.78rem;" data-slot-fridge-recipe="${r.id}" title="Asignar esta receta a un día de tu semana">
            📅 Añadir al Menú
          </button>
          <button type="button" class="btn-secondary" data-open-recipe="${r.id}">
            Ficha e Ingredientes
          </button>
        </div>
      </article>
    `;
  }).join('');
}

/**
 * Renderiza la vista interactiva "¿Qué tengo en la nevera?" (Buscador de Aprovechamiento).
 * Permite seleccionar ingredientes rápidos o buscar en el catálogo, calcula las coincidencias
 * exactas y permite asignar la receta resultante a cualquier hueco del menú semanal.
 */
function renderFridgeView() {
  const container = document.getElementById('view-fridge');
  if (!container) return;

  const proteinChipsEl = document.getElementById('fridge-protein-chips');
  const veggieChipsEl = document.getElementById('fridge-veggie-chips');
  const grainChipsEl = document.getElementById('fridge-grain-chips');
  const datalistEl = document.getElementById('fridge-ingredients-datalist');
  const selectedTagsEl = document.getElementById('fridge-selected-tags');
  const resultsGridEl = document.getElementById('fridge-results-grid');
  const resultsTitleEl = document.getElementById('fridge-results-title');
  const resultsCountEl = document.getElementById('fridge-results-count');
  const ignorePantryCb = document.getElementById('fridge-ignore-pantry-checkbox');
  const slotFilterEl = document.getElementById('fridge-slot-filter');
  const seasonFilterEl = document.getElementById('fridge-season-filter');
  const robotFilterEl = document.getElementById('fridge-robot-filter');

  if (ignorePantryCb) ignorePantryCb.checked = state.fridgeIgnorePantry;
  if (slotFilterEl) slotFilterEl.value = state.fridgeMealSlotFilter;
  if (seasonFilterEl) seasonFilterEl.value = state.fridgeSeasonFilter;
  if (robotFilterEl) robotFilterEl.value = state.fridgeRobotFilter;

  // Llenar datalist si está vacío
  if (datalistEl && datalistEl.children.length === 0) {
    datalistEl.innerHTML = INGREDIENTS_DB.map(ing => `<option value="${escapeHtml(ing.name)}"></option>`).join('');
  }

  // Grupos rápidos de ingredientes habituales
  const PROTEIN_IDS = [39, 8, 30, 33, 40, 38, 44, 45]; // Pollo, Huevo, Merluza, Salmón, Pavo, Atún, Jamón, Requesón
  const VEGGIE_IDS = [6, 13, 10, 11, 15, 16, 12, 20, 17, 23, 14, 25, 21, 19, 24, 22]; // Tomate, Calabacín, Cebolla, Ajo, Pimientos, Zanahoria, Patata, etc.
  const GRAIN_IDS = [1, 2, 3, 4, 5, 48]; // Arroz, Lentejas, Garbanzos, Alubias, Tomate triturado, Piquillos

  const ingMap = new Map(INGREDIENTS_DB.map(i => [i.id, i]));

  const renderChipGroup = (ids, targetEl) => {
    if (!targetEl) return;
    targetEl.innerHTML = ids.map(id => {
      const ing = ingMap.get(id);
      if (!ing) return '';
      const isSelected = state.fridgeIngredients.has(id);
      return `
        <button
          type="button"
          class="fridge-chip ${isSelected ? 'is-active' : ''}"
          data-toggle-fridge-id="${id}"
          aria-pressed="${isSelected}"
        >
          <span>${isSelected ? '✓ ' : '+ '}</span>
          <span>${escapeHtml(ing.name.split(' (')[0].split(' - ')[0])}</span>
        </button>
      `;
    }).join('');
  };

  renderChipGroup(PROTEIN_IDS, proteinChipsEl);
  renderChipGroup(VEGGIE_IDS, veggieChipsEl);
  renderChipGroup(GRAIN_IDS, grainChipsEl);

  // Renderizar etiquetas seleccionadas
  if (selectedTagsEl) {
    const selectedArr = Array.from(state.fridgeIngredients);
    if (selectedArr.length === 0) {
      selectedTagsEl.innerHTML = '<span class="slot-meta-line" style="font-style: italic;">Ninguno seleccionado. Pulsa sobre los botones de arriba o escribe para añadir lo que tienes en el frigorífico.</span>';
    } else {
      selectedTagsEl.innerHTML = selectedArr.map(id => {
        const ing = ingMap.get(id);
        const name = ing ? ing.name.split(' (')[0] : `Ingrediente #${id}`;
        return `
          <span class="fridge-selected-tag">
            ${escapeHtml(name)}
            <button type="button" data-remove-fridge-id="${id}" aria-label="Eliminar ${escapeHtml(name)}">✕</button>
          </span>
        `;
      }).join('');
    }
  }

  const fridgeNameInputEl = document.getElementById('fridge-recipe-name-input');
  if (fridgeNameInputEl && document.activeElement !== fridgeNameInputEl && fridgeNameInputEl.value !== state.fridgeRecipeNameQuery) {
    fridgeNameInputEl.value = state.fridgeRecipeNameQuery;
  }

  // Ejecutar búsqueda combinada (ingredientes en nevera y/o nombre de receta) con engine.js
  const results = searchRecipesByFridgeIngredients({
    ingredientIds: Array.from(state.fridgeIngredients),
    recipeNameQuery: state.fridgeRecipeNameQuery,
    ignorePantryBasics: state.fridgeIgnorePantry,
    mealSlot: state.fridgeMealSlotFilter,
    season: state.fridgeSeasonFilter,
    robotMode: state.fridgeRobotFilter,
    recipes: RECIPES_DB,
    ingredients: INGREDIENTS_DB
  });

  const fullMatchesCount = results.filter(r => r.canCookNow).length;
  const hasNameQuery = state.fridgeRecipeNameQuery.trim().length > 0;

  if (resultsCountEl) {
    resultsCountEl.textContent = `${results.length} recetas (${fullMatchesCount} listas para cocinar ya)`;
  }
  if (resultsTitleEl) {
    resultsTitleEl.textContent = fullMatchesCount > 0
      ? `¡Tienes ${fullMatchesCount} receta(s) 100% listas para cocinar sin comprar nada!`
      : (hasNameQuery && state.fridgeIngredients.size === 0
          ? `Resultados por nombre para "${state.fridgeRecipeNameQuery.trim()}"`
          : 'Recetas mediterráneas recomendadas según tus ingredientes');
  }

  if (!resultsGridEl) return;

  if (results.length === 0) {
    resultsGridEl.innerHTML = `
      <div class="empty-state-card" style="grid-column: 1 / -1; padding: 2.5rem 1.5rem; text-align: center; background: var(--bg-surface); border: 1px dashed var(--border-hairline); border-radius: var(--radius-md);">
        <p style="font-size: 1.1rem; font-weight: 600; color: var(--text-primary); margin-bottom: 0.5rem;">
          No hay recetas que coincidan con la combinación seleccionada
        </p>
        <p class="slot-meta-line" style="max-width: 520px; margin: 0 auto 1.25rem;">
          Prueba a seleccionar ingredientes adicionales comunes (como huevos, tomate, calabacín o pechuga de pollo) o asegúrate de que la casilla de básicos de despensa esté marcada.
        </p>
      </div>
    `;
    return;
  }

  resultsGridEl.innerHTML = results.map(item => {
    const r = item.recipe;
    const isFav = isFavoriteRecipe(r.id);

    // Badges de ingredientes disponibles vs faltantes
    const matchedPills = item.matchedIngredients.map(mi => `<span class="fridge-match-pill" title="Disponible en nevera">✓ ${escapeHtml(mi.name.split(' (')[0])}</span>`).join('');
    const missingPills = item.missingIngredients.map(mi => `<span class="fridge-missing-pill" title="Te falta este ingrediente">✕ Falta: ${escapeHtml(mi.name.split(' (')[0])}</span>`).join('');

    return `
      <article class="recipe-card" data-recipe-id="${r.id}" style="display: flex; flex-direction: column;">
        <div class="recipe-card-media" style="position: relative;">
          <button
            type="button"
            class="fav-star-btn ${isFav ? 'is-fav' : ''}"
            style="position: absolute; top: 8px; right: 8px; z-index: 3;"
            data-toggle-favorite="${r.id}"
            aria-label="${isFav ? 'Quitar de favoritos' : 'Añadir a favoritos'} ${escapeHtml(r.name)}"
          >
            ${isFav ? '★' : '☆'}
          </button>
          <img src="${resolveImagePath(r.image_url)}" alt="${escapeHtml(r.name)}" loading="lazy" referrerpolicy="no-referrer" />
          ${r.is_robot === 1 ? `<span class="robot-badge" style="position: absolute; top: 8px; left: 8px; z-index: 3;">🤖 Monsieur Cuisine</span>` : ''}
          <div style="position: absolute; bottom: 8px; left: 8px; z-index: 3;">
            ${item.canCookNow
              ? `<span class="fridge-badge is-full">🟢 100% ¡Cocínala ya!</span>`
              : `<span class="fridge-badge is-partial">🟡 ${item.matchPercentage}% de ingredientes</span>`
            }
          </div>
        </div>

        <div class="recipe-card-body" style="flex: 1;">
          <p class="recipe-card-kicker tabular-nums">
            ★ ${r.rating || 4.8} · ${r.difficulty || 'Fácil'} · ${r.prep_minutes} min · ${r.kcal} kcal
          </p>
          <h3 class="recipe-card-title">${escapeHtml(r.name)}</h3>
          <p class="slot-meta-line" style="font-size: 0.76rem; color: var(--text-muted); margin-bottom: 0.45rem;">
            📖 Fuente: ${escapeHtml(r.source_name || 'Bon Viveur / Directo al Paladar')}
          </p>

          <div style="margin-top: 0.5rem; margin-bottom: 0.5rem;">
            ${matchedPills}
            ${missingPills}
          </div>

          <p class="recipe-card-tip">${escapeHtml(r.chef_tip)}</p>
        </div>

        <div class="recipe-card-footer" style="display: flex; flex-direction: column; gap: 0.45rem;">
          <button
            type="button"
            class="btn-primary"
            style="width: 100%;"
            data-open-recipe="${r.id}"
          >
            Ver Ficha y Elaboración
          </button>
          <button
            type="button"
            class="btn-secondary"
            style="width: 100%; font-size: 0.78rem;"
            data-slot-fridge-recipe="${r.id}"
          >
            📅 Añadir a mi Menú Semanal
          </button>
        </div>
      </article>
    `;
  }).join('');
}

/**
 * Abre el modal para colocar una receta recomendada de la nevera en el plan semanal.
 */
function openFridgeSlotModal(recipeId) {
  const modal = document.getElementById('fridge-slot-modal');
  const titleEl = document.getElementById('fridge-slot-modal-title');
  const bodyEl = document.getElementById('fridge-slot-modal-body');
  const subTitleEl = document.getElementById('fridge-slot-modal-subtitle');
  if (!modal || !bodyEl) return;

  const recipe = RECIPES_DB.find(r => r.id === Number(recipeId));
  if (!recipe) return;

  state.slottingFridgeRecipeId = recipe.id;

  if (titleEl) {
    titleEl.textContent = 'Añadir Receta a tu Menú Semanal';
  }
  if (subTitleEl) {
    subTitleEl.textContent = `Selecciona en qué día y momento deseas colocar "${recipe.name}".`;
  }

  const byId = new Map(RECIPES_DB.map(r => [r.id, r]));

  const slotsHTML = DAYS_ORDER.map(day => {
    const currentLunchId = state.planMap[day]?.comida;
    const currentDinnerId = state.planMap[day]?.cena;
    const lunchRecipe = byId.get(Number(currentLunchId));
    const dinnerRecipe = byId.get(Number(currentDinnerId));

    const isLunchAllowed = recipe.meal_slot === 'both' || recipe.meal_slot === 'lunch';
    const isDinnerAllowed = recipe.meal_slot === 'both' || recipe.meal_slot === 'dinner';

    return `
      <div style="background: var(--bg-surface); border: 1px solid var(--border-hairline); border-radius: var(--radius-sm); padding: 0.75rem 0.9rem;">
        <div style="font-weight: 700; color: var(--accent-primary); margin-bottom: 0.5rem; font-size: 0.9rem;">${DAY_LABELS[day]}</div>
        <div style="display: flex; flex-direction: column; gap: 0.5rem;">
          <div style="display: flex; align-items: center; justify-content: space-between; gap: 0.5rem;">
            <div style="font-size: 0.82rem; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; flex: 1;">
              <span class="slot-meta-line">Comida:</span> <strong>${escapeHtml(lunchRecipe?.name || 'Vacío')}</strong>
            </div>
            ${isLunchAllowed ? `
              <button
                type="button"
                class="btn-secondary"
                style="padding: 0.25rem 0.55rem; font-size: 0.78rem;"
                data-confirm-fridge-slot="true"
                data-day="${day}"
                data-meal="comida"
              >
                Asignar comida
              </button>
            ` : `<span class="slot-meta-line" style="font-size: 0.72rem;">No apto comida</span>`}
          </div>

          <div style="display: flex; align-items: center; justify-content: space-between; gap: 0.5rem;">
            <div style="font-size: 0.82rem; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; flex: 1;">
              <span class="slot-meta-line">Cena:</span> <strong>${escapeHtml(dinnerRecipe?.name || 'Vacío')}</strong>
            </div>
            ${isDinnerAllowed ? `
              <button
                type="button"
                class="btn-secondary"
                style="padding: 0.25rem 0.55rem; font-size: 0.78rem;"
                data-confirm-fridge-slot="true"
                data-day="${day}"
                data-meal="cena"
              >
                Asignar cena
              </button>
            ` : `<span class="slot-meta-line" style="font-size: 0.72rem;">No apto cena</span>`}
          </div>
        </div>
      </div>
    `;
  }).join('');

  bodyEl.innerHTML = `
    <div style="display: flex; flex-direction: column; gap: 0.65rem; max-height: 65vh; overflow-y: auto;">
      <p class="slot-meta-line">
        Plato seleccionado: <strong>${escapeHtml(recipe.name)}</strong> (${recipe.kcal} kcal · ${recipe.prep_minutes} min).
      </p>
      <div style="display: grid; grid-template-columns: repeat(auto-fill, minmax(280px, 1fr)); gap: 0.65rem;">
        ${slotsHTML}
      </div>
    </div>
  `;

  modal.classList.add('is-open');
}

/**
 * Confirma y aplica la receta de la nevera al plan semanal.
 */
async function handleConfirmFridgeSlot(day, mealType, recipeId) {
  const modal = document.getElementById('fridge-slot-modal');
  if (modal) modal.classList.remove('is-open');

  const recipe = RECIPES_DB.find(r => r.id === Number(recipeId));
  if (!recipe) return;

  const numericId = Number(recipe.id);
  if (
    state.preferences.arroz_cubana_day === day &&
    mealType === 'comida' &&
    numericId !== 1
  ) {
    state.preferences.arroz_cubana_day = 'ninguno';
    savePreferencesToStorage();
  }

  if (!state.planMap[day]) {
    state.planMap[day] = {};
  }
  clearLeftoverLinksForSlot(day, mealType);
  state.planMap[day][mealType] = numericId;
  savePlanToStorage();

  await apiFetch('api/swap_recipe.php', {
    method: 'POST',
    body: JSON.stringify({
      action: 'apply_swap',
      day,
      meal: mealType,
      recipe_id: numericId,
      season: state.season
    })
  });

  renderAll();
  showToast(`¡"${recipe.name}" asignado con éxito a ${DAY_LABELS[day]} (${mealType})!`);
}

/**
 * Renderiza la Lista de la Compra Exacta, Compacta y Agrupada por Pasillos + Extras, Filtro de Despensa y Descuento Automático de Platos Cumplidos.
 */
function renderShoppingListView() {
  const containerEl = document.getElementById('shopping-aisles-grid');
  const summaryEl = document.getElementById('shopping-summary-meta');
  const pantryBtn = document.getElementById('toggle-pantry-basics-btn');
  const completedToggleBtn = document.getElementById('toggle-completed-in-shopping-btn');
  const completedBannerEl = document.getElementById('shopping-completed-banner');
  if (!containerEl) return;

  if (pantryBtn) {
    pantryBtn.setAttribute('aria-pressed', state.hidePantryBasics ? 'true' : 'false');
    pantryBtn.textContent = state.hidePantryBasics
      ? 'Mostrar básicos de despensa (Sal, AOVE, Ajo)'
      : 'Ocultar básicos de despensa (Sal, AOVE, Ajo)';
  }

  const totalCompletedSlots = Object.keys(state.completedSlots || {}).filter(k => state.completedSlots[k]).length;

  if (completedToggleBtn) {
    completedToggleBtn.setAttribute('aria-pressed', state.showCompletedInShoppingList ? 'true' : 'false');
    completedToggleBtn.textContent = state.showCompletedInShoppingList
      ? `Mostrando las 14 tomas (incluye ${totalCompletedSlots} cumplidas)`
      : `✓ Descontando ${totalCompletedSlots} plato(s) cumplido(s)`;
  }

  const aggregated = aggregateShoppingList(
    state.planMap,
    state.diners,
    RECIPES_DB,
    INGREDIENTS_DB,
    state.preferences,
    state.ingredientOverrides,
    {
      completedSlots: state.completedSlots,
      batchLeftoverLinks: state.batchLeftoverLinks,
      includeCompleted: state.showCompletedInShoppingList
    }
  );

  if (completedBannerEl) {
    if (totalCompletedSlots > 0) {
      completedBannerEl.style.display = 'flex';
      if (!state.showCompletedInShoppingList) {
        completedBannerEl.innerHTML = `
          <div>
            <strong>✓ Lista actualizada con tus platos cumplidos:</strong>
            Se han descontado automáticamente los ingredientes de <strong>${aggregated.completed_meals_excluded} ${aggregated.completed_meals_excluded === 1 ? 'comida ya cumplida' : 'comidas ya cumplidas'}</strong>. Solo se muestran los ingredientes que necesitas comprar para las <strong>${aggregated.pending_meals_included} tomas pendientes</strong>.
          </div>
          <button type="button" class="btn-secondary" data-toggle-shopping-completed-mode="true" style="padding: 0.3rem 0.65rem; font-size: 0.78rem;">
            Ver semana completa (14 tomas)
          </button>
        `;
      } else {
        completedBannerEl.innerHTML = `
          <div>
            <strong>Mostrando la compra de la semana completa (14 tomas):</strong>
            Actualmente se incluyen también los ${totalCompletedSlots} platos marcados como cumplidos.
          </div>
          <button type="button" class="btn-primary" data-toggle-shopping-completed-mode="true" style="padding: 0.3rem 0.65rem; font-size: 0.78rem;">
            Descontar platos cumplidos (${totalCompletedSlots})
          </button>
        `;
      }
    } else {
      completedBannerEl.style.display = 'flex';
      completedBannerEl.innerHTML = `
        <div>
          <strong>💡 Compra inteligente conectada al Planificador:</strong>
          Cada vez que marques un plato como <strong>«✓ Cumplir»</strong> en el calendario semanal, sus ingredientes se descontarán automáticamente de esta lista para que no compres alimentos que ya no necesitas.
        </div>
      `;
    }
  }

  let visibleTotal = 0;
  let checkedCount = 0;

  const aislesHTML = AISLES_ORDER.map(aisle => {
    const rawItems = aggregated.aisles[aisle] || [];
    const items = state.hidePantryBasics
      ? rawItems.filter(it => !PANTRY_BASIC_INGREDIENT_IDS.has(it.ingredient_id))
      : rawItems;

    if (items.length === 0) return '';

    items.forEach(item => {
      visibleTotal++;
      if (state.checkedIngredients[item.ingredient_id]) {
        checkedCount++;
      }
    });

    return `
      <section class="aisle-block">
        <header class="aisle-header">
          <h3 class="aisle-title">${aisle}</h3>
          <span class="aisle-count tabular-nums">${items.length} ítems</span>
        </header>
        <ul class="shopping-list-items">
          ${items.map(item => {
            const isChecked = Boolean(state.checkedIngredients[item.ingredient_id]);
            return `
              <li
                class="shopping-item ${isChecked ? 'is-checked' : ''}"
                data-toggle-ingredient="${item.ingredient_id}"
              >
                <div class="shopping-item-left">
                  <input
                    type="checkbox"
                    class="shopping-checkbox"
                    aria-label="Marcar ${escapeHtml(item.name)}"
                    ${isChecked ? 'checked' : ''}
                  />
                  <div>
                    <div class="shopping-item-name">${escapeHtml(item.name)}</div>
                    <div class="shopping-item-sub">
                      Usado en ${item.used_in_meals} ${item.used_in_meals === 1 ? 'toma pendiente' : 'tomas pendientes'}${item.supermarket_equivalent ? ` · <span class="shopping-item-equiv">${escapeHtml(item.supermarket_equivalent)}</span>` : ''}
                    </div>
                  </div>
                </div>
                <span class="shopping-item-qty tabular-nums">${item.total_amount} ${escapeHtml(item.unit)}</span>
              </li>
            `;
          }).join('')}
        </ul>
      </section>
    `;
  }).join('');

  let customBlockHTML = '';
  if (state.customShoppingItems.length > 0) {
    state.customShoppingItems.forEach(ci => {
      visibleTotal++;
      if (ci.checked) checkedCount++;
    });

    customBlockHTML = `
      <section class="aisle-block" style="border-color: var(--accent-olive);">
        <header class="aisle-header">
          <h3 class="aisle-title">Artículos Propios / Desayuno y Hogar</h3>
          <span class="aisle-count tabular-nums">${state.customShoppingItems.length} extras</span>
        </header>
        <ul class="shopping-list-items">
          ${state.customShoppingItems.map(ci => `
            <li
              class="shopping-item ${ci.checked ? 'is-checked' : ''}"
              data-toggle-custom-shopping="${ci.id}"
            >
              <div class="shopping-item-left">
                <input
                  type="checkbox"
                  class="shopping-checkbox"
                  aria-label="Marcar ${escapeHtml(ci.name)}"
                  ${ci.checked ? 'checked' : ''}
                />
                <div>
                  <div class="shopping-item-name">${escapeHtml(ci.name)}</div>
                  <div class="shopping-item-sub">Añadido manualmente</div>
                </div>
              </div>
              <button
                type="button"
                class="btn-ghost"
                style="padding: 0.2rem 0.5rem; font-size: 0.75rem;"
                data-delete-custom-shopping="${ci.id}"
                aria-label="Eliminar ${escapeHtml(ci.name)}"
              >
                Quitar
              </button>
            </li>
          `).join('')}
        </ul>
      </section>
    `;
  }

  if (summaryEl) {
    const pantryNote = state.hidePantryBasics ? ' (básicos de despensa ocultos)' : '';
    const pendingNote = !state.showCompletedInShoppingList && aggregated.completed_meals_excluded > 0
      ? ` · ${aggregated.pending_meals_included} tomas pendientes (${aggregated.completed_meals_excluded} cumplidas descontadas)`
      : ` · ${aggregated.pending_meals_included} tomas incluidas`;
    summaryEl.textContent = `${visibleTotal} artículos para ${state.diners} ${state.diners === 1 ? 'comensal' : 'comensales'}${pendingNote}${pantryNote} · ${checkedCount} marcados en carrito`;
  }

  if (visibleTotal === 0 && aggregated.completed_meals_excluded >= 14) {
    containerEl.innerHTML = `
      <div class="aisle-block" style="grid-column: 1 / -1; padding: 2rem; text-align: center;">
        <h3 class="aisle-title">¡Has completado las 14 comidas de esta semana!</h3>
        <p class="slot-meta-line" style="margin: 0.5rem 0 1rem;">No quedan ingredientes pendientes por comprar. Puedes generar una nueva semana o pulsar el botón superior para ver los ingredientes de las 14 tomas.</p>
      </div>
    `;
    return;
  }

  containerEl.innerHTML = customBlockHTML + aislesHTML;
}

function handleAddCustomShoppingItem(event) {
  event.preventDefault();
  const inputEl = document.getElementById('custom-shopping-input');
  if (!inputEl) return;
  const text = inputEl.value.trim();
  if (!text) {
    showToast('Escribe el nombre del artículo que quieres añadir a tu lista.');
    return;
  }
  state.customShoppingItems.unshift({
    id: String(Date.now()),
    name: text,
    checked: false
  });
  saveCustomShopping();
  inputEl.value = '';
  renderShoppingListView();
  pushFamilySyncToServer();
  showToast(`Añadido "${text}" a tu lista de la compra.`);
}

async function copyShoppingListForWhatsApp() {
  const aggregated = aggregateShoppingList(
    state.planMap,
    state.diners,
    RECIPES_DB,
    INGREDIENTS_DB,
    state.preferences,
    state.ingredientOverrides,
    {
      completedSlots: state.completedSlots,
      batchLeftoverLinks: state.batchLeftoverLinks,
      includeCompleted: state.showCompletedInShoppingList
    }
  );
  const lines = [
    `*LISTA DE LA COMPRA — MEDDIET PRO*`,
    `Estación: ${capitalize(state.season)} · Comensales: ${state.diners} · Tomas pendientes: ${aggregated.pending_meals_included}`,
    `--------------------------------`
  ];

  if (state.customShoppingItems.length > 0) {
    lines.push(`\n*ARTÍCULOS PROPIOS / EXTRAS*`);
    for (const ci of state.customShoppingItems) {
      const checkMark = ci.checked ? '[x]' : '[ ]';
      lines.push(`${checkMark} ${ci.name}`);
    }
  }

  for (const aisle of AISLES_ORDER) {
    const rawItems = aggregated.aisles[aisle] || [];
    const items = state.hidePantryBasics
      ? rawItems.filter(it => !PANTRY_BASIC_INGREDIENT_IDS.has(it.ingredient_id))
      : rawItems;
    if (!items.length) continue;
    lines.push(`\n*${aisle.toUpperCase()}*`);
    for (const item of items) {
      const checkMark = state.checkedIngredients[item.ingredient_id] ? '[x]' : '[ ]';
      const equivTxt = item.supermarket_equivalent ? ` (${item.supermarket_equivalent})` : '';
      lines.push(`${checkMark} ${item.name}: *${item.total_amount} ${item.unit}*${equivTxt}`);
    }
  }

  const text = lines.join('\n');
  try {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      await navigator.clipboard.writeText(text);
    }
    showToast('Lista de la compra copiada en formato WhatsApp.');
  } catch (_) {
    showToast('Lista generada lista para compartir.');
  }
}

/**
 * Renderiza el Asistente Dominical de Batch Cooking.
 */
function renderBatchCookingView() {
  const containerEl = document.getElementById('batch-cooking-timeline');
  if (!containerEl) return;

  const steps = generateBatchCookingPlan(
    state.planMap,
    state.diners,
    RECIPES_DB,
    state.preferences,
    state.batchLeftoverLinks
  );

  containerEl.innerHTML = steps.map(s => `
    <article class="batch-step-card">
      <div class="batch-step-header">
        <span class="batch-step-number">${escapeHtml(s.phase)}</span>
        <span class="batch-step-duration tabular-nums">${escapeHtml(s.duration)}</span>
      </div>
      <h3 class="batch-step-title">${escapeHtml(s.title)}</h3>
      <p class="batch-step-desc">${escapeHtml(s.description)}</p>
      <p class="slot-meta-line" style="padding-top: 0.45rem; border-top: 1px solid var(--border-hairline);">
        <strong>Platos adelantados:</strong> ${escapeHtml(s.related_dishes)}
      </p>
    </article>
  `).join('');
}

/**
 * ============================================================================
 * GENERADORES DE PDF PARA IMPRIMIR:
 * 1) PDF Calendario Semanal en Folio Apaisado para poner en la Nevera (A4 Landscape)
 * 2) PDF Cuaderno de Comidas y Recetas Detalladas Paso a Paso (A4 Portrait)
 * ============================================================================
 */
function buildFridgeLandscapeHTML() {
  const evaluation = evaluateWeeklyPlan(state.planMap, state.preferences);
  const { days, compliance } = evaluation;

  return `
    <div style="font-family: 'Plus Jakarta Sans', sans-serif; color: #1C231D;">
      <div style="display: flex; justify-content: space-between; align-items: flex-end; border-bottom: 2px solid #3A5F32; padding-bottom: 0.5rem; margin-bottom: 0.75rem;">
        <div>
          <h2 style="font-family: 'Fraunces', Georgia, serif; font-size: 1.35rem; margin: 0; color: #1C231D;">
            MedDiet Pro — Calendario Semanal de Comidas (Nevera · Folio Apaisado)
          </h2>
          <p style="font-size: 0.78rem; color: #4E584F; margin: 0.15rem 0 0;">
            Estación: <strong>${capitalize(state.season)}</strong> · Raciones calculadas para: <strong>${state.diners} ${state.diners === 1 ? 'comensal' : 'comensales'}</strong> · Exclusiones: <strong>0% Marisco, 0% Bacalao, 0% Rape</strong>
          </p>
        </div>
        <div style="text-align: right; font-size: 0.76rem; color: #3A5F32; font-weight: 700;">
          Media diaria: ${compliance.avg_daily_kcal} kcal/día<br/>
          ${compliance.legume_lunches} Legumbres · ${compliance.fish_dinners} Pescados · 0 Repeticiones
        </div>
      </div>

      <table class="fridge-calendar-table">
        <thead>
          <tr>
            ${DAYS_ORDER.map(d => `
              <th>
                <div style="display: flex; justify-content: space-between; align-items: baseline;">
                  <span>${DAY_LABELS[d]}</span>
                  <span style="font-size: 0.68rem; font-weight: 600; color: #4E584F;">${days[d].daily_kcal} kcal</span>
                </div>
              </th>
            `).join('')}
          </tr>
        </thead>
        <tbody>
          <tr>
            ${DAYS_ORDER.map(d => {
              const r = days[d].comida;
              return `
                <td>
                  <span class="fridge-slot-type">Comida (Mediodía) · ${CATEGORY_LABELS[r.category]}</span>
                  <div class="fridge-slot-name">${escapeHtml(r.name)}</div>
                  <div class="fridge-slot-meta">${r.kcal} kcal · ${r.protein_g}g P · ${r.prep_minutes} min · ${escapeHtml(r.difficulty || 'Fácil')}</div>
                </td>
              `;
            }).join('')}
          </tr>
          <tr>
            ${DAYS_ORDER.map(d => {
              const r = days[d].cena;
              return `
                <td>
                  <span class="fridge-slot-type">Cena (Noche) · ${CATEGORY_LABELS[r.category]}</span>
                  <div class="fridge-slot-name">${escapeHtml(r.name)}</div>
                  <div class="fridge-slot-meta">${r.kcal} kcal · ${r.protein_g}g P · ${r.prep_minutes} min · ${escapeHtml(r.difficulty || 'Fácil')}</div>
                </td>
              `;
            }).join('')}
          </tr>
        </tbody>
      </table>

      <p style="font-size: 0.72rem; color: #4E584F; margin-top: 0.55rem;">
        * Pauta hipocalórica mediterránea: incluye desayuno y tentempié saludable (+690 kcal/día). Cocciones con AOVE medido (máx. 10 ml por toma).
      </p>
    </div>
  `;
}

function buildRecipesBookletHTML() {
  const evaluation = evaluateWeeklyPlan(state.planMap, state.preferences, state.preferences, {
    ingredientOverrides: state.ingredientOverrides,
    batchLeftoverLinks: state.batchLeftoverLinks
  });
  const { days } = evaluation;
  const ingById = new Map(INGREDIENTS_DB.map(i => [i.id, i]));

  const slotsHTML = [];
  for (const day of DAYS_ORDER) {
    for (const mealType of ['comida', 'cena']) {
      const recipe = days[day][mealType];
      const mealName = mealType === 'comida' ? 'Comida (Mediodía)' : 'Cena (Noche)';

      const ingsList = recipe.ingredients.map(ri => {
        const ing = ingById.get(ri.ingredient_id);
        if (!ing) return '';
        const scaled = formatGastronomicAmount(ri.amount_per_diner * state.diners, ing.unit, ing.rounding_step);
        return `<li><strong>${escapeHtml(ing.name)}:</strong> ${scaled} ${escapeHtml(ing.unit)} ${ri.notes ? `<em>(${escapeHtml(ri.notes)})</em>` : ''}</li>`;
      }).join('');

      const stepsList = recipe.steps.map(st => {
        const mins = Math.round((st.timer_seconds || 60) / 60);
        return `<li><strong>Paso ${st.step_number} (${mins} min):</strong> ${escapeHtml(st.instruction)}</li>`;
      }).join('');

      slotsHTML.push(`
        <article class="booklet-recipe-sheet">
          <div class="booklet-recipe-header">
            <div>
              <span style="font-size: 0.72rem; font-weight: 700; text-transform: uppercase; color: #3A5F32;">
                ${DAY_LABELS[day]} · ${mealName} · ${CATEGORY_LABELS[recipe.category]}
              </span>
              <h3 style="font-family: 'Fraunces', Georgia, serif; font-size: 1.05rem; margin: 0.1rem 0 0; color: #1C231D;">
                ${escapeHtml(recipe.name)}
              </h3>
            </div>
            <div style="font-family: 'JetBrains Mono', monospace; font-size: 0.74rem; color: #4E584F;">
              ${recipe.kcal} kcal · ${recipe.protein_g}g Prot · ${recipe.carbs_g}g HC · ${recipe.fat_g}g Grasa · ${recipe.prep_minutes} min · ★${recipe.rating || 4.8}
            </div>
          </div>

          <div class="booklet-cols">
            <div>
              <strong style="font-size: 0.78rem; display: block; margin-bottom: 0.3rem;">
                Ingredientes exactos (${state.diners} ${state.diners === 1 ? 'comensal' : 'comensales'}):
              </strong>
              <ul style="padding-left: 1.1rem; margin: 0; line-height: 1.45;">
                ${ingsList}
              </ul>
            </div>
            <div>
              <strong style="font-size: 0.78rem; display: block; margin-bottom: 0.3rem;">
                Elaboración paso a paso (${escapeHtml(recipe.cooking_method)}):
              </strong>
              <ol style="padding-left: 1.1rem; margin: 0 0 0.45rem; line-height: 1.45;">
                ${stepsList}
              </ol>
              <p style="font-size: 0.74rem; background: #F2EEE6; padding: 0.35rem 0.55rem; border-radius: 4px; margin: 0;">
                <strong>Truco Hipocalórico:</strong> ${escapeHtml(recipe.chef_tip)}
              </p>
            </div>
          </div>
        </article>
      `);
    }
  }

  return `
    <div style="font-family: 'Plus Jakarta Sans', sans-serif; color: #1C231D;">
      <div style="margin-bottom: 1.25rem;">
        ${buildFridgeLandscapeHTML()}
      </div>
      <h2 style="font-family: 'Fraunces', Georgia, serif; font-size: 1.25rem; border-bottom: 2px solid #3A5F32; padding-bottom: 0.4rem; margin: 1.25rem 0 0.85rem; color: #1C231D;">
        Recetario Detallado Paso a Paso de la Semana (14 Comidas y Cenas)
      </h2>
      ${slotsHTML.join('')}
    </div>
  `;
}

function renderHiddenPrintContainers() {
  const fridgeEl = document.getElementById('printable-fridge-sheet');
  const bookletEl = document.getElementById('printable-recipes-booklet');
  if (fridgeEl) fridgeEl.innerHTML = buildFridgeLandscapeHTML();
  if (bookletEl) bookletEl.innerHTML = buildRecipesBookletHTML();
}

function setPagePrintOrientationCSS(isLandscape) {
  let styleEl = document.getElementById('dynamic-page-orientation');
  if (!styleEl) {
    styleEl = document.createElement('style');
    styleEl.id = 'dynamic-page-orientation';
    document.head.appendChild(styleEl);
  }
  styleEl.textContent = isLandscape
    ? '@media print { @page { size: A4 landscape; margin: 8mm; } }'
    : '@media print { @page { size: A4 portrait; margin: 10mm; } }';
}

function openPdfPreviewModal(mode) {
  state.activePdfMode = mode;
  renderHiddenPrintContainers();

  const modal = document.getElementById('pdf-preview-modal');
  const titleEl = document.getElementById('pdf-modal-title');
  const subEl = document.getElementById('pdf-modal-subtitle');
  const bodyEl = document.getElementById('pdf-preview-modal-body');
  if (!modal || !bodyEl) return;

  const isLandscape = mode === 'fridge-landscape';
  setPagePrintOrientationCSS(isLandscape);
  document.body.setAttribute('data-print-mode', mode);

  if (titleEl) {
    titleEl.textContent = isLandscape
      ? 'PDF 1: Calendario Semanal en Folio Apaisado para la Nevera (A4 Horizontal)'
      : 'PDF 2: Calendario + 14 Recetas Detalladas Paso a Paso para Imprimir (A4 Vertical)';
  }
  if (subEl) {
    subEl.textContent = isLandscape
      ? 'Formato apaisado optimizado en 1 folio horizontal con las 14 comidas, calorías y tiempos para pegar en la puerta de la nevera.'
      : `Incluye el cuadro resumen semanal + las 14 fichas de recetas completas paso a paso con ingredientes calculados para ${state.diners} ${state.diners === 1 ? 'comensal' : 'comensales'}.`;
  }

  bodyEl.innerHTML = `
    <div class="pdf-preview-frame">
      ${isLandscape ? buildFridgeLandscapeHTML() : buildRecipesBookletHTML()}
    </div>
  `;

  modal.classList.add('is-open');
}

function triggerBrowserPdfPrint() {
  const isLandscape = state.activePdfMode === 'fridge-landscape';
  setPagePrintOrientationCSS(isLandscape);
  document.body.setAttribute('data-print-mode', state.activePdfMode);
  renderHiddenPrintContainers();
  window.print();
}

function downloadStandalonePrintableDocument() {
  const isLandscape = state.activePdfMode === 'fridge-landscape';
  const contentHTML = isLandscape ? buildFridgeLandscapeHTML() : buildRecipesBookletHTML();
  const fileName = isLandscape
    ? `meddiet-calendario-nevera-apaisado-${state.season}.html`
    : `meddiet-recetario-semanal-paso-a-paso-${state.season}.html`;

  const standaloneHTML = `<!doctype html>
<html lang="es">
<head>
  <meta charset="UTF-8" />
  <title>${isLandscape ? 'Calendario Semanal Nevera (Apaisado) — MedDiet Pro' : 'Menú y Recetas Paso a Paso — MedDiet Pro'}</title>
  <style>
    @page { size: A4 ${isLandscape ? 'landscape' : 'portrait'}; margin: ${isLandscape ? '8mm' : '10mm'}; }
    body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; color: #1C231D; background: #FFFFFF; margin: 0; padding: 12px; }
    .no-print-bar { background: #EBF1E8; border: 1px solid #3A5F32; padding: 10px 14px; border-radius: 6px; margin-bottom: 14px; display: flex; justify-content: space-between; align-items: center; }
    .print-btn { background: #3A5F32; color: #fff; border: none; padding: 8px 16px; border-radius: 4px; font-weight: 700; cursor: pointer; }
    .fridge-calendar-table { width: 100%; border-collapse: collapse; table-layout: fixed; font-size: 11px; }
    .fridge-calendar-table th, .fridge-calendar-table td { border: 1px solid #999; padding: 6px; vertical-align: top; text-align: left; }
    .fridge-calendar-table th { background-color: #EBF1E8; font-size: 12px; }
    .fridge-slot-type { font-size: 9.5px; font-weight: 700; text-transform: uppercase; color: #3A5F32; display: block; margin-bottom: 2px; }
    .fridge-slot-name { font-weight: 700; font-size: 11.5px; margin-bottom: 3px; }
    .fridge-slot-meta { font-family: monospace; font-size: 9.5px; color: #4E584F; }
    .booklet-recipe-sheet { border: 1px solid #999; border-radius: 6px; padding: 10px 12px; margin-bottom: 10px; page-break-inside: avoid; break-inside: avoid; }
    .booklet-recipe-header { border-bottom: 1px solid #ddd; padding-bottom: 4px; margin-bottom: 6px; display: flex; justify-content: space-between; align-items: baseline; }
    .booklet-cols { display: grid; grid-template-columns: 1fr 1.45fr; gap: 12px; font-size: 11.5px; }
    @media print { .no-print-bar { display: none !important; } body { padding: 0; } }
  </style>
</head>
<body>
  <div class="no-print-bar">
    <span><strong>Documento listo para imprimir o guardar como PDF (${isLandscape ? 'Folio A4 Apaisado / Horizontal' : 'Folio A4 Vertical Paso a Paso'})</strong></span>
    <button class="print-btn" onclick="window.print()">Imprimir / Guardar como PDF</button>
  </div>
  ${contentHTML}
</body>
</html>`;

  const blob = new Blob([standaloneHTML], { type: 'text/html;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = fileName;
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
  showToast(`Descargado "${fileName}" listo para imprimir o guardar en PDF.`);
}

/**
 * ============================================================================
 * CENTRO DE BACKUPS (EXPORTAR / IMPORTAR JSON COMPLETO) Y GESTIÓN DE FAVORITOS
 * ============================================================================
 */
function buildBackupPayload() {
  return {
    app: 'MedDiet Pro',
    version: '3.0',
    exported_at: new Date().toISOString(),
    season: state.season,
    diners: state.diners,
    preferences: state.preferences,
    favorites: state.favorites,
    locked_slots: state.lockedSlots,
    custom_shopping_items: state.customShoppingItems,
    clinical_profile: state.clinicalProfile,
    completed_slots: state.completedSlots,
    ingredient_overrides: state.ingredientOverrides,
    batch_leftover_links: state.batchLeftoverLinks,
    weekly_plan: state.planMap,
    saved_menus: state.savedMenus,
    checked_ingredients: state.checkedIngredients
  };
}

function openBackupModal() {
  const modal = document.getElementById('backup-modal');
  if (!modal) return;
  renderBackupModalBody();
  modal.classList.add('is-open');
}

function renderBackupModalBody() {
  const bodyEl = document.getElementById('backup-modal-body');
  if (!bodyEl) return;

  const favRecipes = RECIPES_DB.filter(r => state.favorites.includes(r.id));
  const payloadStr = JSON.stringify(buildBackupPayload(), null, 2);

  bodyEl.innerHTML = `
    <div class="pref-input-grid">
      <div class="pref-section">
        <h3 class="pref-section-title">Exportar Copia de Seguridad Completa (.JSON)</h3>
        <p class="pref-section-desc">
          Descarga en un archivo ligero todas tus opciones de días, tus ${state.favorites.length} comidas favoritas, la semana actual y tus ${state.savedMenus.length} menús semanales guardados.
        </p>
        <div style="display: flex; flex-wrap: wrap; gap: 0.5rem; margin-top: 0.35rem;">
          <button type="button" class="btn-primary" id="download-backup-json-btn">
            Descargar Archivo Backup (.json)
          </button>
          <button type="button" class="btn-secondary" id="copy-backup-json-btn">
            Copiar JSON al Portapapeles
          </button>
        </div>
        <textarea
          readonly
          class="pref-textarea tabular-nums"
          style="margin-top: 0.5rem; font-size: 0.74rem; min-height: 110px;"
          aria-label="Contenido JSON de la copia de seguridad"
        >${escapeHtml(payloadStr)}</textarea>
      </div>

      <div class="pref-section">
        <h3 class="pref-section-title">Restaurar / Importar Backup desde Archivo o Texto</h3>
        <p class="pref-section-desc">
          Selecciona un archivo <code>.json</code> exportado previamente o pega el contenido para recuperar tus opciones, favoritos y menús en cualquier dispositivo.
        </p>
        <div style="display: flex; flex-wrap: wrap; gap: 0.5rem; align-items: center;">
          <label class="btn-secondary" style="cursor: pointer;">
            Seleccionar archivo .JSON
            <input type="file" id="import-backup-file-input" accept=".json,application/json" style="display: none;" />
          </label>
        </div>
        <textarea
          id="import-backup-text-input"
          class="pref-textarea tabular-nums"
          style="margin-top: 0.5rem; font-size: 0.74rem; min-height: 82px;"
          placeholder="O pega aquí el código JSON de tu copia de seguridad..."
        ></textarea>
        <div>
          <button type="button" class="btn-primary" id="restore-backup-text-btn">
            Restaurar Copia de Seguridad
          </button>
        </div>
      </div>
    </div>

    <div class="pref-section">
      <h3 class="pref-section-title">Tus Platos Favoritos Guardados (★ ${favRecipes.length})</h3>
      <p class="pref-section-desc">
        Los platos marcados con ★ tienen prioridad al generar nuevas semanas y al ordenar opciones.
      </p>
      ${favRecipes.length === 0 ? `
        <p class="slot-meta-line">Aún no has marcado platos favoritos. Pulsa el icono ☆ en cualquier receta para añadirla.</p>
      ` : `
        <div style="display: grid; grid-template-columns: repeat(auto-fill, minmax(250px, 1fr)); gap: 0.65rem; margin-top: 0.35rem;">
          ${favRecipes.map(r => `
            <div style="background: var(--bg-surface); border: 1px solid var(--border-hairline); border-radius: var(--radius-sm); padding: 0.65rem 0.8rem; display: flex; justify-content: space-between; align-items: center; gap: 0.5rem;">
              <div>
                <strong style="font-size: 0.84rem; display: block;">${escapeHtml(r.name)}</strong>
                <span class="slot-meta-line tabular-nums">${CATEGORY_LABELS[r.category]} · ${r.kcal} kcal · ${r.prep_minutes}m</span>
              </div>
              <div style="display: flex; gap: 0.35rem;">
                <button type="button" class="btn-ghost" data-open-recipe="${r.id}">Ver</button>
                <button type="button" class="fav-star-btn is-fav" data-toggle-favorite="${r.id}" title="Quitar de favoritos">★</button>
              </div>
            </div>
          `).join('')}
        </div>
      `}
    </div>
  `;

  const fileInput = document.getElementById('import-backup-file-input');
  if (fileInput) {
    fileInput.addEventListener('change', handleBackupFileUpload);
  }
}

function downloadBackupJsonFile() {
  const payload = JSON.stringify(buildBackupPayload(), null, 2);
  const dateStr = new Date().toISOString().slice(0, 10);
  const blob = new Blob([payload], { type: 'application/json;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `meddiet-pro-backup-${dateStr}.json`;
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
  showToast('Copia de seguridad (.json) descargada correctamente.');
}

async function copyBackupJsonToClipboard() {
  const payload = JSON.stringify(buildBackupPayload(), null, 2);
  try {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      await navigator.clipboard.writeText(payload);
    }
    showToast('Backup JSON copiado al portapapeles.');
  } catch (_) {
    showToast('Copia lista en el cuadro de texto.');
  }
}

function restoreFromBackupObject(data) {
  if (!data || typeof data !== 'object') {
    showToast('El archivo de backup no tiene un formato válido.');
    return;
  }

  if (data.season && ['primavera', 'verano', 'otono', 'invierno'].includes(data.season)) {
    state.season = data.season;
    localStorage.setItem(STORAGE_KEYS.SEASON, state.season);
  }
  if (data.diners) {
    state.diners = Math.max(1, Math.min(12, Number(data.diners) || 2));
    localStorage.setItem(STORAGE_KEYS.DINERS, String(state.diners));
  }
  if (data.preferences && typeof data.preferences === 'object') {
    state.preferences = {
      ...structuredClone(DEFAULT_USER_PREFERENCES),
      ...data.preferences
    };
    savePreferencesToStorage();
  }
  if (Array.isArray(data.favorites)) {
    state.favorites = data.favorites.map(Number).filter(n => n >= 1 && n <= 200);
    saveFavoritesToStorage();
  }
  if (data.weekly_plan && data.weekly_plan.lunes) {
    state.planMap = structuredClone(data.weekly_plan);
    savePlanToStorage();
  }
  if (Array.isArray(data.saved_menus)) {
    state.savedMenus = data.saved_menus;
    saveMenusToStorage();
  }
  if (data.checked_ingredients && typeof data.checked_ingredients === 'object') {
    state.checkedIngredients = data.checked_ingredients;
    saveCheckedIngredients();
  }
  if (data.locked_slots && typeof data.locked_slots === 'object') {
    state.lockedSlots = data.locked_slots;
    saveLockedSlots();
  }
  if (Array.isArray(data.custom_shopping_items)) {
    state.customShoppingItems = data.custom_shopping_items;
    saveCustomShopping();
  }
  if (data.clinical_profile && typeof data.clinical_profile === 'object') {
    state.clinicalProfile = { ...state.clinicalProfile, ...data.clinical_profile };
    saveClinicalProfile();
  }
  if (data.completed_slots && typeof data.completed_slots === 'object') {
    state.completedSlots = data.completed_slots;
    saveCompletedSlots();
  }
  if (data.ingredient_overrides && typeof data.ingredient_overrides === 'object') {
    state.ingredientOverrides = data.ingredient_overrides;
    saveIngredientOverrides();
  }
  if (data.batch_leftover_links && typeof data.batch_leftover_links === 'object') {
    state.batchLeftoverLinks = data.batch_leftover_links;
    saveBatchLeftoverLinks();
  }

  renderAll();
  renderBackupModalBody();
  showToast('¡Copia de seguridad restaurada con éxito!');
}

function handleBackupFileUpload(event) {
  const file = event.target?.files?.[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = () => {
    try {
      const parsed = JSON.parse(String(reader.result || '{}'));
      restoreFromBackupObject(parsed);
    } catch (_) {
      showToast('Error al leer el archivo JSON de backup.');
    }
  };
  reader.readAsText(file);
}

/**
 * ============================================================================
 * MODAL 8: CALCULADORA CLÍNICA (MIFFLIN-ST JEOR / IMC) Y AUDITORÍA DE MACROS
 * ============================================================================
 */
function openClinicalCalculatorModal() {
  const modal = document.getElementById('clinical-calculator-modal');
  if (!modal) return;
  renderClinicalCalculatorBody();
  modal.classList.add('is-open');
}

function renderClinicalCalculatorBody() {
  const bodyEl = document.getElementById('clinical-modal-body');
  if (!bodyEl) return;

  const p = state.clinicalProfile;
  const clinical = calculateClinicalTargets(p);
  const evaluation = evaluateWeeklyPlan(state.planMap, state.preferences);
  const { compliance } = evaluation;

  bodyEl.innerHTML = `
    <div class="pref-input-grid">
      <div class="pref-section">
        <h3 class="pref-section-title">1. Tus Parámetros Antropométricos (Mifflin-St Jeor)</h3>
        <p class="pref-section-desc">
          Introduce tus datos para calcular tu Gasto Energético Total (GET), tu IMC y el déficit calórico clínico seguro recomendado por la SEEDO.
        </p>

        <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(140px, 1fr)); gap: 0.65rem; margin-top: 0.35rem;">
          <div>
            <label for="calc-sex-select" class="slot-meta-line" style="display:block; margin-bottom:0.25rem;"><strong>Sexo biológico</strong></label>
            <select id="calc-sex-select" class="search-input" style="width: 100%; min-width: 0;">
              <option value="female" ${p.sex === 'female' ? 'selected' : ''}>Mujer</option>
              <option value="male" ${p.sex === 'male' ? 'selected' : ''}>Hombre</option>
            </select>
          </div>
          <div>
            <label for="calc-age-input" class="slot-meta-line" style="display:block; margin-bottom:0.25rem;"><strong>Edad (años)</strong></label>
            <input type="number" id="calc-age-input" class="search-input tabular-nums" style="width: 100%; min-width: 0;" min="18" max="95" value="${p.age}" />
          </div>
          <div>
            <label for="calc-weight-input" class="slot-meta-line" style="display:block; margin-bottom:0.25rem;"><strong>Peso actual (kg)</strong></label>
            <input type="number" id="calc-weight-input" class="search-input tabular-nums" style="width: 100%; min-width: 0;" min="40" max="220" step="0.5" value="${p.weight_kg}" />
          </div>
          <div>
            <label for="calc-height-input" class="slot-meta-line" style="display:block; margin-bottom:0.25rem;"><strong>Altura (cm)</strong></label>
            <input type="number" id="calc-height-input" class="search-input tabular-nums" style="width: 100%; min-width: 0;" min="135" max="220" value="${p.height_cm}" />
          </div>
        </div>

        <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 0.65rem; margin-top: 0.5rem;">
          <div>
            <label for="calc-activity-select" class="slot-meta-line" style="display:block; margin-bottom:0.25rem;"><strong>Actividad física semanal</strong></label>
            <select id="calc-activity-select" class="search-input" style="width: 100%; min-width: 0;">
              <option value="1.2" ${Number(p.activity_factor) === 1.2 ? 'selected' : ''}>Sedentario (oficina, pocos pasos)</option>
              <option value="1.375" ${Number(p.activity_factor) === 1.375 ? 'selected' : ''}>Ligera (caminar 1-3 días/sem)</option>
              <option value="1.55" ${Number(p.activity_factor) === 1.55 ? 'selected' : ''}>Moderada (deporte 3-5 días/sem)</option>
              <option value="1.725" ${Number(p.activity_factor) === 1.725 ? 'selected' : ''}>Intensa (entrenamiento 6 días/sem)</option>
            </select>
          </div>
          <div>
            <label for="calc-deficit-select" class="slot-meta-line" style="display:block; margin-bottom:0.25rem;"><strong>Déficit calórico objetivo</strong></label>
            <select id="calc-deficit-select" class="search-input" style="width: 100%; min-width: 0;">
              <option value="350" ${Number(p.deficit_kcal) === 350 ? 'selected' : ''}>Suave (-350 kcal/día · sin hambre)</option>
              <option value="450" ${Number(p.deficit_kcal) === 450 ? 'selected' : ''}>Clínico estándar (-450 kcal/día)</option>
              <option value="550" ${Number(p.deficit_kcal) === 550 ? 'selected' : ''}>Intensivo seguro (-550 kcal/día)</option>
            </select>
          </div>
        </div>

        <div style="margin-top: 0.65rem;">
          <button type="button" class="btn-primary" id="recalculate-clinical-btn">
            Calcular y Guardar Perfil Clínico
          </button>
        </div>
      </div>

      <div class="pref-section" style="border-color: var(--accent-olive);">
        <h3 class="pref-section-title">2. Diagnóstico Clínico y Pauta Recomendada</h3>
        <div class="macros-grid" style="margin-top: 0.25rem;">
          <div class="macro-item">
            <div class="macro-label">IMC (${escapeHtml(clinical.bmi_category)})</div>
            <div class="macro-val tabular-nums">${clinical.bmi} kg/m²</div>
          </div>
          <div class="macro-item">
            <div class="macro-label">Metabolismo Basal / Total</div>
            <div class="macro-val tabular-nums">${clinical.bmr_kcal} / ${clinical.tdee_kcal} kcal</div>
          </div>
          <div class="macro-item">
            <div class="macro-label">Objetivo Hipocalórico Pautado</div>
            <div class="macro-val tabular-nums" style="color: var(--accent-olive);">${clinical.target_kcal} kcal/día</div>
          </div>
          <div class="macro-item">
            <div class="macro-label">Pérdida Grasa / Agua Diaria</div>
            <div class="macro-val tabular-nums">-${clinical.estimated_weekly_loss_kg} kg/sem · ${clinical.recommended_water_liters} L</div>
          </div>
        </div>
        <p class="slot-meta-line" style="margin-top: 0.5rem;">
          Tu menú semanal actual promedia <strong>${compliance.avg_daily_kcal} kcal/día</strong> (diferencia de <strong>${compliance.avg_daily_kcal - clinical.target_kcal > 0 ? '+' : ''}${compliance.avg_daily_kcal - clinical.target_kcal} kcal</strong> respecto a tu objetivo calculado).
        </p>
      </div>
    </div>

    <div class="pref-section">
      <h3 class="pref-section-title">3. Auditoría de Macronutrientes de tu Menú Semanal Actual (Media Diaria)</h3>
      <p class="pref-section-desc">
        Distribución real calculada sumando tus 14 comidas/cenas planificadas + desayuno y tentempié mediterráneo pautado:
      </p>
      <div class="macros-grid" style="grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));">
        <div class="macro-item">
          <div class="macro-label">Proteínas Magras (Saciantes)</div>
          <div class="macro-val tabular-nums">${compliance.avg_daily_protein_g} g/día (${compliance.protein_pct}%)</div>
          <span class="slot-meta-line">Óptimo preservación muscular</span>
        </div>
        <div class="macro-item">
          <div class="macro-label">Hidratos Complejos (Bajo IG)</div>
          <div class="macro-val tabular-nums">${compliance.avg_daily_carbs_g} g/día (${compliance.carbs_pct}%)</div>
          <span class="slot-meta-line">Legumbres, huerta y grano entero</span>
        </div>
        <div class="macro-item">
          <div class="macro-label">Grasas Cardiosaludables (AOVE / Omega-3)</div>
          <div class="macro-val tabular-nums">${compliance.avg_daily_fat_g} g/día (${compliance.fat_pct}%)</div>
          <span class="slot-meta-line">Aceite de oliva virgen extra medido</span>
        </div>
      </div>
    </div>
  `;
}

function handleSaveClinicalCalculator() {
  const sex = document.getElementById('calc-sex-select')?.value || 'female';
  const age = Number(document.getElementById('calc-age-input')?.value || 42);
  const weightKg = Number(document.getElementById('calc-weight-input')?.value || 74);
  const heightCm = Number(document.getElementById('calc-height-input')?.value || 166);
  const activity = Number(document.getElementById('calc-activity-select')?.value || 1.375);
  const deficit = Number(document.getElementById('calc-deficit-select')?.value || 450);

  state.clinicalProfile = {
    sex: sex === 'male' ? 'male' : 'female',
    age: Math.max(18, Math.min(95, age)),
    weight_kg: Math.max(40, Math.min(220, weightKg)),
    height_cm: Math.max(135, Math.min(220, heightCm)),
    activity_factor: activity,
    deficit_kcal: deficit
  };
  saveClinicalProfile();
  renderClinicalCalculatorBody();
  const res = calculateClinicalTargets(state.clinicalProfile);
  showToast(`Perfil clínico actualizado: Objetivo ${res.target_kcal} kcal/día (-${res.estimated_weekly_loss_kg} kg/semana).`);
}

/**
 * Abre el modal de Guardado y Recuperación de Menús Semanales.
 */
function openSavedMenusModal() {
  const modal = document.getElementById('saved-menus-modal');
  if (!modal) return;
  renderSavedMenusList();
  modal.classList.add('is-open');
}

function renderSavedMenusList() {
  const listEl = document.getElementById('saved-menus-list');
  if (!listEl) return;

  if (!state.savedMenus.length) {
    listEl.innerHTML = `<p class="slot-meta-line">Aún no hay menús personalizados guardados.</p>`;
    return;
  }

  listEl.innerHTML = state.savedMenus.map(m => `
    <div class="step-item" style="flex-direction: row; align-items: center; justify-content: space-between; flex-wrap: wrap;">
      <div>
        <strong style="font-size: 0.94rem;">${escapeHtml(m.menu_name)}</strong>
        <p class="slot-meta-line tabular-nums">
          Estación: ${capitalize(m.season || 'primavera')} · ${m.diners || 2} comensales · Media: ${m.avg_daily_kcal || 1410} kcal/día
        </p>
      </div>
      <div style="display: flex; gap: 0.5rem;">
        <button type="button" class="btn-secondary" data-load-saved-menu="${m.id}">
          Cargar menú
        </button>
        <button type="button" class="btn-ghost" data-delete-saved-menu="${m.id}" aria-label="Eliminar ${escapeHtml(m.menu_name)}">
          Eliminar
        </button>
      </div>
    </div>
  `).join('');
}

async function handleSaveCurrentMenu(event) {
  event.preventDefault();
  const inputEl = document.getElementById('save-menu-name-input');
  const errorEl = document.getElementById('save-menu-error');
  if (!inputEl) return;

  const menuName = inputEl.value.trim();
  if (!menuName) {
    if (errorEl) {
      errorEl.textContent = 'Introduce un nombre descriptivo para guardar el menú semanal.';
      errorEl.style.display = 'block';
    }
    return;
  }
  if (errorEl) errorEl.style.display = 'none';

  const evalResult = evaluateWeeklyPlan(state.planMap, state.preferences);
  const newSaved = {
    id: Date.now(),
    menu_name: menuName,
    season: state.season,
    diners: state.diners,
    avg_daily_kcal: evalResult.compliance.avg_daily_kcal,
    created_at: new Date().toISOString().slice(0, 19).replace('T', ' '),
    preferences: structuredClone(state.preferences),
    plan_json: structuredClone(state.planMap)
  };

  state.savedMenus.unshift(newSaved);
  saveMenusToStorage();

  const saveApiRes = await apiFetch('api/save_menu.php', {
    method: 'POST',
    body: JSON.stringify({
      action: 'save',
      menu_name: menuName,
      season: state.season,
      diners: state.diners,
      plan: state.planMap
    })
  });

  if (saveApiRes && saveApiRes.ok && saveApiRes.saved_id) {
    newSaved.id = Number(saveApiRes.saved_id);
    saveMenusToStorage();
  }

  inputEl.value = '';
  renderSavedMenusList();
  showToast(`Menú "${menuName}" guardado correctamente.`);
}

async function handleLoadSavedMenu(menuId) {
  const numericId = Number(menuId);
  const found = state.savedMenus.find(m => Number(m.id) === numericId);
  if (!found) return;

  const planObj = typeof found.plan_json === 'string' ? JSON.parse(found.plan_json) : found.plan_json;
  if (planObj && planObj.lunes) {
    if (found.preferences) {
      state.preferences = {
        ...structuredClone(DEFAULT_USER_PREFERENCES),
        ...found.preferences
      };
      savePreferencesToStorage();
    }
    state.planMap = structuredClone(planObj);
    state.season = found.season || state.season;
    state.diners = Number(found.diners) || state.diners;
    savePlanToStorage();
    localStorage.setItem(STORAGE_KEYS.SEASON, state.season);
    localStorage.setItem(STORAGE_KEYS.DINERS, String(state.diners));
  }

  await apiFetch('api/save_menu.php', {
    method: 'POST',
    body: JSON.stringify({ action: 'load', menu_id: numericId })
  });

  closeAllModals();
  renderAll();
  showToast(`Menú "${found.menu_name}" cargado en el planificador.`);
}

async function handleDeleteSavedMenu(menuId) {
  const numericId = Number(menuId);
  state.savedMenus = state.savedMenus.filter(m => Number(m.id) !== numericId);
  saveMenusToStorage();

  await apiFetch('api/save_menu.php', {
    method: 'POST',
    body: JSON.stringify({ action: 'delete', menu_id: numericId })
  });

  renderSavedMenusList();
  showToast('Menú guardado eliminado.');
}

function closeAllModals() {
  stopActiveTimer();
  stopCookingSpeech();
  releaseCookingWakeLock();
  document.querySelectorAll('.modal-backdrop.is-open').forEach(m => {
    m.classList.remove('is-open');
  });
}

/**
 * ============================================================================
 * MODAL 9: SINCRONIZACIÓN FAMILIAR SIN REGISTRO (CÓDIGO QR EN SVG NATIVO + ENLACE CORTO + MYSQL)
 * ============================================================================
 */
function buildFamilySyncShareUrl() {
  const token = encodeFamilySyncPayload({
    season: state.season,
    diners: state.diners,
    planMap: state.planMap,
    completedSlots: state.completedSlots,
    checkedIngredients: state.checkedIngredients,
    preferences: state.preferences
  });
  if (!state.familySyncCode) {
    state.familySyncCode = generateFamilyShortCode(token);
    localStorage.setItem(STORAGE_KEYS.FAMILY_CODE, state.familySyncCode);
  }
  const baseUrl = window.location.origin + window.location.pathname;
  return {
    token,
    shortCode: state.familySyncCode,
    shareUrl: `${baseUrl}?meddiet_sync=${encodeURIComponent(token)}`
  };
}

async function pushFamilySyncToServer() {
  if (!state.familySyncCode) return;
  const { token, shortCode } = buildFamilySyncShareUrl();
  await apiFetch('api/sync_family.php', {
    method: 'POST',
    body: JSON.stringify({
      action: 'save_family_sync',
      family_code: shortCode,
      sync_token: token,
      season: state.season,
      diners: state.diners,
      plan: state.planMap,
      completed_slots: state.completedSlots,
      checked_ingredients: state.checkedIngredients,
      custom_shopping: state.customShoppingItems
    })
  });
}

async function pullFamilySyncFromServer(shortCodeInput) {
  const cleanCode = String(shortCodeInput || '').trim().toUpperCase();
  if (!cleanCode) return false;
  const res = await apiFetch(`api/sync_family.php?family_code=${encodeURIComponent(cleanCode)}`, {
    forceRetry: true
  });
  if (res && res.ok && res.sync_token) {
    const applied = applyDecodedFamilyToken(res.sync_token, cleanCode);
    if (applied) {
      showToast(`✓ Sincronizado con el código familiar ${cleanCode} en tiempo real.`);
      return true;
    }
  }
  return false;
}

function applyDecodedFamilyToken(tokenStr, optionalShortCode = '') {
  const decoded = decodeFamilySyncPayload(tokenStr);
  if (!decoded || !decoded.planMap) return false;

  state.season = decoded.season || state.season;
  state.diners = decoded.diners || state.diners;
  state.planMap = decoded.planMap;
  state.completedSlots = decoded.completedSlots || {};
  state.checkedIngredients = decoded.checkedIngredients || {};
  if (decoded.preferences) {
    state.preferences = {
      ...state.preferences,
      ...decoded.preferences
    };
    savePreferencesToStorage();
  }
  state.familySyncCode = optionalShortCode || generateFamilyShortCode(tokenStr);
  localStorage.setItem(STORAGE_KEYS.FAMILY_CODE, state.familySyncCode);
  localStorage.setItem(STORAGE_KEYS.SEASON, state.season);
  localStorage.setItem(STORAGE_KEYS.DINERS, String(state.diners));
  savePlanToStorage();
  saveCompletedSlots();
  saveCheckedIngredients();
  updateSyncStatusButton();
  renderAll();
  return true;
}

function checkIncomingUrlFamilySync() {
  try {
    const params = new URLSearchParams(window.location.search);
    const syncToken = params.get('meddiet_sync');
    const famCode = params.get('fam');
    if (syncToken) {
      const ok = applyDecodedFamilyToken(syncToken, famCode || '');
      if (ok) {
        const cleanUrl = window.location.origin + window.location.pathname;
        window.history.replaceState({}, document.title, cleanUrl);
        showToast(`📲 Menú semanal y lista de la compra familiar sincronizados (${state.familySyncCode}).`);
      }
    } else if (famCode) {
      pullFamilySyncFromServer(famCode);
    }
  } catch (_) {}
}

function openFamilySyncModal() {
  const modal = document.getElementById('family-sync-modal');
  if (!modal) return;
  renderFamilySyncModalBody();
  modal.classList.add('is-open');
  pushFamilySyncToServer();
}

function renderFamilySyncModalBody() {
  const bodyEl = document.getElementById('family-sync-modal-body');
  if (!bodyEl) return;

  const { token, shortCode, shareUrl } = buildFamilySyncShareUrl();
  // Para que el código QR sea compacto y escaneable al instante con cualquier cámara móvil
  const qrSvg = generateQrCodeSvg(shareUrl, { size: 210 });
  const completedCount = Object.keys(state.completedSlots || {}).filter(k => state.completedSlots[k]).length;
  const checkedCount = Object.keys(state.checkedIngredients || {}).filter(k => state.checkedIngredients[k]).length;

  bodyEl.innerHTML = `
    <div class="family-qr-grid">
      <div class="family-qr-box">
        ${qrSvg}
        <div class="family-short-code-badge">${escapeHtml(shortCode)}</div>
        <p class="slot-meta-line">
          Escanea este QR con la cámara de otro móvil o tablet para abrir exactamente esta semana y la lista de la compra.
        </p>
      </div>

      <div style="display: flex; flex-direction: column; gap: 1rem;">
        <div class="pref-section">
          <h3 class="pref-section-title">1. Compartir Enlace Corto o Código Familiar sin Registro</h3>
          <p class="pref-section-desc">
            Incluye los 14 platos de la semana (${capitalize(state.season)}), ${state.diners} comensales, tus ${completedCount} platos cumplidos descontados y las ${checkedCount} casillas marcadas en el supermercado.
          </p>
          <div style="display: flex; gap: 0.5rem; flex-wrap: wrap; margin-top: 0.35rem;">
            <input
              type="text"
              id="family-sync-share-url-input"
              class="search-input tabular-nums"
              style="flex: 1; font-size: 0.78rem;"
              readonly
              value="${escapeHtml(shareUrl)}"
            />
            <button type="button" class="btn-primary" id="copy-family-sync-url-btn">
              📋 Copiar Enlace Familiar
            </button>
            <button type="button" class="btn-secondary" id="whatsapp-family-sync-url-btn">
              💬 Enviar por WhatsApp
            </button>
          </div>
        </div>

        <div class="pref-section">
          <h3 class="pref-section-title">2. Sincronizar o Unirse con Código / Enlace de Otro Familiar</h3>
          <p class="pref-section-desc">
            Si tu pareja o familiar te ha enviado un enlace o un código corto (<code>FAM-XXX-XXX</code>), pégalo aquí para sincronizar vuestra compra y menú al instante:
          </p>
          <div style="display: flex; gap: 0.5rem; flex-wrap: wrap; margin-top: 0.35rem;">
            <input
              type="text"
              id="family-sync-import-input"
              class="search-input"
              style="flex: 1;"
              placeholder="Pega aquí el enlace familiar o el código FAM-XXX-XXX..."
            />
            <button type="button" class="btn-primary" id="apply-family-sync-import-btn">
              🔄 Sincronizar Ahora
            </button>
          </div>
        </div>

        <div style="display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 0.5rem;">
          <span class="slot-meta-line">
            Estado MySQL en tiempo real: <strong>${state.phpBackendAvailable ? '🟢 Conectado con servidor MySQL' : '🟢 Enlace directo QR autónomo activo'}</strong>
          </span>
          <button type="button" class="btn-secondary" id="force-server-device-sync-btn" style="font-size: 0.78rem; padding: 0.35rem 0.7rem;">
            🔄 Sincronizar con Base de Datos MySQL
          </button>
        </div>
      </div>
    </div>
  `;
}

/**
 * ============================================================================
 * MODAL 10: COCINAR DOBLE RACIÓN (×2) Y APROVECHAR SOBRAS
 * ============================================================================
 */
function openDoubleBatchModal(srcDay, srcMeal) {
  const modal = document.getElementById('double-batch-modal');
  const bodyEl = document.getElementById('double-batch-modal-body');
  const subEl = document.getElementById('double-batch-modal-subtitle');
  if (!modal || !bodyEl) return;

  const recipeId = Number(state.planMap[srcDay]?.[srcMeal] || 0);
  const recipe = RECIPES_DB.find(r => r.id === recipeId);
  if (!recipe) return;

  if (subEl) {
    subEl.textContent = `Cocinar doble ración de "${recipe.name}" el ${DAY_LABELS[srcDay]} (${srcMeal}) y repetir como sobras (3 min recalentar) otro día.`;
  }

  const srcIdx = DAYS_ORDER.indexOf(srcDay) * 2 + (srcMeal === 'cena' ? 1 : 0);
  const candidateButtons = [];

  DAYS_ORDER.forEach((d, dIdx) => {
    ['comida', 'cena'].forEach((m, mIdx) => {
      const slotIdx = dIdx * 2 + mIdx;
      if (slotIdx <= srcIdx) return;
      if (state.preferences.arroz_cubana_day === d && m === 'comida') return;
      const curId = Number(state.planMap[d]?.[m] || 0);
      const curRec = RECIPES_DB.find(r => r.id === curId);
      candidateButtons.push(`
        <div style="display: flex; justify-content: space-between; align-items: center; gap: 0.5rem; padding: 0.55rem 0.75rem; background: var(--bg-subtle); border: 1px solid var(--border-hairline); border-radius: var(--radius-sm);">
          <div>
            <strong>${DAY_LABELS[d]} (${m === 'comida' ? 'Comida' : 'Cena'})</strong>
            <span class="slot-meta-line" style="display: block;">Sustituye a: ${escapeHtml(curRec?.name || 'Plato actual')}</span>
          </div>
          <button
            type="button"
            class="btn-primary"
            style="padding: 0.32rem 0.65rem; font-size: 0.78rem;"
            data-confirm-double-batch="${srcDay}:${srcMeal}:${d}:${m}"
          >
            Asignar sobras aquí
          </button>
        </div>
      `);
    });
  });

  bodyEl.innerHTML = candidateButtons.length > 0
    ? `<div style="display: flex; flex-direction: column; gap: 0.5rem;">${candidateButtons.join('')}</div>`
    : `<p class="slot-meta-line">Elige un plato de los primeros días de la semana para poder asignar sus sobras a un día posterior.</p>`;

  modal.classList.add('is-open');
}

async function handleConfirmDoubleBatch(srcDay, srcMeal, dstDay, dstMeal) {
  const srcRecipeId = Number(state.planMap[srcDay]?.[srcMeal] || 0);
  if (!srcRecipeId) return;

  clearLeftoverLinksForSlot(dstDay, dstMeal);
  state.planMap[dstDay][dstMeal] = srcRecipeId;
  state.batchLeftoverLinks[`${dstDay}_${dstMeal}`] = `${srcDay}_${srcMeal}`;
  savePlanToStorage();
  saveBatchLeftoverLinks();
  closeAllModals();
  renderAll();
  showToast(`🍲 Doble ración activada: sobras del ${DAY_LABELS[srcDay]} asignadas al ${DAY_LABELS[dstDay]} (${dstMeal}).`);
}

async function handleClearLeftoverSlot(day, mealType) {
  clearLeftoverLinksForSlot(day, mealType);
  await handleQuickSwap(day, mealType);
}

function capitalize(str) {
  if (!str) return '';
  if (str === 'otono') return 'Otoño';
  return str.charAt(0).toUpperCase() + str.slice(1);
}

/**
 * Escapa caracteres HTML especiales para prevenir vulnerabilidades XSS en cadenas dinámicas.
 *
 * @param {*} str - Cadena o valor a escapar
 * @returns {string} Cadena sanitizada
 */
function escapeHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

/**
 * Delegación global de eventos DOM.
 */
function setupEventListeners() {
  document.addEventListener('click', async e => {
    const target = e.target;
    if (!(target instanceof Element)) return;

    // 1. Estrella de Favorito (★)
    const favBtn = target.closest('[data-toggle-favorite]');
    if (favBtn) {
      e.stopPropagation();
      toggleFavoriteRecipe(favBtn.getAttribute('data-toggle-favorite'));
      if (document.getElementById('recipe-detail-modal')?.classList.contains('is-open')) {
        openRecipeDetailModal(favBtn.getAttribute('data-toggle-favorite'));
      }
      if (document.getElementById('backup-modal')?.classList.contains('is-open')) {
        renderBackupModalBody();
      }
      return;
    }

    // 1b. Candado de fijar plato individual (🔒 / 🔓)
    const lockBtn = target.closest('[data-toggle-lock]');
    if (lockBtn) {
      e.stopPropagation();
      const [day, meal] = (lockBtn.getAttribute('data-toggle-lock') || '').split(':');
      if (day && meal) toggleSlotLock(day, meal);
      return;
    }

    // 1c. Registro diario de plato cumplido / adherencia semanal (✓ Hecho)
    const completedBtn = target.closest('[data-toggle-completed]');
    if (completedBtn) {
      e.stopPropagation();
      const [day, meal] = (completedBtn.getAttribute('data-toggle-completed') || '').split(':');
      if (day && meal) toggleCompletedSlot(day, meal);
      return;
    }
    if (target.closest('#reset-completed-slots-btn')) {
      state.completedSlots = {};
      saveCompletedSlots();
      renderPlannerView();
      renderShoppingListView();
      pushFamilySyncToServer();
      showToast('Registro de adherencia semanal reiniciado.');
      return;
    }

    // 1c-bis. Selección rápida de días (Legumbres, Carne magra, Pescado) y botón de generar en el panel superior del Planificador
    const quickLegumeBtn = target.closest('[data-quick-day-legume]');
    if (quickLegumeBtn) {
      const day = quickLegumeBtn.getAttribute('data-quick-day-legume');
      if (day) {
        const idx = state.preferences.legume_days.indexOf(day);
        if (idx >= 0) {
          state.preferences.legume_days.splice(idx, 1);
        } else {
          state.preferences.legume_days.push(day);
        }
        savePreferencesToStorage();
        renderPlannerView();
      }
      return;
    }

    const quickMeatBtn = target.closest('[data-quick-day-meat]');
    if (quickMeatBtn) {
      const day = quickMeatBtn.getAttribute('data-quick-day-meat');
      if (day) {
        if (!Array.isArray(state.preferences.meat_days)) {
          state.preferences.meat_days = ['lunes', 'miercoles', 'sabado'];
        }
        const idx = state.preferences.meat_days.indexOf(day);
        if (idx >= 0) {
          state.preferences.meat_days.splice(idx, 1);
        } else {
          state.preferences.meat_days.push(day);
        }
        savePreferencesToStorage();
        renderPlannerView();
      }
      return;
    }

    const quickFishBtn = target.closest('[data-quick-day-fish]');
    if (quickFishBtn) {
      const day = quickFishBtn.getAttribute('data-quick-day-fish');
      if (day) {
        const idx = state.preferences.fish_nights.indexOf(day);
        if (idx >= 0) {
          state.preferences.fish_nights.splice(idx, 1);
        } else {
          state.preferences.fish_nights.push(day);
        }
        savePreferencesToStorage();
        renderPlannerView();
      }
      return;
    }

    if (target.closest('#pregen-apply-generate-btn')) {
      if (state.preferences.arroz_cubana_day !== 'ninguno') {
        state.preferences.legume_days = state.preferences.legume_days.filter(
          d => d !== state.preferences.arroz_cubana_day
        );
        savePreferencesToStorage();
      }
      state.completedSlots = {};
      state.batchLeftoverLinks = {};
      saveCompletedSlots();
      saveBatchLeftoverLinks();
      state.planMap = generateSeasonalWeeklyPlan(
        state.season,
        state.preferences,
        state.favorites,
        new Set(state.favorites),
        state.lockedSlots
      );
      savePlanToStorage();
      pushFamilySyncToServer();
      renderAll();
      showToast('✨ Semana equilibrada generada con tus días de Legumbres, Carne magra y Pescado (sin proteínas repetidas seguidas).');
      return;
    }

    // 1c-bis. Selector de 3 modos de Robot Monsieur Cuisine en el Planificador
    const plannerRobotModeBtn = target.closest('[data-planner-robot-mode]');
    if (plannerRobotModeBtn) {
      const newMode = plannerRobotModeBtn.getAttribute('data-planner-robot-mode');
      if (newMode && ['mixed', 'robot_only', 'no_robot'].includes(newMode) && state.preferences.robot_mode !== newMode) {
        state.preferences.robot_mode = newMode;
        savePreferencesToStorage();

        // Limpiar candados incompatibles con el nuevo modo de robot
        const byId = new Map(RECIPES_DB.map(r => [r.id, r]));
        for (const [k, rid] of Object.entries(state.lockedSlots)) {
          if (!matchesRobotMode(byId.get(Number(rid)), newMode)) {
            delete state.lockedSlots[k];
          }
        }
        saveLockedSlots();

        state.completedSlots = {};
        state.batchLeftoverLinks = {};
        saveCompletedSlots();
        saveBatchLeftoverLinks();

        state.planMap = generateSeasonalWeeklyPlan(
          state.season,
          state.preferences,
          state.favorites,
          new Set(state.favorites),
          state.lockedSlots
        );
        savePlanToStorage();
        pushFamilySyncToServer();
        renderAll();

        const modeMsg = newMode === 'robot_only'
          ? '🤖 Modo "Solo Monsieur Cuisine" activado: semana generada con 14 recetas de robot verificadas.'
          : newMode === 'no_robot'
            ? '🍳 Modo "Sin robot" activado: semana generada solo con recetas tradicionales.'
            : '🥘 Modo "Mixto" activado: semana equilibrada combinando recetas tradicionales y Monsieur Cuisine.';
        showToast(modeMsg);
      }
      return;
    }

    // 1c-ter. Filtros rápidos de 1 toque (≤ 15 min, Sin encender horno, Táper para llevar al trabajo)
    const quickFilterBtn = target.closest('[data-quick-filter]');
    if (quickFilterBtn) {
      const filterKey = quickFilterBtn.getAttribute('data-quick-filter');
      if (filterKey === 'fast_15') {
        state.preferences.filter_fast_15 = !state.preferences.filter_fast_15;
      } else if (filterKey === 'no_oven') {
        state.preferences.filter_no_oven = !state.preferences.filter_no_oven;
      } else if (filterKey === 'work_tupper') {
        state.preferences.filter_work_tupper = !state.preferences.filter_work_tupper;
      }
      savePreferencesToStorage();
      syncQuickFilterButtonsUI();
      renderPlannerView();
      renderCatalogView();
      if (document.getElementById('alternatives-modal')?.classList.contains('is-open')) {
        renderAlternativesModalContent();
      }
      return;
    }

    // 1d. Generador de sobras inteligentes (Cocinar doble ración ×2)
    const openDoubleBtn = target.closest('[data-open-double-batch]');
    if (openDoubleBtn) {
      e.stopPropagation();
      const [day, meal] = (openDoubleBtn.getAttribute('data-open-double-batch') || '').split(':');
      if (day && meal) openDoubleBatchModal(day, meal);
      return;
    }
    const confirmDoubleBtn = target.closest('[data-confirm-double-batch]');
    if (confirmDoubleBtn) {
      const [srcDay, srcMeal, dstDay, dstMeal] = (confirmDoubleBtn.getAttribute('data-confirm-double-batch') || '').split(':');
      if (srcDay && srcMeal && dstDay && dstMeal) {
        await handleConfirmDoubleBatch(srcDay, srcMeal, dstDay, dstMeal);
      }
      return;
    }
    const clearLeftoverBtn = target.closest('[data-clear-leftover]');
    if (clearLeftoverBtn) {
      const [day, meal] = (clearLeftoverBtn.getAttribute('data-clear-leftover') || '').split(':');
      if (day && meal) await handleClearLeftoverSlot(day, meal);
      return;
    }

    // 1e. Sustituciones rápidas de ingrediente dentro de la ficha de receta
    const swapIngBtn = target.closest('[data-swap-recipe-ing]');
    if (swapIngBtn) {
      const [ridStr, origStr, replStr] = (swapIngBtn.getAttribute('data-swap-recipe-ing') || '').split(':');
      const rid = Number(ridStr);
      const origId = Number(origStr);
      const replId = Number(replStr);
      if (rid > 0 && origId > 0 && replId > 0) {
        if (!state.ingredientOverrides[rid]) state.ingredientOverrides[rid] = {};
        if (replId === origId) {
          delete state.ingredientOverrides[rid][origId];
          if (Object.keys(state.ingredientOverrides[rid]).length === 0) {
            delete state.ingredientOverrides[rid];
          }
        } else {
          state.ingredientOverrides[rid][origId] = replId;
        }
        saveIngredientOverrides();
        openRecipeDetailModal(rid);
        renderPlannerView();
        renderShoppingListView();
        renderHiddenPrintContainers();
        showToast('Ingrediente sustituido y lista de la compra recalculada.');
      }
      return;
    }
    const resetSwapsBtn = target.closest('[data-reset-recipe-swaps]');
    if (resetSwapsBtn) {
      const rid = Number(resetSwapsBtn.getAttribute('data-reset-recipe-swaps'));
      if (rid > 0 && state.ingredientOverrides[rid]) {
        delete state.ingredientOverrides[rid];
        saveIngredientOverrides();
        openRecipeDetailModal(rid);
        renderPlannerView();
        renderShoppingListView();
        renderHiddenPrintContainers();
        showToast('Receta restaurada a sus ingredientes originales.');
      }
      return;
    }

    // 2. Navegación principal (Top Bar y Barra Inferior Móvil)
    const navBtn = target.closest('[data-nav-view]');
    if (navBtn) {
      const view = navBtn.getAttribute('data-nav-view');
      if (view) switchView(view);
      return;
    }

    // 3. Conmutador Modo Claro / Oscuro y Sincronización Familiar con Código QR y Enlace Corto
    if (target.closest('#sync-devices-btn') || target.closest('#open-family-qr-from-shopping-btn')) {
      openFamilySyncModal();
      return;
    }
    if (target.closest('#force-server-device-sync-btn')) {
      await syncWithServerDevices(true);
      await pushFamilySyncToServer();
      renderFamilySyncModalBody();
      return;
    }
    if (target.closest('#copy-family-sync-url-btn')) {
      const { shareUrl, shortCode } = buildFamilySyncShareUrl();
      try {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          await navigator.clipboard.writeText(shareUrl);
        }
        showToast(`📋 Enlace familiar (${shortCode}) copiado al portapapeles.`);
      } catch (_) {
        showToast(`Enlace familiar (${shortCode}) listo para copiar.`);
      }
      return;
    }
    if (target.closest('#whatsapp-family-sync-url-btn')) {
      const { shareUrl, shortCode } = buildFamilySyncShareUrl();
      const text = `📲 *MedDiet Pro — Menú Semanal y Lista de la Compra Familiar*\nCódigo: *${shortCode}*\nAbre este enlace para ver la semana planificada y marcar juntos la compra en el supermercado:\n${shareUrl}`;
      try {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          await navigator.clipboard.writeText(text);
        }
        showToast('💬 Mensaje con enlace corto y código familiar copiado para pegar en WhatsApp.');
      } catch (_) {
        showToast('Enlace familiar listo para compartir por WhatsApp.');
      }
      return;
    }
    if (target.closest('#apply-family-sync-import-btn')) {
      const inputEl = document.getElementById('family-sync-import-input');
      const rawVal = inputEl?.value?.trim() || '';
      if (!rawVal) {
        showToast('Pega primero el enlace familiar o el código corto FAM-XXX-XXX.');
        return;
      }
      let tokenCandidate = rawVal;
      if (rawVal.includes('meddiet_sync=')) {
        try {
          const urlObj = new URL(rawVal);
          tokenCandidate = urlObj.searchParams.get('meddiet_sync') || rawVal;
        } catch (_) {
          const parts = rawVal.split('meddiet_sync=');
          tokenCandidate = decodeURIComponent((parts[1] || '').split('&')[0]);
        }
      }
      if (applyDecodedFamilyToken(tokenCandidate)) {
        closeAllModals();
        showToast(`✓ Menú y lista de la compra sincronizados (${state.familySyncCode}).`);
      } else {
        const serverPulled = await pullFamilySyncFromServer(rawVal);
        if (serverPulled) {
          closeAllModals();
        } else {
          showToast('No se pudo decodificar el enlace. Pega el enlace familiar completo o escanea el código QR.');
        }
      }
      return;
    }
    if (target.closest('#theme-toggle-btn')) {
      applyTheme(state.theme === 'dark' ? 'light' : 'dark');
      return;
    }

    // 4. Selector de Estación del Año
    const seasonBtn = target.closest('[data-season-btn]');
    if (seasonBtn) {
      const newSeason = seasonBtn.getAttribute('data-season-btn');
      if (newSeason && newSeason !== state.season) {
        state.season = newSeason;
        localStorage.setItem(STORAGE_KEYS.SEASON, state.season);
        state.completedSlots = {};
        state.batchLeftoverLinks = {};
        saveCompletedSlots();
        saveBatchLeftoverLinks();
        state.planMap = generateSeasonalWeeklyPlan(
          state.season,
          state.preferences,
          state.favorites,
          new Set(state.favorites),
          state.lockedSlots
        );
        savePlanToStorage();

        await apiFetch('api/swap_recipe.php', {
          method: 'POST',
          body: JSON.stringify({
            action: 'sync_plan',
            season: state.season,
            arroz_cubana_day: state.preferences.arroz_cubana_day,
            plan: state.planMap
          })
        });

        renderAll();
        showToast(`Menú adaptado a productos de ${capitalize(state.season)} respetando tus platos fijados.`);
      }
      return;
    }

    // 5. Regenerar semana completa (respetando platos bloqueados con candado 🔒)
    if (target.closest('#regenerate-week-btn')) {
      state.completedSlots = {};
      state.batchLeftoverLinks = {};
      saveCompletedSlots();
      saveBatchLeftoverLinks();
      state.planMap = generateSeasonalWeeklyPlan(
        state.season,
        state.preferences,
        state.favorites,
        new Set(state.favorites),
        state.lockedSlots
      );
      savePlanToStorage();
      await apiFetch('api/swap_recipe.php', {
        method: 'POST',
        body: JSON.stringify({
          action: 'sync_plan',
          season: state.season,
          arroz_cubana_day: state.preferences.arroz_cubana_day,
          plan: state.planMap
        })
      });
      renderAll();
      const lockedCount = Object.keys(state.lockedSlots).length;
      showToast(
        lockedCount > 0
          ? `Nueva semana generada manteniendo tus ${lockedCount} plato(s) fijado(s) con candado 🔒.`
          : `Nueva semana hipocalórica generada sin repeticiones (${capitalize(state.season)}).`
      );
      return;
    }

    // 6. Selector de Comensales (1 a 12)
    if (target.closest('#diners-dec-btn')) {
      if (state.diners > 1) {
        state.diners -= 1;
        localStorage.setItem(STORAGE_KEYS.DINERS, String(state.diners));
        renderAll();
        showToast(`Cantidades recalculadas para ${state.diners} ${state.diners === 1 ? 'comensal' : 'comensales'}.`);
      }
      return;
    }
    if (target.closest('#diners-inc-btn')) {
      if (state.diners < 12) {
        state.diners += 1;
        localStorage.setItem(STORAGE_KEYS.DINERS, String(state.diners));
        renderAll();
        showToast(`Cantidades recalculadas para ${state.diners} comensales.`);
      }
      return;
    }

    // 7. Selector de día en móvil
    const mobileDayBtn = target.closest('[data-mobile-day]');
    if (mobileDayBtn) {
      state.selectedMobileDay = mobileDayBtn.getAttribute('data-mobile-day') || 'lunes';
      renderPlannerView();
      return;
    }

    // 8. Cambio rápido de plato ("Cambiar")
    const quickSwapBtn = target.closest('[data-quick-swap]');
    if (quickSwapBtn) {
      const [day, meal] = (quickSwapBtn.getAttribute('data-quick-swap') || '').split(':');
      if (day && meal) await handleQuickSwap(day, meal);
      return;
    }

    // 9. Abrir modal de todas las alternativas ("Opciones")
    const altBtn = target.closest('[data-open-alternatives]');
    if (altBtn) {
      const [day, meal] = (altBtn.getAttribute('data-open-alternatives') || '').split(':');
      if (day && meal) openAlternativesModal(day, meal);
      return;
    }

    // 10. Ordenar y filtrar por robot dentro del modal de alternativas
    const altSortBtn = target.closest('[data-alt-sort]');
    if (altSortBtn) {
      state.alternativesSortBy = altSortBtn.getAttribute('data-alt-sort') || 'recommended';
      renderAlternativesModalContent();
      return;
    }

    const altRobotBtn = target.closest('[data-alt-robot-mode]');
    if (altRobotBtn) {
      const mode = altRobotBtn.getAttribute('data-alt-robot-mode');
      if (mode && ['mixed', 'robot_only', 'no_robot'].includes(mode)) {
        state.alternativesRobotMode = mode;
        renderAlternativesModalContent();
      }
      return;
    }

    // 11. Aplicar alternativa elegida en modal
    const selectAltBtn = target.closest('[data-select-alternative]');
    if (selectAltBtn) {
      const [day, meal, rid] = (selectAltBtn.getAttribute('data-select-alternative') || '').split(':');
      if (day && meal && rid) await applyAlternativeSelection(day, meal, rid);
      return;
    }

    // 12. Configurador de Días y Gustos
    if (target.closest('#open-preferences-btn')) {
      openPreferencesModal();
      return;
    }

    const prefRobotModeBtn = target.closest('[data-pref-robot-mode]');
    if (prefRobotModeBtn && state.draftPrefs) {
      captureDraftPrefInputs();
      const mode = prefRobotModeBtn.getAttribute('data-pref-robot-mode');
      if (mode && ['mixed', 'robot_only', 'no_robot'].includes(mode)) {
        state.draftPrefs.robot_mode = mode;
        renderPreferencesModalBody();
      }
      return;
    }

    const prefArrozBtn = target.closest('[data-pref-arroz-day]');
    if (prefArrozBtn && state.draftPrefs) {
      captureDraftPrefInputs();
      state.draftPrefs.arroz_cubana_day = prefArrozBtn.getAttribute('data-pref-arroz-day') || 'viernes';
      renderPreferencesModalBody();
      return;
    }

    const prefLegBtn = target.closest('[data-pref-legume-day]');
    if (prefLegBtn && state.draftPrefs) {
      captureDraftPrefInputs();
      const day = prefLegBtn.getAttribute('data-pref-legume-day');
      if (day) {
        const idx = state.draftPrefs.legume_days.indexOf(day);
        if (idx >= 0) {
          state.draftPrefs.legume_days.splice(idx, 1);
        } else {
          state.draftPrefs.legume_days.push(day);
        }
        renderPreferencesModalBody();
      }
      return;
    }

    const prefFishBtn = target.closest('[data-pref-fish-night]');
    if (prefFishBtn && state.draftPrefs) {
      captureDraftPrefInputs();
      const day = prefFishBtn.getAttribute('data-pref-fish-night');
      if (day) {
        const idx = state.draftPrefs.fish_nights.indexOf(day);
        if (idx >= 0) {
          state.draftPrefs.fish_nights.splice(idx, 1);
        } else {
          state.draftPrefs.fish_nights.push(day);
        }
        renderPreferencesModalBody();
      }
      return;
    }

    const prefMeatBtn = target.closest('[data-pref-meat-day]');
    if (prefMeatBtn && state.draftPrefs) {
      captureDraftPrefInputs();
      const day = prefMeatBtn.getAttribute('data-pref-meat-day');
      if (day) {
        if (!Array.isArray(state.draftPrefs.meat_days)) {
          state.draftPrefs.meat_days = ['lunes', 'miercoles', 'sabado'];
        }
        const idx = state.draftPrefs.meat_days.indexOf(day);
        if (idx >= 0) {
          state.draftPrefs.meat_days.splice(idx, 1);
        } else {
          state.draftPrefs.meat_days.push(day);
        }
        renderPreferencesModalBody();
      }
      return;
    }

    const prefToggleQuickBtn = target.closest('[data-pref-toggle-quick]');
    if (prefToggleQuickBtn && state.draftPrefs) {
      captureDraftPrefInputs();
      const prop = prefToggleQuickBtn.getAttribute('data-pref-toggle-quick');
      if (prop && prop in state.draftPrefs) {
        state.draftPrefs[prop] = !state.draftPrefs[prop];
        renderPreferencesModalBody();
      }
      return;
    }

    if (target.closest('#reset-default-prefs-btn')) {
      state.draftPrefs = structuredClone(DEFAULT_USER_PREFERENCES);
      renderPreferencesModalBody();
      return;
    }

    if (target.closest('#save-prefs-only-btn')) {
      await applyPreferences(false);
      return;
    }

    if (target.closest('#save-prefs-and-regenerate-btn')) {
      await applyPreferences(true);
      return;
    }

    // 13. Generadores de PDF (Folio Apaisado Nevera y Recetario Paso a Paso)
    if (target.closest('#open-fridge-pdf-btn')) {
      openPdfPreviewModal('fridge-landscape');
      return;
    }
    if (target.closest('#open-booklet-pdf-btn')) {
      openPdfPreviewModal('recipes-booklet');
      return;
    }
    if (target.closest('#trigger-browser-pdf-print-btn')) {
      triggerBrowserPdfPrint();
      return;
    }
    if (target.closest('#download-standalone-pdf-html-btn')) {
      downloadStandalonePrintableDocument();
      return;
    }

    // 14. Centro de Backups y Favoritos
    if (target.closest('#open-backup-modal-btn')) {
      openBackupModal();
      return;
    }
    if (target.closest('#download-backup-json-btn')) {
      downloadBackupJsonFile();
      return;
    }
    if (target.closest('#copy-backup-json-btn')) {
      await copyBackupJsonToClipboard();
      return;
    }
    if (target.closest('#restore-backup-text-btn')) {
      const txtEl = document.getElementById('import-backup-text-input');
      const raw = txtEl?.value?.trim() || '';
      if (!raw) {
        showToast('Pega primero el contenido JSON o selecciona un archivo .json.');
        return;
      }
      try {
        restoreFromBackupObject(JSON.parse(raw));
      } catch (_) {
        showToast('El texto JSON introducido no es válido.');
      }
      return;
    }

    // 15. Abrir ficha completa de receta
    const openRecipeBtn = target.closest('[data-open-recipe]');
    if (openRecipeBtn) {
      const rid = openRecipeBtn.getAttribute('data-open-recipe');
      if (rid) openRecipeDetailModal(rid);
      return;
    }

    // 16. Iniciar Modo Cocina desde ficha de receta
    const startCookingBtn = target.closest('[data-start-cooking]');
    if (startCookingBtn) {
      const rid = startCookingBtn.getAttribute('data-start-cooking');
      if (rid) startCookingMode(rid);
      return;
    }

    // 17. Controles dentro de Modo Cocina
    if (target.closest('#cooking-timer-toggle-btn')) {
      toggleCookingTimer();
      return;
    }
    if (target.closest('#cooking-timer-reset-btn')) {
      stopActiveTimer();
      const step = state.cookingRecipe?.steps[state.cookingStepIndex];
      state.timerRemainingSec = step ? step.timer_seconds : 60;
      renderCookingModeStep();
      return;
    }
    if (target.closest('#cooking-prev-step-btn')) {
      if (state.cookingStepIndex > 0) {
        stopActiveTimer();
        stopCookingSpeech();
        state.cookingStepIndex -= 1;
        state.timerRemainingSec = state.cookingRecipe.steps[state.cookingStepIndex].timer_seconds || 60;
        renderCookingModeStep();
      }
      return;
    }
    if (target.closest('#cooking-next-step-btn')) {
      stopActiveTimer();
      stopCookingSpeech();
      if (state.cookingRecipe && state.cookingStepIndex < state.cookingRecipe.steps.length - 1) {
        state.cookingStepIndex += 1;
        state.timerRemainingSec = state.cookingRecipe.steps[state.cookingStepIndex].timer_seconds || 60;
        renderCookingModeStep();
      } else {
        closeAllModals();
        showToast('¡Enhorabuena! Plato terminado.');
      }
      return;
    }
    if (target.closest('#cooking-speech-btn')) {
      if (state.speechActive) {
        stopCookingSpeech();
        renderCookingModeStep();
      } else if (state.cookingRecipe) {
        const currentStep = state.cookingRecipe.steps[state.cookingStepIndex];
        if (currentStep) speakCookingStep(currentStep.instruction);
      }
      return;
    }
    if (target.closest('#cooking-wakelock-btn')) {
      state.wakeLockEnabled = !state.wakeLockEnabled;
      if (state.wakeLockEnabled) {
        await requestCookingWakeLock();
      } else {
        await releaseCookingWakeLock();
      }
      renderCookingModeStep();
      return;
    }

    // 18. Filtros de categoría, modo robot y ordenación en Recetario (400 recetas)
    const catFilterBtn = target.closest('[data-catalog-cat]');
    if (catFilterBtn) {
      state.catalogCategoryFilter = catFilterBtn.getAttribute('data-catalog-cat') || 'all';
      document.querySelectorAll('[data-catalog-cat]').forEach(b => {
        b.classList.toggle('is-active', b.getAttribute('data-catalog-cat') === state.catalogCategoryFilter);
      });
      renderCatalogView();
      return;
    }

    const catRobotBtn = target.closest('[data-catalog-robot-mode]');
    if (catRobotBtn) {
      const mode = catRobotBtn.getAttribute('data-catalog-robot-mode');
      if (mode && ['mixed', 'robot_only', 'no_robot'].includes(mode)) {
        state.catalogRobotMode = mode;
        renderCatalogView();
      }
      return;
    }

    const catSortBtn = target.closest('[data-catalog-sort]');
    if (catSortBtn) {
      state.catalogSortBy = catSortBtn.getAttribute('data-catalog-sort') || 'recommended';
      renderCatalogView();
      return;
    }

    if (target.closest('#catalog-season-only-btn')) {
      state.catalogSeasonOnly = !state.catalogSeasonOnly;
      renderCatalogView();
      return;
    }

    if (target.closest('#reset-catalog-filters-btn')) {
      state.catalogCategoryFilter = 'all';
      state.catalogRobotMode = 'mixed';
      state.catalogSeasonOnly = false;
      state.catalogSearchQuery = '';
      state.catalogSortBy = 'recommended';
      state.preferences.filter_fast_15 = false;
      state.preferences.filter_no_oven = false;
      state.preferences.filter_work_tupper = false;
      savePreferencesToStorage();
      syncQuickFilterButtonsUI();
      const searchInput = document.getElementById('catalog-search-input');
      if (searchInput) searchInput.value = '';
      const globalSearchInput = document.getElementById('global-recipe-name-search');
      if (globalSearchInput) globalSearchInput.value = '';
      document.querySelectorAll('[data-catalog-cat]').forEach(b => {
        b.classList.toggle('is-active', b.getAttribute('data-catalog-cat') === 'all');
      });
      renderCatalogView();
      return;
    }

    // 19. Checkboxes y controles en Lista de la Compra
    if (target.closest('#toggle-completed-in-shopping-btn') || target.closest('[data-toggle-shopping-completed-mode]')) {
      state.showCompletedInShoppingList = !state.showCompletedInShoppingList;
      renderShoppingListView();
      showToast(
        state.showCompletedInShoppingList
          ? 'Mostrando ingredientes de las 14 comidas de la semana (incluidas las ya cumplidas).'
          : '✓ Descontando automáticamente los ingredientes de los platos marcados como cumplidos.'
      );
      return;
    }

    if (target.closest('#toggle-pantry-basics-btn')) {
      state.hidePantryBasics = !state.hidePantryBasics;
      renderShoppingListView();
      showToast(
        state.hidePantryBasics
          ? 'Básicos de despensa (AOVE, ajo, caldo, pimentón) ocultados de la vista.'
          : 'Mostrando todos los ingredientes de despensa.'
      );
      return;
    }

    const deleteCustomBtn = target.closest('[data-delete-custom-shopping]');
    if (deleteCustomBtn) {
      e.stopPropagation();
      const cid = deleteCustomBtn.getAttribute('data-delete-custom-shopping');
      state.customShoppingItems = state.customShoppingItems.filter(it => String(it.id) !== String(cid));
      saveCustomShopping();
      renderShoppingListView();
      pushFamilySyncToServer();
      return;
    }

    const customShoppingRow = target.closest('[data-toggle-custom-shopping]');
    if (customShoppingRow) {
      const cid = customShoppingRow.getAttribute('data-toggle-custom-shopping');
      const item = state.customShoppingItems.find(it => String(it.id) === String(cid));
      if (item) {
        item.checked = !item.checked;
        saveCustomShopping();
        renderShoppingListView();
        pushFamilySyncToServer();
      }
      return;
    }

    const shoppingRow = target.closest('[data-toggle-ingredient]');
    if (shoppingRow) {
      const ingId = shoppingRow.getAttribute('data-toggle-ingredient');
      if (ingId) {
        state.checkedIngredients[ingId] = !state.checkedIngredients[ingId];
        saveCheckedIngredients();
        renderShoppingListView();
        pushFamilySyncToServer();
      }
      return;
    }

    if (target.closest('#clear-checked-shopping-btn')) {
      state.checkedIngredients = {};
      state.customShoppingItems.forEach(it => { it.checked = false; });
      saveCheckedIngredients();
      saveCustomShopping();
      renderShoppingListView();
      pushFamilySyncToServer();
      showToast('Marcas de compra reiniciadas.');
      return;
    }

    if (target.closest('#copy-whatsapp-btn')) {
      await copyShoppingListForWhatsApp();
      return;
    }

    if (target.closest('#print-shopping-btn')) {
      document.body.removeAttribute('data-print-mode');
      setPagePrintOrientationCSS(false);
      window.print();
      return;
    }

    // 19b. Calculadora Clínica y Macros
    if (target.closest('#open-clinical-calc-btn')) {
      openClinicalCalculatorModal();
      return;
    }
    if (target.closest('#recalculate-clinical-btn')) {
      handleSaveClinicalCalculator();
      return;
    }

    // 20. Modal de Menús Guardados
    if (target.closest('#open-saved-menus-btn')) {
      openSavedMenusModal();
      return;
    }

    const loadMenuBtn = target.closest('[data-load-saved-menu]');
    if (loadMenuBtn) {
      await handleLoadSavedMenu(loadMenuBtn.getAttribute('data-load-saved-menu'));
      return;
    }

    const deleteMenuBtn = target.closest('[data-delete-saved-menu]');
    if (deleteMenuBtn) {
      await handleDeleteSavedMenu(deleteMenuBtn.getAttribute('data-delete-saved-menu'));
      return;
    }

    // 21. Eventos del Buscador de la Nevera
    const fridgeToggleChip = target.closest('[data-toggle-fridge-id]');
    if (fridgeToggleChip) {
      const id = Number(fridgeToggleChip.getAttribute('data-toggle-fridge-id'));
      if (id > 0) {
        if (state.fridgeIngredients.has(id)) {
          state.fridgeIngredients.delete(id);
        } else {
          state.fridgeIngredients.add(id);
        }
        saveFridgeIngredients();
        renderFridgeView();
      }
      return;
    }

    const removeFridgeTagBtn = target.closest('[data-remove-fridge-id]');
    if (removeFridgeTagBtn) {
      const id = Number(removeFridgeTagBtn.getAttribute('data-remove-fridge-id'));
      if (id > 0) {
        state.fridgeIngredients.delete(id);
        saveFridgeIngredients();
        renderFridgeView();
      }
      return;
    }

    if (target.closest('#fridge-clear-all-btn')) {
      state.fridgeIngredients.clear();
      state.fridgeRecipeNameQuery = '';
      const fridgeNameInput = document.getElementById('fridge-recipe-name-input');
      if (fridgeNameInput) fridgeNameInput.value = '';
      saveFridgeIngredients();
      renderFridgeView();
      showToast('Nevera vaciada. Selecciona ingredientes o busca una receta por nombre.');
      return;
    }

    if (target.closest('#fridge-add-input-btn')) {
      const inputEl = document.getElementById('fridge-ingredient-search-input');
      if (inputEl && inputEl.value.trim()) {
        const normVal = normalizeSearchText(inputEl.value);
        const found = INGREDIENTS_DB.find(i => {
          const normIng = normalizeSearchText(i.name);
          return normIng === normVal || normIng.includes(normVal);
        });
        if (found) {
          state.fridgeIngredients.add(found.id);
          saveFridgeIngredients();
          inputEl.value = '';
          renderFridgeView();
          showToast(`Añadido "${found.name}" a tu nevera.`);
        } else {
          showToast(`No se encontró el ingrediente "${inputEl.value.trim()}".`);
        }
      }
      return;
    }

    const slotFridgeBtn = target.closest('[data-slot-fridge-recipe]');
    if (slotFridgeBtn) {
      const rid = Number(slotFridgeBtn.getAttribute('data-slot-fridge-recipe'));
      if (rid > 0) {
        openFridgeSlotModal(rid);
      }
      return;
    }

    const confirmSlotBtn = target.closest('[data-confirm-fridge-slot]');
    if (confirmSlotBtn) {
      const day = confirmSlotBtn.getAttribute('data-day');
      const meal = confirmSlotBtn.getAttribute('data-meal');
      const rid = state.slottingFridgeRecipeId;
      if (day && meal && rid) {
        handleConfirmFridgeSlot(day, meal, rid);
      }
      return;
    }

    // 22. Cerrar modales al pulsar botón cerrar o fondo oscuro
    if (target.closest('[data-close-modal]') || target.classList.contains('modal-backdrop')) {
      closeAllModals();
    }
  });

  // Filtros y buscador del módulo Nevera
  const fridgeIgnorePantryCb = document.getElementById('fridge-ignore-pantry-checkbox');
  if (fridgeIgnorePantryCb) {
    fridgeIgnorePantryCb.addEventListener('change', e => {
      state.fridgeIgnorePantry = e.target.checked;
      renderFridgeView();
    });
  }

  const fridgeSlotFilter = document.getElementById('fridge-slot-filter');
  if (fridgeSlotFilter) {
    fridgeSlotFilter.addEventListener('change', e => {
      state.fridgeMealSlotFilter = e.target.value;
      renderFridgeView();
    });
  }

  const fridgeSeasonFilter = document.getElementById('fridge-season-filter');
  if (fridgeSeasonFilter) {
    fridgeSeasonFilter.addEventListener('change', e => {
      state.fridgeSeasonFilter = e.target.value;
      renderFridgeView();
    });
  }

  const fridgeRobotFilter = document.getElementById('fridge-robot-filter');
  if (fridgeRobotFilter) {
    fridgeRobotFilter.addEventListener('change', e => {
      state.fridgeRobotFilter = e.target.value;
      renderFridgeView();
    });
  }

  const fridgeSearchInput = document.getElementById('fridge-ingredient-search-input');
  if (fridgeSearchInput) {
    fridgeSearchInput.addEventListener('keydown', e => {
      if (e.key === 'Enter') {
        e.preventDefault();
        const addBtn = document.getElementById('fridge-add-input-btn');
        if (addBtn) addBtn.click();
      }
    });
  }

  // Buscador de recetas por nombre dentro del módulo Nevera
  const fridgeRecipeNameInput = document.getElementById('fridge-recipe-name-input');
  if (fridgeRecipeNameInput) {
    const debouncedFridgeNameRender = createDebounce(() => renderFridgeView(), 140);
    fridgeRecipeNameInput.addEventListener('input', e => {
      state.fridgeRecipeNameQuery = e.target.value || '';
      debouncedFridgeNameRender();
    });
  }

  // Respaldo delegado sin atributos inline para imágenes rotas (compatible con CSP estricto)
  document.addEventListener('error', e => {
    const imgEl = e.target;
    if (imgEl && imgEl.tagName === 'IMG' && !imgEl.dataset.fallbackApplied) {
      imgEl.dataset.fallbackApplied = '1';
      imgEl.src = resolveImagePath('assets/img/verduras.jpg');
    }
  }, true);

  // Buscador rápido global de recetas por nombre (visible desde cualquier vista)
  const globalRecipeSearchInput = document.getElementById('global-recipe-name-search');
  if (globalRecipeSearchInput) {
    const debouncedGlobalSearch = createDebounce(() => {
      if (state.catalogSearchQuery.trim() !== '' && state.activeView !== 'catalog') {
        switchView('catalog');
      } else {
        renderCatalogView();
      }
    }, 160);

    globalRecipeSearchInput.addEventListener('input', e => {
      state.catalogSearchQuery = e.target.value || '';
      const catalogInput = document.getElementById('catalog-search-input');
      if (catalogInput) catalogInput.value = state.catalogSearchQuery;
      debouncedGlobalSearch();
    });

    globalRecipeSearchInput.addEventListener('keydown', e => {
      if (e.key === 'Enter') {
        e.preventDefault();
        state.catalogSearchQuery = globalRecipeSearchInput.value || '';
        const catalogInput = document.getElementById('catalog-search-input');
        if (catalogInput) catalogInput.value = state.catalogSearchQuery;
        if (state.activeView !== 'catalog') {
          switchView('catalog');
        } else {
          renderCatalogView();
        }
      }
    });
  }

  // Buscador en vivo del Recetario con debounce para evitar repintado por tecla
  const searchInput = document.getElementById('catalog-search-input');
  if (searchInput) {
    const debouncedCatalogRender = createDebounce(() => renderCatalogView(), 150);
    searchInput.addEventListener('input', e => {
      state.catalogSearchQuery = e.target.value || '';
      const globalInput = document.getElementById('global-recipe-name-search');
      if (globalInput) globalInput.value = state.catalogSearchQuery;
      debouncedCatalogRender();
    });
  }

  // Buscador en vivo dentro del Modal de Alternativas
  const altSearchInput = document.getElementById('alternatives-search-input');
  if (altSearchInput) {
    altSearchInput.addEventListener('input', e => {
      state.alternativesSearchQuery = e.target.value || '';
      renderAlternativesModalContent();
    });
  }

  // Formulario de guardar menú semanal
  const saveMenuForm = document.getElementById('save-menu-form');
  if (saveMenuForm) {
    saveMenuForm.addEventListener('submit', handleSaveCurrentMenu);
  }

  // Formulario de añadir artículo personalizado a la lista de la compra
  const addCustomShoppingForm = document.getElementById('add-custom-shopping-form');
  if (addCustomShoppingForm) {
    addCustomShoppingForm.addEventListener('submit', handleAddCustomShoppingItem);
  }

  // Cerrar modales con tecla Escape
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') {
      closeAllModals();
    }
  });

  // Re-sincronizar automáticamente con el servidor al recuperar la conexión móvil o Wi-Fi
  window.addEventListener('online', () => {
    syncWithServerDevices(false);
  });

  // Re-adquirir Screen Wake Lock automáticamente al volver a la pestaña con Modo Cocina abierto
  document.addEventListener('visibilitychange', () => {
    const isCookingOpen = document.getElementById('cooking-mode-modal')?.classList.contains('is-open');
    if (document.visibilityState === 'visible' && isCookingOpen && state.wakeLockEnabled) {
      requestCookingWakeLock();
    }
  });
}

document.addEventListener('DOMContentLoaded', () => {
  applyTheme(state.theme);
  setupEventListeners();
  checkIncomingUrlFamilySync();
  syncInitialData();

  // Registrar Service Worker para caché offline en supermercado / cocina (ruta relativa)
  if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('sw.js').catch(() => {});
  }
});
