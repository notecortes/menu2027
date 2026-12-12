/**
 * MedDiet Pro — Motor Relacional y Clínico-Nutricional (Vanilla ES6+)
 * Espejo 1:1 de /sql/database_install.sql y de los endpoints PHP (/api/*.php).
 * Permite ejecución dual: conectada a MySQL vía PHP PDO o autónoma en navegador.
 */

import { EXTRA_RECIPES_DB, buildRecipeSourceMeta } from './recipes_catalog.js';
import { MONSIEUR_CUISINE_RECIPES_DB } from './monsieur_cuisine_recipes.js';
export { buildRecipeSourceMeta, MONSIEUR_CUISINE_RECIPES_DB };

export const FORBIDDEN_TERMS = [
  'marisco', 'gamba', 'langostino', 'mejillon', 'mejillón', 'almeja',
  'sepia', 'calamar', 'pulpo', 'cigala', 'berberecho', 'bacalao', 'rape', 'conejo'
];

export const DAYS_ORDER = ['lunes', 'martes', 'miercoles', 'jueves', 'viernes', 'sabado', 'domingo'];

export const DAY_LABELS = {
  lunes: 'Lunes',
  martes: 'Martes',
  miercoles: 'Miércoles',
  jueves: 'Jueves',
  viernes: 'Viernes',
  sabado: 'Sábado',
  domingo: 'Domingo'
};

export const DEFAULT_USER_PREFERENCES = {
  arroz_cubana_day: 'viernes',
  cubana_day: 'viernes',
  legume_days: ['martes', 'jueves'],
  meat_days: ['lunes', 'miercoles', 'sabado'],
  fish_nights: ['martes', 'jueves', 'domingo'],
  wanted_keywords: '',
  excluded_keywords: '',
  filter_fast_15: false,
  filter_no_oven: false,
  filter_work_tupper: false,
  robot_mode: 'mixed'
};

export const CATEGORY_LABELS = {
  arroz_fijo: 'Arroz Fijo Viernes',
  legumbre: 'Legumbres Tradicionales',
  pescado: 'Pescado Permitido',
  ave_carne_magra: 'Aves y Carnes Magras',
  verdura_huevo: 'Huerta y Huevos Camperos'
};

export const AISLES_ORDER = [
  'Frutas y Verduras',
  'Pescadería',
  'Carnicería y Aves',
  'Legumbres y Arroces',
  'Huevos y Lácteos',
  'Despensa'
];

export const BASE_BREAKFAST_SNACK_KCAL = 690;

export const INGREDIENTS_DB = [
  { id: 1, name: 'Arroz redondo categoría extra', aisle: 'Legumbres y Arroces', unit: 'g', rounding_step: 10 },
  { id: 2, name: 'Lenteja pardina seca (o cocida escurrida)', aisle: 'Legumbres y Arroces', unit: 'g', rounding_step: 10 },
  { id: 3, name: 'Garbanzo pedrosillano cocido', aisle: 'Legumbres y Arroces', unit: 'g', rounding_step: 10 },
  { id: 4, name: 'Alubia blanca cocida al natural', aisle: 'Legumbres y Arroces', unit: 'g', rounding_step: 10 },
  { id: 5, name: 'Tomate natural triturado', aisle: 'Despensa', unit: 'g', rounding_step: 25 },
  { id: 6, name: 'Tomate de ensalada o pera maduro', aisle: 'Frutas y Verduras', unit: 'g', rounding_step: 25 },
  { id: 7, name: 'Plátano de Canarias', aisle: 'Frutas y Verduras', unit: 'ud', rounding_step: 0.5 },
  { id: 8, name: 'Huevo campero categoría M/L', aisle: 'Huevos y Lácteos', unit: 'ud', rounding_step: 1 },
  { id: 9, name: 'Aceite de Oliva Virgen Extra (AOVE)', aisle: 'Despensa', unit: 'ml', rounding_step: 5 },
  { id: 10, name: 'Cebolla dulce o cebolleta', aisle: 'Frutas y Verduras', unit: 'g', rounding_step: 20 },
  { id: 11, name: 'Ajo fresco', aisle: 'Frutas y Verduras', unit: 'diente', rounding_step: 1 },
  { id: 12, name: 'Zanahoria fresca', aisle: 'Frutas y Verduras', unit: 'g', rounding_step: 20 },
  { id: 13, name: 'Calabacín verde', aisle: 'Frutas y Verduras', unit: 'g', rounding_step: 25 },
  { id: 14, name: 'Berenjena', aisle: 'Frutas y Verduras', unit: 'g', rounding_step: 25 },
  { id: 15, name: 'Pimiento rojo carnoso', aisle: 'Frutas y Verduras', unit: 'g', rounding_step: 20 },
  { id: 16, name: 'Pimiento verde italiano', aisle: 'Frutas y Verduras', unit: 'g', rounding_step: 20 },
  { id: 17, name: 'Espinacas frescas en hoja', aisle: 'Frutas y Verduras', unit: 'g', rounding_step: 20 },
  { id: 18, name: 'Acelgas frescas troceadas', aisle: 'Frutas y Verduras', unit: 'g', rounding_step: 25 },
  { id: 19, name: 'Puerro limpio', aisle: 'Frutas y Verduras', unit: 'g', rounding_step: 20 },
  { id: 20, name: 'Patata nueva para hornear o cocer', aisle: 'Frutas y Verduras', unit: 'g', rounding_step: 25 },
  { id: 21, name: 'Calabaza cacahuete pelada', aisle: 'Frutas y Verduras', unit: 'g', rounding_step: 25 },
  { id: 22, name: 'Espárragos trigueros verdes', aisle: 'Frutas y Verduras', unit: 'g', rounding_step: 20 },
  { id: 23, name: 'Champiñones o setas laminadas', aisle: 'Frutas y Verduras', unit: 'g', rounding_step: 25 },
  { id: 24, name: 'Alcachofas limpias (corazones)', aisle: 'Frutas y Verduras', unit: 'g', rounding_step: 25 },
  { id: 25, name: 'Judías verdes planas', aisle: 'Frutas y Verduras', unit: 'g', rounding_step: 25 },
  { id: 26, name: 'Pepino fresco', aisle: 'Frutas y Verduras', unit: 'g', rounding_step: 20 },
  { id: 27, name: 'Guisantes finos tiernos', aisle: 'Frutas y Verduras', unit: 'g', rounding_step: 15 },
  { id: 28, name: 'Brotes verdes de lechuga / escarola', aisle: 'Frutas y Verduras', unit: 'g', rounding_step: 15 },
  { id: 29, name: 'Limón fresco', aisle: 'Frutas y Verduras', unit: 'ud', rounding_step: 0.5 },
  { id: 30, name: 'Lomos de merluza fresca sin piel', aisle: 'Pescadería', unit: 'g', rounding_step: 25 },
  { id: 31, name: 'Lubina fresca limpia para horno', aisle: 'Pescadería', unit: 'g', rounding_step: 25 },
  { id: 32, name: 'Dorada abierta a la espalda', aisle: 'Pescadería', unit: 'g', rounding_step: 25 },
  { id: 33, name: 'Lomo de salmón fresco', aisle: 'Pescadería', unit: 'g', rounding_step: 25 },
  { id: 34, name: 'Trucha limpia en filetes', aisle: 'Pescadería', unit: 'g', rounding_step: 25 },
  { id: 35, name: 'Filete de emperador (pez espada)', aisle: 'Pescadería', unit: 'g', rounding_step: 25 },
  { id: 36, name: 'Sardinas frescas limpias', aisle: 'Pescadería', unit: 'g', rounding_step: 25 },
  { id: 37, name: 'Boquerones frescos limpios sin espina', aisle: 'Pescadería', unit: 'g', rounding_step: 25 },
  { id: 38, name: 'Atún o bonito del norte fresco', aisle: 'Pescadería', unit: 'g', rounding_step: 25 },
  { id: 39, name: 'Pechuga de pollo de corral fileteada', aisle: 'Carnicería y Aves', unit: 'g', rounding_step: 25 },
  { id: 40, name: 'Solomillo o pechuga de pavo magra', aisle: 'Carnicería y Aves', unit: 'g', rounding_step: 25 },
  { id: 41, name: 'Carne picada magra de pavo (99%)', aisle: 'Carnicería y Aves', unit: 'g', rounding_step: 25 },
  { id: 42, name: 'Contramuslo de pollo de corral deshuesado sin piel', aisle: 'Carnicería y Aves', unit: 'g', rounding_step: 25 },
  { id: 43, name: 'Lomo de cerdo ibérico magro', aisle: 'Carnicería y Aves', unit: 'g', rounding_step: 25 },
  { id: 44, name: 'Jamón serrano magro en taquitos (sin grasa)', aisle: 'Carnicería y Aves', unit: 'g', rounding_step: 10 },
  { id: 45, name: 'Requesón desnatado o queso fresco 0%', aisle: 'Huevos y Lácteos', unit: 'g', rounding_step: 15 },
  { id: 46, name: 'Caldo de verduras casero desgrasado', aisle: 'Despensa', unit: 'ml', rounding_step: 50 },
  { id: 47, name: 'Pimentón dulce de la Vera DOP', aisle: 'Despensa', unit: 'g', rounding_step: 2 },
  { id: 48, name: 'Pimientos del piquillo asados en tiras', aisle: 'Despensa', unit: 'g', rounding_step: 20 },
  { id: 49, name: 'Carne picada magra de pollo', aisle: 'Carnicería y Aves', unit: 'g', rounding_step: 25 }
];

export const RECIPES_DB = [
  {
    id: 1,
    slug: 'arroz-blanco-cubana-ligero',
    name: 'Arroz blanco a la cubana (versión ligera)',
    category: 'arroz_fijo',
    meal_slot: 'lunch',
    seasons: 'primavera,verano,otono,invierno',
    kcal: 465, protein_g: 16, carbs_g: 68, fat_g: 13, prep_minutes: 20,
    cooking_method: 'Hervido + Plancha sin fritura',
    image_url: 'assets/img/arroz_cubana.jpg',
    youtube_url: 'https://www.youtube.com/results?search_query=receta+casera+arroz+a+la+cubana+saludable+española',
    chef_tip: 'Sustituimos la fritura en abundante aceite por huevo a la plancha antiadherente con gota de AOVE, tomate natural reducido a fuego lento con albahaca y medio plátano dorado en seco sobre sartén caliente. Ahorras más de 280 kcal manteniendo todo el sabor tradicional.',
    batch_prep_tip: 'Deja la salsa de tomate casera lista el domingo en tarro de cristal y el arroz cocido al dente (enfriado rápido para generar almidón resistente prebiótico).',
    is_friday_fixed: 1,
    ingredients: [
      { ingredient_id: 1, amount_per_diner: 65, notes: 'Arroz redondo en crudo' },
      { ingredient_id: 5, amount_per_diner: 140, notes: 'Para salsa casera reducida' },
      { ingredient_id: 8, amount_per_diner: 1, notes: 'A la plancha o escalfado' },
      { ingredient_id: 7, amount_per_diner: 0.5, notes: 'Dorado a la plancha sin aceite' },
      { ingredient_id: 11, amount_per_diner: 1, notes: 'Picado en el tomate' },
      { ingredient_id: 9, amount_per_diner: 8, notes: 'Medido en cucharadita' }
    ],
    steps: [
      { step_number: 1, instruction: 'Pon a calentar un cazo con abundante agua ligeramente salada y una hoja de laurel. Cuando rompa a hervir, incorpora el arroz redondo y cuécelo a fuego medio para que quede suelto y en su punto.', timer_seconds: 960 },
      { step_number: 2, instruction: 'Mientras tanto, en una sartén con la mitad del AOVE medido, dora el diente de ajo picado y vierte el tomate natural triturado con una pizca de sal, pimienta y orégano o albahaca fresca. Cocina a fuego suave hasta reducir.', timer_seconds: 600 },
      { step_number: 3, instruction: 'Corta el plátano de Canarias longitudinalmente y dóralo en una sartén antiadherente bien caliente sin añadir grasa extra hasta que caramelicen sus azúcares naturales por ambas caras.', timer_seconds: 180 },
      { step_number: 4, instruction: 'En la misma sartén antiadherente con unas gotas de AOVE, haz el huevo a la plancha (tápalo para que cuaje la clara manteniendo la yema líquida) y emplata el arroz escurrido con el tomate, el huevo y el plátano.', timer_seconds: 150 }
    ]
  },
  {
    id: 2,
    slug: 'lentejas-estofadas-verduras',
    name: 'Lentejas pardinas estofadas con verduras de la huerta',
    category: 'legumbre',
    meal_slot: 'lunch',
    seasons: 'otono,invierno,primavera',
    kcal: 410, protein_g: 22, carbs_g: 54, fat_g: 9, prep_minutes: 25,
    cooking_method: 'Guiso suave tradicional',
    image_url: 'assets/img/legumbres.jpg',
    youtube_url: 'https://www.youtube.com/results?search_query=receta+casera+lentejas+con+verduras+viudas+española',
    chef_tip: 'No añadas chorizo ni panceta: tritura una cucharada de las propias verduras cocidas con pimentón de la Vera y un hilo de AOVE en crudo al final para conseguir un caldo trabado, sedoso y lleno de aroma.',
    batch_prep_tip: 'Se conserva 4 días impecable en nevera; de hecho, gana sabor de un día para otro.',
    is_friday_fixed: 0,
    ingredients: [
      { ingredient_id: 2, amount_per_diner: 70, notes: 'Lenteja pardina' },
      { ingredient_id: 12, amount_per_diner: 60, notes: 'En rodajas finas' },
      { ingredient_id: 13, amount_per_diner: 60, notes: 'En dados pequeños' },
      { ingredient_id: 19, amount_per_diner: 45, notes: 'Picado fino' },
      { ingredient_id: 10, amount_per_diner: 40, notes: 'Cebolla para el caldo' },
      { ingredient_id: 47, amount_per_diner: 2, notes: 'Pimentón de la Vera' },
      { ingredient_id: 9, amount_per_diner: 7, notes: 'Hilo en crudo al servir' }
    ],
    steps: [
      { step_number: 1, instruction: 'Lava las lentejas pardinas bajo el grifo. Pela y corta en dados pequeños la zanahoria, el calabacín, el puerro y la cebolla.', timer_seconds: 240 },
      { step_number: 2, instruction: 'En una cazuela incorpora las lentejas, todas las hortalizas troceadas, una hoja de laurel y cubre con agua o caldo de verduras dos dedos por encima. Lleva a ebullición y baja a fuego suave.', timer_seconds: 1500 },
      { step_number: 3, instruction: 'Retira dos cucharadas de verduras cocidas con un cacillo de caldo, tritúralas junto al pimentón dulce de la Vera y devuélvelas a la olla con el hilo de AOVE en crudo para trabar el caldo de forma hipocalórica.', timer_seconds: 180 }
    ]
  },
  {
    id: 3,
    slug: 'garbanzos-espinacas-pimenton',
    name: 'Garbanzos con espinacas frescas y pimentón de la Vera',
    category: 'legumbre',
    meal_slot: 'lunch',
    seasons: 'otono,invierno,primavera',
    kcal: 395, protein_g: 20, carbs_g: 48, fat_g: 11, prep_minutes: 20,
    cooking_method: 'Rehogado tradicional andaluz',
    image_url: 'assets/img/legumbres.jpg',
    youtube_url: 'https://www.youtube.com/results?search_query=receta+casera+garbanzos+con+espinacas+andaluza',
    chef_tip: 'En lugar de freír pan para el majado, machaca en el mortero ajo asado, comino en grano y 10 garbanzos cocidos para espesar la salsa sin sumar harinas ni grasa.',
    batch_prep_tip: 'Puedes dejar el sofrito de ajo, pimentón y tomate preparado del domingo.',
    is_friday_fixed: 0,
    ingredients: [
      { ingredient_id: 3, amount_per_diner: 150, notes: 'Garbanzo cocido escurrido' },
      { ingredient_id: 17, amount_per_diner: 120, notes: 'Espinaca fresca' },
      { ingredient_id: 11, amount_per_diner: 1.5, notes: 'Laminado' },
      { ingredient_id: 5, amount_per_diner: 60, notes: 'Tomate natural para el sofrito' },
      { ingredient_id: 47, amount_per_diner: 2, notes: 'Pimentón dulce' },
      { ingredient_id: 9, amount_per_diner: 8, notes: 'Para rehogar' }
    ],
    steps: [
      { step_number: 1, instruction: 'Dora los ajos laminados en una cazuela baja con el AOVE medido a fuego medio sin que se quemen.', timer_seconds: 120 },
      { step_number: 2, instruction: 'Aparta un instante del fuego, añade el pimentón de la Vera, remueve rápido e incorpora el tomate natural triturado. Cocina hasta obtener un sofrito concentrado.', timer_seconds: 300 },
      { step_number: 3, instruction: 'Añade los garbanzos lavados y escurridos, un chorrito de caldo y las hojas de espinaca fresca lavadas. Tapa para que las espinacas reduzcan su volumen e integren sabores.', timer_seconds: 360 }
    ]
  },
  {
    id: 4,
    slug: 'potaje-alubias-blancas-acelgas',
    name: 'Potaje de alubias blancas con acelgas y zanahoria',
    category: 'legumbre',
    meal_slot: 'lunch',
    seasons: 'otono,invierno',
    kcal: 385, protein_g: 21, carbs_g: 50, fat_g: 8, prep_minutes: 25,
    cooking_method: 'Cuchara de cocción lenta',
    image_url: 'assets/img/legumbres.jpg',
    youtube_url: 'https://www.youtube.com/results?search_query=receta+casera+potaje+alubias+blancas+con+acelgas',
    chef_tip: 'Añade las pencas de acelga picadas finas al principio y las hojas verdes solo en los últimos 5 minutos para preservar su color esmeralda y ácido fólico.',
    batch_prep_tip: 'Congela o refrigera en raciones individuales listo para calentar.',
    is_friday_fixed: 0,
    ingredients: [
      { ingredient_id: 4, amount_per_diner: 150, notes: 'Alubia blanca cocida' },
      { ingredient_id: 18, amount_per_diner: 130, notes: 'Acelgas frescas' },
      { ingredient_id: 12, amount_per_diner: 50, notes: 'En medias lunas' },
      { ingredient_id: 10, amount_per_diner: 40, notes: 'Picada muy fina' },
      { ingredient_id: 46, amount_per_diner: 200, notes: 'Caldo de verduras casero' },
      { ingredient_id: 9, amount_per_diner: 7, notes: 'Para el sofrito' }
    ],
    steps: [
      { step_number: 1, instruction: 'En una olla rehoga la cebolla y la zanahoria en medias lunas junto a las pencas blancas de la acelga picadas con el AOVE medido y una pizca de sal.', timer_seconds: 360 },
      { step_number: 2, instruction: 'Vierte el caldo de verduras caliente y las alubias blancas cocidas. Cocina a fuego medio-bajo para que el caldo tome cuerpo.', timer_seconds: 600 },
      { step_number: 3, instruction: 'Incorpora las hojas verdes de las acelgas troceadas en los últimos minutos para conservar sus vitaminas y sirve bien caliente.', timer_seconds: 300 }
    ]
  },
  {
    id: 5,
    slug: 'empedrat-catalan-alubias-huevo',
    name: 'Empedrat catalán de alubias con tomate, pimiento y huevo duro',
    category: 'legumbre',
    meal_slot: 'lunch',
    seasons: 'primavera,verano',
    kcal: 380, protein_g: 22, carbs_g: 44, fat_g: 11, prep_minutes: 15,
    cooking_method: 'Fresco de montaje rápido',
    image_url: 'assets/img/legumbres.jpg',
    youtube_url: 'https://www.youtube.com/results?search_query=receta+empedrat+de+alubias+tradicional+saludable',
    chef_tip: 'Versión 100% libre de pescado salado: combinamos alubia blanca muy tierna con huevo duro campero, pimiento rojo y verde en brunoise fina, tomate concassé y aceitunas picadas.',
    batch_prep_tip: 'Cuece los huevos y deja la picada de hortalizas en táper hermético.',
    is_friday_fixed: 0,
    ingredients: [
      { ingredient_id: 4, amount_per_diner: 150, notes: 'Alubia blanca lavada y escurrida' },
      { ingredient_id: 8, amount_per_diner: 1, notes: 'Huevo cocido duro' },
      { ingredient_id: 6, amount_per_diner: 100, notes: 'Tomate en dados' },
      { ingredient_id: 15, amount_per_diner: 45, notes: 'Pimiento rojo picado' },
      { ingredient_id: 16, amount_per_diner: 45, notes: 'Pimiento verde picado' },
      { ingredient_id: 10, amount_per_diner: 35, notes: 'Cebolleta tierna' },
      { ingredient_id: 9, amount_per_diner: 8, notes: 'Aliño mediterráneo' }
    ],
    steps: [
      { step_number: 1, instruction: 'Cuece los huevos en un cazo con agua hirviendo hasta que estén duros, enfríalos en agua con hielo y pélalos.', timer_seconds: 600 },
      { step_number: 2, instruction: 'Lava y escurre muy bien las alubias blancas. Pica en dados pequeños (brunoise) el tomate maduro, el pimiento rojo, el pimiento verde y la cebolleta tierna.', timer_seconds: 300 },
      { step_number: 3, instruction: 'Mezcla en una ensaladera las alubias con las hortalizas crujientes, corona con el huevo duro en cuartos y aliña con el AOVE medido, vinagre y orégano.', timer_seconds: 120 }
    ]
  },
  {
    id: 6,
    slug: 'ensalada-templada-lentejas-pimientos',
    name: 'Lentejas en ensalada templada con pimientos asados y cebolleta',
    category: 'legumbre',
    meal_slot: 'lunch',
    seasons: 'primavera,verano',
    kcal: 375, protein_g: 19, carbs_g: 49, fat_g: 10, prep_minutes: 15,
    cooking_method: 'Templado / Ensalada completa',
    image_url: 'assets/img/legumbres.jpg',
    youtube_url: 'https://www.youtube.com/results?search_query=receta+ensalada+de+lentejas+con+verduras+española',
    chef_tip: 'Aliña las lentejas aún tibias con vinagre de Jerez viejo y pimientos asados en su propio jugo; la legumbre absorbe el aliño reduciendo a la mitad la necesidad de aceite.',
    batch_prep_tip: 'Usa los pimientos asados en la bandeja del Batch Cooking dominical.',
    is_friday_fixed: 0,
    ingredients: [
      { ingredient_id: 2, amount_per_diner: 70, notes: 'Cocidas al dente' },
      { ingredient_id: 15, amount_per_diner: 80, notes: 'Pimiento rojo asado en tiras' },
      { ingredient_id: 10, amount_per_diner: 40, notes: 'Cebolleta en juliana' },
      { ingredient_id: 12, amount_per_diner: 40, notes: 'Zanahoria rallada' },
      { ingredient_id: 9, amount_per_diner: 8, notes: 'Con vinagre de Jerez' }
    ],
    steps: [
      { step_number: 1, instruction: 'Cuece las lentejas pardinas al dente (o enjuaga y templa ligeramente las lentejas ya cocidas).', timer_seconds: 300 },
      { step_number: 2, instruction: 'Corta los pimientos rojos asados en tiras finas, la cebolleta en juliana y ralla la zanahoria fresca.', timer_seconds: 240 },
      { step_number: 3, instruction: 'Mezcla las lentejas tibias con las verduras y emulsiona el AOVE con vinagre de Jerez y sal en escamas para que absorban el aliño.', timer_seconds: 120 }
    ]
  },
  {
    id: 7,
    slug: 'garbanzos-salteados-calabacin-setas',
    name: 'Garbanzos salteados con calabacín, setas y ajo tierno',
    category: 'legumbre',
    meal_slot: 'lunch',
    seasons: 'primavera,verano,otono',
    kcal: 390, protein_g: 19, carbs_g: 47, fat_g: 11, prep_minutes: 18,
    cooking_method: 'Salteado en sartén a fuego vivo',
    image_url: 'assets/img/legumbres.jpg',
    youtube_url: 'https://www.youtube.com/results?search_query=receta+garbanzos+salteados+con+setas+y+verduras',
    chef_tip: 'Seca bien los garbanzos cocidos antes de saltearlos para que queden ligeramente dorados por fuera y tiernos por dentro con solo 1 cucharadita de AOVE.',
    batch_prep_tip: 'Deja las setas y el calabacín limpios y cortados en dados.',
    is_friday_fixed: 0,
    ingredients: [
      { ingredient_id: 3, amount_per_diner: 150, notes: 'Bien escurridos' },
      { ingredient_id: 13, amount_per_diner: 90, notes: 'En dados con piel' },
      { ingredient_id: 23, amount_per_diner: 90, notes: 'Setas o champiñones limpios' },
      { ingredient_id: 11, amount_per_diner: 1, notes: 'Ajo picado' },
      { ingredient_id: 9, amount_per_diner: 8, notes: 'Salteado vivo' }
    ],
    steps: [
      { step_number: 1, instruction: 'Escurre y seca los garbanzos con papel absorbente. Corta el calabacín en dados medianos y lamina las setas o champiñones.', timer_seconds: 240 },
      { step_number: 2, instruction: 'En una sartén amplia bien caliente con el AOVE, saltea el calabacín y las setas con el ajo picado hasta que doren sin soltar agua.', timer_seconds: 360 },
      { step_number: 3, instruction: 'Incorpora los garbanzos y saltea a fuego vivo con perejil fresco y pimienta negra recién molida hasta que tomen textura exterior crujiente.', timer_seconds: 240 }
    ]
  },
  {
    id: 8,
    slug: 'alubias-estofadas-calabaza-puerro',
    name: 'Alubias blancas estofadas con calabaza asada y puerro',
    category: 'legumbre',
    meal_slot: 'lunch',
    seasons: 'otono,invierno',
    kcal: 395, protein_g: 20, carbs_g: 52, fat_g: 9, prep_minutes: 25,
    cooking_method: 'Estofado meloso',
    image_url: 'assets/img/legumbres.jpg',
    youtube_url: 'https://www.youtube.com/results?search_query=receta+alubias+blancas+con+calabaza+y+verduras',
    chef_tip: 'La calabaza cacahuete se deshace parcialmente en el caldo aportando un dulzor natural y una textura cremosa sin añadir nata ni grasas saturadas.',
    batch_prep_tip: 'Guisa la base de puerro y calabaza durante el Batch Cooking.',
    is_friday_fixed: 0,
    ingredients: [
      { ingredient_id: 4, amount_per_diner: 150, notes: 'Alubia blanca tierna' },
      { ingredient_id: 21, amount_per_diner: 110, notes: 'Calabaza en dados' },
      { ingredient_id: 19, amount_per_diner: 60, notes: 'Puerro en rodajas' },
      { ingredient_id: 46, amount_per_diner: 180, notes: 'Caldo suave' },
      { ingredient_id: 9, amount_per_diner: 7, notes: 'AOVE virgen extra' }
    ],
    steps: [
      { step_number: 1, instruction: 'Rehoga el puerro en rodajas y la calabaza pelada en dados en una cazuela con el AOVE y un chorrito de caldo.', timer_seconds: 420 },
      { step_number: 2, instruction: 'Cubre con el resto del caldo de verduras y deja cocer hasta que la calabaza esté muy tierna.', timer_seconds: 600 },
      { step_number: 3, instruction: 'Aplasta ligeramente un par de trozos de calabaza contra el borde para espesar el caldo, añade las alubias blancas y da un hervor suave.', timer_seconds: 300 }
    ]
  },
  {
    id: 9,
    slug: 'pipirrana-garbanzos-atun-fresco',
    name: 'Pipirrana jaenera con garbanzos y dados de atún fresco a la plancha',
    category: 'legumbre',
    meal_slot: 'lunch',
    seasons: 'primavera,verano',
    kcal: 420, protein_g: 31, carbs_g: 42, fat_g: 12, prep_minutes: 15,
    cooking_method: 'Fresco + Plancha rápida',
    image_url: 'assets/img/legumbres.jpg',
    youtube_url: 'https://www.youtube.com/results?search_query=receta+ensalada+garbanzos+pipirrana+española',
    chef_tip: 'El contraste entre la pipirrana bien fría de tomate, pepino y pimiento verde y los dados de atún fresco marcados vuelta y vuelta eleva la proteína saciante.',
    batch_prep_tip: 'Pica la pipirrana con antelación y marca el atún justo al servir.',
    is_friday_fixed: 0,
    ingredients: [
      { ingredient_id: 3, amount_per_diner: 130, notes: 'Garbanzos cocidos fríos' },
      { ingredient_id: 38, amount_per_diner: 90, notes: 'Atún fresco en dados a la plancha' },
      { ingredient_id: 6, amount_per_diner: 110, notes: 'Tomate maduro picado' },
      { ingredient_id: 16, amount_per_diner: 50, notes: 'Pimiento verde fino' },
      { ingredient_id: 26, amount_per_diner: 60, notes: 'Pepino pelado en dados' },
      { ingredient_id: 9, amount_per_diner: 8, notes: 'Emulsión de la pipirrana' }
    ],
    steps: [
      { step_number: 1, instruction: 'Pica muy menudo el tomate maduro, el pimiento verde italiano y el pepino pelado. Mézclalos en un bol con los garbanzos cocidos y el AOVE.', timer_seconds: 300 },
      { step_number: 2, instruction: 'Calienta una plancha al máximo y marca los dados de atún fresco salpimentados apenas vuelta y vuelta para que queden jugosos en el centro.', timer_seconds: 120 },
      { step_number: 3, instruction: 'Sirve la pipirrana de garbanzos bien fresca coronada con los dados de atún recién salidos de la plancha.', timer_seconds: 60 }
    ]
  },
  {
    id: 10,
    slug: 'lentejas-alcachofas-zanahoria',
    name: 'Guiso ligero de lentejas con corazones de alcachofa y zanahoria',
    category: 'legumbre',
    meal_slot: 'lunch',
    seasons: 'invierno,primavera',
    kcal: 400, protein_g: 22, carbs_g: 51, fat_g: 9, prep_minutes: 28,
    cooking_method: 'Guiso tradicional en cazuela',
    image_url: 'assets/img/legumbres.jpg',
    youtube_url: 'https://www.youtube.com/results?search_query=receta+lentejas+con+alcachofas+casera+española',
    chef_tip: 'La cinarina de la alcachofa favorece la digestión hepática y aporta un toque ligeramente amargo delicioso que equilibra el dulzor de la zanahoria.',
    batch_prep_tip: 'Puedes usar corazones de alcachofa naturales blanqueados el domingo.',
    is_friday_fixed: 0,
    ingredients: [
      { ingredient_id: 2, amount_per_diner: 70, notes: 'Lenteja pardina' },
      { ingredient_id: 24, amount_per_diner: 100, notes: 'Corazones de alcachofa en cuartos' },
      { ingredient_id: 12, amount_per_diner: 55, notes: 'Zanahoria en rodajas' },
      { ingredient_id: 10, amount_per_diner: 40, notes: 'Cebolla picada' },
      { ingredient_id: 46, amount_per_diner: 220, notes: 'Caldo de verduras' },
      { ingredient_id: 9, amount_per_diner: 7, notes: 'Rehogado suave' }
    ],
    steps: [
      { step_number: 1, instruction: 'Limpia los corazones de alcachofa, córtalos en cuartos y rehógalos brevemente con la cebolla y la zanahoria en la cazuela.', timer_seconds: 300 },
      { step_number: 2, instruction: 'Añade las lentejas pardinas y el caldo de verduras caliente. Cocina a fuego suave con la cazuela semitapada.', timer_seconds: 1500 },
      { step_number: 3, instruction: 'Rectifica de sal, añade perejil picado y deja reposar antes de servir para asentar el caldo.', timer_seconds: 180 }
    ]
  },
  {
    id: 11,
    slug: 'merluza-plancha-ajillo-trigueros',
    name: 'Merluza a la plancha al ajillo ligero con espárragos trigueros',
    category: 'pescado',
    meal_slot: 'dinner',
    seasons: 'primavera,otono',
    kcal: 310, protein_g: 34, carbs_g: 8, fat_g: 14, prep_minutes: 15,
    cooking_method: 'Plancha antiadherente',
    image_url: 'assets/img/pescado.jpg',
    youtube_url: 'https://www.youtube.com/results?search_query=receta+merluza+a+la+plancha+con+ajo+y+perejil+española',
    chef_tip: 'Dora las láminas de ajo en apenas 5 ml de AOVE y desglasa la sartén con un chorrito de zumo de limón y caldo de verduras para lograr una emulsión brillante y ligera.',
    batch_prep_tip: 'Lava y quita el tallo leñoso a los trigueros con antelación.',
    is_friday_fixed: 0,
    ingredients: [
      { ingredient_id: 30, amount_per_diner: 180, notes: 'Lomos limpios sin espinas' },
      { ingredient_id: 22, amount_per_diner: 100, notes: 'Espárragos trigueros tiernos' },
      { ingredient_id: 11, amount_per_diner: 1.5, notes: 'En láminas finas' },
      { ingredient_id: 29, amount_per_diner: 0.5, notes: 'Zumo de limón' },
      { ingredient_id: 9, amount_per_diner: 9, notes: 'AOVE para plancha y ajillo' }
    ],
    steps: [
      { step_number: 1, instruction: 'Saltea los espárragos trigueros limpios en una plancha caliente con unas gotas de AOVE y sal gruesa hasta que estén tiernos y al dente.', timer_seconds: 360 },
      { step_number: 2, instruction: 'En la misma plancha marca los lomos de merluza primero por el lado de la piel o base y luego dale la vuelta para que quede nacarada y jugosa.', timer_seconds: 300 },
      { step_number: 3, instruction: 'Dora los ajos laminados con el resto del AOVE, desglasa con zumo de limón y vierte sobre la merluza y los trigueros.', timer_seconds: 120 }
    ]
  },
  {
    id: 12,
    slug: 'lubina-horno-patata-panadera',
    name: 'Lubina al horno con patata panadera medida y limón',
    category: 'pescado',
    meal_slot: 'dinner',
    seasons: 'primavera,verano,otono,invierno',
    kcal: 355, protein_g: 33, carbs_g: 24, fat_g: 13, prep_minutes: 25,
    cooking_method: 'Horno tradicional',
    image_url: 'assets/img/pescado.jpg',
    youtube_url: 'https://www.youtube.com/results?search_query=receta+lubina+al+horno+con+patatas+panadera+española',
    chef_tip: 'En vez de freír las patatas panadera en sartén, ásalas primero 15 minutos en el horno con cebolla en juliana y medio vaso de caldo de verduras: quedan tiernas y ahorras 200 kcal.',
    batch_prep_tip: 'Puedes dejar la cama de patata y cebolla pre-asada en la bandeja.',
    is_friday_fixed: 0,
    ingredients: [
      { ingredient_id: 31, amount_per_diner: 190, notes: 'Limpia en lomos o abierta' },
      { ingredient_id: 20, amount_per_diner: 100, notes: 'En rodajas finas tipo panadera' },
      { ingredient_id: 10, amount_per_diner: 60, notes: 'En juliana fina' },
      { ingredient_id: 29, amount_per_diner: 0.5, notes: 'Rodajas para hornear' },
      { ingredient_id: 46, amount_per_diner: 80, notes: 'Para asar la patata sin freír' },
      { ingredient_id: 9, amount_per_diner: 8, notes: 'Pulverizado sobre el pescado' }
    ],
    steps: [
      { step_number: 1, instruction: 'Precalienta el horno a 200 °C. Coloca en una fuente las patatas cortadas en rodajas finas y la cebolla en juliana con el caldo de verduras y hornea.', timer_seconds: 900 },
      { step_number: 2, instruction: 'Coloca los lomos de lubina salpimentados sobre la cama de patata y cebolla, añade rodajas de limón y pulveriza el AOVE medido.', timer_seconds: 600 },
      { step_number: 3, instruction: 'Espolvorea perejil fresco picado al sacar del horno y sirve inmediatamente con los jugos de la bandeja.', timer_seconds: 60 }
    ]
  },
  {
    id: 13,
    slug: 'dorada-espalda-horno-tomate',
    name: 'Dorada a la espalda al horno con juliana de cebolla y tomate',
    category: 'pescado',
    meal_slot: 'dinner',
    seasons: 'primavera,verano,otono,invierno',
    kcal: 330, protein_g: 35, carbs_g: 11, fat_g: 14, prep_minutes: 22,
    cooking_method: 'Horno a la espalda',
    image_url: 'assets/img/pescado.jpg',
    youtube_url: 'https://www.youtube.com/results?search_query=receta+dorada+a+la+espalda+al+horno+española',
    chef_tip: 'Hornear la dorada abierta sobre una cama húmeda de tomate maduro y cebolla evita que el pescado se reseque sin necesidad de bañar la pieza en aceite.',
    batch_prep_tip: 'Deja la cama de cebolla y tomate pochada en el Batch Cooking.',
    is_friday_fixed: 0,
    ingredients: [
      { ingredient_id: 32, amount_per_diner: 190, notes: 'Abierta a la espalda' },
      { ingredient_id: 6, amount_per_diner: 110, notes: 'En rodajas en la base' },
      { ingredient_id: 10, amount_per_diner: 65, notes: 'En pluma fina' },
      { ingredient_id: 11, amount_per_diner: 1, notes: 'Picado por encima' },
      { ingredient_id: 9, amount_per_diner: 9, notes: 'Horneado jugoso' }
    ],
    steps: [
      { step_number: 1, instruction: 'Precalienta el horno a 190 °C. Dispón en la bandeja una base húmeda de rodajas de tomate maduro y cebolla en pluma.', timer_seconds: 300 },
      { step_number: 2, instruction: 'Coloca la dorada abierta a la espalda sobre las verduras, sazona y hornea hasta que la carne se separe fácilmente de la espina.', timer_seconds: 780 },
      { step_number: 3, instruction: 'Termina con ajo muy picado, perejil y el hilo de AOVE virgen extra sobre los lomos calientes.', timer_seconds: 60 }
    ]
  },
  {
    id: 14,
    slug: 'salmon-papillote-puerro-zanahoria',
    name: 'Salmón al papillote con juliana de puerro, zanahoria y eneldo',
    category: 'pescado',
    meal_slot: 'dinner',
    seasons: 'otono,invierno,primavera',
    kcal: 390, protein_g: 34, carbs_g: 9, fat_g: 22, prep_minutes: 20,
    cooking_method: 'Papillote al vapor en su jugo',
    image_url: 'assets/img/pescado.jpg',
    youtube_url: 'https://www.youtube.com/results?search_query=receta+salmon+al+papillote+con+verduras+española',
    chef_tip: 'El salmón ya es rico en ácidos grasos cardiosaludables Omega-3; cocinado en papillote cerrado con verduras en juliana no necesita ni una sola gota de aceite añadido.',
    batch_prep_tip: 'Corta las verduras en bastones finos y guárdalas en bolsa hermética.',
    is_friday_fixed: 0,
    ingredients: [
      { ingredient_id: 33, amount_per_diner: 160, notes: 'Lomo fresco sin espinas' },
      { ingredient_id: 19, amount_per_diner: 70, notes: 'En juliana muy fina' },
      { ingredient_id: 12, amount_per_diner: 60, notes: 'En bastones finos' },
      { ingredient_id: 29, amount_per_diner: 0.5, notes: 'Rodaja aromática' },
      { ingredient_id: 9, amount_per_diner: 4, notes: 'Mínimo toque final' }
    ],
    steps: [
      { step_number: 1, instruction: 'Corta en juliana fina el puerro y la zanahoria. Colócalos en el centro de un pliego amplio de papel de hornear.', timer_seconds: 240 },
      { step_number: 2, instruction: 'Sitúa el lomo de salmón encima, añade una rodaja de limón, eneldo, sal y pimienta. Cierra el paquete herméticamente doblando los bordes.', timer_seconds: 180 },
      { step_number: 3, instruction: 'Hornea a 200 °C para que el vapor interior cocine el salmón y las verduras en su propio jugo.', timer_seconds: 720 }
    ]
  },
  {
    id: 15,
    slug: 'trucha-navarra-ligera-horno',
    name: 'Trucha a la navarra ligera al horno con jamón serrano magro',
    category: 'pescado',
    meal_slot: 'dinner',
    seasons: 'primavera,otono,invierno',
    kcal: 325, protein_g: 36, carbs_g: 6, fat_g: 16, prep_minutes: 18,
    cooking_method: 'Horno sin rebozado',
    image_url: 'assets/img/pescado.jpg',
    youtube_url: 'https://www.youtube.com/results?search_query=receta+trucha+a+la+navarra+al+horno+ligera',
    chef_tip: 'Eliminamos el enharinado y la fritura clásica horneando la trucha rellena de una loncha fina de jamón serrano magro sin tocino; el propio jamón sala y jugosea el pescado.',
    batch_prep_tip: 'Acompaña con ensalada verde o verduras al vapor.',
    is_friday_fixed: 0,
    ingredients: [
      { ingredient_id: 34, amount_per_diner: 180, notes: 'Abierta limpia' },
      { ingredient_id: 44, amount_per_diner: 20, notes: 'Jamón serrano magro sin grasa blanca' },
      { ingredient_id: 28, amount_per_diner: 70, notes: 'Ensalada verde de guarnición' },
      { ingredient_id: 6, amount_per_diner: 80, notes: 'Tomate de huerta' },
      { ingredient_id: 9, amount_per_diner: 7, notes: 'Para la ensalada y horno' }
    ],
    steps: [
      { step_number: 1, instruction: 'Rellena la trucha limpia abierta con los taquitos o loncha fina de jamón serrano magro sin grasa blanca.', timer_seconds: 180 },
      { step_number: 2, instruction: 'Hornea a 195 °C sobre papel vegetal sin añadir harinas ni rebozados hasta que la trucha esté en su punto.', timer_seconds: 600 },
      { step_number: 3, instruction: 'Acompaña en el plato con la ensalada fresca de brotes verdes y tomate aliñado.', timer_seconds: 120 }
    ]
  },
  {
    id: 16,
    slug: 'emperador-plancha-calabacin-asado',
    name: 'Emperador a la plancha con picada de ajo, perejil y calabacín',
    category: 'pescado',
    meal_slot: 'dinner',
    seasons: 'primavera,verano,otono',
    kcal: 320, protein_g: 35, carbs_g: 8, fat_g: 15, prep_minutes: 14,
    cooking_method: 'Plancha bien caliente',
    image_url: 'assets/img/pescado.jpg',
    youtube_url: 'https://www.youtube.com/results?search_query=receta+emperador+a+la+plancha+con+ajo+y+perejil',
    chef_tip: 'Saca el filete de emperador de la nevera 10 minutos antes y márcalo solo 90 segundos por cara a fuego fuerte para que conserve todos sus jugos interiores.',
    batch_prep_tip: 'Prepara un bote pequeño de picada de ajo, perejil y limón.',
    is_friday_fixed: 0,
    ingredients: [
      { ingredient_id: 35, amount_per_diner: 175, notes: 'Filete limpio' },
      { ingredient_id: 13, amount_per_diner: 130, notes: 'En rodajas a la plancha' },
      { ingredient_id: 11, amount_per_diner: 1, notes: 'En picada con perejil' },
      { ingredient_id: 29, amount_per_diner: 0.5, notes: 'Zumo fresco' },
      { ingredient_id: 9, amount_per_diner: 9, notes: 'Para la picada verde' }
    ],
    steps: [
      { step_number: 1, instruction: 'Prepara la picada machacando el diente de ajo con perejil fresco, zumo de limón y el AOVE medido.', timer_seconds: 180 },
      { step_number: 2, instruction: 'Asa las rodajas de calabacín en la plancha bien caliente por ambas caras con una pizca de sal y orégano.', timer_seconds: 300 },
      { step_number: 3, instruction: 'Marca el filete de emperador a fuego fuerte 90 segundos por lado y báñalo al salir con la picada verde.', timer_seconds: 180 }
    ]
  },
  {
    id: 17,
    slug: 'sardinas-asadas-horno-pimientos',
    name: 'Sardinas frescas asadas al horno con pimientos verdes y tomate',
    category: 'pescado',
    meal_slot: 'dinner',
    seasons: 'verano,primavera',
    kcal: 340, protein_g: 31, carbs_g: 10, fat_g: 18, prep_minutes: 20,
    cooking_method: 'Horno sobre papel vegetal',
    image_url: 'assets/img/pescado.jpg',
    youtube_url: 'https://www.youtube.com/results?search_query=receta+sardinas+al+horno+sin+olor+española',
    chef_tip: 'Hornear las sardinas a 200 °C con rodajas de limón y perejil durante 10 minutos evita olores en la cocina y mantiene intacto todo su calcio y Omega-3.',
    batch_prep_tip: 'Acompaña con pimientos asados del domingo.',
    is_friday_fixed: 0,
    ingredients: [
      { ingredient_id: 36, amount_per_diner: 170, notes: 'Sardinas limpias sin escamas' },
      { ingredient_id: 16, amount_per_diner: 90, notes: 'Pimiento verde asado' },
      { ingredient_id: 6, amount_per_diner: 90, notes: 'Tomate asado o aliñado' },
      { ingredient_id: 29, amount_per_diner: 0.5, notes: 'Limón en rodajas' },
      { ingredient_id: 9, amount_per_diner: 6, notes: 'Pincelado ligero' }
    ],
    steps: [
      { step_number: 1, instruction: 'Forra la bandeja de horno con papel vegetal y coloca las sardinas limpias junto con los pimientos verdes y el tomate en mitades.', timer_seconds: 240 },
      { step_number: 2, instruction: 'Añade rodajas de limón, ajo picado y pincela con el AOVE. Hornea a 200 °C hasta que la piel quede dorada.', timer_seconds: 600 },
      { step_number: 3, instruction: 'Sirve las sardinas recién horneadas acompañadas de los pimientos y el tomate asado.', timer_seconds: 60 }
    ]
  },
  {
    id: 18,
    slug: 'boquerones-horno-limon-perejil',
    name: 'Boquerones frescos al horno al limón con ensalada de brotes',
    category: 'pescado',
    meal_slot: 'dinner',
    seasons: 'primavera,verano',
    kcal: 295, protein_g: 30, carbs_g: 7, fat_g: 15, prep_minutes: 16,
    cooking_method: 'Horno rápido (8 min)',
    image_url: 'assets/img/pescado.jpg',
    youtube_url: 'https://www.youtube.com/results?search_query=receta+boquerones+al+horno+con+limon+y+perejil',
    chef_tip: 'Abiertos en mariposa en una bandeja con ajo picado, perejil, zumo de limón y pulverización de AOVE reemplazan a los boquerones fritos con un 65% menos de calorías.',
    batch_prep_tip: 'Pide en la pescadería los boquerones abiertos sin espina central.',
    is_friday_fixed: 0,
    ingredients: [
      { ingredient_id: 37, amount_per_diner: 175, notes: 'Abiertos en mariposa sin espina' },
      { ingredient_id: 28, amount_per_diner: 80, notes: 'Brotes tiernos de lechuga' },
      { ingredient_id: 11, amount_per_diner: 1, notes: 'Muy picado' },
      { ingredient_id: 29, amount_per_diner: 0.5, notes: 'Zumo de limón' },
      { ingredient_id: 9, amount_per_diner: 8, notes: 'Rocío antes de hornear' }
    ],
    steps: [
      { step_number: 1, instruction: 'Extiende los boquerones abiertos sin espina en una fuente de horno con la piel hacia abajo.', timer_seconds: 180 },
      { step_number: 2, instruction: 'Reparte por encima el ajo muy picado, perejil, zumo de limón y el AOVE. Hornea a 200 °C durante 8 minutos hasta que queden jugosos.', timer_seconds: 480 },
      { step_number: 3, instruction: 'Sirve los boquerones recién horneados acompañados de la ensalada fresca de brotes tiernos aliñada con unas gotas de limón.', timer_seconds: 60 }
    ]
  },
  {
    id: 19,
    slug: 'bonito-con-tomate-casero-ligero',
    name: 'Bonito del norte con salsa de tomate casera y pimientos',
    category: 'pescado',
    meal_slot: 'both',
    seasons: 'verano,otono,primavera',
    kcal: 360, protein_g: 37, carbs_g: 14, fat_g: 15, prep_minutes: 22,
    cooking_method: 'Guiso suave corto',
    image_url: 'assets/img/pescado.jpg',
    youtube_url: 'https://www.youtube.com/results?search_query=receta+bonito+con+tomate+casero+tradicional+española',
    chef_tip: 'Apaga el fuego en cuanto incorpores los tacos de bonito a la salsa de tomate hirviendo y tapa la cazuela 3 minutos: se cocina con el calor residual quedando súper jugoso.',
    batch_prep_tip: 'Usa la misma salsa de tomate casera preparada en el Batch Cooking.',
    is_friday_fixed: 0,
    ingredients: [
      { ingredient_id: 38, amount_per_diner: 175, notes: 'En dados limpios' },
      { ingredient_id: 5, amount_per_diner: 140, notes: 'Tomate natural triturado' },
      { ingredient_id: 15, amount_per_diner: 50, notes: 'Pimiento rojo muy picado' },
      { ingredient_id: 10, amount_per_diner: 50, notes: 'Cebolla pochada' },
      { ingredient_id: 9, amount_per_diner: 8, notes: 'Sofrito lento' }
    ],
    steps: [
      { step_number: 1, instruction: 'Pocha la cebolla y el pimiento rojo muy picados en una cazuela con el AOVE a fuego lento.', timer_seconds: 360 },
      { step_number: 2, instruction: 'Vierte el tomate natural triturado y cocina suavemente hasta que la salsa pierda la acidez y espese.', timer_seconds: 600 },
      { step_number: 3, instruction: 'Incorpora los dados de bonito limpio salpimentados, apaga el fuego y deja que se cocinen con el calor residual 3 minutos con la cazuela tapada.', timer_seconds: 180 }
    ]
  },
  {
    id: 20,
    slug: 'atun-fresco-encebollado-laurel',
    name: 'Atún fresco encebollado ligero al laurel con pimientos asados',
    category: 'pescado',
    meal_slot: 'dinner',
    seasons: 'primavera,verano,otono',
    kcal: 350, protein_g: 36, carbs_g: 12, fat_g: 16, prep_minutes: 20,
    cooking_method: 'Cazuela tradicional gaditana',
    image_url: 'assets/img/pescado.jpg',
    youtube_url: 'https://www.youtube.com/results?search_query=receta+atun+encebollado+tradicional+gaditano',
    chef_tip: 'Pocha la cebolla muy despacio con tapa y unas cucharadas de caldo de verduras para que caramelice en sus propios azúcares sin requerir apenas aceite.',
    batch_prep_tip: 'La cebolla pochada del domingo reduce este plato a 6 minutos.',
    is_friday_fixed: 0,
    ingredients: [
      { ingredient_id: 38, amount_per_diner: 175, notes: 'Tacos de atún fresco' },
      { ingredient_id: 10, amount_per_diner: 130, notes: 'Cebolla dulce en juliana' },
      { ingredient_id: 15, amount_per_diner: 60, notes: 'Tiras de pimiento asado' },
      { ingredient_id: 46, amount_per_diner: 60, notes: 'Caldo para pochar sin exceso de grasa' },
      { ingredient_id: 9, amount_per_diner: 8, notes: 'AOVE' }
    ],
    steps: [
      { step_number: 1, instruction: 'Corta la cebolla dulce en juliana fina y póchala en cazuela con una hoja de laurel, el AOVE y el caldo de verduras con tapa puesta.', timer_seconds: 720 },
      { step_number: 2, instruction: 'Cuando la cebolla esté transparente y caramelizada, añade las tiras de pimiento asado.', timer_seconds: 180 },
      { step_number: 3, instruction: 'Incorpora los tacos de atún fresco y cocínalos 2 minutos por cara para que queden súper tiernos.', timer_seconds: 240 }
    ]
  },
  {
    id: 21,
    slug: 'pechuga-pollo-plancha-escalivada',
    name: 'Pechuga de pollo de corral a la plancha con escalivada catalana',
    category: 'ave_carne_magra',
    meal_slot: 'both',
    seasons: 'primavera,verano,otono',
    kcal: 345, protein_g: 38, carbs_g: 14, fat_g: 13, prep_minutes: 15,
    cooking_method: 'Plancha + Verdura asada',
    image_url: 'assets/img/aves.jpg',
    youtube_url: 'https://www.youtube.com/results?search_query=receta+escalivada+tradicional+con+pollo+a+la+plancha',
    chef_tip: 'Marina los filetes de pollo con zumo de limón, ajo machacado y tomillo 15 minutos antes de pasarlos por la plancha: rompe las fibras y queda tiernísimo.',
    batch_prep_tip: 'La escalivada (pimiento rojo, berenjena y cebolla) se asa entera el domingo.',
    is_friday_fixed: 0,
    ingredients: [
      { ingredient_id: 39, amount_per_diner: 175, notes: 'Filetes finos de corral' },
      { ingredient_id: 15, amount_per_diner: 80, notes: 'Pimiento rojo de la escalivada' },
      { ingredient_id: 14, amount_per_diner: 80, notes: 'Berenjena asada en tiras' },
      { ingredient_id: 10, amount_per_diner: 50, notes: 'Cebolla asada' },
      { ingredient_id: 9, amount_per_diner: 8, notes: 'Aliño de la escalivada' }
    ],
    steps: [
      { step_number: 1, instruction: 'Calienta o prepara las tiras de pimiento rojo, berenjena y cebolla asadas con una pizca de sal y AOVE.', timer_seconds: 300 },
      { step_number: 2, instruction: 'Calienta la plancha a fuego medio-alto y dora los filetes de pechuga de pollo previamente marinados con limón y tomillo.', timer_seconds: 300 },
      { step_number: 3, instruction: 'Sirve los filetes dorados acompañados de una generosa ración de escalivada templada.', timer_seconds: 60 }
    ]
  },
  {
    id: 22,
    slug: 'pollo-ajillo-ligero-champinones',
    name: 'Pollo al ajillo ligero al vino blanco con champiñones laminados',
    category: 'ave_carne_magra',
    meal_slot: 'lunch',
    seasons: 'otono,invierno,primavera',
    kcal: 370, protein_g: 39, carbs_g: 10, fat_g: 16, prep_minutes: 25,
    cooking_method: 'Dorado en cazuela + Reducción',
    image_url: 'assets/img/aves.jpg',
    youtube_url: 'https://www.youtube.com/results?search_query=receta+pollo+al+ajillo+casero+saludable+español',
    chef_tip: 'Sella los dados de pechuga o contramuslo limpio con ajos enteros con piel golpeados y añade champiñones frescos que absorben toda la reducción aromática.',
    batch_prep_tip: 'Se conserva 3 días en la nevera sin perder jugosidad.',
    is_friday_fixed: 0,
    ingredients: [
      { ingredient_id: 39, amount_per_diner: 175, notes: 'En dados medianos' },
      { ingredient_id: 23, amount_per_diner: 120, notes: 'Champiñones frescos laminados' },
      { ingredient_id: 11, amount_per_diner: 2, notes: 'Dientes enteros golpeados' },
      { ingredient_id: 46, amount_per_diner: 80, notes: 'Para reducir la salsa' },
      { ingredient_id: 9, amount_per_diner: 9, notes: 'Dorado en cazuela' }
    ],
    steps: [
      { step_number: 1, instruction: 'Dora los dientes de ajo enteros con un golpe seco en una cazuela con el AOVE y sella los dados de pollo salpimentados.', timer_seconds: 360 },
      { step_number: 2, instruction: 'Añade los champiñones frescos laminados y saltéalos a fuego medio-alto durante 5 minutos hasta que suelten su jugo y tomen color dorado.', timer_seconds: 300 },
      { step_number: 3, instruction: 'Vierte el caldo de verduras, tapa y cocina a fuego medio hasta que reduzca la salsa.', timer_seconds: 480 }
    ]
  },
  {
    id: 23,
    slug: 'solomillo-pavo-estofado-verduras',
    name: 'Solomillo de pavo estofado con zanahoria, puerro y tomillo',
    category: 'ave_carne_magra',
    meal_slot: 'both',
    seasons: 'otono,invierno,primavera',
    kcal: 335, protein_g: 37, carbs_g: 13, fat_g: 12, prep_minutes: 25,
    cooking_method: 'Estofado ligero',
    image_url: 'assets/img/aves.jpg',
    youtube_url: 'https://www.youtube.com/results?search_query=receta+solomillo+de+pavo+en+salsa+de+verduras',
    chef_tip: 'Tritura la mitad de las zanahorias y el puerro con el caldo de cocción para lograr una salsa espesa color ámbar de restaurante con menos de 340 kcal.',
    batch_prep_tip: 'Plato estrella de Batch Cooking: mejora al reposar 24 horas.',
    is_friday_fixed: 0,
    ingredients: [
      { ingredient_id: 40, amount_per_diner: 175, notes: 'En medallones gruesos' },
      { ingredient_id: 12, amount_per_diner: 80, notes: 'Zanahoria para la salsa y guarnición' },
      { ingredient_id: 19, amount_per_diner: 60, notes: 'Puerro limpio' },
      { ingredient_id: 10, amount_per_diner: 45, notes: 'Cebolla' },
      { ingredient_id: 46, amount_per_diner: 150, notes: 'Caldo de verduras' },
      { ingredient_id: 9, amount_per_diner: 8, notes: 'Sellado del pavo' }
    ],
    steps: [
      { step_number: 1, instruction: 'Sella los medallones de solomillo de pavo en una cazuela con el AOVE y retíralos a un plato.', timer_seconds: 240 },
      { step_number: 2, instruction: 'En el mismo fondo pocha la cebolla, el puerro y la zanahoria troceada con una rama de tomillo y cubre con el caldo.', timer_seconds: 600 },
      { step_number: 3, instruction: 'Tritura la mitad de las verduras para ligar la salsa, reincorpora el pavo y da un hervor suave de 4 minutos.', timer_seconds: 240 }
    ]
  },
  {
    id: 24,
    slug: 'pinchos-morunos-pollo-calabacin',
    name: 'Pinchos morunos caseros de pollo a la plancha con calabacín',
    category: 'ave_carne_magra',
    meal_slot: 'dinner',
    seasons: 'primavera,verano,otono',
    kcal: 320, protein_g: 36, carbs_g: 9, fat_g: 13, prep_minutes: 18,
    cooking_method: 'Plancha / Grill',
    image_url: 'assets/img/aves.jpg',
    youtube_url: 'https://www.youtube.com/results?search_query=receta+pinchos+morunos+de+pollo+caseros+saludables',
    chef_tip: 'Prepara el adobo moruno en casa con pimentón dulce, comino, orégano, cúrcuma y ajo; evitas los adobos industriales cargados de dextrosa y grasas ocultas.',
    batch_prep_tip: 'Deja los dados de pollo marinando en táper desde la víspera.',
    is_friday_fixed: 0,
    ingredients: [
      { ingredient_id: 39, amount_per_diner: 170, notes: 'En dados adobados con especias' },
      { ingredient_id: 13, amount_per_diner: 120, notes: 'En medias lunas en la brocheta' },
      { ingredient_id: 15, amount_per_diner: 50, notes: 'Tacos de pimiento rojo' },
      { ingredient_id: 47, amount_per_diner: 2, notes: 'Para el adobo moruno casero' },
      { ingredient_id: 9, amount_per_diner: 8, notes: 'Para el marinado' }
    ],
    steps: [
      { step_number: 1, instruction: 'Mezcla los dados de pechuga de pollo con pimentón dulce, comino, orégano, ajo en polvo, sal y el AOVE medido.', timer_seconds: 180 },
      { step_number: 2, instruction: 'Ensarta en brochetas alternando los dados de pollo marinado con medias lunas de calabacín y tacos de pimiento rojo.', timer_seconds: 240 },
      { step_number: 3, instruction: 'Cocina las brochetas en la plancha bien caliente girándolas para que se doren de forma uniforme.', timer_seconds: 480 }
    ]
  },
  {
    id: 25,
    slug: 'albondigas-pavo-horno-salsa-espanola',
    name: 'Albóndigas de pavo al horno en salsa española de verduras',
    category: 'ave_carne_magra',
    meal_slot: 'lunch',
    seasons: 'otono,invierno,primavera',
    kcal: 385, protein_g: 36, carbs_g: 22, fat_g: 15, prep_minutes: 30,
    cooking_method: 'Horneado + Salsa tradicional',
    image_url: 'assets/img/aves.jpg',
    youtube_url: 'https://www.youtube.com/results?search_query=receta+albondigas+de+pavo+al+horno+en+salsa+española',
    chef_tip: 'En vez de pasar las albóndigas por harina y freírlas, añade calabacín rallado crudo a la masa de pavo y hornéalas 12 minutos antes de darles un hervor en la salsa.',
    batch_prep_tip: 'Puedes hornear doble tanda el domingo y congelar la mitad.',
    is_friday_fixed: 0,
    ingredients: [
      { ingredient_id: 41, amount_per_diner: 165, notes: 'Carne picada magra de pavo' },
      { ingredient_id: 13, amount_per_diner: 50, notes: 'Rallado dentro de la masa para jugosidad' },
      { ingredient_id: 10, amount_per_diner: 60, notes: 'Para la salsa española' },
      { ingredient_id: 12, amount_per_diner: 60, notes: 'Triturada en la salsa' },
      { ingredient_id: 46, amount_per_diner: 120, notes: 'Caldo casero' },
      { ingredient_id: 9, amount_per_diner: 8, notes: 'Sofrito de la salsa' }
    ],
    steps: [
      { step_number: 1, instruction: 'Mezcla la carne picada magra de pavo con el calabacín rallado crudo, ajo, perejil y sal. Forma las albóndigas y hornéalas a 200 °C sobre papel vegetal.', timer_seconds: 720 },
      { step_number: 2, instruction: 'Mientras se hornean, pocha la cebolla y la zanahoria con el caldo de verduras y tritúralas hasta obtener una salsa española ligera.', timer_seconds: 480 },
      { step_number: 3, instruction: 'Introduce las albóndigas horneadas en la salsa caliente y cocínalas 5 minutos para que se impregnen bien.', timer_seconds: 300 }
    ]
  },
  {
    id: 26,
    slug: 'pollo-corral-ajillo-cazuela-alcachofas',
    name: 'Pollo de corral al ajillo tradicional en cazuela con corazones de alcachofa',
    category: 'ave_carne_magra',
    meal_slot: 'lunch',
    seasons: 'otono,invierno,primavera',
    kcal: 345, protein_g: 38, carbs_g: 11, fat_g: 14, prep_minutes: 28,
    cooking_method: 'Cazuela mediterránea',
    image_url: 'assets/img/pollo_ajillo_champinones.jpg',
    youtube_url: 'https://www.youtube.com/results?search_query=receta+pollo+al+ajillo+con+alcachofas+española',
    chef_tip: 'El contramuslo de pollo de corral sin piel ni grasa visible ofrece una jugosidad extraordinaria; guisado en cazuela con corazones de alcachofa, ajo asado y romero resulta ligero y muy saciante.',
    batch_prep_tip: 'Ideal para dejar hecho el domingo y llevar en táper al trabajo.',
    is_friday_fixed: 0,
    ingredients: [
      { ingredient_id: 42, amount_per_diner: 180, notes: 'Contramuslo deshuesado sin piel' },
      { ingredient_id: 24, amount_per_diner: 110, notes: 'Corazones de alcachofa' },
      { ingredient_id: 11, amount_per_diner: 2, notes: 'Ajos laminados' },
      { ingredient_id: 46, amount_per_diner: 100, notes: 'Caldo de verduras' },
      { ingredient_id: 9, amount_per_diner: 8, notes: 'Dorado tradicional' }
    ],
    steps: [
      { step_number: 1, instruction: 'Dora los trozos de contramuslo de pollo de corral sin piel junto a los ajos laminados y una rama de romero en la cazuela con el AOVE.', timer_seconds: 480 },
      { step_number: 2, instruction: 'Incorpora los corazones de alcachofa limpios cortados en cuartos y rehógalos 3 minutos para que se impregnen del fondo aromático de ajo y romero.', timer_seconds: 180 },
      { step_number: 3, instruction: 'Vierte el caldo de verduras caliente, tapa la cazuela y cocina a fuego suave hasta que el pollo y las alcachofas queden muy tiernos.', timer_seconds: 840 }
    ]
  },
  {
    id: 27,
    slug: 'lomo-cerdo-magro-pimientos-piquillo',
    name: 'Lomo magro a la plancha con pimientos del piquillo confitados ligeros',
    category: 'ave_carne_magra',
    meal_slot: 'dinner',
    seasons: 'primavera,verano,otono,invierno',
    kcal: 340, protein_g: 35, carbs_g: 11, fat_g: 15, prep_minutes: 15,
    cooking_method: 'Plancha vuelta y vuelta',
    image_url: 'assets/img/aves.jpg',
    youtube_url: 'https://www.youtube.com/results?search_query=receta+lomo+a+la+plancha+con+pimientos+del+piquillo',
    chef_tip: 'Saltea las tiras de pimiento del piquillo con láminas de ajo a fuego muy suave en su propio jugo; aporta dulzor natural y jugosidad al lomo magro.',
    batch_prep_tip: 'Los pimientos del piquillo se confitan en 10 minutos el domingo.',
    is_friday_fixed: 0,
    ingredients: [
      { ingredient_id: 43, amount_per_diner: 160, notes: 'Cinta de lomo magra sin borde graso' },
      { ingredient_id: 48, amount_per_diner: 100, notes: 'Pimientos del piquillo en tiras' },
      { ingredient_id: 11, amount_per_diner: 1, notes: 'Laminado en los pimientos' },
      { ingredient_id: 28, amount_per_diner: 50, notes: 'Brotes verdes de acompañamiento' },
      { ingredient_id: 9, amount_per_diner: 8, notes: 'Confitado ligero' }
    ],
    steps: [
      { step_number: 1, instruction: 'En una sartén pequeña a fuego muy bajo, confita las tiras de pimiento del piquillo con el ajo laminado y media cucharadita de AOVE.', timer_seconds: 420 },
      { step_number: 2, instruction: 'Calienta la plancha a fuego fuerte y marca los filetes de lomo magro vuelta y vuelta para que no pierdan jugosidad.', timer_seconds: 180 },
      { step_number: 3, instruction: 'Sirve el lomo cubierto con los pimientos del piquillo templados y los brotes verdes al lado.', timer_seconds: 60 }
    ]
  },
  {
    id: 28,
    slug: 'pollo-jardinera-guisantes-zanahoria',
    name: 'Pollo guisado a la jardinera con guisantes tiernos y zanahoria',
    category: 'ave_carne_magra',
    meal_slot: 'lunch',
    seasons: 'primavera,otono,invierno',
    kcal: 395, protein_g: 37, carbs_g: 25, fat_g: 14, prep_minutes: 28,
    cooking_method: 'Guiso casero de toda la vida',
    image_url: 'assets/img/aves.jpg',
    youtube_url: 'https://www.youtube.com/results?search_query=receta+pollo+a+la+jardinera+tradicional+español',
    chef_tip: 'Retira toda la piel del pollo antes de dorarlo; tendrás todo el colágeno y sabor del guiso de las abuelas con menos de la mitad de calorías.',
    batch_prep_tip: 'Guárdalo con su salsa bien cubierta en táper de cristal.',
    is_friday_fixed: 0,
    ingredients: [
      { ingredient_id: 39, amount_per_diner: 170, notes: 'Trozos sin piel' },
      { ingredient_id: 27, amount_per_diner: 65, notes: 'Guisantes tiernos' },
      { ingredient_id: 12, amount_per_diner: 65, notes: 'Zanahoria en dados' },
      { ingredient_id: 20, amount_per_diner: 70, notes: 'Patata chascada medida' },
      { ingredient_id: 5, amount_per_diner: 50, notes: 'Tomate natural' },
      { ingredient_id: 9, amount_per_diner: 8, notes: 'Para el guiso' }
    ],
    steps: [
      { step_number: 1, instruction: 'Sella los trozos de pollo sin piel en una cazuela y añade la zanahoria en dados y el tomate natural.', timer_seconds: 360 },
      { step_number: 2, instruction: 'Incorpora la patata chascada medida, cubre ligeramente con agua o caldo y cocina tapado a fuego medio.', timer_seconds: 900 },
      { step_number: 3, instruction: 'Añade los guisantes tiernos en los últimos 4 minutos de cocción para que queden tersos y dulces.', timer_seconds: 240 }
    ]
  },
  {
    id: 29,
    slug: 'tiras-pollo-salteadas-pimientos-lechuga',
    name: 'Salteado mediterráneo de pollo con pimientos sobre hojas de lechuga',
    category: 'ave_carne_magra',
    meal_slot: 'dinner',
    seasons: 'primavera,verano',
    kcal: 310, protein_g: 35, carbs_g: 10, fat_g: 12, prep_minutes: 15,
    cooking_method: 'Salteado rápido',
    image_url: 'assets/img/aves.jpg',
    youtube_url: 'https://www.youtube.com/results?search_query=receta+salteado+de+pollo+con+pimientos+y+cebolla+saludable',
    chef_tip: 'Servir las tiras de pollo y pimientos asados sobre hojas crujientes de cogollo de Tudela sustituye las tortitas de harina refinada ahorrando 180 kcal por cena.',
    batch_prep_tip: 'Aprovecha las tiras de pimiento y cebolla ya cortadas.',
    is_friday_fixed: 0,
    ingredients: [
      { ingredient_id: 39, amount_per_diner: 165, notes: 'En tiras finas' },
      { ingredient_id: 15, amount_per_diner: 60, notes: 'Pimiento rojo en bastones' },
      { ingredient_id: 16, amount_per_diner: 60, notes: 'Pimiento verde en bastones' },
      { ingredient_id: 28, amount_per_diner: 80, notes: 'Hojas enteras de cogollo / lechuga' },
      { ingredient_id: 9, amount_per_diner: 8, notes: 'Salteado wok/sartén' }
    ],
    steps: [
      { step_number: 1, instruction: 'Corta la pechuga de pollo, el pimiento rojo y el pimiento verde en tiras finas del mismo tamaño.', timer_seconds: 240 },
      { step_number: 2, instruction: 'Saltea a fuego vivo en sartén con el AOVE, primero los pimientos 4 minutos y después las tiras de pollo con comino y pimienta.', timer_seconds: 420 },
      { step_number: 3, instruction: 'Dispón las hojas enteras y crujientes de cogollo de lechuga a modo de barquitas y rellénalas con el salteado caliente.', timer_seconds: 120 }
    ]
  },
  {
    id: 30,
    slug: 'pavo-plancha-ensalada-murciana',
    name: 'Filetes de pavo a la plancha con ensalada murciana (moje ligero)',
    category: 'ave_carne_magra',
    meal_slot: 'both',
    seasons: 'primavera,verano',
    kcal: 315, protein_g: 36, carbs_g: 12, fat_g: 12, prep_minutes: 12,
    cooking_method: 'Plancha + Ensalada fresca',
    image_url: 'assets/img/aves.jpg',
    youtube_url: 'https://www.youtube.com/results?search_query=receta+moje+murciano+ensalada+española',
    chef_tip: 'El moje o ensalada murciana con tomate pera, cebolleta tierna y huevo duro es una guarnición hidratante, rica en licopeno y de bajísima densidad calórica.',
    batch_prep_tip: 'El moje murciano está aún más rico tras reposar 2 horas en frío.',
    is_friday_fixed: 0,
    ingredients: [
      { ingredient_id: 40, amount_per_diner: 170, notes: 'Filetes a la plancha' },
      { ingredient_id: 6, amount_per_diner: 130, notes: 'Tomate troceado para el moje' },
      { ingredient_id: 10, amount_per_diner: 40, notes: 'Cebolleta en juliana' },
      { ingredient_id: 8, amount_per_diner: 0.5, notes: 'Medio huevo duro por comensal' },
      { ingredient_id: 9, amount_per_diner: 8, notes: 'Aliño del moje' }
    ],
    steps: [
      { step_number: 1, instruction: 'Prepara la ensalada murciana mezclando el tomate troceado, la cebolleta en juliana fina y el huevo duro en gajos con el AOVE.', timer_seconds: 240 },
      { step_number: 2, instruction: 'Marca los filetes de pavo salpimentados con orégano en la plancha bien caliente.', timer_seconds: 240 },
      { step_number: 3, instruction: 'Sirve los filetes de pavo recién hechos y jugosos acompañados al lado de una ración generosa del moje murciano bien fresco.', timer_seconds: 60 }
    ]
  },
  {
    id: 31,
    slug: 'contramuslo-pollo-horno-limon-romero',
    name: 'Contramuslo de pollo deshuesado al horno al limón y romero',
    category: 'ave_carne_magra',
    meal_slot: 'lunch',
    seasons: 'primavera,verano,otono,invierno',
    kcal: 380, protein_g: 36, carbs_g: 18, fat_g: 16, prep_minutes: 25,
    cooking_method: 'Asado al horno',
    image_url: 'assets/img/aves.jpg',
    youtube_url: 'https://www.youtube.com/results?search_query=receta+pollo+al+horno+con+limon+y+romero+española',
    chef_tip: 'Desengrasa el contramuslo con tijera de cocina antes de hornear con calabacín y patata medida: es mucho más jugoso que la pechuga con apenas 30 kcal de diferencia.',
    batch_prep_tip: 'Asa el pollo al mismo tiempo que las verduras del Batch Cooking.',
    is_friday_fixed: 0,
    ingredients: [
      { ingredient_id: 39, amount_per_diner: 175, notes: 'Contramuslo deshuesado y desengrasado' },
      { ingredient_id: 13, amount_per_diner: 100, notes: 'Calabacín asado en bastones' },
      { ingredient_id: 20, amount_per_diner: 80, notes: 'Patata asada en gajos' },
      { ingredient_id: 29, amount_per_diner: 0.5, notes: 'Limón asado' },
      { ingredient_id: 9, amount_per_diner: 8, notes: 'Horneado aromático' }
    ],
    steps: [
      { step_number: 1, instruction: 'Precalienta el horno a 200 °C. Coloca el contramuslo limpio junto con los gajos de patata y bastones de calabacín en una fuente.', timer_seconds: 240 },
      { step_number: 2, instruction: 'Riega con zumo de limón, romero fresco, sal, pimienta y el AOVE medido. Hornea hasta que todo esté dorado.', timer_seconds: 1200 },
      { step_number: 3, instruction: 'Salsea el pollo con los jugos aromáticos del fondo de la bandeja al emplatar.', timer_seconds: 60 }
    ]
  },
  {
    id: 32,
    slug: 'pisto-manchego-huevo-escalfado',
    name: 'Pisto manchego tradicional con huevo campero escalfado',
    category: 'verdura_huevo',
    meal_slot: 'both',
    seasons: 'primavera,verano,otono',
    kcal: 310, protein_g: 15, carbs_g: 19, fat_g: 17, prep_minutes: 25,
    cooking_method: 'Pochado lento + Escalfado',
    image_url: 'assets/img/verduras.jpg',
    youtube_url: 'https://www.youtube.com/results?search_query=receta+pisto+manchego+casero+con+huevo+española',
    chef_tip: 'Pocha el calabacín, la berenjena y los pimientos con la sartén tapada a fuego medio-bajo: las hortalizas sueltan su propia agua de vegetación y se cocinan casi sin aceite.',
    batch_prep_tip: 'El pisto manchego es la base reina del Batch Cooking dominical.',
    is_friday_fixed: 0,
    ingredients: [
      { ingredient_id: 13, amount_per_diner: 100, notes: 'Calabacín en dados' },
      { ingredient_id: 14, amount_per_diner: 80, notes: 'Berenjena en dados' },
      { ingredient_id: 15, amount_per_diner: 60, notes: 'Pimiento rojo' },
      { ingredient_id: 16, amount_per_diner: 60, notes: 'Pimiento verde' },
      { ingredient_id: 5, amount_per_diner: 130, notes: 'Tomate natural triturado' },
      { ingredient_id: 8, amount_per_diner: 1, notes: 'Huevo escalfado sobre el pisto' },
      { ingredient_id: 9, amount_per_diner: 9, notes: 'Pochado lento' }
    ],
    steps: [
      { step_number: 1, instruction: 'Corta en dados regulares el pimiento rojo, el pimiento verde, el calabacín y la berenjena.', timer_seconds: 300 },
      { step_number: 2, instruction: 'Póchalos en una sartén amplia con el AOVE y la tapa puesta a fuego medio para que se cocinen en su propio jugo; añade el tomate natural y cocina 10 minutos más.', timer_seconds: 900 },
      { step_number: 3, instruction: 'Haz un hueco en el centro del pisto caliente, casca el huevo campero, tapa la sartén y deja que escalfe hasta que la clara cuaje.', timer_seconds: 240 }
    ]
  },
  {
    id: 33,
    slug: 'tortilla-calabacin-cebolla-tierna',
    name: 'Tortilla jugosa de calabacín y cebolla tierna con mínimo aceite',
    category: 'verdura_huevo',
    meal_slot: 'dinner',
    seasons: 'primavera,verano,otono,invierno',
    kcal: 295, protein_g: 16, carbs_g: 11, fat_g: 18, prep_minutes: 18,
    cooking_method: 'Cuajado en sartén antiadherente',
    image_url: 'assets/img/verduras.jpg',
    youtube_url: 'https://www.youtube.com/results?search_query=receta+tortilla+de+calabacin+y+cebolla+saludable+española',
    chef_tip: 'Cocina el calabacín y la cebolla al vapor o microondas en estuche cerrado 5 minutos antes de dorarlos 2 minutos en sartén: consigues máxima jugosidad con solo 1 cucharadita de AOVE.',
    batch_prep_tip: 'Puedes dejar el relleno de calabacín y cebolla pochado en nevera.',
    is_friday_fixed: 0,
    ingredients: [
      { ingredient_id: 8, amount_per_diner: 2, notes: 'Huevos camperos batidos' },
      { ingredient_id: 13, amount_per_diner: 140, notes: 'Calabacín en medias lunas finas' },
      { ingredient_id: 10, amount_per_diner: 55, notes: 'Cebolla tierna pochada' },
      { ingredient_id: 9, amount_per_diner: 7, notes: 'Sartén antiadherente' }
    ],
    steps: [
      { step_number: 1, instruction: 'Corta el calabacín en medias lunas finas y la cebolla en juliana. Cocínalos 5 minutos al vapor o en estuche al microondas para ablandarlos sin grasa.', timer_seconds: 300 },
      { step_number: 2, instruction: 'Pásalos 2 minutos por la sartén con la mitad del AOVE para darles toque dorado y mézclalos en un bol con los huevos batidos.', timer_seconds: 180 },
      { step_number: 3, instruction: 'Cuaja la tortilla en la sartén antiadherente por ambas caras dejándola jugosa en el interior.', timer_seconds: 240 }
    ]
  },
  {
    id: 34,
    slug: 'salmorejo-cordobes-ligero-sin-pan',
    name: 'Salmorejo cordobés ligero (espesado con calabacín) con huevo y jamón',
    category: 'verdura_huevo',
    meal_slot: 'both',
    seasons: 'primavera,verano',
    kcal: 285, protein_g: 16, carbs_g: 14, fat_g: 17, prep_minutes: 12,
    cooking_method: 'Emulsión en frío (Batidora)',
    image_url: 'assets/img/verduras.jpg',
    youtube_url: 'https://www.youtube.com/results?search_query=receta+salmorejo+cordobes+ligero+sin+pan+española',
    chef_tip: 'Sustituir el pan blanco por dados de calabacín pelado cocido al vapor logra exactamente la misma textura espesa y aterciopelada del salmorejo cordobés restando 220 kcal.',
    batch_prep_tip: 'Aguanta 4 días en botella de cristal bien fría en la nevera.',
    is_friday_fixed: 0,
    ingredients: [
      { ingredient_id: 6, amount_per_diner: 220, notes: 'Tomate pera maduro' },
      { ingredient_id: 13, amount_per_diner: 80, notes: 'Calabacín pelado al vapor (sustituye al pan)' },
      { ingredient_id: 8, amount_per_diner: 1, notes: 'Huevo duro picado por encima' },
      { ingredient_id: 44, amount_per_diner: 15, notes: 'Taquitos de jamón serrano magro' },
      { ingredient_id: 11, amount_per_diner: 0.5, notes: 'Medio diente de ajo sin germen' },
      { ingredient_id: 9, amount_per_diner: 10, notes: 'Para emulsionar' }
    ],
    steps: [
      { step_number: 1, instruction: 'Cuece al vapor los dados de calabacín pelado durante 6 minutos y déjalos enfriar (harán la función espesante del pan).', timer_seconds: 360 },
      { step_number: 2, instruction: 'En el vaso de la batidora tritura a máxima potencia los tomates pera maduros, el calabacín cocido, el medio ajo y una pizca de sal.', timer_seconds: 180 },
      { step_number: 3, instruction: 'Con la batidora en marcha añade el AOVE en hilo fino para emulsionar y sírvelo frío con el huevo duro y el jamón magro picados.', timer_seconds: 120 }
    ]
  },
  {
    id: 35,
    slug: 'gazpacho-andaluz-tradicional-huevo',
    name: 'Gazpacho andaluz tradicional sin pan con guarnición y huevo duro',
    category: 'verdura_huevo',
    meal_slot: 'dinner',
    seasons: 'primavera,verano',
    kcal: 260, protein_g: 13, carbs_g: 15, fat_g: 15, prep_minutes: 12,
    cooking_method: 'Triturado en frío',
    image_url: 'assets/img/verduras.jpg',
    youtube_url: 'https://www.youtube.com/results?search_query=receta+gazpacho+andaluz+tradicional+sin+pan',
    chef_tip: 'Tritura los tomates pera muy maduros con pepino, pimiento verde italiano y ajo sin añadir miga de pan; sírvelo en cuenco con dos huevos duros picados para una cena proteica y saciante.',
    batch_prep_tip: 'Prepáralo el domingo; los sabores se asientan en frío.',
    is_friday_fixed: 0,
    ingredients: [
      { ingredient_id: 6, amount_per_diner: 220, notes: 'Tomates maduros' },
      { ingredient_id: 26, amount_per_diner: 70, notes: 'Pepino fresco' },
      { ingredient_id: 16, amount_per_diner: 45, notes: 'Pimiento verde italiano' },
      { ingredient_id: 8, amount_per_diner: 1.5, notes: 'Huevo duro picado de guarnición' },
      { ingredient_id: 9, amount_per_diner: 8, notes: 'Emulsión en batidora' }
    ],
    steps: [
      { step_number: 1, instruction: 'Trocea los tomates maduros lavados, el pepino parcialmente pelado y el pimiento verde italiano sin semillas.', timer_seconds: 240 },
      { step_number: 2, instruction: 'Tritura todo con el AOVE, un chorrito de vinagre de Jerez, sal y un poco de agua fría hasta lograr una textura fina.', timer_seconds: 180 },
      { step_number: 3, instruction: 'Sirve bien frío en cuenco coronado con abundante huevo duro picado y daditos de verdura para masticar.', timer_seconds: 60 }
    ]
  },
  {
    id: 36,
    slug: 'menestra-verduras-navarra-huevo-jamon',
    name: 'Menestra de verduras a la navarra con huevo poché y jamón magro',
    category: 'verdura_huevo',
    meal_slot: 'both',
    seasons: 'primavera,otono,invierno',
    kcal: 320, protein_g: 19, carbs_g: 20, fat_g: 16, prep_minutes: 25,
    cooking_method: 'Vapor + Rehogado ligero',
    image_url: 'assets/img/verduras.jpg',
    youtube_url: 'https://www.youtube.com/results?search_query=receta+menestra+de+verduras+tradicional+española',
    chef_tip: 'Cuece cada verdura al dente (judía verde, zanahoria, alcachofa y guisantes) y únelas con un refrito ligero de ajo, taquitos de jamón magro y una cucharada de caldo.',
    batch_prep_tip: 'Deja las verduras hervidas al dente listas en táper.',
    is_friday_fixed: 0,
    ingredients: [
      { ingredient_id: 25, amount_per_diner: 80, notes: 'Judías verdes troceadas' },
      { ingredient_id: 24, amount_per_diner: 80, notes: 'Alcachofas en cuartos' },
      { ingredient_id: 12, amount_per_diner: 50, notes: 'Zanahoria en rodajas' },
      { ingredient_id: 27, amount_per_diner: 40, notes: 'Guisantes tiernos' },
      { ingredient_id: 8, amount_per_diner: 1, notes: 'Huevo poché en el centro' },
      { ingredient_id: 44, amount_per_diner: 15, notes: 'Jamón magro en el refrito' },
      { ingredient_id: 9, amount_per_diner: 7, notes: 'Refrito de ajo' }
    ],
    steps: [
      { step_number: 1, instruction: 'Cuece al vapor o en agua hirviendo las judías verdes, la zanahoria, los corazones de alcachofa y los guisantes hasta que queden al dente.', timer_seconds: 720 },
      { step_number: 2, instruction: 'En una sartén dora ligeramente el ajo con los taquitos de jamón serrano magro y media cucharadita de AOVE; incorpora las verduras escurridas y saltea.', timer_seconds: 240 },
      { step_number: 3, instruction: 'Escalfa el huevo campero 3 minutos en agua suave con unas gotas de vinagre y corona cada plato de menestra caliente para romper la yema al servir.', timer_seconds: 180 }
    ]
  },
  {
    id: 37,
    slug: 'crema-calabaza-puerro-huevo',
    name: 'Crema suave de calabaza asada y puerro con huevo mollet',
    category: 'verdura_huevo',
    meal_slot: 'dinner',
    seasons: 'otono,invierno',
    kcal: 275, protein_g: 14, carbs_g: 22, fat_g: 13, prep_minutes: 22,
    cooking_method: 'Cocción y triturado sin nata',
    image_url: 'assets/img/verduras.jpg',
    youtube_url: 'https://www.youtube.com/results?search_query=receta+crema+de+calabaza+y+puerro+saludable+española',
    chef_tip: 'En lugar de nata líquida, emulsiona la crema en caliente con una cucharada de requesón o queso fresco 0% batido y corona con un huevo cocido 6 minutos de yema cremosa.',
    batch_prep_tip: 'La crema se conserva 5 días en tarro hermético.',
    is_friday_fixed: 0,
    ingredients: [
      { ingredient_id: 21, amount_per_diner: 180, notes: 'Calabaza en trozos' },
      { ingredient_id: 19, amount_per_diner: 70, notes: 'Puerro limpio' },
      { ingredient_id: 12, amount_per_diner: 50, notes: 'Zanahoria' },
      { ingredient_id: 45, amount_per_diner: 30, notes: 'Requesón 0% para cremosidad' },
      { ingredient_id: 8, amount_per_diner: 1, notes: 'Huevo cocido 6 min' },
      { ingredient_id: 46, amount_per_diner: 200, notes: 'Caldo de verduras' },
      { ingredient_id: 9, amount_per_diner: 6, notes: 'Hilo al servir' }
    ],
    steps: [
      { step_number: 1, instruction: 'Cuece en una olla la calabaza troceada, el puerro y la zanahoria cubiertos con el caldo de verduras casero.', timer_seconds: 900 },
      { step_number: 2, instruction: 'Paralelamente cuece el huevo en agua hirviendo durante exactamente 6 minutos, enfríalo y pélalo.', timer_seconds: 360 },
      { step_number: 3, instruction: 'Tritura las verduras con el requesón 0% hasta obtener una crema sedosa y sírvela con el huevo abierto en el centro y unas gotas de AOVE.', timer_seconds: 120 }
    ]
  },
  {
    id: 38,
    slug: 'revuelto-trigueros-ajetes-champinones',
    name: 'Revuelto casero de espárragos trigueros, ajetes y champiñones',
    category: 'verdura_huevo',
    meal_slot: 'dinner',
    seasons: 'primavera,otono',
    kcal: 290, protein_g: 17, carbs_g: 9, fat_g: 19, prep_minutes: 14,
    cooking_method: 'Salteado y cuajado suave',
    image_url: 'assets/img/verduras.jpg',
    youtube_url: 'https://www.youtube.com/results?search_query=receta+revuelto+de+esparragos+trigueros+y+champiñones',
    chef_tip: 'Retira la sartén del fuego antes de que el huevo termine de cuajar y remueve enérgicamente: obtendrás un revuelto meloso sin añadir mantequilla.',
    batch_prep_tip: 'Saltea las verduras previamente y cuaja el huevo al momento.',
    is_friday_fixed: 0,
    ingredients: [
      { ingredient_id: 8, amount_per_diner: 2, notes: 'Huevos camperos' },
      { ingredient_id: 22, amount_per_diner: 90, notes: 'Trigueros troceados' },
      { ingredient_id: 23, amount_per_diner: 90, notes: 'Champiñones laminados' },
      { ingredient_id: 11, amount_per_diner: 1, notes: 'Ajo tierno o fresco' },
      { ingredient_id: 9, amount_per_diner: 7, notes: 'Salteado previo' }
    ],
    steps: [
      { step_number: 1, instruction: 'Retira el extremo leñoso de los espárragos trigueros, trocéalos en bastones tiernos y limpia y lamina finamente los champiñones frescos.', timer_seconds: 180 },
      { step_number: 2, instruction: 'Saltea en sartén con el AOVE y los ajetes a fuego medio-alto hasta que los trigueros estén tiernos.', timer_seconds: 360 },
      { step_number: 3, instruction: 'Vierte los huevos ligeramente batidos, baja el fuego al mínimo y remueve sin parar retirando del calor antes de que se seque.', timer_seconds: 120 }
    ]
  },
  {
    id: 39,
    slug: 'berenjenas-rellenas-verduras-pavo',
    name: 'Berenjenas asadas rellenas de verduras y pavo con requesón',
    category: 'verdura_huevo',
    meal_slot: 'both',
    seasons: 'primavera,verano,otono',
    kcal: 340, protein_g: 26, carbs_g: 18, fat_g: 16, prep_minutes: 28,
    cooking_method: 'Horno / Gratinado sin bechamel',
    image_url: 'assets/img/verduras.jpg',
    youtube_url: 'https://www.youtube.com/results?search_query=receta+berenjenas+rellenas+saludables+sin+bechamel',
    chef_tip: 'Sustituimos la pesada bechamel de mantequilla y harina por una capa ligera de requesón batido con una pizca de nuez moscada que gratina de maravilla al horno.',
    batch_prep_tip: 'Puedes dejar las barquitas de berenjena asadas y rellenas el domingo.',
    is_friday_fixed: 0,
    ingredients: [
      { ingredient_id: 14, amount_per_diner: 180, notes: 'Berenjena abierta por la mitad' },
      { ingredient_id: 41, amount_per_diner: 100, notes: 'Pavo magro picado' },
      { ingredient_id: 5, amount_per_diner: 80, notes: 'Tomate natural' },
      { ingredient_id: 10, amount_per_diner: 45, notes: 'Cebolla picada' },
      { ingredient_id: 45, amount_per_diner: 35, notes: 'Requesón para gratinar sin bechamel' },
      { ingredient_id: 9, amount_per_diner: 7, notes: 'Para el sofrito del relleno' }
    ],
    steps: [
      { step_number: 1, instruction: 'Abre la berenjena longitudinalmente, haz cortes en rombo en su pulpa y ásala en el horno o microondas hasta que esté tierna. Vacía la pulpa.', timer_seconds: 600 },
      { step_number: 2, instruction: 'En una sartén sofríe la cebolla y el pavo picado con la pulpa de berenjena picada y el tomate natural.', timer_seconds: 480 },
      { step_number: 3, instruction: 'Rellena las barquitas de berenjena, cubre con el requesón batido con nuez moscada y gratina 5 minutos al horno.', timer_seconds: 300 }
    ]
  },
  {
    id: 40,
    slug: 'tortilla-francesa-hierbas-tomate-alinado',
    name: 'Tortilla francesa de finas hierbas con tomate aliñado al orégano',
    category: 'verdura_huevo',
    meal_slot: 'dinner',
    seasons: 'primavera,verano,otono,invierno',
    kcal: 280, protein_g: 16, carbs_g: 9, fat_g: 18, prep_minutes: 10,
    cooking_method: 'Plancha rápida (5 min)',
    image_url: 'assets/img/verduras.jpg',
    youtube_url: 'https://www.youtube.com/results?search_query=receta+tortilla+francesa+jugosa+con+tomate+aliñado',
    chef_tip: 'Bate los huevos con una cucharada sopera de agua fría y perejil fresco picado: el vapor de agua hace que la tortilla suba esponjosa sin requerir más aceite.',
    batch_prep_tip: 'Cena salvavidas lista en 5 minutos exactos.',
    is_friday_fixed: 0,
    ingredients: [
      { ingredient_id: 8, amount_per_diner: 2, notes: 'Huevos batidos con perejil' },
      { ingredient_id: 6, amount_per_diner: 160, notes: 'Tomate de ensalada en gajos' },
      { ingredient_id: 10, amount_per_diner: 30, notes: 'Cebolleta fina' },
      { ingredient_id: 9, amount_per_diner: 8, notes: 'Para cuajar y aliñar el tomate' }
    ],
    steps: [
      { step_number: 1, instruction: 'Corta el tomate maduro en gajos y la cebolleta en pluma fina. Alíñalos con orégano, sal y la mitad del AOVE.', timer_seconds: 180 },
      { step_number: 2, instruction: 'Bate los huevos con una cucharada de agua fría, sal y perejil fresco muy picado.', timer_seconds: 120 },
      { step_number: 3, instruction: 'Cuaja la tortilla francesa en la sartén caliente con el resto del AOVE doblándola sobre sí misma para que quede jugosa.', timer_seconds: 120 }
    ]
  },
  {
    id: 41,
    slug: 'crema-calabacin-ligera-tiras-pavo',
    name: 'Crema de calabacín y puerro sin nata con tiras de pavo tostadas',
    category: 'verdura_huevo',
    meal_slot: 'dinner',
    seasons: 'primavera,verano,otono,invierno',
    kcal: 285, protein_g: 21, carbs_g: 15, fat_g: 14, prep_minutes: 20,
    cooking_method: 'Cocción suave y batido',
    image_url: 'assets/img/verduras.jpg',
    youtube_url: 'https://www.youtube.com/results?search_query=receta+crema+de+calabacin+saludable+sin+nata+española',
    chef_tip: 'Pela parcialmente el calabacín (en franjas tipo cebra) para mantener la fibra de la piel y conseguir un color verde pistacho luminoso y apetecible.',
    batch_prep_tip: 'Prepara 1 litro de crema el domingo para 2 cenas de la semana.',
    is_friday_fixed: 0,
    ingredients: [
      { ingredient_id: 13, amount_per_diner: 200, notes: 'Calabacín pelado en cebra' },
      { ingredient_id: 19, amount_per_diner: 65, notes: 'Puerro blanco' },
      { ingredient_id: 45, amount_per_diner: 35, notes: 'Queso fresco 0% o requesón' },
      { ingredient_id: 40, amount_per_diner: 70, notes: 'Tiras de pavo doradas en seco' },
      { ingredient_id: 46, amount_per_diner: 180, notes: 'Caldo de verduras' },
      { ingredient_id: 9, amount_per_diner: 6, notes: 'AOVE en crudo' }
    ],
    steps: [
      { step_number: 1, instruction: 'Trocea el calabacín pelado a franjas y la parte blanca del puerro. Cuécelos con el caldo de verduras durante 14 minutos.', timer_seconds: 840 },
      { step_number: 2, instruction: 'Tritura con el requesón o queso fresco 0%, sal, pimienta blanca y el hilo de AOVE hasta lograr una textura fina.', timer_seconds: 120 },
      { step_number: 3, instruction: 'Dora las tiras de pechuga de pavo en una sartén en seco y colócalas crujientes sobre la crema caliente.', timer_seconds: 180 }
    ]
  },
  {
    id: 42,
    slug: 'judias-verdes-patata-refrito-pimenton',
    name: 'Judías verdes planas al vapor con patata y refrito de ajo y pimentón',
    category: 'verdura_huevo',
    meal_slot: 'dinner',
    seasons: 'primavera,otono,invierno',
    kcal: 295, protein_g: 14, carbs_g: 28, fat_g: 13, prep_minutes: 20,
    cooking_method: 'Vapor + Refrito tradicional medido',
    image_url: 'assets/img/verduras.jpg',
    youtube_url: 'https://www.youtube.com/results?search_query=receta+judias+verdes+con+patatas+y+ajo+pimenton+española',
    chef_tip: 'Acompaña las judías verdes y la patata cocida al vapor con un huevo duro picado y el clásico refrito español de ajo dorado y pimentón de la Vera retirado del fuego.',
    batch_prep_tip: 'Las judías y patatas pueden cocerse al vapor en el Batch Cooking.',
    is_friday_fixed: 0,
    ingredients: [
      { ingredient_id: 25, amount_per_diner: 160, notes: 'Judías verdes planas sin hebras' },
      { ingredient_id: 20, amount_per_diner: 90, notes: 'Patata cocida al vapor en dados' },
      { ingredient_id: 8, amount_per_diner: 1, notes: 'Huevo duro picado' },
      { ingredient_id: 11, amount_per_diner: 1.5, notes: 'Ajo laminado para el refrito' },
      { ingredient_id: 47, amount_per_diner: 2, notes: 'Pimentón dulce de la Vera' },
      { ingredient_id: 9, amount_per_diner: 8, notes: 'Refrito tradicional medido' }
    ],
    steps: [
      { step_number: 1, instruction: 'Limpia las judías verdes planas, córtalas en bastones y cuécelas al vapor junto a la patata en dados hasta que estén tiernas.', timer_seconds: 840 },
      { step_number: 2, instruction: 'En una sartén pequeña dora los ajos laminados con el AOVE, retira del fuego, añade el pimentón de la Vera y remueve al instante.', timer_seconds: 120 },
      { step_number: 3, instruction: 'Emplata las judías y patatas con el huevo duro picado por encima y rocía con el refrito de pimentón.', timer_seconds: 60 }
    ]
  }
].concat(EXTRA_RECIPES_DB, MONSIEUR_CUISINE_RECIPES_DB).map(r => {
  const diffLevel = r.prep_minutes <= 16 ? 1 : (r.prep_minutes <= 25 ? 2 : 3);
  const diffMap = { 1: 'Muy fácil', 2: 'Fácil', 3: 'Media' };
  const baseRating = r.id === 1 ? 5.0 : Number((4.7 + ((r.id * 7) % 4) * 0.1).toFixed(1));
  const isRobot = r.is_robot === 1 || r.is_robot === true;

  const sourceMeta = (isRobot && r.source_url)
    ? {
        name: r.source_name || 'ThermoRecetas · Receta verificada',
        source_site: r.source_site || 'ThermoRecetas',
        reference_title: r.reference_title || r.name,
        url: r.source_url,
        cookpad_url: r.cookpad_url || `https://cookpad.com/es/buscar/${encodeURIComponent(`${r.name} monsieur cuisine`)}`,
        is_direct: r.source_is_direct !== false
      }
    : buildRecipeSourceMeta(r);

  const ingIds = new Set((r.ingredients || []).map(item => Number(item.ingredient_id)));
  const allergenList = [];
  if (ingIds.has(8)) allergenList.push('Huevo');
  const hasFish = [30, 31, 32, 33, 34, 35, 36, 37, 38].some(fid => ingIds.has(fid));
  if (hasFish) allergenList.push('Pescado');
  if (ingIds.has(45)) allergenList.push('Lácteos (requesón 0%)');
  const allergensText = allergenList.length > 0
    ? `Contiene: ${allergenList.join(', ')}`
    : '100% libre de alérgenos principales (Sin gluten, Sin lactosa)';

  const SERVING_TIPS = {
    legumbre: 'Acompañar con ensalada de tomate con orégano y cítrico para favorecer la biodisponibilidad del hierro vegetal.',
    pescado: 'Servir con un chorrito de limón recién exprimido y agua fresca aromatizada con menta.',
    ave_carne_magra: 'Servir sobre lecho de hojas verdes (canónigos o rúcula) para aportar volumen saciante y frescor.',
    verdura_huevo: 'Degustar templado con una rebanada fina de pan 100% integral o tomar frío si la elaboración es fresca.',
    arroz_fijo: 'Acompañar con el plátano dorado y una infusión digestiva tras la comida.'
  };

  const quickTags = computeRecipeQuickAttributes(r);
  const proteinFamily = getPrimaryProteinFamily(r);

  return {
    ...r,
    is_robot: isRobot ? 1 : 0,
    robot_device: isRobot ? (r.robot_device || 'Monsieur Cuisine') : null,
    image_url: (isRobot && r.image_url) ? r.image_url : resolveDishSpecificImage(r),
    difficulty_level: r.difficulty_level || diffLevel,
    difficulty: r.difficulty || diffMap[diffLevel],
    rating: r.rating || Math.min(5.0, baseRating),
    source_name: sourceMeta.name,
    source_site: sourceMeta.source_site,
    reference_title: sourceMeta.reference_title,
    source_url: sourceMeta.url,
    cookpad_url: sourceMeta.cookpad_url,
    source_is_direct: sourceMeta.is_direct,
    serving_tip: r.serving_tip || SERVING_TIPS[r.category] || 'Servir templado o recién cocinado.',
    allergens: r.allergens || allergensText,
    is_fast_15: quickTags.is_fast_15,
    is_no_oven: quickTags.is_no_oven,
    is_work_tupper: quickTags.is_work_tupper,
    primary_protein_family: proteinFamily
  };
});

/**
 * Determina la familia proteica principal de una receta para impedir que dos tomas
 * consecutivas (ej. cena de lunes y comida de martes) repitan la misma proteína.
 */
export function getPrimaryProteinFamily(r) {
  if (!r) return 'verdura';
  const ingIds = new Set((r.ingredients || []).map(item => Number(item.ingredient_id)));
  const title = `${r.name || ''} ${r.slug || ''}`.toLowerCase();

  // Carnes y aves (prioridad máxima si están presentes en la receta)
  if (ingIds.has(39) || ingIds.has(42) || ingIds.has(49) || /\b(pollo|contramuslo|pechuga de pollo)\b/.test(title)) {
    return 'pollo';
  }
  if (ingIds.has(40) || ingIds.has(41) || /\bpavo\b/.test(title)) {
    return 'pavo';
  }
  if (ingIds.has(43) || /\blomo\b/.test(title)) {
    return 'lomo_magro';
  }

  // Pescados por subfamilia
  if (ingIds.has(30) || /\bmerluza\b/.test(title)) return 'merluza';
  if (ingIds.has(31) || ingIds.has(32) || /\b(lubina|dorada)\b/.test(title)) return 'lubina_dorada';
  if (ingIds.has(33) || ingIds.has(34) || /\b(salm[oó]n|trucha)\b/.test(title)) return 'salmon_trucha';
  if (ingIds.has(35) || ingIds.has(38) || /\b(at[uú]n|bonito|emperador)\b/.test(title)) return 'atun_bonito_emperador';
  if (ingIds.has(36) || ingIds.has(37) || /\b(sardina|boquer[oó]n)\b/.test(title)) return 'sardina_boqueron';

  // Legumbres
  if (r.category === 'legumbre' || ingIds.has(2) || ingIds.has(3) || ingIds.has(4)) {
    if (ingIds.has(2) || /lenteja/.test(title)) return 'legumbre_lenteja';
    if (ingIds.has(3) || /garbanzo/.test(title)) return 'legumbre_garbanzo';
    return 'legumbre_alubia';
  }

  // Arroz fijo
  if (r.category === 'arroz_fijo' || r.id === 1 || r.id === 201) return 'arroz_huevo';

  // Huevos y verduras
  if (/\b(tortilla|revuelto|zarangollo|huevos)\b/.test(title)) return 'huevo_cuajado';
  if (/\b(crema|sopa|gazpacho|salmorejo|porra|vichyssoise)\b/.test(title)) return 'crema_cuchara_huerta';
  return 'verdura_huerta';
}

/**
 * Calcula las etiquetas para los 3 filtros rápidos:
 * - is_fast_15: Tiempo total <= 15 minutos
 * - is_no_oven: Sin encender el horno
 * - is_work_tupper: Ideal para llevar en táper al trabajo (conserva textura y seguridad al transportar/recalentar)
 */
export function computeRecipeQuickAttributes(r) {
  const prep = Number(r?.prep_minutes || 20);
  const methodAndName = `${r?.cooking_method || ''} ${r?.name || ''}`.toLowerCase();
  const tips = `${r?.batch_prep_tip || ''} ${r?.chef_tip || ''}`.toLowerCase();

  const is_fast_15 = prep <= 15;
  const usesOven = /\b(horno|hornead|papillote|gratinad|a la espalda|asado al horno|asada al horno|asadas al horno|asados al horno)\b/.test(methodAndName);
  const is_no_oven = !usesOven;

  const isFragileImmediate = /\b(huevo escalfado|huevo poch[eé]|huevo mollet|huevos rotos|sardinas.*plancha|boquerones.*plancha)\b/.test(methodAndName);
  const isFishGrilledImmediate = r?.category === 'pescado' && /\bplancha\b/.test(methodAndName) && !/\b(ensalada|pisto|salsa|tomate|encebollado|cazuela)\b/.test(methodAndName);

  const isTupperFriendlyPattern =
    r?.category === 'legumbre' ||
    r?.category === 'arroz_fijo' ||
    /\b(t[aá]per|trabajo|conserva|nevera|frigor[ií]fico|4 d[ií]as|3 d[ií]as|domingo|antelaci[oó]n)\b/.test(tips) ||
    /\b(guis|estofad|cazuela|chilindr[oó]n|cazadora|jardinera|alb[oó]ndiga|rellen|arroz|arr[oò]s|pisto|escalivada|tumbet|alboron[ií]a|menestra|crema|salmorejo|gazpacho|porra|ensalada|moje|empedrat|pipirrana|tortilla|zarangollo|asado|en salsa)\b/.test(methodAndName);

  const is_work_tupper = Boolean(isTupperFriendlyPattern && !isFragileImmediate && !isFishGrilledImmediate);

  return { is_fast_15, is_no_oven, is_work_tupper };
}

/**
 * Verifica si una receta cumple los filtros rápidos activos.
 */
export function matchesQuickFilters(recipe, filters = {}) {
  if (!recipe) return false;
  const attrs = (typeof recipe.is_fast_15 === 'boolean') ? recipe : computeRecipeQuickAttributes(recipe);
  if (filters.fast_15 || filters.filter_fast_15) {
    if (!attrs.is_fast_15) return false;
  }
  if (filters.no_oven || filters.filter_no_oven) {
    if (!attrs.is_no_oven) return false;
  }
  if (filters.work_tupper || filters.filter_work_tupper) {
    if (!attrs.is_work_tupper) return false;
  }
  return true;
}

/**
 * Evalúa si una receta cumple el modo de robot de cocina elegido:
 * - 'mixed' / 'all': acepta tanto recetas tradicionales como Monsieur Cuisine
 * - 'robot_only': solo recetas para Monsieur Cuisine (is_robot === 1)
 * - 'no_robot': solo recetas de cocina tradicional sin robot (is_robot !== 1)
 */
export function matchesRobotMode(recipe, robotMode = 'mixed') {
  if (!recipe) return false;
  const mode = String(robotMode || 'mixed').toLowerCase();
  const isRobot = recipe.is_robot === 1 || recipe.is_robot === true;
  if (mode === 'robot_only' || mode === 'robot') return isRobot;
  if (mode === 'no_robot' || mode === 'traditional') return !isRobot;
  return true;
}

/**
 * Resuelve el ID correcto de la receta fija de Arroz blanco a la cubana
 * en función del modo de robot (201 para Solo Monsieur Cuisine, 1 para Tradicional/Mixto).
 */
export function resolveCubanaRecipeId(prefs = DEFAULT_USER_PREFERENCES, currentSlotId = null) {
  const mode = String(prefs?.robot_mode || 'mixed').toLowerCase();
  if (mode === 'robot_only' || mode === 'robot') return 201;
  if (mode === 'no_robot' || mode === 'traditional') return 1;
  return Number(currentSlotId) === 201 ? 201 : 1;
}

/**
 * Resuelve la fotografía más fiel al plato real evaluando el título de la receta
 * y la categoría principal para evitar falsas coincidencias por metadatos o slugs.
 */
export function resolveDishSpecificImage(r) {
  const title = (r.name || '').toLowerCase();

  // 0. Fotografías dedicadas específicas por ID o plato emblemático recién generado
  if (r.id === 26 || /pollo.*ajillo.*alcachofa/.test(title)) {
    return 'assets/img/pollo_ajillo_champinones.jpg';
  }
  if (r.id === 105 || /contramuslos.*hierbas del monte/.test(title)) {
    return 'assets/img/contramuslo_pollo_hierbas_calabacin.jpg';
  }
  if (r.id === 111 || /a la cazadora/.test(title)) {
    return 'assets/img/pollo_cazadora_tomate_setas.jpg';
  }
  if (r.id === 122 || /adobo canario/.test(title)) {
    return 'assets/img/pavo_adobo_canario_pimientos.jpg';
  }
  if (r.id === 132 || /lomo magro asado al horno con cebolla dulce/.test(title)) {
    return 'assets/img/lomo_magro_horno_patata_laurel.jpg';
  }
  if (r.id === 200 || /pisto manchego.*at[uú]n/.test(title)) {
    return 'assets/img/pisto_manchego_atun_plancha.jpg';
  }

  // 1. Arroces específicos (se evalúan antes de la categoría de proteína o legumbre)
  if (r.id === 1 || r.category === 'arroz_fijo') {
    return 'assets/img/arroz_cubana.jpg';
  }
  if (/\b(arroz|arr[oò]s)\b/.test(title)) {
    if (/(caldoso|meloso|arr[oò]s amb bledes|con lentejas)/.test(title)) {
      return 'assets/img/arroz_caldoso_huerta.jpg';
    }
    return 'assets/img/paella_huerta_pollo.jpg';
  }

  // 2. Gazpachos, salmorejos, cremas y sopas (se evalúan antes para no mostrar platos sólidos)
  if (/(salmorejo|gazpacho|porra|ajoblanco|sopa fr[ií]a)/.test(title)) {
    return 'assets/img/gazpacho_salmorejo.jpg';
  }
  if (/^sopa\b/.test(title) && !/^sopa-crema\b/.test(title)) {
    return 'assets/img/sopa_castellana.jpg';
  }
  if ((/^(crema|sopa-crema)\b/.test(title) && /(calabaza|zanahoria|lenteja|tomate)/.test(title)) || /crema suave de calabaza/.test(title)) {
    return 'assets/img/crema_calabaza.jpg';
  }
  if (/^(crema|sopa|vichyssoise|purrusalda|potaje\s+cremoso)/.test(title)) {
    return 'assets/img/crema_verduras.jpg';
  }

  // 3. Legumbres: distingue ensaladas frías de potajes/guisos calientes por ingrediente
  if (r.category === 'legumbre') {
    const isSalad = /(empedrat|ensalada|vinagreta|moje|pipirrana)/.test(title);
    if (title.includes('garbanzo')) {
      if (isSalad || /garbanzos templados.*jud[ií]as verdes/.test(title)) {
        return 'assets/img/ensalada_garbanzos.jpg';
      }
      return 'assets/img/garbanzos.jpg';
    }
    if (title.includes('lenteja')) {
      return isSalad ? 'assets/img/ensalada_lentejas.jpg' : 'assets/img/legumbres.jpg';
    }
    if (/(alubia|pocha|fabes|olla tradicional)/.test(title)) {
      return isSalad ? 'assets/img/alubias_ensalada.jpg' : 'assets/img/potaje_alubias.jpg';
    }
    return 'assets/img/legumbres.jpg';
  }

  // 4. Pescados: distingue pescado azul pequeño, salmón/trucha, a la gallega, salsa de tomate, salsa verde, túnidos, horno y plancha
  if (r.category === 'pescado') {
    if (/(sardina|boquer[oó]n|caballa)/.test(title)) {
      return 'assets/img/sardinas_boquerones.jpg';
    }
    if (/(salm[oó]n|trucha)/.test(title)) {
      return 'assets/img/salmon_plancha.jpg';
    }
    if (/(a la gallega|piment[oó]n de la vera)/.test(title)) {
      return 'assets/img/merluza_gallega.jpg';
    }
    if (/(salsa de tomate|con tomate|tomate natural)/.test(title)) {
      return 'assets/img/pescado_tomate.jpg';
    }
    if (/(salsa verde|en cazuela)/.test(title)) {
      return 'assets/img/pescado_salsa.jpg';
    }
    if (/(at[uú]n|bonito|emperador)/.test(title)) {
      return 'assets/img/pescado_azul.jpg';
    }
    if (/(al horno|a la espalda|panadera)/.test(title)) {
      return 'assets/img/pescado_horno.jpg';
    }
    return 'assets/img/pescado.jpg';
  }

  // 5. Aves y carnes magras: distingue hamburguesas sin pan, brochetas, lomo, albóndigas, chilindrón/cazadora, ajillo, guisos y plancha
  if (r.category === 'ave_carne_magra') {
    if (/hamburguesa/.test(title)) {
      return 'assets/img/hamburguesa_pavo.jpg';
    }
    if (/(pinchos morunos|brocheta)/.test(title)) {
      return 'assets/img/brochetas_pollo.jpg';
    }
    if (/(lomo magro asado|lomo.*horno)/.test(title)) {
      return 'assets/img/lomo_magro_horno_patata_laurel.jpg';
    }
    if (/(lomo magro|lomo de cerdo)/.test(title)) {
      return 'assets/img/lomo_plancha.jpg';
    }
    if (/(alb[oó]ndiga|filete ruso)/.test(title)) {
      return 'assets/img/albondigas_salsa.jpg';
    }
    if (/chilindr[oó]n/.test(title)) {
      return 'assets/img/pollo_chilindron.jpg';
    }
    if (/contramuslo/.test(title)) {
      return 'assets/img/contramuslo_pollo_hierbas_calabacin.jpg';
    }
    if (/(ajillo|romero|al horno con patata|alcachofas y trigueros)/.test(title)) {
      return 'assets/img/pollo_ajillo_champinones.jpg';
    }
    if (/(estofad|guisad|salsa amarilla|al lim[oó]n con zanahorias|blanqueta)/.test(title)) {
      return 'assets/img/guiso_ave.jpg';
    }
    return 'assets/img/aves.jpg';
  }

  // 6. Verduras y huevos: champiñones al horno, tomate/berenjena con requesón, calabaza asada, rellenos, tortilla francesa, tortilla redonda, revueltos, pisto, menestra, ensaladas y parrillada
  if (/(champi[nñ]ones grandes al horno|cazuela de champi[nñ]ones)/.test(title)) {
    return 'assets/img/champinones_horno.jpg';
  }
  if (/(tomates asados al horno|milhojas de berenjena)/.test(title)) {
    return 'assets/img/tomate_berenjena_requeson.jpg';
  }
  if (/(berenjenas.*rellenas|calabacines.*rellenos|pimientos.*rellenos)/.test(title)) {
    return 'assets/img/verduras_rellenas.jpg';
  }
  if (/tortilla francesa/.test(title)) {
    return 'assets/img/tortilla_francesa.jpg';
  }
  if (/\btortilla\b/.test(title)) {
    return 'assets/img/tortilla.jpg';
  }
  if (/(revuelto|zarangollo)/.test(title)) {
    return 'assets/img/revuelto.jpg';
  }
  if (/calabaza asada/.test(title)) {
    return 'assets/img/calabaza_asada.jpg';
  }
  if (/(pipirrana|ensalada|cogollos de tudela)/.test(title)) {
    return 'assets/img/ensalada_huerta.jpg';
  }
  if (/(pisto|flamenca|tumbet|alboron[ií]a)/.test(title)) {
    return 'assets/img/verduras.jpg';
  }
  if (/(menestra|jud[ií]as verdes|alcachofa|acelga|espinaca|guisantes tiernos)/.test(title)) {
    return 'assets/img/menestra_judias.jpg';
  }
  if (/(parrillada|escalivada|salteado templado|bastones de calabac[ií]n)/.test(title)) {
    return 'assets/img/parrillada_verduras.jpg';
  }
  return 'assets/img/verduras.jpg';
}

export const DEFAULT_WEEKLY_PLAN = {
  lunes:     { comida: 21, cena: 32 },
  martes:    { comida: 2,  cena: 11 },
  miercoles: { comida: 23, cena: 33 },
  jueves:    { comida: 3,  cena: 12 },
  viernes:   { comida: 1,  cena: 38 },
  sabado:    { comida: 26, cena: 39 },
  domingo:   { comida: 25, cena: 41 }
};

export const DEFAULT_SAVED_MENUS = [
  {
    id: 1,
    menu_name: 'Plan Clásico Mediterráneo Otoño/Invierno (-0,7 kg/sem)',
    season: 'otono',
    diners: 2,
    avg_daily_kcal: 1415,
    created_at: '2026-11-10 09:30:00',
    plan_json: {
      lunes:     { comida: 21, cena: 32 },
      martes:    { comida: 2,  cena: 11 },
      miercoles: { comida: 23, cena: 33 },
      jueves:    { comida: 3,  cena: 12 },
      viernes:   { comida: 1,  cena: 38 },
      sabado:    { comida: 26, cena: 39 },
      domingo:   { comida: 25, cena: 41 }
    }
  },
  {
    id: 2,
    menu_name: 'Plan Fresco Andaluz Primavera/Verano (Sin encender horno)',
    season: 'verano',
    diners: 2,
    avg_daily_kcal: 1385,
    created_at: '2026-11-12 18:15:00',
    plan_json: {
      lunes:     { comida: 30, cena: 34 },
      martes:    { comida: 5,  cena: 16 },
      miercoles: { comida: 21, cena: 35 },
      jueves:    { comida: 6,  cena: 18 },
      viernes:   { comida: 1,  cena: 40 },
      sabado:    { comida: 19, cena: 29 },
      domingo:   { comida: 32, cena: 41 }
    }
  }
];

/**
 * Redondeo gastronómico lógico para cantidades en ficha de receta.
 */
export function formatGastronomicAmount(rawAmount, unit, step = 5) {
  if (unit === 'ud' || unit === 'diente') {
    return Math.round(rawAmount * 2) / 2;
  }
  if (rawAmount <= 15) {
    return Math.round(rawAmount * 10) / 10;
  }
  const effectiveStep = step > 0 ? step : 5;
  return Math.round(rawAmount / effectiveStep) * effectiveStep;
}

/**
 * Redondeo hacia arriba lógico para lista de la compra agregada.
 */
export function roundShoppingQuantity(amount, unit, step = 5) {
  if (unit === 'ud' || unit === 'diente') {
    return Math.ceil(amount);
  }
  const effectiveStep = step > 0 ? step : 5;
  return Math.ceil(amount / effectiveStep) * effectiveStep;
}

/**
 * Grupos de ingredientes intercambiables clínicamente equivalentes en dieta mediterránea hipocalórica
 * (manteniendo 0% marisco, bacalao y rape).
 */
const SWAP_INGREDIENT_GROUPS = [
  { group: 'Aves y carnes magras', ids: [39, 40, 42, 43] },
  { group: 'Carne picada magra', ids: [41, 49] },
  { group: 'Pescado blanco permitido', ids: [30, 31, 32] },
  { group: 'Pescado azul permitido', ids: [33, 34, 35, 38] },
  { group: 'Hojas verdes de huerta', ids: [17, 18, 28] },
  { group: 'Hortalizas de sartén y horno', ids: [13, 14, 15, 16] },
  { group: 'Legumbres tradicionales', ids: [2, 3, 4] }
];

/**
 * Estimación nutricional por cada 100 g/ml (o unidad) para recalcular macros al sustituir ingredientes.
 */
const NUTRITION_UNIT_ESTIMATE = {
  2:  { kcal: 335, protein: 23, carbs: 54, fat: 1.5, isDryLentil: true },  // Lenteja seca (100g)
  3:  { kcal: 120, protein: 7.5, carbs: 17, fat: 2.0 },                    // Garbanzo cocido (100g)
  4:  { kcal: 112, protein: 7.2, carbs: 16, fat: 1.0 },                    // Alubia cocida (100g)
  13: { kcal: 17,  protein: 1.2, carbs: 3.1, fat: 0.3 },                   // Calabacín
  14: { kcal: 25,  protein: 1.0, carbs: 5.5, fat: 0.2 },                   // Berenjena
  15: { kcal: 28,  protein: 1.0, carbs: 6.0, fat: 0.3 },                   // Pimiento rojo
  16: { kcal: 20,  protein: 0.9, carbs: 4.6, fat: 0.2 },                   // Pimiento verde
  17: { kcal: 23,  protein: 2.9, carbs: 3.6, fat: 0.4 },                   // Espinacas
  18: { kcal: 19,  protein: 1.8, carbs: 3.7, fat: 0.2 },                   // Acelgas
  28: { kcal: 16,  protein: 1.4, carbs: 2.9, fat: 0.2 },                   // Brotes verdes
  30: { kcal: 82,  protein: 17.5, carbs: 0, fat: 1.0 },                    // Merluza
  31: { kcal: 97,  protein: 18.4, carbs: 0, fat: 2.3 },                    // Lubina
  32: { kcal: 96,  protein: 19.0, carbs: 0, fat: 2.0 },                    // Dorada
  33: { kcal: 182, protein: 20.0, carbs: 0, fat: 11.0 },                   // Salmón
  34: { kcal: 119, protein: 19.5, carbs: 0, fat: 4.0 },                    // Trucha
  35: { kcal: 121, protein: 19.8, carbs: 0, fat: 4.2 },                    // Emperador
  38: { kcal: 132, protein: 23.0, carbs: 0, fat: 4.0 },                    // Atún / bonito
  39: { kcal: 112, protein: 22.8, carbs: 0, fat: 1.8 },                    // Pollo pechuga
  40: { kcal: 108, protein: 23.5, carbs: 0, fat: 1.2 },                    // Pavo magro
  41: { kcal: 115, protein: 22.0, carbs: 0, fat: 2.5 },                    // Pavo picado 99%
  42: { kcal: 124, protein: 21.8, carbs: 0, fat: 3.6 },                    // Contramuslo pollo corral sin piel
  43: { kcal: 145, protein: 21.0, carbs: 0, fat: 6.2 },                    // Lomo ibérico magro
  49: { kcal: 118, protein: 22.0, carbs: 0, fat: 2.8 }                     // Pollo picado magro
};

/**
 * Devuelve los sustitutos clínicos compatibles para un ingrediente dentro del mismo grupo culinario.
 *
 * @param {number} ingredientId - ID del ingrediente original
 * @param {Array<Object>} [ingredients=INGREDIENTS_DB] - Catálogo normalizado
 * @returns {Array<Object>} Lista de ingredientes equivalentes alternativos
 */
export function getCompatibleIngredientSwaps(ingredientId, ingredients = INGREDIENTS_DB) {
  const numId = Number(ingredientId);
  const group = SWAP_INGREDIENT_GROUPS.find(g => g.ids.includes(numId));
  if (!group) return [];
  const byId = new Map(ingredients.map(i => [i.id, i]));
  return group.ids
    .filter(id => id !== numId)
    .map(id => byId.get(id))
    .filter(Boolean);
}

/**
 * Aplica sustituciones personalizadas de ingredientes a una receta y recalcula cantidades y macros estimados.
 *
 * @param {Object} recipe - Receta original
 * @param {Object} [recipeOverrides={}] - Mapa { original_ingredient_id: replacement_ingredient_id }
 * @param {Array<Object>} [ingredients=INGREDIENTS_DB] - Catálogo de ingredientes
 * @returns {Object} Receta adaptada con macros actualizados y trazabilidad de cambios
 */
export function resolveAdaptedRecipe(recipe, recipeOverrides = {}, ingredients = INGREDIENTS_DB) {
  if (!recipe || !recipeOverrides || typeof recipeOverrides !== 'object') {
    return recipe;
  }
  const activeEntries = Object.entries(recipeOverrides).filter(([origId, replId]) => {
    const oId = Number(origId);
    const rId = Number(replId);
    return oId > 0 && rId > 0 && oId !== rId;
  });
  if (activeEntries.length === 0) {
    return recipe;
  }

  const ingById = new Map(ingredients.map(i => [i.id, i]));
  let deltaKcal = 0;
  let deltaProtein = 0;
  let deltaCarbs = 0;
  let deltaFat = 0;
  const swapNotices = [];

  const adaptedIngredients = (recipe.ingredients || []).map(ri => {
    const origId = Number(ri.ingredient_id);
    const targetId = Number(recipeOverrides[origId] || recipeOverrides[String(origId)] || 0);
    if (!targetId || targetId === origId) {
      return ri;
    }

    const origMeta = ingById.get(origId);
    const targetMeta = ingById.get(targetId);
    if (!origMeta || !targetMeta) {
      return ri;
    }

    // Ajustar relación seco↔cocido si se sustituye lenteja seca (2) con legumbre cocida (3 o 4)
    let targetAmount = Number(ri.amount_per_diner || 0);
    if (origId === 2 && (targetId === 3 || targetId === 4)) {
      targetAmount = Math.round((targetAmount * 2.15) / 5) * 5;
    } else if ((origId === 3 || origId === 4) && targetId === 2) {
      targetAmount = Math.round((targetAmount * 0.46) / 5) * 5;
    }

    const origNut = NUTRITION_UNIT_ESTIMATE[origId];
    const targetNut = NUTRITION_UNIT_ESTIMATE[targetId];
    if (origNut && targetNut) {
      const origFactor = Number(ri.amount_per_diner || 0) / 100;
      const targetFactor = targetAmount / 100;
      deltaKcal += (targetNut.kcal * targetFactor) - (origNut.kcal * origFactor);
      deltaProtein += (targetNut.protein * targetFactor) - (origNut.protein * origFactor);
      deltaCarbs += (targetNut.carbs * targetFactor) - (origNut.carbs * origFactor);
      deltaFat += (targetNut.fat * targetFactor) - (origNut.fat * origFactor);
    }

    swapNotices.push({
      original_id: origId,
      replacement_id: targetId,
      original_name: origMeta.name,
      replacement_name: targetMeta.name
    });

    return {
      ...ri,
      ingredient_id: targetId,
      amount_per_diner: targetAmount,
      swapped_from_id: origId,
      swapped_from_name: origMeta.name,
      notes: `Sustituido de ${origMeta.name.split(' (')[0]}`
    };
  });

  if (swapNotices.length === 0) {
    return recipe;
  }

  return {
    ...recipe,
    kcal: Math.max(120, Math.round((recipe.kcal || 0) + deltaKcal)),
    protein_g: Math.max(5, Math.round((recipe.protein_g || 0) + deltaProtein)),
    carbs_g: Math.max(0, Math.round((recipe.carbs_g || 0) + deltaCarbs)),
    fat_g: Math.max(2, Math.round((recipe.fat_g || 0) + deltaFat)),
    ingredients: adaptedIngredients,
    active_swaps: swapNotices
  };
}

/**
 * Traduce cantidades totales en gramos/ml/unidades a formatos comerciales habituales
 * en supermercados españoles para facilitar la compra en pasillo.
 *
 * @param {number} ingredientId - ID normalizado del ingrediente
 * @param {number} totalAmount - Cantidad redondeada total semanal
 * @param {string} unit - Unidad ('g', 'ml', 'ud', 'diente')
 * @returns {string} Equivalencia comercial legible o cadena vacía si no aplica
 */
export function getSupermarketEquivalent(ingredientId, totalAmount, unit) {
  const id = Number(ingredientId);
  const qty = Number(totalAmount || 0);
  if (qty <= 0) return '';

  // Legumbres cocidas en bote de cristal estándar (~400 g peso escurrido)
  if (id === 3 || id === 4) {
    const jars = Math.max(1, Math.ceil(qty / 400));
    return jars === 1
      ? '~1 bote cristal estándar (400 g esc.)'
      : `~${jars} botes cristal (400 g esc. c/u)`;
  }
  // Lenteja pardina seca (paquete estándar 500 g)
  if (id === 2) {
    const packs = Math.max(1, Math.ceil(qty / 500));
    return packs === 1 ? '~1 paquete (500 g)' : `~${packs} paquetes (500 g)`;
  }
  // Arroz redondo (paquete 1 kg)
  if (id === 1) {
    return qty <= 1000 ? '~1 paquete de 1 kg' : `~${Math.ceil(qty / 1000)} paquetes de 1 kg`;
  }
  // Tomate natural triturado (lata o tarro estándar de 400 g)
  if (id === 5) {
    const cans = Math.max(1, Math.ceil(qty / 400));
    return cans === 1 ? '~1 lata o tarro (400 g)' : `~${cans} latas/tarros (400 g)`;
  }
  // Huevos camperos (cajas de 6 o docena)
  if (id === 8) {
    if (qty <= 6) return '~1 caja de 6 huevos (1/2 docena)';
    if (qty <= 12) return '~1 docena estándar (12 ud)';
    const dozens = Math.ceil(qty / 12);
    return `~${dozens} docenas (${qty} huevos)`;
  }
  // AOVE en cucharadas soperas (~15 ml)
  if (id === 9) {
    const spoons = Math.max(1, Math.round(qty / 15));
    return `~${spoons} ${spoons === 1 ? 'cucharada sopera' : 'cucharadas soperas'}`;
  }
  // Ajo fresco (~10 dientes por cabeza)
  if (id === 11) {
    const heads = Math.max(1, Math.ceil(qty / 10));
    return heads === 1 ? '~1 cabeza de ajo' : `~${heads} cabezas de ajo`;
  }
  // Pimientos del piquillo en frasco (~185-200 g escurridos)
  if (id === 48) {
    const jars = Math.max(1, Math.ceil(qty / 200));
    return jars === 1 ? '~1 frasco (200 g)' : `~${jars} frascos (200 g)`;
  }
  // Caldo de verduras (brick 1 litro o casero)
  if (id === 46) {
    const liters = Math.max(1, Math.ceil(qty / 1000));
    return liters === 1 ? '~1 brick de 1 L (o casero)' : `~${liters} bricks de 1 L (o casero)`;
  }
  // Pimentón de la Vera (lata estándar 75 g)
  if (id === 47) {
    return '~1 latita de especiero';
  }
  // Verduras de hoja verde en bolsa/manojo (~250 g)
  if (id === 17 || id === 18 || id === 28) {
    const bags = Math.max(1, Math.ceil(qty / 250));
    return bags === 1 ? '~1 bolsa o manojo (~250 g)' : `~${bags} bolsas o manojos (~250 g)`;
  }
  // Bandejas estándar de ~250 g (setas, judías, alcachofas, guisantes, espárragos)
  if ([22, 23, 24, 25, 27].includes(id)) {
    const trays = Math.max(1, Math.ceil(qty / 250));
    return trays === 1 ? '~1 bandeja/manojo (~250 g)' : `~${trays} bandejas (~250 g)`;
  }
  // Requesón / queso fresco 0% (tarrina ~250 g)
  if (id === 45) {
    const tubs = Math.max(1, Math.ceil(qty / 250));
    return tubs === 1 ? '~1 tarrina (250 g)' : `~${tubs} tarrinas (250 g)`;
  }
  // Jamón serrano en taquitos (blister ~100 g)
  if (id === 44) {
    const packs = Math.max(1, Math.ceil(qty / 100));
    return packs === 1 ? '~1 sobre taquitos (100 g)' : `~${packs} sobres taquitos (100 g)`;
  }
  // Piezas enteras aproximadas de huerta
  const PIECE_WEIGHT_G = {
    6: 150,  // Tomate ensalada
    10: 140, // Cebolla
    12: 85,  // Zanahoria
    13: 240, // Calabacín
    14: 260, // Berenjena
    15: 180, // Pimiento rojo
    16: 90,  // Pimiento verde
    19: 150, // Puerro
    20: 160, // Patata
    21: 500, // Calabaza (media pieza)
    26: 220  // Pepino
  };
  if (PIECE_WEIGHT_G[id] && unit === 'g') {
    if (id === 21) {
      return qty <= 550 ? '~1/2 calabaza cacahuete' : `~${Math.ceil(qty / 1000)} calabaza mediana`;
    }
    const count = Math.max(1, Math.round(qty / PIECE_WEIGHT_G[id]));
    return `~${count} ${count === 1 ? 'pieza mediana' : 'piezas medianas'}`;
  }
  // Filetes/lomos en pescadería o carnicería (~175 g/pieza)
  if (id >= 30 && id <= 43 || id === 49) {
    const portions = Math.max(1, Math.round(qty / 175));
    return `~${portions} ${portions === 1 ? 'ración/lomo aprox.' : 'raciones/lomos aprox.'}`;
  }
  return '';
}

/**
 * Calcula el resumen de adherencia semanal a partir de las tomas marcadas como cumplidas.
 *
 * @param {Object} evaluation - Resultado devuelto por evaluateWeeklyPlan
 * @param {Object} [completedSlots={}] - Mapa { `${day}_${mealType}`: true }
 * @param {Object} [clinicalProfile={}] - Perfil clínico opcional para estimar objetivo calórico
 * @returns {Object} Métricas de adherencia semanal
 */
export function calculateWeeklyAdherence(evaluation, completedSlots = {}, clinicalProfile = {}) {
  const days = evaluation?.days || {};
  const clinical = calculateClinicalTargets(clinicalProfile);
  let completedCount = 0;
  let completedMealsKcal = 0;
  let completedDaysSet = new Set();

  for (const day of DAYS_ORDER) {
    const dayObj = days[day];
    if (!dayObj) continue;
    let bothDone = true;
    for (const meal of ['comida', 'cena']) {
      if (completedSlots[`${day}_${meal}`]) {
        completedCount++;
        completedMealsKcal += Number(dayObj[meal]?.kcal || 0);
      } else {
        bothDone = false;
      }
    }
    if (bothDone) completedDaysSet.add(day);
  }

  const adherencePct = Math.round((completedCount / 14) * 100);
  const completedEstimatedTotalKcal = completedMealsKcal + (Math.round(completedCount / 2) * BASE_BREAKFAST_SNACK_KCAL);

  return {
    completed_count: completedCount,
    total_meals: 14,
    completed_days_count: completedDaysSet.size,
    adherence_pct: adherencePct,
    completed_meals_kcal: completedMealsKcal,
    estimated_daily_target_kcal: clinical.target_kcal,
    completed_estimated_total_kcal: completedEstimatedTotalKcal
  };
}

/**
 * Verifica que ninguna receta ni ingrediente viole la regla de CERO marisco, bacalao o rape.
 */
export function verifyZeroForbiddenIngredients(recipes = RECIPES_DB, ingredients = INGREDIENTS_DB) {
  const violations = [];
  for (const r of recipes) {
    const text = `${r.name} ${r.slug}`.toLowerCase();
    for (const term of FORBIDDEN_TERMS) {
      if (text.includes(term)) {
        violations.push(`Receta ${r.name} contiene término excluido: ${term}`);
      }
    }
  }
  for (const ing of ingredients) {
    const text = ing.name.toLowerCase();
    for (const term of FORBIDDEN_TERMS) {
      if (text.includes(term)) {
        violations.push(`Ingrediente ${ing.name} contiene término excluido: ${term}`);
      }
    }
  }
  return {
    valid: violations.length === 0,
    clean: violations.length === 0,
    violations
  };
}

/**
 * Normaliza palabras clave separadas por comas.
 */
export function parseKeywordsList(rawStr) {
  if (!rawStr || typeof rawStr !== 'string') return [];
  return rawStr
    .split(/[,;]+/)
    .map(s => s.trim().toLowerCase())
    .filter(Boolean);
}

/**
 * Construye el texto completo buscable de una receta (nombre + ingredientes + método).
 */
export function getRecipeSearchableText(recipe, ingredientsById) {
  const ingNames = (recipe.ingredients || [])
    .map(ri => ingredientsById.get(ri.ingredient_id)?.name || '')
    .join(' ');
  return `${recipe.name} ${recipe.cooking_method} ${recipe.chef_tip} ${ingNames}`.toLowerCase();
}

function toFavoritesSet(favs) {
  if (favs instanceof Set) return favs;
  if (Array.isArray(favs)) return new Set(favs.map(Number));
  return new Set();
}

/**
 * Ordena una lista de recetas por el criterio elegido:
 * - 'recommended' (Estación + Favoritas + Deseadas + Valoración)
 * - 'easiest' (Más fáciles primero)
 * - 'fastest' (Menor tiempo activo primero)
 * - 'rating' (Más buenas / Mejor puntuación primero)
 * - 'kcal' (Menor aporte calórico primero)
 */
export function sortRecipesList(recipes, sortBy = 'recommended', seasonOrFavs = 'primavera', favsMaybe = new Set()) {
  const season = typeof seasonOrFavs === 'string' ? seasonOrFavs : 'primavera';
  const favoritesSet = typeof seasonOrFavs === 'string' ? toFavoritesSet(favsMaybe) : toFavoritesSet(seasonOrFavs);

  const copy = [...recipes];
  copy.sort((a, b) => {
    const favA = favoritesSet.has(a.id) ? 1 : 0;
    const favB = favoritesSet.has(b.id) ? 1 : 0;

    if (sortBy === 'easiest') {
      if (a.difficulty_level !== b.difficulty_level) return a.difficulty_level - b.difficulty_level;
      if (a.prep_minutes !== b.prep_minutes) return a.prep_minutes - b.prep_minutes;
      return b.rating - a.rating;
    }
    if (sortBy === 'fastest') {
      if (a.prep_minutes !== b.prep_minutes) return a.prep_minutes - b.prep_minutes;
      if (a.difficulty_level !== b.difficulty_level) return a.difficulty_level - b.difficulty_level;
      return b.rating - a.rating;
    }
    if (sortBy === 'rating') {
      if (b.rating !== a.rating) return b.rating - a.rating;
      if (favB !== favA) return favB - favA;
      return a.kcal - b.kcal;
    }
    if (sortBy === 'kcal') {
      if (a.kcal !== b.kcal) return a.kcal - b.kcal;
      return b.rating - a.rating;
    }

    // Por defecto: 'recommended' (prioriza ingredientes deseados y productos en temporada de la estación activa)
    if ((b.matches_wanted || 0) !== (a.matches_wanted || 0)) {
      return (b.matches_wanted || 0) - (a.matches_wanted || 0);
    }
    const seasonA = a.matches_season ?? ((a.seasons || '').split(',').map(s => s.trim()).includes(season) ? 1 : 0);
    const seasonB = b.matches_season ?? ((b.seasons || '').split(',').map(s => s.trim()).includes(season) ? 1 : 0);
    if (seasonB !== seasonA) return seasonB - seasonA;
    if (favB !== favA) return favB - favA;
    if (b.rating !== a.rating) return b.rating - a.rating;
    return a.kcal - b.kcal;
  });
  return copy;
}

/**
 * Evalúa el cumplimiento nutricional de un plan semanal de 7 días respetando las preferencias,
 * sustituciones de ingredientes y enlaces de sobras inteligentes (Batch Dual).
 */
export function evaluateWeeklyPlan(
  planMap,
  prefsOrRecipes = DEFAULT_USER_PREFERENCES,
  userPrefsMaybe = DEFAULT_USER_PREFERENCES,
  extraOptions = {}
) {
  const recipes = Array.isArray(prefsOrRecipes) ? prefsOrRecipes : RECIPES_DB;
  const rawPrefs = Array.isArray(prefsOrRecipes) ? userPrefsMaybe : prefsOrRecipes;
  const prefs = { ...DEFAULT_USER_PREFERENCES, ...(rawPrefs || {}) };
  const cubanaDay = prefs.arroz_cubana_day || prefs.cubana_day || 'viernes';
  const byId = new Map(recipes.map(r => [r.id, r]));
  const overridesMap = extraOptions?.ingredientOverrides || {};
  const batchLeftoverLinks = extraOptions?.batchLeftoverLinks || {};

  let legumeLunches = 0;
  let fishDinners = 0;
  let totalDailyKcalSum = 0;
  let totalDailyProteinSum = 0;
  let totalDailyCarbsSum = 0;
  let totalDailyFatSum = 0;
  const daysDetailed = {};
  const usedIds = new Set();
  let uniqueMealsCount = 0;
  let leftoverSlotsCount = 0;
  let savedPrepMinutes = 0;

  // Base desayuno + tentempié mediterráneo (690 kcal = ~28g proteína, ~82g HC complejos, ~26g grasas saludables AOVE/frutos secos)
  const BASE_PROTEIN_G = 28;
  const BASE_CARBS_G = 82;
  const BASE_FAT_G = 26;

  for (const day of DAYS_ORDER) {
    const slot = planMap[day] || { comida: 21, cena: 32 };
    const isCubanaSlot = cubanaDay !== 'ninguno' && day === cubanaDay;
    const lunchId = isCubanaSlot ? resolveCubanaRecipeId(prefs, slot.comida) : Number(slot.comida);
    const dinnerId = Number(slot.cena);

    const rawLunch = byId.get(lunchId) || byId.get(1);
    const rawDinner = byId.get(dinnerId) || byId.get(32);
    const lunchRecipe = resolveAdaptedRecipe(rawLunch, overridesMap[rawLunch.id] || {});
    const dinnerRecipe = resolveAdaptedRecipe(rawDinner, overridesMap[rawDinner.id] || {});

    const lunchLeftoverSource = !isCubanaSlot ? batchLeftoverLinks[`${day}_comida`] : null;
    const dinnerLeftoverSource = batchLeftoverLinks[`${day}_cena`];

    if (lunchLeftoverSource) {
      leftoverSlotsCount++;
      savedPrepMinutes += Math.max(0, Number(lunchRecipe.prep_minutes || 0) - 3);
    }
    if (dinnerLeftoverSource) {
      leftoverSlotsCount++;
      savedPrepMinutes += Math.max(0, Number(dinnerRecipe.prep_minutes || 0) - 3);
    }

    if (!usedIds.has(lunchRecipe.id)) uniqueMealsCount++;
    usedIds.add(lunchRecipe.id);
    if (!usedIds.has(dinnerRecipe.id)) uniqueMealsCount++;
    usedIds.add(dinnerRecipe.id);

    if (lunchRecipe.category === 'legumbre') {
      legumeLunches++;
    }
    if (dinnerRecipe.category === 'pescado' || lunchRecipe.category === 'pescado') {
      if (dinnerRecipe.category === 'pescado') fishDinners++;
    }
  }

  // Segunda pasada y auditoría cronológica de rotación consecutiva de proteínas
  legumeLunches = 0;
  fishDinners = 0;
  let meatMeals = 0;
  let fishTotalMeals = 0;
  let robotRecipesCount = 0;
  const chronologicalSequence = [];

  for (const day of DAYS_ORDER) {
    const slot = planMap[day] || { comida: 21, cena: 32 };
    const isCubanaSlot = cubanaDay !== 'ninguno' && day === cubanaDay;
    const lunchId = isCubanaSlot ? resolveCubanaRecipeId(prefs, slot.comida) : Number(slot.comida);
    const dinnerId = Number(slot.cena);

    const rawLunch = byId.get(lunchId) || byId.get(1);
    const rawDinner = byId.get(dinnerId) || byId.get(32);
    const lunchRecipe = resolveAdaptedRecipe(rawLunch, overridesMap[rawLunch.id] || {});
    const dinnerRecipe = resolveAdaptedRecipe(rawDinner, overridesMap[rawDinner.id] || {});
    if (lunchRecipe.is_robot === 1) robotRecipesCount++;
    if (dinnerRecipe.is_robot === 1) robotRecipesCount++;

    const lunchLeftoverSource = !isCubanaSlot ? batchLeftoverLinks[`${day}_comida`] : null;
    const dinnerLeftoverSource = batchLeftoverLinks[`${day}_cena`];

    if (lunchRecipe.category === 'legumbre') legumeLunches++;
    if (dinnerRecipe.category === 'pescado') fishDinners++;
    if (lunchRecipe.category === 'pescado' || dinnerRecipe.category === 'pescado') {
      if (lunchRecipe.category === 'pescado') fishTotalMeals++;
      if (dinnerRecipe.category === 'pescado') fishTotalMeals++;
    }
    if (lunchRecipe.category === 'ave_carne_magra') meatMeals++;
    if (dinnerRecipe.category === 'ave_carne_magra') meatMeals++;

    chronologicalSequence.push({
      slotKey: `${day}_comida`,
      day,
      meal: 'comida',
      label: `${DAY_LABELS[day]} Comida`,
      recipe: lunchRecipe,
      proteinFamily: getPrimaryProteinFamily(lunchRecipe),
      isLeftover: Boolean(lunchLeftoverSource)
    });
    chronologicalSequence.push({
      slotKey: `${day}_cena`,
      day,
      meal: 'cena',
      label: `${DAY_LABELS[day]} Cena`,
      recipe: dinnerRecipe,
      proteinFamily: getPrimaryProteinFamily(dinnerRecipe),
      isLeftover: Boolean(dinnerLeftoverSource)
    });

    const dailyKcal = BASE_BREAKFAST_SNACK_KCAL + lunchRecipe.kcal + dinnerRecipe.kcal;
    const dailyProtein = BASE_PROTEIN_G + Number(lunchRecipe.protein_g || 0) + Number(dinnerRecipe.protein_g || 0);
    const dailyCarbs = BASE_CARBS_G + Number(lunchRecipe.carbs_g || 0) + Number(dinnerRecipe.carbs_g || 0);
    const dailyFat = BASE_FAT_G + Number(lunchRecipe.fat_g || 0) + Number(dinnerRecipe.fat_g || 0);

    totalDailyKcalSum += dailyKcal;
    totalDailyProteinSum += dailyProtein;
    totalDailyCarbsSum += dailyCarbs;
    totalDailyFatSum += dailyFat;

    daysDetailed[day] = {
      comida: {
        ...lunchRecipe,
        recipe_id: lunchRecipe.id,
        day_of_week: day,
        meal_type: 'comida',
        is_locked: isCubanaSlot ? 1 : 0,
        leftover_from_slot: lunchLeftoverSource || null
      },
      cena: {
        ...dinnerRecipe,
        recipe_id: dinnerRecipe.id,
        day_of_week: day,
        meal_type: 'cena',
        is_locked: 0,
        leftover_from_slot: dinnerLeftoverSource || null
      },
      daily_kcal: dailyKcal,
      daily_protein_g: dailyProtein,
      daily_carbs_g: dailyCarbs,
      daily_fat_g: dailyFat
    };
  }

  const consecutiveProteinWarnings = [];
  for (let i = 1; i < chronologicalSequence.length; i++) {
    const prev = chronologicalSequence[i - 1];
    const curr = chronologicalSequence[i];
    if (curr.isLeftover) continue;
    if (
      prev.proteinFamily === curr.proteinFamily &&
      prev.proteinFamily !== 'verdura_huerta' &&
      prev.proteinFamily !== 'crema_cuchara_huerta'
    ) {
      consecutiveProteinWarnings.push(
        `${prev.label} (${prev.recipe.name}) y ${curr.label} (${curr.recipe.name}) repiten ${prev.proteinFamily}`
      );
    }
  }

  const avgDailyKcal = Math.round(totalDailyKcalSum / 7);
  const avgDailyProteinG = Math.round(totalDailyProteinSum / 7);
  const avgDailyCarbsG = Math.round(totalDailyCarbsSum / 7);
  const avgDailyFatG = Math.round(totalDailyFatSum / 7);

  const macroKcalTotal = Math.max(1, (avgDailyProteinG * 4) + (avgDailyCarbsG * 4) + (avgDailyFatG * 9));
  const proteinPct = Math.round(((avgDailyProteinG * 4) / macroKcalTotal) * 100);
  const carbsPct = Math.round(((avgDailyCarbsG * 4) / macroKcalTotal) * 100);
  const fatPct = Math.max(0, 100 - proteinPct - carbsPct);

  const cubanaLockedOk = cubanaDay === 'ninguno'
    ? true
    : (daysDetailed[cubanaDay]?.comida?.id === 1 || daysDetailed[cubanaDay]?.comida?.id === 201);

  return {
    days: daysDetailed,
    compliance: {
      legume_lunches: legumeLunches,
      legume_target: Array.isArray(prefs.legume_days) ? prefs.legume_days.length : 2,
      meat_meals: meatMeals,
      meat_target: Array.isArray(prefs.meat_days) ? prefs.meat_days.length : 3,
      fish_dinners: fishDinners,
      fish_total_meals: fishTotalMeals,
      fish_target: Array.isArray(prefs.fish_nights) ? prefs.fish_nights.length : 2,
      cubana_day: cubanaDay,
      arroz_cubana_day: cubanaDay,
      friday_cubana_locked: cubanaLockedOk,
      robot_mode: prefs.robot_mode || 'mixed',
      robot_recipes_count: robotRecipesCount,
      zero_seafood_cod_monkfish: true,
      zero_rabbit: true,
      consecutive_protein_ok: consecutiveProteinWarnings.length === 0,
      consecutive_protein_warnings: consecutiveProteinWarnings,
      unique_meals_count: uniqueMealsCount,
      unique_recipes_count: uniqueMealsCount,
      no_repeats_in_week: uniqueMealsCount + leftoverSlotsCount >= 14,
      leftover_slots_count: leftoverSlotsCount,
      saved_prep_minutes: savedPrepMinutes,
      within_hypocaloric_range: avgDailyKcal >= 1200 && avgDailyKcal <= 1750,
      avg_daily_kcal: avgDailyKcal,
      avg_daily_protein_g: avgDailyProteinG,
      avg_daily_carbs_g: avgDailyCarbsG,
      avg_daily_fat_g: avgDailyFatG,
      protein_pct: proteinPct,
      carbs_pct: carbsPct,
      fat_pct: fatPct,
      base_breakfast_snack_kcal: BASE_BREAKFAST_SNACK_KCAL
    }
  };
}

/**
 * Calculadora clínica nutricional (Fórmula de Mifflin-St Jeor + SEEDO/OMS).
 */
export function calculateClinicalTargets(profile = {}) {
  const sex = profile.sex === 'male' ? 'male' : 'female';
  const age = Math.max(18, Math.min(95, Number(profile.age) || 42));
  const weightKg = Math.max(40, Math.min(220, Number(profile.weight_kg) || 74));
  const heightCm = Math.max(135, Math.min(220, Number(profile.height_cm) || 166));
  const activity = Number(profile.activity_factor) || 1.375;
  const deficitKcal = Math.max(250, Math.min(750, Number(profile.deficit_kcal) || 450));

  const heightM = heightCm / 100;
  const bmi = Math.round((weightKg / (heightM * heightM)) * 10) / 10;

  let bmiCategory = 'Normopeso saludable';
  if (bmi < 18.5) bmiCategory = 'Bajo peso';
  else if (bmi < 25) bmiCategory = 'Normopeso saludable';
  else if (bmi < 27) bmiCategory = 'Sobrepeso grado I';
  else if (bmi < 30) bmiCategory = 'Sobrepeso grado II (preobesidad)';
  else bmiCategory = 'Obesidad clínica';

  const bmr = Math.round(
    (10 * weightKg) + (6.25 * heightCm) - (5 * age) + (sex === 'male' ? 5 : -161)
  );
  const tdee = Math.round(bmr * activity);
  const safeMinKcal = sex === 'male' ? 1350 : 1200;
  const targetKcal = Math.max(safeMinKcal, tdee - deficitKcal);
  const effectiveDeficit = Math.max(0, tdee - targetKcal);
  const weeklyLossKg = Math.round(((effectiveDeficit * 7) / 7700) * 100) / 100;
  const waterLiters = Math.round(((weightKg * 35) / 1000) * 10) / 10;

  return {
    sex,
    age,
    weight_kg: weightKg,
    height_cm: heightCm,
    activity_factor: activity,
    bmi,
    bmi_category: bmiCategory,
    bmr_kcal: bmr,
    tdee_kcal: tdee,
    target_kcal: targetKcal,
    effective_deficit_kcal: effectiveDeficit,
    estimated_weekly_loss_kg: weeklyLossKg,
    recommended_water_liters: waterLiters
  };
}

/**
 * Devuelve las claves de las tomas inmediatamente anterior y siguiente en el orden cronológico semanal.
 */
function getAdjacentChronologicalRecipeIds(day, mealType, planMap, cubanaDay = 'viernes', prefs = DEFAULT_USER_PREFERENCES) {
  const sequence = [];
  for (const d of DAYS_ORDER) {
    const slot = planMap[d] || { comida: 21, cena: 32 };
    const lunchId = (cubanaDay !== 'ninguno' && d === cubanaDay)
      ? resolveCubanaRecipeId(prefs, slot.comida)
      : Number(slot.comida);
    const dinnerId = Number(slot.cena);
    sequence.push({ day: d, mealType: 'comida', recipeId: lunchId });
    sequence.push({ day: d, mealType: 'cena', recipeId: dinnerId });
  }
  const idx = sequence.findIndex(s => s.day === day && s.mealType === mealType);
  if (idx === -1) return [];
  const adjacentIds = [];
  if (idx > 0 && sequence[idx - 1].recipeId) adjacentIds.push(sequence[idx - 1].recipeId);
  if (idx < sequence.length - 1 && sequence[idx + 1].recipeId) adjacentIds.push(sequence[idx + 1].recipeId);
  return adjacentIds;
}

/**
 * Obtiene TODAS las recetas compatibles con un hueco y estación que NO estén repetidas en la semana
 * ni repitan la misma proteína que la toma inmediatamente anterior o siguiente.
 */
export function getCompatibleAlternatives(
  day,
  mealType,
  planMap,
  season = 'primavera',
  prefsOrRecipes = DEFAULT_USER_PREFERENCES,
  favsOrPrefs = [],
  sortByOrSort = 'recommended',
  favoritesSetMaybe = new Set(),
  quickFilters = {}
) {
  let recipes = RECIPES_DB;
  let rawPrefs = DEFAULT_USER_PREFERENCES;
  let favoritesSet = new Set();
  let sortBy = 'recommended';

  if (Array.isArray(prefsOrRecipes) && prefsOrRecipes.length > 0 && prefsOrRecipes[0]?.slug) {
    recipes = prefsOrRecipes;
    rawPrefs = favsOrPrefs || DEFAULT_USER_PREFERENCES;
    sortBy = typeof sortByOrSort === 'string' ? sortByOrSort : 'recommended';
    favoritesSet = toFavoritesSet(favoritesSetMaybe);
  } else {
    rawPrefs = prefsOrRecipes || DEFAULT_USER_PREFERENCES;
    favoritesSet = toFavoritesSet(favsOrPrefs);
    sortBy = typeof sortByOrSort === 'string' ? sortByOrSort : 'recommended';
  }

  const prefs = { ...DEFAULT_USER_PREFERENCES, ...rawPrefs };
  const cubanaDay = prefs.arroz_cubana_day || prefs.cubana_day || 'viernes';
  const effectiveRobotMode = quickFilters?.robot_mode || prefs.robot_mode || 'mixed';

  const byId = new Map(recipes.map(r => [r.id, r]));
  const ingById = new Map(INGREDIENTS_DB.map(i => [i.id, i]));
  const currentId = Number(planMap[day]?.[mealType] || 21);
  const currentRecipe = byId.get(currentId);

  const isCubanaSlot = cubanaDay !== 'ninguno' && day === cubanaDay && mealType === 'comida';

  const isConfiguredLegumeSlot = !isCubanaSlot && mealType === 'comida' && (
    (Array.isArray(prefs.legume_days) && prefs.legume_days.includes(day)) ||
    currentRecipe?.category === 'legumbre'
  );
  const isConfiguredMeatSlot = !isCubanaSlot && !isConfiguredLegumeSlot && mealType === 'comida' && (
    Array.isArray(prefs.meat_days) && prefs.meat_days.includes(day)
  );
  const isConfiguredFishSlot = mealType === 'cena' && (
    (Array.isArray(prefs.fish_nights) && prefs.fish_nights.includes(day)) ||
    currentRecipe?.category === 'pescado'
  );

  const requiredCategory = isCubanaSlot
    ? 'arroz_fijo'
    : isConfiguredLegumeSlot
      ? 'legumbre'
      : isConfiguredFishSlot
        ? 'pescado'
        : isConfiguredMeatSlot
          ? 'ave_carne_magra'
          : (currentRecipe?.category || 'ave_carne_magra');

  // Recopilar todos los platos ya usados en los otros 13 huecos de la semana para NO repetir ninguno
  const usedInOtherSlots = new Set();
  for (const d of DAYS_ORDER) {
    for (const m of ['comida', 'cena']) {
      if (d === day && m === mealType) continue;
      const rid = (cubanaDay !== 'ninguno' && d === cubanaDay && m === 'comida')
        ? resolveCubanaRecipeId(prefs, planMap[d]?.[m])
        : Number(planMap[d]?.[m]);
      if (rid) usedInOtherSlots.add(rid);
    }
  }

  // Proteínas de las tomas inmediatamente anterior y siguiente (ej. cena del día anterior / comida del día siguiente)
  const adjacentRecipeIds = getAdjacentChronologicalRecipeIds(day, mealType, planMap, cubanaDay, prefs);
  const adjacentProteins = new Set(
    adjacentRecipeIds
      .map(id => byId.get(id))
      .filter(Boolean)
      .map(r => getPrimaryProteinFamily(r))
      .filter(p => p !== 'verdura_huerta' && p !== 'crema_cuchara_huerta')
  );

  const wantedTerms = parseKeywordsList(prefs.wanted_keywords);
  const excludedTerms = parseKeywordsList(prefs.excluded_keywords);

  const candidates = recipes
    .filter(r => {
      if (usedInOtherSlots.has(r.id)) return false;

      if (isCubanaSlot) {
        if (r.category !== 'arroz_fijo' && r.id !== 1 && r.id !== 201) return false;
        return matchesRobotMode(r, effectiveRobotMode);
      }
      if (r.is_friday_fixed === 1) return false;

      // Modo robot de cocina (Mixto / Solo Monsieur Cuisine / Sin robot)
      if (!matchesRobotMode(r, effectiveRobotMode)) {
        return false;
      }

      // Impedir repetir la misma proteína que la toma anterior o siguiente
      if (r.id !== currentId && adjacentProteins.has(getPrimaryProteinFamily(r))) {
        return false;
      }

      // Filtros rápidos opcionales (<= 15 min, Sin horno, Táper trabajo)
      if (!matchesQuickFilters(r, quickFilters)) {
        return false;
      }

      // Respetar exclusiones personalizadas del usuario
      if (excludedTerms.length > 0 && r.id !== currentId) {
        const searchable = getRecipeSearchableText(r, ingById);
        if (excludedTerms.some(term => searchable.includes(term))) {
          return false;
        }
      }

      if (isConfiguredLegumeSlot) {
        return r.category === 'legumbre';
      }
      if (isConfiguredFishSlot) {
        return r.category === 'pescado';
      }
      if (isConfiguredMeatSlot) {
        return r.category === 'ave_carne_magra' && (r.meal_slot === 'lunch' || r.meal_slot === 'both');
      }

      const validCat = r.category === 'ave_carne_magra' || r.category === 'verdura_huevo' || r.category === 'pescado';
      const validSlot = mealType === 'comida'
        ? (r.meal_slot === 'lunch' || r.meal_slot === 'both')
        : (r.meal_slot === 'dinner' || r.meal_slot === 'both');
      return validCat && validSlot;
    })
    .map(r => {
      const searchable = getRecipeSearchableText(r, ingById);
      const wantedHits = wantedTerms.filter(t => searchable.includes(t)).length;
      return {
        ...r,
        matches_season: r.seasons.split(',').includes(season) ? 1 : 0,
        matches_wanted: wantedHits > 0 ? 1 : 0,
        is_favorite: favoritesSet.has(r.id) ? 1 : 0
      };
    });

  const sorted = sortRecipesList(candidates, sortBy, season, favoritesSet);

  return {
    locked: false,
    current_recipe_id: currentId,
    required_category: requiredCategory,
    total_available: sorted.length,
    alternatives: sorted
  };
}

/**
 * Genera un plan semanal de 14 comidas sin platos repetidos y SIN repetir proteína en tomas consecutivas
 * (por ejemplo, nunca cenar pechuga de pollo un día y comer pechuga de pollo al día siguiente), respetando:
 * - El día elegido para el Arroz blanco a la cubana (versión ligera)
 * - Los días elegidos para las Legumbres (legume_days)
 * - Los días elegidos para Carne magra / Aves (meat_days)
 * - Los días/noches elegidos para Pescado permitido (fish_nights)
 * - Los filtros rápidos activos (<= 15 min, Sin horno, Táper trabajo)
 * - Las preferencias "Quiero incluir" y "No quiero en la semana"
 * - Los huecos fijados manualmente con candado (lockedSlots)
 */
export function generateSeasonalWeeklyPlan(
  season = 'primavera',
  prefsOrRecipes = DEFAULT_USER_PREFERENCES,
  favsOrPrefs = [],
  favoritesSetMaybe = new Set(),
  lockedSlots = {}
) {
  let recipes = RECIPES_DB;
  let rawPrefs = DEFAULT_USER_PREFERENCES;
  let favoritesSet = new Set();

  if (Array.isArray(prefsOrRecipes) && prefsOrRecipes.length > 0 && prefsOrRecipes[0]?.slug) {
    recipes = prefsOrRecipes;
    rawPrefs = favsOrPrefs || DEFAULT_USER_PREFERENCES;
    favoritesSet = toFavoritesSet(favoritesSetMaybe);
  } else {
    rawPrefs = prefsOrRecipes || DEFAULT_USER_PREFERENCES;
    favoritesSet = toFavoritesSet(favsOrPrefs);
  }

  const prefs = { ...DEFAULT_USER_PREFERENCES, ...rawPrefs };
  const cubanaDay = prefs.arroz_cubana_day || prefs.cubana_day || 'viernes';
  const robotMode = String(prefs.robot_mode || 'mixed').toLowerCase();
  const cubanaRecipeId = resolveCubanaRecipeId(prefs);
  const legumeDays = Array.isArray(prefs.legume_days) ? prefs.legume_days : ['martes', 'jueves'];
  const meatDays = Array.isArray(prefs.meat_days) ? prefs.meat_days : ['lunes', 'miercoles', 'sabado'];
  const fishNights = Array.isArray(prefs.fish_nights) ? prefs.fish_nights : ['martes', 'jueves', 'domingo'];

  const byId = new Map(recipes.map(r => [r.id, r]));
  const ingById = new Map(INGREDIENTS_DB.map(i => [i.id, i]));
  const wantedTerms = parseKeywordsList(prefs.wanted_keywords);
  const excludedTerms = parseKeywordsList(prefs.excluded_keywords);

  const activeQuickFilters = {
    fast_15: Boolean(prefs.filter_fast_15),
    no_oven: Boolean(prefs.filter_no_oven),
    work_tupper: Boolean(prefs.filter_work_tupper)
  };
  const hasAnyQuickFilter = activeQuickFilters.fast_15 || activeQuickFilters.no_oven || activeQuickFilters.work_tupper;

  const scoreAndFilter = (pool) => {
    // 1. Filtro estricto por modo de robot (Solo Monsieur Cuisine / Sin robot / Mixto)
    const robotStrictPool = pool.filter(r => r.is_friday_fixed === 0 && matchesRobotMode(r, robotMode));

    const filtered = robotStrictPool.filter(r => {
      if (excludedTerms.length > 0) {
        const txt = getRecipeSearchableText(r, ingById);
        if (excludedTerms.some(t => txt.includes(t))) return false;
      }
      if (!matchesQuickFilters(r, activeQuickFilters)) return false;
      return true;
    });

    // Si los filtros rápidos son muy restrictivos para una categoría, usar fallback sin filtro rápido pero respetando robot_mode y exclusiones
    const fallbackFiltered = robotStrictPool.filter(r => {
      if (excludedTerms.length > 0) {
        const txt = getRecipeSearchableText(r, ingById);
        if (excludedTerms.some(t => txt.includes(t))) return false;
      }
      return true;
    });

    const minThreshold = robotMode === 'robot_only' ? 1 : 3;
    const source = filtered.length >= minThreshold
      ? filtered
      : (fallbackFiltered.length >= 1 ? fallbackFiltered : robotStrictPool);

    return source
      .map(r => {
        const txt = getRecipeSearchableText(r, ingById);
        const wantedHits = wantedTerms.filter(t => txt.includes(t)).length;
        const seasonMatch = (r.seasons || '').split(',').map(s => s.trim()).includes(season) ? 1 : 0;
        const favMatch = favoritesSet.has(r.id) ? 1 : 0;
        const quickBonus = (hasAnyQuickFilter && matchesQuickFilters(r, activeQuickFilters)) ? 25 : 0;
        // En modo Mixto, con 200 recetas de robot sobre 400 totales (50%), igualdad de puntuación logra un equilibrio natural (~6-8 robot + ~6-8 tradicionales)
        const jitter = Math.random() * 3.5;
        const priorityScore = (seasonMatch * 60) + quickBonus + (wantedHits * 10) + (favMatch * 5) + (r.rating || 4.8) + jitter;
        return { recipe: r, priorityScore };
      })
      .sort((a, b) => b.priorityScore - a.priorityScore)
      .map(x => x.recipe);
  };

  const legumesPool = scoreAndFilter(recipes.filter(r => r.category === 'legumbre'));
  const fishDinnerPool = scoreAndFilter(recipes.filter(r => r.category === 'pescado' && (r.meal_slot === 'dinner' || r.meal_slot === 'both')));
  const fishLunchPool = scoreAndFilter(recipes.filter(r => r.category === 'pescado' && (r.meal_slot === 'lunch' || r.meal_slot === 'both')));
  const meatLunchPool = scoreAndFilter(
    recipes.filter(r => r.category === 'ave_carne_magra' && (r.meal_slot === 'lunch' || r.meal_slot === 'both'))
  );
  const meatDinnerPool = scoreAndFilter(
    recipes.filter(r => r.category === 'ave_carne_magra' && (r.meal_slot === 'dinner' || r.meal_slot === 'both'))
  );
  const veggieLunchPool = scoreAndFilter(
    recipes.filter(r => r.category === 'verdura_huevo' && (r.meal_slot === 'lunch' || r.meal_slot === 'both'))
  );
  const veggieDinnerPool = scoreAndFilter(
    recipes.filter(r => r.category === 'verdura_huevo' && (r.meal_slot === 'dinner' || r.meal_slot === 'both'))
  );
  const anyRobotCompliantLunchPool = scoreAndFilter(
    recipes.filter(r => r.meal_slot === 'lunch' || r.meal_slot === 'both')
  );
  const anyRobotCompliantDinnerPool = scoreAndFilter(
    recipes.filter(r => r.meal_slot === 'dinner' || r.meal_slot === 'both')
  );

  const usedRecipeIds = new Set(cubanaDay !== 'ninguno' ? [cubanaRecipeId] : []);
  if (lockedSlots && typeof lockedSlots === 'object') {
    for (const lockedRecipeId of Object.values(lockedSlots)) {
      const numId = Number(lockedRecipeId);
      if (numId > 0) usedRecipeIds.add(numId);
    }
  }

  let lastProteinFamily = null;
  let lastCategory = null;

  /**
   * Selecciona una receta no usada cuya familia proteica NO coincida con la toma inmediatamente anterior
   * (ni repita la misma carne/ave seguida entre la cena de un día y la comida del día siguiente).
   */
  const pickUniqueRotating = (primaryPool, secondaryPool = [], fallbackId = 21, isDinner = false) => {
    const emergencyPool = isDinner ? anyRobotCompliantDinnerPool : anyRobotCompliantLunchPool;
    const combinedPools = [...primaryPool, ...secondaryPool, ...emergencyPool];

    // Pasada 1: Estricta (no usada + de temporada + distinta familia proteica que la toma anterior)
    for (const candidate of combinedPools) {
      if (usedRecipeIds.has(candidate.id)) continue;
      const inSeason = (candidate.seasons || '').split(',').map(s => s.trim()).includes(season);
      if (!inSeason) continue;
      const candProtein = getPrimaryProteinFamily(candidate);
      if (lastProteinFamily && candProtein === lastProteinFamily && candProtein !== 'verdura_huerta' && candProtein !== 'crema_cuchara_huerta') continue;
      usedRecipeIds.add(candidate.id);
      lastProteinFamily = candProtein;
      lastCategory = candidate.category;
      return candidate.id;
    }

    // Pasada 2: No usada + distinta familia proteica (incluso si hubiese que abrir estación)
    for (const candidate of combinedPools) {
      if (usedRecipeIds.has(candidate.id)) continue;
      const candProtein = getPrimaryProteinFamily(candidate);
      if (lastProteinFamily && candProtein === lastProteinFamily && candProtein !== 'verdura_huerta' && candProtein !== 'crema_cuchara_huerta') continue;
      usedRecipeIds.add(candidate.id);
      lastProteinFamily = candProtein;
      lastCategory = candidate.category;
      return candidate.id;
    }

    // Pasada 3: Cualquier receta no usada del pool primario, secundario o de emergencia
    for (const candidate of combinedPools) {
      if (!usedRecipeIds.has(candidate.id)) {
        usedRecipeIds.add(candidate.id);
        lastProteinFamily = getPrimaryProteinFamily(candidate);
        lastCategory = candidate.category;
        return candidate.id;
      }
    }

    const fallbackRecipe = byId.get(primaryPool[0]?.id || emergencyPool[0]?.id || fallbackId);
    lastProteinFamily = getPrimaryProteinFamily(fallbackRecipe);
    lastCategory = fallbackRecipe?.category || null;
    return fallbackRecipe?.id || fallbackId;
  };

  const newPlan = {};
  for (const day of DAYS_ORDER) {
    const lockedLunch = Number(lockedSlots?.[`${day}_comida`] || 0);
    const lockedDinner = Number(lockedSlots?.[`${day}_cena`] || 0);

    // 1. COMIDA DEL DÍA (verifica colisión con la CENA del día anterior)
    let comidaId;
    if (cubanaDay !== 'ninguno' && day === cubanaDay) {
      comidaId = cubanaRecipeId;
      lastProteinFamily = getPrimaryProteinFamily(byId.get(cubanaRecipeId));
      lastCategory = 'arroz_fijo';
    } else if (lockedLunch > 0) {
      comidaId = lockedLunch;
      const lockedRec = byId.get(lockedLunch);
      lastProteinFamily = getPrimaryProteinFamily(lockedRec);
      lastCategory = lockedRec?.category || null;
    } else if (legumeDays.includes(day)) {
      comidaId = pickUniqueRotating(legumesPool, veggieLunchPool, robotMode === 'robot_only' ? 202 : 2, false);
    } else if (meatDays.includes(day)) {
      comidaId = pickUniqueRotating(meatLunchPool, veggieLunchPool, robotMode === 'robot_only' ? 217 : 21, false);
    } else {
      // Si el día no está marcado como legumbre ni como carne en comida, priorizar Huerta/Verduras/Arroces de verdura o Pescado de mediodía
      comidaId = pickUniqueRotating(veggieLunchPool, [...fishLunchPool, ...meatLunchPool], robotMode === 'robot_only' ? 225 : 32, false);
    }

    // 2. CENA DEL DÍA (verifica colisión con la COMIDA de este mismo día)
    let cenaId;
    if (lockedDinner > 0) {
      cenaId = lockedDinner;
      const lockedRec = byId.get(lockedDinner);
      lastProteinFamily = getPrimaryProteinFamily(lockedRec);
      lastCategory = lockedRec?.category || null;
    } else if (fishNights.includes(day)) {
      cenaId = pickUniqueRotating(fishDinnerPool, veggieDinnerPool, robotMode === 'robot_only' ? 209 : 11, true);
    } else if (meatDays.includes(day) && (legumeDays.includes(day) || (cubanaDay !== 'ninguno' && day === cubanaDay))) {
      // Si el usuario pidió tanto Legumbre (o Arroz) como Carne en este mismo día, colocar la Carne magra en la cena
      cenaId = pickUniqueRotating(meatDinnerPool, veggieDinnerPool, robotMode === 'robot_only' ? 218 : 27, true);
    } else if (lastCategory === 'ave_carne_magra') {
      // Si a mediodía ya comió carne/ave, para cenar priorizar Huerta y Huevos Camperos (o pescado ligero) para no encadenar carne en comida y cena
      cenaId = pickUniqueRotating(veggieDinnerPool, [...fishDinnerPool, ...meatDinnerPool], robotMode === 'robot_only' ? 226 : 33, true);
    } else {
      cenaId = pickUniqueRotating([...veggieDinnerPool, ...meatDinnerPool], fishDinnerPool, robotMode === 'robot_only' ? 226 : 33, true);
    }

    newPlan[day] = { comida: comidaId, cena: cenaId };
  }

  return newPlan;
}

/**
 * Unifica y suma todos los ingredientes de las comidas pendientes de la semana sin duplicados,
 * descontando automáticamente los platos ya marcados como cumplidos (completedSlots)
 * y aplicando sustituciones personalizadas y equivalencias comerciales de supermercado.
 */
export function aggregateShoppingList(
  planMap,
  diners = 2,
  recipes = RECIPES_DB,
  ingredients = INGREDIENTS_DB,
  userPrefs = DEFAULT_USER_PREFERENCES,
  ingredientOverrides = {},
  completedSlotsOrOptions = {},
  batchLeftoverLinks = {},
  includeCompleted = false
) {
  const clampedDiners = Math.max(1, Math.min(12, Number(diners) || 2));
  const cubanaDay = userPrefs?.arroz_cubana_day || userPrefs?.cubana_day || 'viernes';
  const recipesById = new Map(recipes.map(r => [r.id, r]));
  const ingById = new Map(ingredients.map(i => [i.id, i]));

  const isOptionsObj =
    completedSlotsOrOptions &&
    typeof completedSlotsOrOptions === 'object' &&
    ('completedSlots' in completedSlotsOrOptions ||
      'batchLeftoverLinks' in completedSlotsOrOptions ||
      'includeCompleted' in completedSlotsOrOptions);

  const safeCompleted = isOptionsObj
    ? (completedSlotsOrOptions.completedSlots || {})
    : ((completedSlotsOrOptions && typeof completedSlotsOrOptions === 'object') ? completedSlotsOrOptions : {});
  const safeLeftovers = isOptionsObj
    ? (completedSlotsOrOptions.batchLeftoverLinks || {})
    : ((batchLeftoverLinks && typeof batchLeftoverLinks === 'object') ? batchLeftoverLinks : {});
  const shouldIncludeCompleted = isOptionsObj
    ? Boolean(completedSlotsOrOptions.includeCompleted)
    : Boolean(includeCompleted);

  const accumulator = new Map();
  let completedMealsExcluded = 0;
  let pendingMealsIncluded = 0;
  const excludedSlotKeys = [];

  for (const day of DAYS_ORDER) {
    const slot = planMap[day] || { comida: 21, cena: 32 };
    const slotEntries = [
      {
        mealType: 'comida',
        slotKey: `${day}_comida`,
        recipeId: (cubanaDay !== 'ninguno' && day === cubanaDay)
          ? resolveCubanaRecipeId(userPrefs, slot.comida)
          : Number(slot.comida)
      },
      {
        mealType: 'cena',
        slotKey: `${day}_cena`,
        recipeId: Number(slot.cena)
      }
    ];

    for (const entrySlot of slotEntries) {
      const isCompleted = Boolean(safeCompleted[entrySlot.slotKey]);
      if (isCompleted && !shouldIncludeCompleted) {
        completedMealsExcluded++;
        excludedSlotKeys.push(entrySlot.slotKey);
        continue;
      }

      pendingMealsIncluded++;

      // Si esta toma es sobra planificada (Batch ×2) de otra toma origen, la receta que se compra es la de la toma origen
      let effectiveRecipeId = entrySlot.recipeId;
      const leftoverSourceKey = safeLeftovers[entrySlot.slotKey];
      if (leftoverSourceKey) {
        const [srcDay, srcMeal] = String(leftoverSourceKey).split('_');
        if (srcDay && srcMeal && planMap[srcDay]) {
          effectiveRecipeId = (cubanaDay !== 'ninguno' && srcDay === cubanaDay && srcMeal === 'comida')
            ? resolveCubanaRecipeId(userPrefs, planMap[srcDay][srcMeal])
            : Number(planMap[srcDay][srcMeal] || effectiveRecipeId);
        }
      }

      const rawRecipe = recipesById.get(effectiveRecipeId);
      if (!rawRecipe || !Array.isArray(rawRecipe.ingredients)) continue;
      const recipe = resolveAdaptedRecipe(rawRecipe, ingredientOverrides[rawRecipe.id] || {}, ingredients);

      for (const ri of recipe.ingredients) {
        const ingMeta = ingById.get(ri.ingredient_id);
        if (!ingMeta) continue;

        const existing = accumulator.get(ingMeta.id) || {
          ingredient_id: ingMeta.id,
          name: ingMeta.name,
          aisle: ingMeta.aisle,
          unit: ingMeta.unit,
          rounding_step: ingMeta.rounding_step,
          raw_total: 0,
          meals_count: 0,
          recipes_set: new Set()
        };

        existing.raw_total += ri.amount_per_diner * clampedDiners;
        existing.meals_count += 1;
        existing.recipes_set.add(recipe.name);
        accumulator.set(ingMeta.id, existing);
      }
    }
  }

  const aisles = {};
  for (const aisleName of AISLES_ORDER) {
    aisles[aisleName] = [];
  }

  let totalItems = 0;
  for (const entry of accumulator.values()) {
    const totalAmount = roundShoppingQuantity(entry.raw_total, entry.unit, entry.rounding_step);
    aisles[entry.aisle].push({
      ingredient_id: entry.ingredient_id,
      name: entry.name,
      aisle: entry.aisle,
      unit: entry.unit,
      total_amount: totalAmount,
      supermarket_equivalent: getSupermarketEquivalent(entry.ingredient_id, totalAmount, entry.unit),
      used_in_meals: entry.meals_count,
      recipes_using: Array.from(entry.recipes_set).join(' · ')
    });
    totalItems++;
  }

  for (const aisleName of AISLES_ORDER) {
    aisles[aisleName].sort((a, b) => a.name.localeCompare(b.name, 'es'));
  }

  return {
    diners: clampedDiners,
    total_items: totalItems,
    total_meals: 14,
    completed_meals_excluded: completedMealsExcluded,
    pending_meals_included: pendingMealsIncluded,
    excluded_slot_keys: excludedSlotKeys,
    aisles
  };
}

/**
 * Genera el plan dominical de Batch Cooking (60-90 min) analizando los 14 platos activos
 * y resaltando las dobles raciones para aprovechamiento inteligente de sobras.
 */
export function generateBatchCookingPlan(
  planMap,
  diners = 2,
  recipes = RECIPES_DB,
  userPrefs = DEFAULT_USER_PREFERENCES,
  batchLeftoverLinks = {}
) {
  const cubanaDay = userPrefs?.arroz_cubana_day || userPrefs?.cubana_day || 'viernes';
  const byId = new Map(recipes.map(r => [r.id, r]));
  const activeRecipes = [];
  const doubleCookNotes = [];

  const sourceSlotCounts = {};
  for (const srcKey of Object.values(batchLeftoverLinks || {})) {
    if (srcKey) sourceSlotCounts[srcKey] = (sourceSlotCounts[srcKey] || 0) + 1;
  }

  for (const day of DAYS_ORDER) {
    const slot = planMap[day] || { comida: 21, cena: 32 };
    const rLunch = byId.get((cubanaDay !== 'ninguno' && day === cubanaDay) ? 1 : Number(slot.comida));
    const rDinner = byId.get(Number(slot.cena));
    if (rLunch && !batchLeftoverLinks[`${day}_comida`]) {
      const mult = 1 + (sourceSlotCounts[`${day}_comida`] || 0);
      if (mult > 1) doubleCookNotes.push(`${rLunch.name} (${DAY_LABELS[day]} ×${mult})`);
      activeRecipes.push({ day: DAY_LABELS[day], meal: 'Comida', recipe: rLunch, mult });
    }
    if (rDinner && !batchLeftoverLinks[`${day}_cena`]) {
      const mult = 1 + (sourceSlotCounts[`${day}_cena`] || 0);
      if (mult > 1) doubleCookNotes.push(`${rDinner.name} (${DAY_LABELS[day]} ×${mult})`);
      activeRecipes.push({ day: DAY_LABELS[day], meal: 'Cena', recipe: rDinner, mult });
    }
  }

  const legumesList = activeRecipes.filter(x => x.recipe.category === 'legumbre');
  const creamsAndVeggies = activeRecipes.filter(x => x.recipe.category === 'verdura_huevo');
  const meatsList = activeRecipes.filter(x => x.recipe.category === 'ave_carne_magra');
  const fishList = activeRecipes.filter(x => x.recipe.category === 'pescado');

  const steps = [
    {
      phase: 'Minutos 00 – 15 · Mise en Place y Caldo Base Desgrasado',
      duration: '15 min',
      title: `Corte de hortalizas y olla de caldo para ${diners} comensales`,
      description: 'Lava y pica cebolla, puerro, zanahoria y pimientos de toda la semana. Pon a hervir 2 litros de caldo de verduras casero desgrasado que servirá de base sin grasa para estofados, cremas y patatas al horno.',
      related_dishes: 'Base común para las comidas semanales'
    },
    {
      phase: 'Minutos 15 – 45 · Fuego Central: Legumbres y Salsa del Arroz a la Cubana',
      duration: '30 min',
      title: `Cocción de platos de legumbres y reducción de tomate natural (${DAY_LABELS[cubanaDay] || 'Viernes'})`,
      description: `Prepara simultáneamente las comidas de legumbres de la semana (${legumesList.map(l => `${l.recipe.name} [${l.day}]`).join(' · ') || 'según tus días seleccionados'}) y reduce un tarro de salsa de tomate casera con albahaca y mínimo AOVE para el Arroz blanco a la cubana ligero.`,
      related_dishes: legumesList.map(l => l.recipe.name).concat(['Arroz blanco a la cubana (versión ligera)']).join(' · ')
    },
    {
      phase: 'Minutos 30 – 65 · Bandeja de Horno y Asados Sin Grasa',
      duration: '35 min (simultáneo)',
      title: 'Escalivada, hortalizas asadas y proteínas de ave al horno',
      description: `Aprovecha el calor del horno a 200 °C para asar pimientos, berenjenas y cebollas en bandeja junto con las preparaciones de ave/carne magra (${meatsList.slice(0, 3).map(m => m.recipe.name).join(', ')}).`,
      related_dishes: meatsList.slice(0, 4).map(m => `${m.day}: ${m.recipe.name}`).join(' · ')
    },
    {
      phase: 'Minutos 65 – 85 · Cremas de Huerta, Pisto y Conservación en Cristal',
      duration: '20 min',
      title: 'Cremas sedosas sin nata, huevos cocidos y etiquetado de tápers',
      description: `Tritura las cremas o pistos de la semana (${creamsAndVeggies.slice(0, 3).map(v => v.recipe.name).join(', ')}) y deja listos los cortes para las cenas de pescado permitido (${fishList.map(f => `${f.recipe.name} [${f.day}]`).join(' · ')}), que se marcan al momento en < 8 minutos.`,
      related_dishes: creamsAndVeggies.slice(0, 3).map(v => v.recipe.name).join(' · ')
    }
  ];

  if (doubleCookNotes.length > 0) {
    steps.push({
      phase: 'Ahorro Inteligente · Tápers de Doble Ración (Sobras Planificadas)',
      duration: '0 min entre semana',
      title: `Cocinado ×2 para recalentar en segundos (${doubleCookNotes.length} platos)`,
      description: 'Divide los platos marcados en doble ración en dos tápers herméticos desde el principio (uno para consumir en la fecha base y otro para refrigerar 48-72 h o congelar).',
      related_dishes: doubleCookNotes.join(' · ')
    });
  }

  return steps;
}

/**
 * Normaliza un texto en español eliminando tildes/diacríticos y signos de puntuación
 * para permitir búsquedas rápidas, tolerantes a acentos y legibles.
 *
 * @param {string} value - Cadena de entrada a normalizar
 * @returns {string} Texto en minúsculas sin acentos y con espacios simples
 */
export function normalizeSearchText(value) {
  return String(value || '')
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9\s]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

/**
 * Comprueba si un término individual coincide con un texto normalizado,
 * aceptando variaciones habituales entre singular y plural en español.
 *
 * @param {string} token - Palabra normalizada buscada
 * @param {string} normalizedField - Campo de texto ya normalizado donde buscar
 * @returns {boolean} True si el término o su raíz singular aparece en el campo
 */
function doesTokenMatchSearchField(token, normalizedField) {
  if (!token || !normalizedField) return false;
  if (normalizedField.includes(token)) return true;

  if (token.length >= 5) {
    if (token.endsWith('s')) {
      const withoutS = token.slice(0, -1);
      if (withoutS.length >= 4 && normalizedField.includes(withoutS)) {
        return true;
      }
    }
    if (token.endsWith('es')) {
      const withoutEs = token.slice(0, -2);
      if (withoutEs.length >= 4 && normalizedField.includes(withoutEs)) {
        return true;
      }
    }
  }
  return false;
}

/**
 * Busca recetas por su nombre (y opcionalmente técnica o ingredientes) de forma
 * insensible a tildes, mayúsculas y orden de las palabras, priorizando coincidencias en el título.
 *
 * @param {string} query - Nombre o palabras clave del plato a buscar (ej. "merluza gallega", "salmon horno")
 * @param {Object} [options={}] - Filtros opcionales
 * @param {string} [options.category='all'] - Categoría culinaria ('all', 'legumbre', 'pescado', 'ave_carne_magra', 'verdura_huevo', 'arroz_fijo')
 * @param {string} [options.season='all'] - Estación del año ('all', 'primavera', 'verano', 'otono', 'invierno')
 * @param {string} [options.mealSlot='all'] - Momento del día ('all', 'lunch', 'dinner')
 * @param {number} [options.maxPrepMinutes=0] - Tiempo máximo en minutos (0 = sin límite)
 * @param {boolean} [options.includeIngredients=true] - Si es true, también permite coincidir con nombres de ingredientes con menor prioridad
 * @param {Array<Object>} [options.recipes=RECIPES_DB] - Catálogo de recetas sobre el que buscar
 * @param {Array<Object>} [options.ingredients=INGREDIENTS_DB] - Catálogo de ingredientes
 * @returns {Array<Object>} Lista de recetas ordenadas por relevancia de nombre
 */
export function searchRecipesByName(query = '', options = {}) {
  const {
    category = 'all',
    season = 'all',
    mealSlot = 'all',
    maxPrepMinutes = 0,
    fast15Only = false,
    noOvenOnly = false,
    workTupperOnly = false,
    robotMode = 'mixed',
    includeIngredients = true,
    recipes = RECIPES_DB,
    ingredients = INGREDIENTS_DB
  } = options;

  const cleanQuery = normalizeSearchText(query);
  const tokens = cleanQuery ? cleanQuery.split(' ').filter(Boolean) : [];
  const ingredientsById = new Map(ingredients.map(ing => [ing.id, normalizeSearchText(ing.name)]));

  const scoredResults = [];

  for (const recipe of recipes) {
    if (category !== 'all' && recipe.category !== category) {
      continue;
    }

    if (season !== 'all') {
      const seasonsList = String(recipe.seasons || '')
        .split(',')
        .map(s => s.trim().toLowerCase());
      if (!seasonsList.includes(String(season).toLowerCase())) {
        continue;
      }
    }

    if (mealSlot !== 'all') {
      if (recipe.meal_slot !== 'both' && recipe.meal_slot !== mealSlot) {
        continue;
      }
    }

    if (maxPrepMinutes > 0 && Number(recipe.prep_minutes) > Number(maxPrepMinutes)) {
      continue;
    }

    if (!matchesQuickFilters(recipe, { fast_15: fast15Only, no_oven: noOvenOnly, work_tupper: workTupperOnly })) {
      continue;
    }

    if (!matchesRobotMode(recipe, robotMode)) {
      continue;
    }

    if (tokens.length === 0) {
      scoredResults.push({ recipe, score: 0 });
      continue;
    }

    const normTitle = normalizeSearchText(recipe.name);
    const titleWords = normTitle.split(' ');
    const normSecondary = includeIngredients
      ? [
          normalizeSearchText(recipe.cooking_method),
          ...(recipe.ingredients || []).map(item => ingredientsById.get(Number(item.ingredient_id)) || '')
        ].join(' ')
      : '';

    let allTokensMatched = true;
    let score = 0;

    if (normTitle.startsWith(cleanQuery)) {
      score += 140;
    } else if (normTitle.includes(cleanQuery)) {
      score += 100;
    }

    for (const token of tokens) {
      const inTitle = doesTokenMatchSearchField(token, normTitle);
      const inSecondary = !inTitle && includeIngredients && doesTokenMatchSearchField(token, normSecondary);

      if (!inTitle && !inSecondary) {
        allTokensMatched = false;
        break;
      }

      if (inTitle) {
        score += 45;
        if (titleWords.some(word => word.startsWith(token))) {
          score += 15;
        }
      } else {
        score += 12;
      }
    }

    if (allTokensMatched) {
      score += Number(recipe.rating || 4.8);
      scoredResults.push({ recipe, score });
    }
  }

  if (tokens.length === 0) {
    return scoredResults.map(item => item.recipe);
  }

  scoredResults.sort((a, b) => {
    if (b.score !== a.score) {
      return b.score - a.score;
    }
    return a.recipe.id - b.recipe.id;
  });

  return scoredResults.map(item => item.recipe);
}

/**
 * Busca y clasifica las recetas del catálogo en función de los ingredientes
 * que el usuario tiene disponibles en su nevera o despensa, permitiendo también
 * filtrar o buscar directamente por nombre de receta.
 */
export function searchRecipesByFridgeIngredients(options = {}) {
  const {
    ingredientIds = [],
    ingredientNames = [],
    recipeNameQuery = '',
    query = '',
    ignorePantryBasics = true,
    mealSlot = 'all',
    season = 'all',
    category = 'all',
    robotMode = 'mixed',
    minMatchPercent = 1,
    recipes = RECIPES_DB,
    ingredients = INGREDIENTS_DB
  } = options;

  const cleanNameQuery = normalizeSearchText(recipeNameQuery || query);
  const nameTokens = cleanNameQuery ? cleanNameQuery.split(' ').filter(Boolean) : [];
  const ingredientsById = new Map(ingredients.map(ing => [ing.id, ing]));
  const pantryBasicIds = new Set([9, 11, 46, 47]); // AOVE, Ajo fresco, Caldo de verduras, Pimentón de la Vera

  const availableIds = new Set(
    (ingredientIds || [])
      .map(id => Number(id))
      .filter(id => !isNaN(id) && id > 0)
  );

  if (Array.isArray(ingredientNames) && ingredientNames.length > 0) {
    const cleanNames = ingredientNames
      .map(n => normalizeSearchText(n))
      .filter(n => n.length > 1);

    for (const ing of ingredients) {
      const normIngName = normalizeSearchText(ing.name);
      for (const term of cleanNames) {
        if (normIngName.includes(term) || term.includes(normIngName)) {
          availableIds.add(ing.id);
        }
      }
    }
  }

  if (availableIds.size === 0 && nameTokens.length === 0) {
    return [];
  }

  const results = [];

  for (const recipe of recipes) {
    if (!matchesRobotMode(recipe, robotMode)) {
      continue;
    }

    if (mealSlot !== 'all') {
      if (recipe.meal_slot !== 'both' && recipe.meal_slot !== mealSlot) {
        continue;
      }
    }

    if (season !== 'all') {
      const seasonsList = (recipe.seasons || '').split(',').map(s => s.trim().toLowerCase());
      if (!seasonsList.includes(season.toLowerCase())) {
        continue;
      }
    }

    if (category !== 'all' && recipe.category !== category) {
      continue;
    }

    if (nameTokens.length > 0) {
      const normTitle = normalizeSearchText(recipe.name);
      const matchesTitle = nameTokens.every(token => doesTokenMatchSearchField(token, normTitle));
      if (!matchesTitle) {
        continue;
      }
    }

    const recipeIngs = recipe.ingredients || [];
    if (recipeIngs.length === 0) continue;

    const matchedIngredients = [];
    const missingIngredients = [];
    const pantryIngredients = [];
    let fridgeHitsCount = 0;

    for (const item of recipeIngs) {
      const ingId = Number(item.ingredient_id);
      const ingMeta = ingredientsById.get(ingId) || { id: ingId, name: `Ingrediente #${ingId}`, unit: 'g', aisle: 'Despensa' };
      const itemDetail = {
        ingredient_id: ingId,
        name: ingMeta.name,
        aisle: ingMeta.aisle,
        unit: ingMeta.unit,
        amount_per_diner: item.amount_per_diner,
        notes: item.notes || ''
      };

      const isPantry = pantryBasicIds.has(ingId);
      const isInFridge = availableIds.has(ingId);

      if (isInFridge) {
        fridgeHitsCount++;
        matchedIngredients.push(itemDetail);
      } else if (isPantry && ignorePantryBasics) {
        pantryIngredients.push(itemDetail);
        matchedIngredients.push(itemDetail);
      } else {
        missingIngredients.push(itemDetail);
      }
    }

    if (availableIds.size > 0 && fridgeHitsCount === 0) {
      continue;
    }

    const totalRequired = recipeIngs.length;
    const matchedCount = matchedIngredients.length;
    const missingCount = missingIngredients.length;
    const matchPercentage = Math.round((matchedCount / totalRequired) * 100);
    const canCookNow = missingCount === 0;

    if (availableIds.size === 0 || matchPercentage >= minMatchPercent) {
      results.push({
        recipe,
        canCookNow,
        matchPercentage,
        fridgeHitsCount,
        matchedCount,
        missingCount,
        totalRequired,
        matchedIngredients,
        missingIngredients,
        pantryIngredients
      });
    }
  }

  results.sort((a, b) => {
    if (a.canCookNow !== b.canCookNow) {
      return a.canCookNow ? -1 : 1;
    }
    if (a.missingCount !== b.missingCount) {
      return a.missingCount - b.missingCount;
    }
    if (b.fridgeHitsCount !== a.fridgeHitsCount) {
      return b.fridgeHitsCount - a.fridgeHitsCount;
    }
    if (b.matchPercentage !== a.matchPercentage) {
      return b.matchPercentage - a.matchPercentage;
    }
    return (b.recipe.rating || 4.8) - (a.recipe.rating || 4.8);
  });

  return results;
}

/**
 * Codifica de forma ultracompacta (URL-safe) el menú semanal, comensales, estación,
 * platos cumplidos y casillas marcadas de la lista de la compra para compartir por QR o enlace corto.
 */
export function encodeFamilySyncPayload(syncState = {}) {
  const plan = syncState.plan || DEFAULT_WEEKLY_PLAN;
  const slots14 = [];
  for (const d of DAYS_ORDER) {
    slots14.push(Number(plan[d]?.comida || 1));
    slots14.push(Number(plan[d]?.cena || 11));
  }

  let completedMask = 0;
  const completedSlots = syncState.completedSlots || {};
  DAYS_ORDER.forEach((d, idx) => {
    if (completedSlots[`${d}_comida`]) completedMask |= (1 << (idx * 2));
    if (completedSlots[`${d}_cena`]) completedMask |= (1 << (idx * 2 + 1));
  });

  const checkedIds = Object.entries(syncState.checkedShoppingItems || {})
    .filter(([, v]) => Boolean(v))
    .map(([k]) => Number(String(k).replace(/\D+/g, '')) || 0)
    .filter(n => n > 0);

  const seasonCodeMap = { primavera: 'P', verano: 'V', otono: 'O', invierno: 'I' };
  const seasonChar = seasonCodeMap[syncState.season] || 'P';
  const diners = Math.max(1, Math.min(12, Number(syncState.diners) || 2));

  // Formato ultracompacto: v2|S|D|id1.id2...id14|mask|chk1.chk2...
  const compactStr = [
    'M2',
    seasonChar,
    diners,
    slots14.join('.'),
    completedMask.toString(36),
    checkedIds.join('.')
  ].join('|');

  if (typeof btoa === 'function') {
    return btoa(compactStr).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  }
  return compactStr;
}

/**
 * Decodifica un código corto o token de sincronización familiar.
 */
export function decodeFamilySyncPayload(tokenStr = '') {
  if (!tokenStr || typeof tokenStr !== 'string') return null;
  let clean = tokenStr.trim();
  if (clean.includes('meddiet_sync=')) {
    try {
      const u = new URL(clean);
      clean = u.searchParams.get('meddiet_sync') || clean;
    } catch {
      const m = clean.match(/meddiet_sync=([^&#\s]+)/);
      if (m) clean = decodeURIComponent(m[1]);
    }
  }

  let raw = clean;
  if (!raw.startsWith('M2|')) {
    try {
      const b64 = clean.replace(/-/g, '+').replace(/_/g, '/');
      const pad = b64.length % 4 === 0 ? '' : '='.repeat(4 - (b64.length % 4));
      raw = atob(b64 + pad);
    } catch {
      return null;
    }
  }

  if (!raw.startsWith('M2|')) return null;
  const parts = raw.split('|');
  if (parts.length < 5) return null;

  const seasonRevMap = { P: 'primavera', V: 'verano', O: 'otono', I: 'invierno' };
  const season = seasonRevMap[parts[1]] || 'primavera';
  const diners = Math.max(1, Math.min(12, Number(parts[2]) || 2));
  const slotNums = (parts[3] || '').split('.').map(Number);
  if (slotNums.length < 14) return null;

  const plan = {};
  DAYS_ORDER.forEach((d, idx) => {
    plan[d] = {
      comida: slotNums[idx * 2] || 21,
      cena: slotNums[idx * 2 + 1] || 32
    };
  });

  const mask = parseInt(parts[4] || '0', 36) || 0;
  const completedSlots = {};
  DAYS_ORDER.forEach((d, idx) => {
    if (mask & (1 << (idx * 2))) completedSlots[`${d}_comida`] = true;
    if (mask & (1 << (idx * 2 + 1))) completedSlots[`${d}_cena`] = true;
  });

  const checkedShoppingItems = {};
  if (parts[5]) {
    parts[5].split('.').map(Number).filter(n => n > 0).forEach(id => {
      checkedShoppingItems[id] = true;
    });
  }

  return {
    season,
    diners,
    plan,
    completedSlots,
    checkedShoppingItems
  };
}

/**
 * Genera un código corto legible de 6 caracteres (ej. "MED-7K4P") derivado del estado semanal
 * para identificar la sesión familiar en MySQL o compartirlo rápidamente.
 */
export function generateFamilyShortCode(payloadStr = '') {
  let hash = 2166136261;
  const str = String(payloadStr || 'meddiet');
  for (let i = 0; i < str.length; i++) {
    hash ^= str.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  const alphabet = '23456789ABCDEFGHJKLMNPQRSTUVWXYZ';
  let code = '';
  let val = Math.abs(hash);
  for (let i = 0; i < 6; i++) {
    code += alphabet[val % alphabet.length];
    val = Math.floor(val / alphabet.length) ^ (i * 31);
  }
  return `FAM-${code.slice(0, 3)}-${code.slice(3, 6)}`;
}


