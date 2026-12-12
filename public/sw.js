/**
 * MedDiet Pro — Service Worker Ligero para Caché Offline y Carga Instantánea
 * Permite consultar el plan semanal, las 400 recetas y la lista de la compra
 * dentro del supermercado o en la cocina sin conexión a internet.
 */

const CACHE_NAME = 'meddiet-pro-cache-v14';
const STATIC_ASSETS = [
  './',
  'manifest.webmanifest',
  'assets/css/styles.css',
  'assets/js/app.js',
  'assets/js/engine.js',
  'assets/js/recipes_catalog.js',
  'assets/js/monsieur_cuisine_recipes.js',
  'assets/js/mc_ext_legumbres.js',
  'assets/js/mc_ext_pescados.js',
  'assets/js/mc_ext_aves.js',
  'assets/js/mc_ext_verduras.js',
  'assets/js/mc_ext2_legumbres.js',
  'assets/js/mc_ext2_pescados.js',
  'assets/js/mc_ext2_aves.js',
  'assets/js/mc_ext2_verduras.js',
  'assets/js/qr_svg.js',
  'assets/img/albondigas_salsa.jpg',
  'assets/img/alubias_ensalada.jpg',
  'assets/img/arroz_caldoso_huerta.jpg',
  'assets/img/arroz_cubana.jpg',
  'assets/img/aves.jpg',
  'assets/img/brochetas_pollo.jpg',
  'assets/img/calabaza_asada.jpg',
  'assets/img/champinones_horno.jpg',
  'assets/img/conejo_pollo_ajillo.jpg',
  'assets/img/contramuslo_pollo_hierbas_calabacin.jpg',
  'assets/img/crema_calabaza.jpg',
  'assets/img/crema_verduras.jpg',
  'assets/img/ensalada_garbanzos.jpg',
  'assets/img/ensalada_huerta.jpg',
  'assets/img/ensalada_lentejas.jpg',
  'assets/img/garbanzos.jpg',
  'assets/img/gazpacho_salmorejo.jpg',
  'assets/img/guiso_ave.jpg',
  'assets/img/hamburguesa_pavo.jpg',
  'assets/img/legumbres.jpg',
  'assets/img/lomo_magro_horno_patata_laurel.jpg',
  'assets/img/lomo_plancha.jpg',
  'assets/img/mc_arroz_meloso_huerta.jpg',
  'assets/img/mc_crema_brocoli_coliflor.jpg',
  'assets/img/mc_crema_espinacas_huevo.jpg',
  'assets/img/mc_dorada_lubina_vapor.jpg',
  'assets/img/mc_empedrat_alubias.jpg',
  'assets/img/mc_escalivada_atun.jpg',
  'assets/img/mc_hummus_garbanzos.jpg',
  'assets/img/mc_marmitako_bonito.jpg',
  'assets/img/mc_merluza_vapor_verduras.jpg',
  'assets/img/mc_pisto_huevo_vapor.jpg',
  'assets/img/mc_pollo_limon_vapor.jpg',
  'assets/img/mc_pollo_salsa_verduras.jpg',
  'assets/img/mc_potaje_garbanzos_espinacas.jpg',
  'assets/img/mc_salmon_vapor_puerro.jpg',
  'assets/img/mc_solomillo_salsa_piquillo.jpg',
  'assets/img/mc_sopa_fria_pepino_melon.jpg',
  'assets/img/mc_trucha_vapor_limon.jpg',
  'assets/img/mc_vichyssoise_ligera.jpg',
  'assets/img/menestra_judias.jpg',
  'assets/img/merluza_gallega.jpg',
  'assets/img/paella_huerta_pollo.jpg',
  'assets/img/parrillada_verduras.jpg',
  'assets/img/pavo_adobo_canario_pimientos.jpg',
  'assets/img/pescado.jpg',
  'assets/img/pescado_azul.jpg',
  'assets/img/pescado_horno.jpg',
  'assets/img/pescado_salsa.jpg',
  'assets/img/pescado_tomate.jpg',
  'assets/img/pisto_manchego_atun_plancha.jpg',
  'assets/img/pollo_ajillo_champinones.jpg',
  'assets/img/pollo_cazadora_tomate_setas.jpg',
  'assets/img/pollo_chilindron.jpg',
  'assets/img/potaje_alubias.jpg',
  'assets/img/revuelto.jpg',
  'assets/img/salmon_plancha.jpg',
  'assets/img/sardinas_boquerones.jpg',
  'assets/img/sopa_castellana.jpg',
  'assets/img/tomate_berenjena_requeson.jpg',
  'assets/img/tortilla.jpg',
  'assets/img/tortilla_francesa.jpg',
  'assets/img/verduras.jpg',
  'assets/img/verduras_rellenas.jpg'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(STATIC_ASSETS)).catch(() => {})
  );
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys.map((key) => {
          if (key !== CACHE_NAME) {
            return caches.delete(key);
          }
          return null;
        })
      )
    )
  );
  self.clients.claim();
});

self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method !== 'GET') return;

  const url = new URL(request.url);
  // No cachear descargas pesadas ZIP ni llamadas a API dinámicas
  if (url.pathname.endsWith('.zip') || url.pathname.includes('/api/')) {
    return;
  }

  const isSameOrigin = url.origin === self.location.origin;
  const isImageAsset = isSameOrigin && /\.(?:jpg|jpeg|png|webp|svg|ico)$/i.test(url.pathname);

  // Imágenes locales: Cache-First con actualización en segundo plano
  if (isImageAsset) {
    event.respondWith(
      caches.match(request).then((cachedResponse) => {
        const networkFetch = fetch(request)
          .then((networkResponse) => {
            if (networkResponse && networkResponse.status === 200) {
              const responseClone = networkResponse.clone();
              caches.open(CACHE_NAME).then((cache) => cache.put(request, responseClone)).catch(() => {});
            }
            return networkResponse;
          })
          .catch(() => cachedResponse);
        return cachedResponse || networkFetch;
      })
    );
    return;
  }

  // HTML, JS y CSS: Network-First para evitar versiones obsoletas tras subir cambios al hosting
  event.respondWith(
    fetch(request)
      .then((networkResponse) => {
        if (networkResponse && networkResponse.status === 200 && isSameOrigin) {
          const responseClone = networkResponse.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(request, responseClone)).catch(() => {});
        }
        return networkResponse;
      })
      .catch(() => caches.match(request))
  );
});
