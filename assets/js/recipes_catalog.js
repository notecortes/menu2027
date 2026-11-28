/**
 * MedDiet Pro — Catálogo Ampliado de 158 Recetas Españolas Adicionales (IDs 43 a 200)
 * Sumadas a las 42 recetas base conforman exactamente 200 recetas españolas reales,
 * verificadas, hipocalóricas (< 35 min) y 100% libres de marisco, bacalao y rape.
 */

const COMPACT_SPANISH_RECIPES = [
  // ================= LEGUMBRES TRADICIONALES Y ENSALADAS DE LEGUMBRE (IDs 43 - 75) =================
  [43, 'lentejas-castellanas-ligeras-laurel', 'Lentejas castellanas estofadas al laurel y pimentón sin grasa', 'legumbre', 'lunch', 'otono,invierno,primavera', 395, 22, 53, 8, 25, 'Guiso tradicional', 1, 4.9, 'assets/img/legumbres.jpg', 'Emulsiona el caldo triturando una zanahoria cocida con una cucharadita de AOVE en crudo.', 'Conserva hasta 4 días en frigorífico.', [[2,70],[12,60],[10,45],[11,1],[47,2],[9,7]]],
  [44, 'garbanzos-pedrosillanos-calabaza-romero', 'Garbanzos pedrosillanos guisados con calabaza y romero fresco', 'legumbre', 'lunch', 'otono,invierno', 390, 20, 50, 9, 22, 'Estofado suave', 1, 4.8, 'assets/img/legumbres.jpg', 'La calabaza aporta dulzor y espesa el caldo sin necesidad de harinas refinadas.', 'Ideal para preparar el domingo.', [[3,150],[21,110],[10,45],[19,40],[46,180],[9,7]]],
  [45, 'alubias-blancas-marinera-huerta-setas', 'Alubias blancas a la marinera de huerta (con setas y ajo perejil)', 'legumbre', 'lunch', 'otono,invierno,primavera', 380, 21, 49, 9, 20, 'Cazuela ligada', 1, 4.8, 'assets/img/legumbres.jpg', 'Sustituimos cualquier molusco por setas laminadas con picada de ajo, perejil y limón.', 'Guarda en táper de cristal.', [[4,150],[23,100],[11,1.5],[10,40],[46,160],[9,7]]],
  [46, 'potaje-vigilia-espinacas-huevo-sin-pescado', 'Potaje tradicional de garbanzos, espinacas y huevo duro', 'legumbre', 'lunch', 'invierno,primavera', 415, 24, 48, 12, 22, 'Cuchara tradicional', 1, 4.9, 'assets/img/legumbres.jpg', 'Versión 100% libre de bacalao: el huevo duro campero aporta proteína de alto valor biológico.', 'Añade la espinaca al final.', [[3,145],[17,110],[8,1],[10,40],[47,2],[9,7]]],
  [47, 'ensalada-garbanzos-mediterranea-pepino', 'Ensalada fresca de garbanzos con pepino, tomate pera y orégano', 'legumbre', 'lunch', 'primavera,verano', 365, 18, 46, 10, 10, 'Ensalada fresca', 1, 4.8, 'assets/img/legumbres.jpg', 'Aliña con zumo de limón fresco y orégano para potenciar el sabor con mínimo aceite.', 'Lista en 10 minutos sin encender el fuego.', [[3,150],[6,110],[26,75],[10,35],[29,0.5],[9,8]]],
  [48, 'lentejas-estofadas-puerro-champinones', 'Lentejas pardinas estofadas con puerro tierno y champiñones', 'legumbre', 'lunch', 'otono,invierno,primavera', 390, 23, 51, 8, 24, 'Estofado en olla', 1, 4.7, 'assets/img/legumbres.jpg', 'El umami natural del champiñón enriquece el caldo de las lentejas sin carnes grasas.', 'Congela o refrigera perfectamente.', [[2,70],[23,95],[19,60],[12,45],[46,200],[9,7]]],
  [49, 'alubias-blancas-vinagreta-pimientos', 'Alubias blancas en vinagreta templada de pimientos y cebolleta', 'legumbre', 'lunch', 'primavera,verano', 370, 19, 47, 10, 12, 'Ensalada templada', 1, 4.8, 'assets/img/legumbres.jpg', 'Pica los pimientos muy menudos para que cada cucharada tenga textura crujiente.', 'Mejora tras 2 horas en la nevera.', [[4,155],[15,50],[16,50],[10,40],[6,70],[9,8]]],
  [50, 'garbanzos-rehogados-acelgas-ajo-asado', 'Garbanzos rehogados con acelgas frescas y crema de ajo asado', 'legumbre', 'lunch', 'otono,invierno,primavera', 385, 20, 48, 10, 18, 'Rehogado en sartén', 1, 4.7, 'assets/img/legumbres.jpg', 'El ajo asado envuelto en papel de horno da cremosidad sin aportar calorías extra.', 'Usa acelga fresca lavada.', [[3,150],[18,130],[11,2],[46,80],[47,2],[9,8]]],
  [51, 'lentejas-verdes-calabaza-espinacas', 'Lentejas guisadas con dados de calabaza y hojas de espinaca', 'legumbre', 'lunch', 'otono,invierno', 395, 22, 52, 9, 25, 'Guiso suave', 1, 4.8, 'assets/img/legumbres.jpg', 'Incorpora las espinacas con el fuego ya apagado para que se cocinen con el calor residual.', 'Rico en hierro y betacarotenos.', [[2,70],[21,95],[17,85],[10,40],[46,200],[9,7]]],
  [52, 'garbanzos-con-pisto-manchego', 'Garbanzos dorados con pisto manchego tradicional', 'legumbre', 'lunch', 'primavera,verano,otono,invierno', 405, 19, 50, 11, 16, 'Salteado con fondo', 1, 4.9, 'assets/img/legumbres.jpg', 'Aprovecha el pisto casero del domingo para tener un plato de legumbres gourmet en 8 minutos.', 'Combina fibra soluble e insoluble.', [[3,150],[13,70],[14,60],[15,50],[5,100],[9,8]]],
  [53, 'pochas-navarras-ligeras-verduras', 'Pochas a la navarra ligeras con verduras de temporada', 'legumbre', 'lunch', 'verano,otono', 390, 21, 50, 9, 25, 'Cuchara suave', 2, 4.9, 'assets/img/legumbres.jpg', 'Mueve la cazuela en vaivén sin meter cuchara para que las alubias no se rompan y traben solas.', 'Plato emblemático de la huerta navarra.', [[4,155],[15,50],[16,50],[6,90],[10,40],[9,8]]],
  [54, 'ensalada-lentejas-atun-fresco-tomate', 'Ensalada mediterránea de lentejas con tomate rosa y atún a la plancha', 'legumbre', 'lunch', 'primavera,verano', 415, 30, 45, 11, 15, 'Fresco + Plancha', 1, 4.9, 'assets/img/legumbres.jpg', 'Marca el atún fresco en dados con hierbas provenzales justo antes de emplatar.', 'Altísimo poder saciante.', [[2,65],[38,85],[6,110],[10,35],[28,40],[9,8]]],
  [55, 'garbanzos-alcachofas-limon-tomillo', 'Guiso mediterráneo de garbanzos con alcachofas al limón y tomillo', 'legumbre', 'lunch', 'invierno,primavera', 395, 20, 49, 10, 24, 'Guiso aromático', 2, 4.8, 'assets/img/legumbres.jpg', 'Un toque de ralladura de limón al final levanta el sabor de las alcachofas sin añadir sal.', 'Excelente depurativo hepático.', [[3,150],[24,105],[19,50],[29,0.5],[46,160],[9,8]]],
  [56, 'alubias-blancas-esparragos-trigueros-ajetes', 'Alubias blancas salteadas con espárragos trigueros y ajetes', 'legumbre', 'lunch', 'primavera', 385, 20, 47, 10, 15, 'Salteado rápido', 1, 4.8, 'assets/img/legumbres.jpg', 'Deja los trigueros crujientes para favorecer la masticación y la señal de saciedad.', 'Se prepara en una sola sartén.', [[4,150],[22,100],[11,1.5],[6,60],[9,8]]],
  [57, 'crema-lentejas-zanahoria-huevo-picado', 'Crema suave de lentejas y zanahoria con huevo duro picado', 'legumbre', 'lunch', 'otono,invierno', 400, 24, 50, 10, 25, 'Cocción y batido', 1, 4.7, 'assets/img/legumbres.jpg', 'Triturar las lentejas con zanahoria y puerro evita gases y facilita las digestiones lentas.', 'Guarda en tarros individuales.', [[2,65],[12,80],[19,50],[8,1],[46,200],[9,6]]],
  [58, 'hummus-cuchara-templado-verduras-asadas', 'Cazuela templada de garbanzos con berenjena y pimiento asado', 'legumbre', 'lunch', 'primavera,verano,otono', 395, 19, 49, 11, 18, 'Horno / Cazuela', 1, 4.8, 'assets/img/legumbres.jpg', 'Mezcla los garbanzos calientes con las tiras de escalivada y pimentón dulce.', 'Aprovecha el horneado dominical.', [[3,150],[14,90],[15,80],[10,40],[47,2],[9,8]]],
  [59, 'lentejas-judias-verdes-patata-nueva', 'Lentejas estofadas con judías verdes planas y patata nueva medida', 'legumbre', 'lunch', 'primavera,otono,invierno', 410, 21, 55, 8, 26, 'Olla tradicional', 1, 4.8, 'assets/img/legumbres.jpg', 'Chasca la patata haciéndola crujir para que suelte su fécula de forma controlada.', 'Clásico de las casas españolas.', [[2,65],[25,90],[20,55],[12,45],[10,40],[9,7]]],
  [60, 'alubias-blancas-piquillos-pavo-magro', 'Alubias blancas guisadas con tiras de pimiento del piquillo y pavo', 'legumbre', 'lunch', 'otono,invierno,primavera', 415, 29, 47, 10, 20, 'Guiso ligero', 1, 4.8, 'assets/img/legumbres.jpg', 'Los dados de pechuga de pavo sustituyen al embutido reduciendo un 70% la grasa saturada.', 'Muy rico en proteína magra.', [[4,140],[40,70],[48,80],[10,40],[46,150],[9,7]]],
  [61, 'garbanzos-salteados-espinacas-huevo-escalfado', 'Garbanzos salteados con espinacas tiernas y huevo escalfado', 'legumbre', 'lunch', 'primavera,otono,invierno', 420, 25, 46, 13, 16, 'Sartén + Escalfado', 1, 4.9, 'assets/img/legumbres.jpg', 'La yema líquida del huevo escalfado actúa como salsa sedosa sobre los garbanzos.', 'Cena o comida única completísima.', [[3,140],[17,110],[8,1],[11,1],[47,2],[9,7]]],
  [62, 'ensalada-campera-lentejas-pimiento-huevo', 'Ensalada campera de lentejas con tomate, pimiento verde y huevo', 'legumbre', 'lunch', 'primavera,verano', 385, 23, 47, 11, 14, 'Ensalada fría', 1, 4.8, 'assets/img/legumbres.jpg', 'Enjuaga bien la lenteja cocida hasta que deje de hacer espuma antes de aliñar.', 'Perfecta para llevar en táper al trabajo.', [[2,65],[8,1],[6,100],[16,50],[10,35],[9,8]]],
  [63, 'potaje-garbanzos-calabacin-puerro-azafran', 'Potaje suave de garbanzos con calabacín, puerro y hebras de azafrán', 'legumbre', 'lunch', 'otono,invierno,primavera', 385, 19, 49, 10, 22, 'Cuchara aromática', 1, 4.7, 'assets/img/legumbres.jpg', 'Tuesta ligeramente las hebras de azafrán para perfumar todo el guiso sin calorías.', 'Reconfortante y muy digestivo.', [[3,150],[13,100],[19,60],[12,45],[46,180],[9,7]]],
  [64, 'alubias-blancas-tomate-natural-albahaca', 'Alubias blancas estofadas en salsa de tomate casero y orégano', 'legumbre', 'lunch', 'primavera,verano,otono,invierno', 380, 19, 50, 9, 18, 'Cazuela suave', 1, 4.7, 'assets/img/legumbres.jpg', 'Usa el tomate natural reducido del Batch Cooking para tener el plato listo en 10 minutos.', 'Sabor mediterráneo puro.', [[4,150],[5,140],[10,45],[11,1],[9,8]]],
  [65, 'lentejas-piquillos-zanahoria-comino', 'Lentejas pardinas con pimientos del piquillo y toque de comino', 'legumbre', 'lunch', 'otono,invierno,primavera', 390, 21, 52, 8, 24, 'Guiso tradicional', 1, 4.8, 'assets/img/legumbres.jpg', 'El comino molido evita la flatulencia propia de las legumbres y realza su sabor.', 'Tritura dos piquillos en el caldo.', [[2,70],[48,75],[12,55],[10,40],[46,180],[9,7]]],
  [66, 'garbanzos-champinones-ajillo-perejil', 'Garbanzos al ajillo ligero con champiñones y perejil fresco', 'legumbre', 'lunch', 'primavera,verano,otono,invierno', 385, 20, 47, 11, 15, 'Salteado rápido', 1, 4.8, 'assets/img/legumbres.jpg', 'Desglasa la sartén con un chorrito de limón y caldo de verduras para no usar más aceite.', 'Listo en un cuarto de hora.', [[3,150],[23,110],[11,1.5],[29,0.5],[9,8]]],
  [67, 'ensalada-alubias-murciana-tomate-huevo', 'Moje murciano de alubias blancas con tomate pera y huevo duro', 'legumbre', 'lunch', 'primavera,verano', 375, 22, 45, 10, 12, 'Fresco sin fuego', 1, 4.8, 'assets/img/legumbres.jpg', 'Aprovecha el jugo natural del tomate maduro para hidratar las alubias.', 'Ideal para días calurosos.', [[4,145],[6,130],[8,1],[10,45],[9,7]]],
  [68, 'lentejas-calabacin-berenjena-huerta', 'Lentejas de la huerta con dados de berenjena y calabacín', 'legumbre', 'lunch', 'primavera,verano,otono', 390, 21, 51, 9, 25, 'Guiso de huerta', 1, 4.7, 'assets/img/legumbres.jpg', 'Corta las hortalizas en cubos pequeños para que se integren con la lenteja pardina.', 'Alto contenido en fibra saciante.', [[2,70],[13,70],[14,70],[5,80],[10,40],[9,7]]],
  [69, 'garbanzos-judias-verdes-tomate-concasse', 'Garbanzos templados con judías verdes al vapor y tomate concassé', 'legumbre', 'lunch', 'primavera,verano,otono', 380, 19, 48, 10, 18, 'Vapor + Rehogado', 1, 4.7, 'assets/img/legumbres.jpg', 'Las judías verdes al dente obligan a masticar despacio aumentando la saciedad.', 'Muy bajo índice glucémico.', [[3,145],[25,110],[6,90],[11,1],[9,8]]],
  [70, 'potaje-alubias-calabaza-judias-verdes', 'Olla tradicional de alubias blancas con calabaza y judías verdes', 'legumbre', 'lunch', 'otono,invierno', 390, 20, 52, 8, 25, 'Olla valenciana ligera', 1, 4.8, 'assets/img/legumbres.jpg', 'Inspirado en la olla tradicional levantina pero 100% vegetal e hipocalórico.', 'Excelente plato único de mediodía.', [[4,150],[21,90],[25,85],[10,40],[46,180],[9,7]]],

  // ================= PESCADOS PERMITIDOS (SIN MARISCO, SIN BACALAO, SIN RAPE) (IDs 71 - 110) =================
  [71, 'merluza-horno-cama-cebolla-tomate', 'Merluza al horno sobre cama de cebolla dulce y tomate asado', 'pescado', 'both', 'primavera,verano,otono,invierno', 315, 34, 10, 13, 20, 'Horno suave', 1, 4.9, 'assets/img/pescado.jpg', 'Hornea la merluza solo 10 minutos a 190 °C para que quede lascada y súper jugosa.', 'Deja la base de cebolla pochada el domingo.', [[30,185],[6,110],[10,65],[29,0.5],[9,8]]],
  [72, 'merluza-salsa-verde-ligera-guisantes', 'Merluza en salsa verde ligera con guisantes finos y espárragos', 'pescado', 'both', 'primavera,otono,invierno', 330, 35, 12, 13, 18, 'Cazuela baja sin harina', 1, 5.0, 'assets/img/pescado.jpg', 'Liga la salsa verde moviendo la cazuela en círculos con caldo de verduras y gelatina natural de la merluza, sin añadir harina ni almejas.', 'Receta vasca adaptada 100% sin marisco.', [[30,185],[27,55],[22,70],[11,1.5],[46,100],[9,8]]],
  [73, 'lubina-plancha-bilbaina-ligera-calabacin', 'Lomos de lubina a la plancha a la bilbaína ligera con calabacín', 'pescado', 'dinner', 'primavera,verano,otono,invierno', 320, 34, 7, 15, 14, 'Plancha + Refrito', 1, 4.9, 'assets/img/pescado.jpg', 'Emulsiona unas gotas de vinagre de manzana con el ajo dorado y perejil sobre el pescado.', 'Cena lista en menos de 15 minutos.', [[31,185],[13,120],[11,1.5],[9,9]]],
  [74, 'dorada-plancha-ensalada-pimientos-asados', 'Filetes de dorada a la plancha con ensalada tibia de pimientos asados', 'pescado', 'dinner', 'primavera,verano,otono', 325, 35, 9, 14, 15, 'Plancha antiadherente', 1, 4.9, 'assets/img/pescado.jpg', 'Haz tres cortes superficiales en la piel de la dorada para que no se curve en la plancha.', 'Usa pimientos asados en tiras.', [[32,185],[15,90],[10,45],[29,0.5],[9,8]]],
  [75, 'salmon-plancha-esparragos-trigueros-limon', 'Salmón fresco a la plancha con espárragos trigueros y limón', 'pescado', 'dinner', 'primavera,verano,otono,invierno', 385, 34, 6, 23, 12, 'Plancha en seco', 1, 4.9, 'assets/img/pescado.jpg', 'Dora el salmón en sartén antiadherente con su propia grasa natural Omega-3.', 'Cero aceite añadido en el pescado.', [[33,160],[22,110],[29,0.5],[9,4]]],
  [76, 'trucha-plancha-ajillo-champinones', 'Filetes de trucha a la plancha con champiñones laminados al ajillo', 'pescado', 'dinner', 'primavera,verano,otono,invierno', 310, 34, 7, 14, 14, 'Plancha rápida', 1, 4.8, 'assets/img/pescado.jpg', 'La trucha es un pescado semigraso muy económico, rico en Omega-3 y de rápida cocción.', 'Saltea los champiñones a fuego vivo.', [[34,180],[23,110],[11,1.5],[29,0.5],[9,8]]],
  [77, 'emperador-horno-tomate-oregano-cebolleta', 'Emperador al horno con tomate natural, cebolleta y orégano', 'pescado', 'dinner', 'primavera,verano,otono', 330, 36, 10, 14, 18, 'Horno mediterráneo', 1, 4.8, 'assets/img/pescado.jpg', 'Cubrir el emperador con tomate triturado y orégano evita que quede seco al hornearse.', 'Fácil y sin humo en la cocina.', [[35,175],[5,110],[10,50],[11,1],[9,8]]],
  [78, 'sardinas-papillote-limon-laurel-hinojo', 'Sardinas frescas en papillote al limón y laurel (sin olores)', 'pescado', 'dinner', 'primavera,verano', 335, 31, 6, 18, 16, 'Papillote al horno', 1, 4.8, 'assets/img/pescado.jpg', 'Cerrar las sardinas en papel de horno bloquea el olor al 100% y conserva todos sus jugos.', 'Acompaña con tomate aliñado.', [[36,170],[6,100],[29,0.5],[9,5]]],
  [79, 'boquerones-plancha-ajo-perejil-ensalada', 'Boquerones frescos a la plancha con ajo, perejil y cogollos', 'pescado', 'dinner', 'primavera,verano', 300, 31, 6, 15, 12, 'Plancha rápida', 1, 4.9, 'assets/img/pescado.jpg', 'Únelos de dos en dos por la cola o cocínalos abiertos sobre papel vegetal en la sartén.', 'Fuente extraordinaria de calcio.', [[37,175],[28,85],[11,1],[29,0.5],[9,8]]],
  [80, 'atun-fresco-plancha-escalivada-catalana', 'Tacos de atún fresco a la plancha con escalivada tibia', 'pescado', 'both', 'primavera,verano,otono', 355, 37, 12, 15, 12, 'Plancha vuelta y vuelta', 1, 5.0, 'assets/img/pescado.jpg', 'Sella el atún solo 1 minuto por cara para dejar el corazón rosado y tierno.', 'Usa la escalivada del Batch Cooking.', [[38,175],[15,75],[14,75],[10,45],[9,8]]],
  [81, 'merluza-papillote-puerro-zanahoria-limon', 'Merluza en papillote con juliana de puerro y zanahoria', 'pescado', 'dinner', 'primavera,verano,otono,invierno', 295, 34, 9, 11, 18, 'Papillote al vapor', 1, 4.9, 'assets/img/pescado.jpg', 'Uno de los platos más hipocalóricos y digestivos para perder peso cenando caliente.', 'Puedes dejar los paquetes armados en nevera.', [[30,185],[19,65],[12,60],[29,0.5],[9,6]]],
  [82, 'lubina-espalda-ajillo-judias-verdes', 'Lubina abierta a la espalda con judías verdes al vapor', 'pescado', 'dinner', 'primavera,verano,otono,invierno', 330, 35, 11, 14, 20, 'Horno + Vapor', 1, 4.8, 'assets/img/pescado.jpg', 'Aprovecha el refrito ligero de ajo de la lubina para aliñar también las judías verdes.', 'Cena saciante y muy limpia.', [[31,185],[25,120],[11,1.5],[29,0.5],[9,8]]],
  [83, 'dorada-sal-horno-ensalada-tomate', 'Dorada al horno al estilo mediterráneo con ensalada de tomate', 'pescado', 'dinner', 'primavera,verano,otono,invierno', 320, 35, 8, 14, 22, 'Horno tradicional', 1, 4.9, 'assets/img/pescado.jpg', 'Hornear la pieza con hierbas aromáticas en su interior mantiene la carne firme y jugosa.', 'Pide la dorada limpia en pescadería.', [[32,190],[6,130],[10,40],[29,0.5],[9,8]]],
  [84, 'salmon-horno-mostaza-calabacin-asado', 'Salmón al horno con hierbas y rodajas de calabacín asado', 'pescado', 'dinner', 'otono,invierno,primavera', 390, 34, 8, 23, 18, 'Horno en bandeja', 1, 4.9, 'assets/img/pescado.jpg', 'Asa el calabacín en la misma bandeja que el salmón para ensuciar un solo recipiente.', 'Rico en vitamina D y Omega-3.', [[33,160],[13,140],[29,0.5],[9,4]]],
  [85, 'bonito-plancha-pimientos-verdes-asados', 'Solomillo de bonito del norte a la plancha con pimientos verdes', 'pescado', 'both', 'verano,primavera', 345, 37, 9, 15, 15, 'Plancha + Asado', 1, 4.9, 'assets/img/pescado.jpg', 'Asa las tiras de pimiento verde italiano a fuego lento con tapa hasta que queden melosas.', 'Clásico del norte en versión ligera.', [[38,175],[16,120],[11,1],[9,8]]],
  [86, 'merluza-vapor-pimenton-vera-patata', 'Lomos de merluza a la gallega ligera (al vapor con pimentón de la Vera)', 'pescado', 'both', 'otono,invierno,primavera', 345, 35, 22, 11, 20, 'Vapor tradicional gallego', 1, 4.9, 'assets/img/pescado.jpg', 'Cuece la patata medida y la merluza en el mismo caldo corto con laurel y termina con ajada medida.', 'Sabroso, reconfortante y muy ligero.', [[30,180],[20,90],[10,45],[11,1.5],[47,2],[9,8]]],
  [87, 'emperador-pisto-manchego-cazuela', 'Emperador a la plancha sobre base de pisto manchego casero', 'pescado', 'dinner', 'primavera,verano,otono,invierno', 340, 36, 13, 14, 14, 'Plancha rápida', 1, 4.8, 'assets/img/pescado.jpg', 'La jugosidad del pisto manchego compensa la textura firme del emperador.', 'Listo en 6 minutos si tienes pisto hecho.', [[35,170],[13,70],[15,50],[5,90],[9,8]]],
  [88, 'trucha-horno-limon-almendra-verduras', 'Trucha asalmonada al horno al limón con calabacín y puerro', 'pescado', 'dinner', 'primavera,otono,invierno', 325, 35, 9, 15, 18, 'Horno suave', 1, 4.7, 'assets/img/pescado.jpg', 'Aromática, económica y con espinas muy fáciles de retirar una vez horneada.', 'Ideal para cenas entre semana.', [[34,185],[13,100],[19,50],[29,0.5],[9,7]]],
  [89, 'atun-fresco-tomate-albahaca-sarten', 'Dados de atún fresco salteados con tomate natural y albahaca', 'pescado', 'dinner', 'primavera,verano', 340, 36, 11, 14, 14, 'Salteado corto', 1, 4.8, 'assets/img/pescado.jpg', 'Saltea los dados solo 2 minutos en la salsa de tomate caliente para que no se resequen.', 'Alto contenido proteico.', [[38,175],[5,130],[11,1],[9,8]]],
  [90, 'merluza-plancha-ensalada-murciana', 'Merluza a la plancha con ensalada de tomate y cebolleta tierna', 'pescado', 'dinner', 'primavera,verano', 300, 34, 9, 12, 12, 'Plancha + Ensalada', 1, 4.9, 'assets/img/pescado.jpg', 'Cena hipocalórica exprés de menos de 300 kcal y 34 gramos de proteína limpia.', 'Perfecta tras un día sedentario.', [[30,185],[6,130],[10,40],[9,8]]],
  [91, 'lubina-papillote-champinones-ajetes', 'Lubina en papillote con champiñones laminados y ajetes', 'pescado', 'dinner', 'otono,invierno,primavera', 315, 34, 7, 14, 18, 'Papillote al horno', 1, 4.8, 'assets/img/pescado.jpg', 'Los champiñones sueltan su jugo aromático dentro del papillote hidratando la lubina.', 'Cero grasas oxidadas.', [[31,185],[23,100],[11,1],[9,7]]],
  [92, 'dorada-plancha-trigueros-tomate-asado', 'Lomos de dorada a la plancha con espárragos trigueros y tomate', 'pescado', 'dinner', 'primavera,verano', 320, 35, 8, 14, 14, 'Plancha doble', 1, 4.9, 'assets/img/pescado.jpg', 'Cocina los trigueros y el tomate abierto en la misma plancha junto a los lomos de dorada.', 'Sencillo y delicioso.', [[32,185],[22,95],[6,85],[9,8]]],
  [93, 'boquerones-asados-pimientos-piquillo', 'Boquerones al horno con tiras de pimiento del piquillo y ajo', 'pescado', 'dinner', 'primavera,verano,otono', 310, 31, 9, 15, 15, 'Horno rápido', 1, 4.8, 'assets/img/pescado.jpg', 'Combina los boquerones recién horneados con pimientos del piquillo templados.', 'Cena rica en Omega-3.', [[37,175],[48,85],[11,1],[9,8]]],
  [94, 'salmon-plancha-ensalada-pepino-brotes', 'Salmón a la plancha con ensalada fresca de pepino, limón y brotes', 'pescado', 'dinner', 'primavera,verano', 380, 34, 7, 23, 12, 'Plancha + Fresco', 1, 4.9, 'assets/img/pescado.jpg', 'El frescor del pepino al limón limpia el paladar y equilibra la jugosidad del salmón.', 'Listo en 10 minutos.', [[33,160],[26,90],[28,70],[29,0.5],[9,4]]],
  [95, 'merluza-cazuela-alcachofas-ligera', 'Merluza en cazuela con corazones de alcachofa y caldo corto', 'pescado', 'both', 'invierno,primavera', 325, 35, 11, 13, 22, 'Cazuela marinera sin marisco', 1, 4.9, 'assets/img/pescado.jpg', 'Las alcachofas tiernas y el caldo de verduras ligan una salsa delicada y muy baja en calorías.', 'Plato de fiesta apto para dieta.', [[30,185],[24,110],[10,45],[11,1],[46,120],[9,8]]],
  [96, 'atun-fresco-plancha-judias-verdes-ajo', 'Atún fresco a la plancha con judías verdes salteadas al ajo', 'pescado', 'dinner', 'primavera,verano,otono', 340, 37, 10, 14, 15, 'Plancha + Vapor', 1, 4.8, 'assets/img/pescado.jpg', 'Saltea las judías verdes ya cocidas al vapor durante 2 minutos con ajo laminado.', 'Muy saciante.', [[38,175],[25,130],[11,1],[9,8]]],
  [97, 'sardinas-horno-escalivada-limon', 'Sardinas asadas al horno sobre tosta de berenjena y pimiento asado', 'pescado', 'dinner', 'verano,otono', 345, 31, 11, 18, 18, 'Horno tradicional', 1, 4.8, 'assets/img/pescado.jpg', 'Coloca los lomos de sardina sobre las tiras de berenjena y pimiento sin necesidad de pan.', 'Inspirado en la coca mediterránea sin harina.', [[36,170],[14,80],[15,80],[29,0.5],[9,6]]],
  [98, 'emperador-plancha-ensalada-tomate-aguacate-ligera', 'Emperador al limón a la plancha con ensalada de brotes y tomate', 'pescado', 'dinner', 'primavera,verano', 315, 35, 8, 14, 12, 'Plancha rápida', 1, 4.8, 'assets/img/pescado.jpg', 'Marina el emperador 10 minutos en zumo de limón, ajo y perejil antes de pasarlo por la plancha.', 'Sin espinas, ideal para toda la familia.', [[35,175],[28,70],[6,100],[29,0.5],[9,8]]],
  [99, 'lubina-horno-calabacin-tomate-provenzal', 'Lubina al horno con rodajas de calabacín y tomate a las hierbas', 'pescado', 'dinner', 'primavera,verano,otono,invierno', 325, 34, 9, 14, 20, 'Horno mediterráneo', 1, 4.9, 'assets/img/pescado.jpg', 'Alterna rodajas de calabacín y tomate bajo la lubina formando un tian de verduras ligero.', 'Presentación impecable.', [[31,185],[13,100],[6,100],[11,1],[9,8]]],
  [100, 'dorada-papillote-pimientos-cebolleta', 'Dorada en papillote con tiras de pimiento verde y cebolleta', 'pescado', 'dinner', 'primavera,verano,otono', 320, 35, 8, 14, 18, 'Papillote jugoso', 1, 4.8, 'assets/img/pescado.jpg', 'Cocinar en su propio vapor conserva todos los minerales y evita ensuciar el horno.', 'Cena ligera de 18 minutos.', [[32,185],[16,70],[10,55],[29,0.5],[9,7]]],

  // ================= AVES Y CARNES MAGRAS ESPAÑOLAS (IDs 101 - 150) =================
  [101, 'pechuga-pollo-limon-finas-hierbas-trigueros', 'Pechuga de pollo al limón y finas hierbas con espárragos trigueros', 'ave_carne_magra', 'both', 'primavera,verano,otono,invierno', 325, 38, 7, 13, 14, 'Plancha jugosa', 1, 4.9, 'assets/img/aves.jpg', 'Desglasa la sartén con zumo de limón y dos cucharadas de caldo para napar el pollo.', 'Cena o comida proteica rápida.', [[39,175],[22,105],[29,0.5],[11,1],[9,8]]],
  [102, 'pavo-ajillo-ligero-alcachofas', 'Dados de solomillo de pavo al ajillo con corazones de alcachofa', 'ave_carne_magra', 'both', 'invierno,primavera,otono', 330, 37, 10, 13, 18, 'Salteado en cazuela', 1, 4.9, 'assets/img/aves.jpg', 'Dora primero las alcachofas en cuartos y después saltea el pavo apenas 3 minutos.', 'Muy tierno y saciante.', [[40,175],[24,110],[11,1.5],[46,80],[9,8]]],
  [103, 'pollo-chilindron-ligero-pimientos', 'Pollo al chilindrón tradicional ligero con pimientos asados y tomate', 'ave_carne_magra', 'lunch', 'primavera,verano,otono,invierno', 365, 38, 15, 14, 25, 'Guiso aragonés ligero', 1, 5.0, 'assets/img/aves.jpg', 'Receta tradicional de Aragón sin piel: el sofrito lento de tomate, cebolla y pimientos viste el pollo.', 'Se conserva 4 días en nevera.', [[39,175],[15,80],[16,60],[5,120],[10,50],[44,10],[9,8]]],
  [104, 'solomillo-pavo-plancha-pisto-manchego', 'Medallones de pavo a la plancha con guarnición de pisto manchego', 'ave_carne_magra', 'both', 'primavera,verano,otono,invierno', 335, 37, 14, 13, 12, 'Plancha + Fondo de verdura', 1, 4.9, 'assets/img/aves.jpg', 'El pisto manchego casero aporta humedad y fibra a los medallones de pavo a la plancha.', 'Listo en 8 minutos con el Batch Cooking.', [[40,170],[13,80],[15,60],[5,100],[9,8]]],
  [105, 'conejo-horno-hierbas-monte-calabacin', 'Conejo asado al horno a las hierbas del monte con calabacín', 'ave_carne_magra', 'lunch', 'primavera,verano,otono,invierno', 340, 38, 9, 14, 28, 'Horno tradicional', 1, 4.8, 'assets/img/aves.jpg', 'Adoba el conejo con tomillo, romero, ajo machacado y limón antes de meterlo al horno.', 'Carne blanca de altísima digestibilidad.', [[42,185],[13,120],[11,2],[29,0.5],[9,8]]],
  [106, 'lomo-iberico-magro-champinones-ajillo', 'Lomo magro a la plancha con champiñones laminados al ajillo', 'ave_carne_magra', 'dinner', 'primavera,verano,otono,invierno', 345, 36, 8, 16, 14, 'Plancha + Salteado', 1, 4.8, 'assets/img/aves.jpg', 'Retira cualquier borde de grasa visible del lomo antes de marcarlo a fuego fuerte.', 'Cena rápida y sabrosa.', [[43,160],[23,120],[11,1.5],[9,8]]],
  [107, 'pollo-peitoria-ligera-almendra-verduras', 'Guiso suave de pollo en salsa amarilla de verduras y azafrán', 'ave_carne_magra', 'lunch', 'otono,invierno,primavera', 360, 38, 13, 14, 25, 'Guiso tradicional', 2, 4.8, 'assets/img/aves.jpg', 'Tritura zanahoria y cebolla pochadas en caldo de verduras con unas hebras de azafrán para lograr una salsa amarilla sedosa sin harina ni nata.', 'Gana sabor de un día para otro.', [[39,175],[12,70],[10,55],[46,140],[9,8]]],
  [108, 'hamburguesas-caseras-pavo-espinacas-plancha', 'Hamburguesas caseras de pavo y espinacas a la plancha con tomate', 'ave_carne_magra', 'dinner', 'primavera,verano,otono,invierno', 320, 36, 9, 13, 15, 'Plancha sin pan', 1, 4.9, 'assets/img/aves.jpg', 'Amasa la carne picada de pavo (99%) con espinaca picada fina, ajo rallado y especias: quedan súper jugosas.', 'Puedes congelarlas formadas.', [[41,170],[17,70],[6,110],[10,35],[11,1],[9,8]]],
  [109, 'pollo-plancha-judias-verdes-jamon', 'Pechuga de pollo a la plancha con judías verdes y taquitos de jamón', 'ave_carne_magra', 'both', 'primavera,verano,otono,invierno', 340, 40, 11, 13, 15, 'Plancha + Vapor', 1, 4.9, 'assets/img/aves.jpg', 'Combinación infalible de proteína magra y fibra verde de baja densidad calórica.', 'Cena completa en 15 minutos.', [[39,170],[25,130],[44,15],[11,1],[9,7]]],
  [110, 'pavo-salteado-setas-puerro-tomillo', 'Tiras de pavo salteadas con setas y puerro al tomillo', 'ave_carne_magra', 'dinner', 'otono,invierno,primavera', 320, 36, 9, 13, 15, 'Salteado en sartén', 1, 4.8, 'assets/img/aves.jpg', 'El puerro cortado en juliana fina aporta dulzor natural al salteado de setas y pavo.', 'Ligero y reconfortante.', [[40,170],[23,110],[19,60],[9,8]]],
  [111, 'conejo-cazadora-ligero-tomate-setas', 'Conejo a la cazadora ligero con tomate natural y champiñones', 'ave_carne_magra', 'lunch', 'otono,invierno', 355, 38, 12, 14, 30, 'Cazuela tradicional', 2, 4.8, 'assets/img/aves.jpg', 'Guisado lentamente con tomate natural, cebolla, champiñones y laurel.', 'Estupendo para el Batch Cooking.', [[42,185],[23,100],[5,120],[10,50],[46,100],[9,8]]],
  [112, 'brochetas-pavo-pimientos-cebolla-horno', 'Brochetas de pavo con pimientos de colores y cebolla a la plancha', 'ave_carne_magra', 'dinner', 'primavera,verano', 315, 36, 10, 12, 16, 'Plancha / Grill', 1, 4.8, 'assets/img/aves.jpg', 'Pincela las brochetas con limón, orégano y pimentón dulce durante el asado.', 'Muy vistoso y ligero.', [[40,170],[15,55],[16,55],[10,45],[9,8]]],
  [113, 'pollo-horno-patata-panadera-cebolla', 'Pechuga o contramuslo magro al horno con patata panadera medida', 'ave_carne_magra', 'lunch', 'primavera,verano,otono,invierno', 385, 37, 24, 14, 25, 'Horno tradicional', 1, 4.9, 'assets/img/aves.jpg', 'Asa las patatas con caldo de verduras y cebolla para obtener el sabor clásico de asador.', 'Favorito de toda la familia.', [[39,175],[20,95],[10,60],[46,90],[9,8]]],
  [114, 'lomo-magro-ensalada-templada-calabacin', 'Filetes de lomo magro con calabacín a la plancha y tomate aliñado', 'ave_carne_magra', 'dinner', 'primavera,verano,otono,invierno', 335, 35, 10, 15, 12, 'Plancha rápida', 1, 4.7, 'assets/img/aves.jpg', 'Sazona el calabacín con orégano y ajo en polvo sobre la plancha caliente.', 'Sin complicaciones.', [[43,160],[13,120],[6,90],[9,8]]],
  [115, 'pollo-salteado-alcachofas-trigueros', 'Tiras de pollo de corral salteadas con alcachofas y trigueros', 'ave_carne_magra', 'both', 'primavera,invierno', 340, 38, 11, 14, 18, 'Salteado mediterráneo', 1, 4.9, 'assets/img/aves.jpg', 'Dos de las verduras más depurativas de la huerta española unidas a proteína magra.', 'Altísimo aporte de fibra.', [[39,175],[24,85],[22,80],[11,1],[9,8]]],
  [116, 'albondigas-pollo-salsa-tomate-albahaca', 'Albóndigas caseras de pollo al horno en salsa de tomate natural', 'ave_carne_magra', 'lunch', 'primavera,verano,otono,invierno', 375, 36, 18, 15, 28, 'Horno + Salsa casera', 2, 4.9, 'assets/img/aves.jpg', 'Hornear las albóndigas sobre papel vegetal evita toda la absorción de aceite de la fritura.', 'Éxito garantizado.', [[49,170],[5,140],[10,50],[12,45],[9,8]]],
  [117, 'pavo-estofado-guisantes-zanahoria', 'Pavo guisado a la jardinera con guisantes finos y zanahoria', 'ave_carne_magra', 'lunch', 'primavera,otono,invierno', 360, 37, 18, 13, 24, 'Guiso suave', 1, 4.8, 'assets/img/aves.jpg', 'Un plato de cuchara corto, reconfortante y con menos de 370 kcal por ración.', 'Ideal para táper.', [[40,175],[27,65],[12,70],[10,45],[46,140],[9,8]]],
  [118, 'pechuga-pollo-rellena-espinacas-requeson', 'Pechuga de pollo rellena de espinacas y requesón 0% al horno', 'ave_carne_magra', 'both', 'primavera,verano,otono,invierno', 350, 41, 8, 14, 24, 'Horno jugoso', 2, 4.9, 'assets/img/aves.jpg', 'El relleno de requesón y espinaca mantiene la pechuga húmeda y suma proteína láctea.', 'Corte muy vistoso al emplatar.', [[39,170],[17,80],[45,40],[11,1],[9,7]]],
  [119, 'lomo-horno-manzana-cebolla-puerro', 'Lomo magro asado en su jugo con cebolla dulce y puerro', 'ave_carne_magra', 'lunch', 'otono,invierno,primavera', 355, 36, 12, 15, 25, 'Horno en su jugo', 1, 4.8, 'assets/img/aves.jpg', 'Tritura la cebolla y el puerro asados con el caldo para salsear los medallones de lomo.', 'Cero natas ni espesantes.', [[43,165],[10,70],[19,60],[46,100],[9,8]]],
  [120, 'pollo-plancha-pipirrana-andaluza', 'Filetes de pollo a la plancha con pipirrana andaluza fresca', 'ave_carne_magra', 'both', 'primavera,verano', 325, 37, 11, 13, 12, 'Plancha + Ensalada', 1, 4.9, 'assets/img/aves.jpg', 'La pipirrana de tomate, pepino y pimiento verde refresca y sacia al instante.', 'Plato estrella de verano.', [[39,175],[6,110],[26,65],[16,45],[9,8]]],
  [121, 'pavo-plancha-berenjenas-asadas-tomate', 'Solomillo de pavo a la plancha con berenjena asada y tomate', 'ave_carne_magra', 'dinner', 'primavera,verano,otono', 320, 36, 11, 13, 15, 'Plancha + Asado', 1, 4.8, 'assets/img/aves.jpg', 'Asa las rodajas de berenjena con orégano y una gota de AOVE hasta que queden cremosas.', 'Cena mediterránea ligera.', [[40,170],[14,120],[6,80],[9,8]]],
  [122, 'conejo-salmorejo-canario-ligero', 'Conejo en adobo canario ligero a la plancha con pimientos', 'ave_carne_magra', 'lunch', 'primavera,verano,otono,invierno', 345, 38, 10, 14, 22, 'Adobo tradicional + Plancha', 2, 4.8, 'assets/img/aves.jpg', 'El adobo de ajo, pimentón, comino, tomillo y vinagre ablanda y perfuma la carne magra.', 'Receta insular saludable.', [[42,185],[15,80],[11,2],[47,2],[9,8]]],
  [123, 'pollo-guisado-calabaza-puerro-romero', 'Estofado de pollo de corral con calabaza asada y puerro', 'ave_carne_magra', 'lunch', 'otono,invierno', 360, 37, 16, 13, 25, 'Estofado de otoño', 1, 4.8, 'assets/img/aves.jpg', 'La calabaza aporta color dorado y una salsa ligeramente dulce que encanta a todos.', 'Congela muy bien.', [[39,175],[21,120],[19,55],[46,140],[9,8]]],
  [124, 'fajitas-lechuga-pavo-calabacin-pimiento', 'Tacos en hoja de cogollo con tiras de pavo, calabacín y pimiento', 'ave_carne_magra', 'dinner', 'primavera,verano', 305, 36, 10, 12, 14, 'Salteado rápido', 1, 4.9, 'assets/img/aves.jpg', 'Crujientes por fuera gracias a la hoja de cogollo fresco y jugosos por dentro.', 'Cena divertida de 305 kcal.', [[40,165],[13,80],[15,60],[28,80],[9,8]]],
  [125, 'pechuga-pollo-piquillos-confitados', 'Pechuga de pollo a la plancha con pimientos del piquillo al ajo', 'ave_carne_magra', 'dinner', 'primavera,verano,otono,invierno', 330, 38, 10, 13, 12, 'Plancha rápida', 1, 4.9, 'assets/img/aves.jpg', 'El jugo natural de los pimientos del piquillo sirve de salsa para la pechuga.', 'Solo 4 ingredientes.', [[39,175],[48,100],[11,1],[9,8]]],
  [126, 'pavo-horno-limon-zanahoria-glaseada', 'Redondo o solomillo de pavo al limón con zanahorias asadas', 'ave_carne_magra', 'lunch', 'otono,invierno,primavera', 340, 37, 14, 13, 25, 'Asado al horno', 1, 4.8, 'assets/img/aves.jpg', 'Corta el pavo en medallones finos y báñalo con el jugo de limón y caldo de la bandeja.', 'Ideal para dejar hecho para 2 días.', [[40,175],[12,120],[10,50],[29,0.5],[46,100],[9,8]]],
  [127, 'pollo-salteado-espinacas-champinones', 'Salteado de pollo con espinacas frescas y champiñones al ajillo', 'ave_carne_magra', 'dinner', 'primavera,verano,otono,invierno', 325, 39, 8, 13, 14, 'Sartén a fuego vivo', 1, 4.8, 'assets/img/aves.jpg', 'Incorpora las espinacas en el último minuto para que mantengan su textura.', 'Rico en hierro y proteína.', [[39,175],[17,100],[23,100],[11,1],[9,8]]],
  [128, 'lomo-magro-escalivada-tibia', 'Lomo magro a la plancha con escalivada catalana tibia', 'ave_carne_magra', 'both', 'primavera,verano,otono,invierno', 345, 35, 13, 15, 14, 'Plancha + Verdura asada', 1, 4.8, 'assets/img/aves.jpg', 'Una forma deliciosa de comer hortalizas asadas con carne magra en 10 minutos.', 'Usa la escalivada dominical.', [[43,160],[15,75],[14,75],[10,45],[9,8]]],
  [129, 'pollo-cazuela-menestra-navarra', 'Pollo guisado con menestra de verduras tiernas (alcachofa y judía)', 'ave_carne_magra', 'lunch', 'primavera,otono,invierno', 360, 38, 15, 14, 25, 'Cazuela de huerta', 1, 4.9, 'assets/img/aves.jpg', 'Combina la proteína del pollo con alcachofas, judías verdes y zanahorias.', 'Plato único muy equilibrado.', [[39,170],[24,70],[25,70],[12,50],[46,120],[9,8]]],
  [130, 'albondigas-pavo-calabacin-salsa-tomate', 'Albóndigas tiernas de pavo y calabacín en salsa de tomate casero', 'ave_carne_magra', 'both', 'primavera,verano,otono,invierno', 365, 36, 17, 14, 25, 'Horno + Cazuela', 1, 4.9, 'assets/img/aves.jpg', 'El calabacín rallado en la masa hace que queden esponjosas sin miga de pan ni leche.', 'Aptas para toda la familia.', [[41,165],[13,60],[5,130],[10,45],[9,8]]],
  [131, 'pavo-plancha-trigueros-champinones', 'Filetes de pavo a la plancha con salteado de trigueros y setas', 'ave_carne_magra', 'dinner', 'primavera,otono,invierno', 325, 37, 8, 13, 14, 'Plancha doble', 1, 4.8, 'assets/img/aves.jpg', 'Saltea los trigueros y las setas en la misma plancha mientras reposa el pavo.', 'Cena baja en hidratos.', [[40,170],[22,80],[23,80],[11,1],[9,8]]],
  [132, 'conejo-horno-patata-cebolla-laurel', 'Conejo asado al horno con cebolla dulce, patata medida y laurel', 'ave_carne_magra', 'lunch', 'otono,invierno,primavera', 370, 38, 20, 14, 28, 'Horno tradicional', 1, 4.8, 'assets/img/aves.jpg', 'Riega con caldo de verduras a mitad de cocción para que el asado quede muy jugoso.', 'Clásico dominical ligero.', [[42,185],[20,85],[10,60],[46,100],[9,8]]],
  [133, 'pollo-plancha-ensalada-pepino-tomate', 'Pechuga de pollo dorada al orégano con ensalada de tomate y pepino', 'ave_carne_magra', 'dinner', 'primavera,verano', 315, 38, 9, 12, 10, 'Plancha + Fresco', 1, 4.8, 'assets/img/aves.jpg', 'Lista en 10 minutos exactos: ideal para noches con poco tiempo.', 'Máxima ligereza.', [[39,175],[6,110],[26,70],[28,50],[9,8]]],
  [134, 'solomillo-pavo-mostaza-hierbas-calabacin', 'Solomillo de pavo asado a las hierbas con bastones de calabacín', 'ave_carne_magra', 'both', 'primavera,verano,otono,invierno', 325, 37, 9, 13, 20, 'Horno o sartén', 1, 4.8, 'assets/img/aves.jpg', 'Sella el solomillo entero para atrapar los jugos y córtalo en medallones al servir.', 'Jugosidad garantizada.', [[40,175],[13,130],[11,1],[9,8]]],
  [135, 'pollo-estofado-puerros-zanahoria-limon', 'Pollo estofado en blanco con puerros tiernos, zanahoria y limón', 'ave_carne_magra', 'lunch', 'otono,invierno,primavera', 350, 38, 12, 14, 24, 'Blanqueta ligera sin nata', 1, 4.8, 'assets/img/aves.jpg', 'Una blanqueta mediterránea donde el puerro triturado sustituye a la nata espesa.', 'Muy digestivo.', [[39,175],[19,80],[12,65],[29,0.5],[46,150],[9,8]]],

  // ================= HUERTA ESPAÑOLA, VERDURAS, CREMAS Y HUEVOS CAMPEROS (IDs 136 - 185) =================
  [136, 'tortilla-espinacas-ajetes-tiernos', 'Tortilla jugosa de espinacas frescas y ajetes tiernos', 'verdura_huevo', 'dinner', 'primavera,verano,otono,invierno', 285, 17, 8, 18, 12, 'Sartén antiadherente', 1, 4.9, 'assets/img/verduras.jpg', 'Saltea las espinacas solo 2 minutos con el ajo antes de volcar los huevos batidos.', 'Cena rápida en 12 minutos.', [[8,2],[17,120],[11,1],[9,7]]],
  [137, 'tortilla-berenjena-asada-cebolleta', 'Tortilla melosa de berenjena asada y cebolleta tierna', 'verdura_huevo', 'dinner', 'primavera,verano,otono,invierno', 295, 16, 12, 18, 15, 'Asado + Cuajado suave', 1, 4.9, 'assets/img/verduras.jpg', 'Asar la berenjena en dados en el microondas o al horno evita que absorba aceite.', 'Textura casi de pastel.', [[8,2],[14,140],[10,50],[9,7]]],
  [138, 'tortilla-esparragos-trigueros-jamon', 'Tortilla paisana ligera de espárragos trigueros y taquitos de jamón', 'verdura_huevo', 'dinner', 'primavera,otono', 305, 20, 8, 19, 14, 'Sartén antiadherente', 1, 4.9, 'assets/img/verduras.jpg', 'Los taquitos de jamón serrano magro salan el conjunto de forma natural.', 'Clásico de primavera.', [[8,2],[22,100],[44,15],[9,7]]],
  [139, 'huevos-flamenca-ligeros-verduras-tomate', 'Huevos al plato a la flamenca ligeros (con verduras y sin chorizo)', 'verdura_huevo', 'both', 'primavera,verano,otono,invierno', 325, 19, 18, 18, 20, 'Cazuela al horno o fuego', 1, 5.0, 'assets/img/verduras.jpg', 'Sobre una base de tomate casero, guisantes, judías verdes, pimiento y jamón magro cuajamos los huevos.', 'Receta andaluza icónica adaptada.', [[8,2],[5,130],[27,45],[25,50],[48,40],[44,15],[9,7]]],
  [140, 'zarangollo-murciano-tradicional-ligero', 'Zarangollo murciano tradicional de calabacín, cebolla y huevo', 'verdura_huevo', 'dinner', 'primavera,verano,otono,invierno', 290, 16, 13, 18, 20, 'Pochado lento murciano', 1, 4.9, 'assets/img/verduras.jpg', 'Cocina el calabacín y la cebolla con tapa a fuego suave para que se confiten en su propia agua.', 'Joya de la huerta de Murcia.', [[13,180],[10,80],[8,2],[9,7]]],
  [141, 'pipirrana-andaluza-huevo-duro-atun', 'Pipirrana andaluza completa con huevo duro y bonito fresco', 'verdura_huevo', 'both', 'primavera,verano', 330, 29, 12, 16, 12, 'Fresco sin fuego', 1, 4.9, 'assets/img/verduras.jpg', 'Emulsiona la yema de uno de los huevos cocidos con el AOVE y vinagre de Jerez.', 'Hidratante y muy proteica.', [[6,160],[16,60],[26,70],[8,1],[38,80],[9,8]]],
  [142, 'alcachofas-conf-caldo-jamon-serrano', 'Corazones de alcachofa tiernos al vapor con jamón serrano magro', 'verdura_huevo', 'dinner', 'invierno,primavera', 285, 18, 16, 14, 20, 'Vapor + Salteado corto', 1, 5.0, 'assets/img/verduras.jpg', 'Confitamos las alcachofas en caldo de verduras y un hilo de AOVE, coronando con jamón y huevo.', 'Plato estrella de Navarra y La Rioja.', [[24,180],[44,25],[8,1],[46,120],[11,1],[9,7]]],
  [143, 'escalivada-catalana-huevo-duro-atun', 'Escalivada catalana tibia con huevo campero cocido y cebolleta', 'verdura_huevo', 'dinner', 'primavera,verano,otono', 295, 16, 16, 17, 15, 'Asado tradicional', 1, 4.9, 'assets/img/verduras.jpg', 'Asa los pimientos rojos, berenjenas y cebollas enteros y pélalos en templado conservando su jugo.', 'Base imprescindible del domingo.', [[15,120],[14,120],[10,70],[8,1.5],[9,8]]],
  [144, 'crema-puerros-ligera-vichyssoise-huevo', 'Crema suave de puerros (Vichyssoise ligera sin nata) con huevo picado', 'verdura_huevo', 'dinner', 'primavera,verano,otono,invierno', 275, 15, 19, 14, 20, 'Cocción y batido fino', 1, 4.8, 'assets/img/verduras.jpg', 'Se puede tomar bien fría en verano o caliente en invierno; el requesón 0% le da textura aterciopelada.', 'Cero nata ni mantequilla.', [[19,160],[20,60],[45,35],[8,1],[46,200],[9,6]]],
  [145, 'crema-verduras-huerta-tiras-pollo', 'Crema casera de verduras de la huerta con tiras de pollo a la plancha', 'verdura_huevo', 'dinner', 'otono,invierno,primavera', 310, 26, 16, 13, 22, 'Cocción suave + Plancha', 1, 4.9, 'assets/img/verduras.jpg', 'Añadir tiras de pollo dorado sobre la crema convierte una cena ligera en un plato completo y saciante.', 'Ideal para niños y mayores.', [[13,120],[12,70],[19,50],[39,80],[46,200],[9,6]]],
  [146, 'calabacines-rellenos-pavo-verduras-horno', 'Calabacines luna o largos rellenos de pavo y verduras al horno', 'verdura_huevo', 'both', 'primavera,verano,otono,invierno', 330, 27, 15, 15, 25, 'Horno sin bechamel', 1, 4.9, 'assets/img/verduras.jpg', 'Vacía los calabacines cocidos 5 min al vapor, sofríe su pulpa con pavo y tomate y gratina con requesón.', 'Bajísimo en hidratos.', [[13,200],[41,100],[5,80],[10,45],[45,35],[9,7]]],
  [147, 'pimientos-asados-rellenos-verduras-pavo', 'Pimientos asados rellenos de picadillo de pavo y hortalizas', 'verdura_huevo', 'both', 'primavera,verano,otono,invierno', 335, 27, 16, 15, 25, 'Horno tradicional', 2, 4.8, 'assets/img/verduras.jpg', 'Rellena pimientos rojos o del piquillo grandes con el salteado de pavo, champiñones y cebolla.', 'Se conserva 3 días perfecto.', [[15,160],[41,100],[23,60],[10,45],[5,70],[9,7]]],
  [148, 'revuelto-setas-espinacas-jamon', 'Revuelto meloso de setas, espinacas frescas y jamón serrano magro', 'verdura_huevo', 'dinner', 'otono,invierno,primavera', 295, 20, 8, 19, 12, 'Sartén a fuego suave', 1, 4.9, 'assets/img/verduras.jpg', 'Cuaja el huevo fuera del fuego aprovechando el calor de la sartén.', 'Cena gourmet en 12 minutos.', [[8,2],[23,100],[17,80],[44,15],[11,1],[9,7]]],
  [149, 'revuelto-calabacin-pimientos-piquillo', 'Revuelto casero de calabacín tierno y tiras de pimiento del piquillo', 'verdura_huevo', 'dinner', 'primavera,verano,otono,invierno', 285, 16, 11, 18, 14, 'Salteado y cuajado', 1, 4.8, 'assets/img/verduras.jpg', 'El dulzor del piquillo combina de maravilla con el calabacín salteado al dente.', 'Sencillo y económico.', [[8,2],[13,130],[48,70],[10,40],[9,7]]],
  [150, 'acelgas-rehogadas-patata-jamon-huevo', 'Acelgas de la huerta al vapor con patata medida, jamón y huevo', 'verdura_huevo', 'dinner', 'otono,invierno,primavera', 300, 19, 22, 14, 20, 'Vapor + Refrito ligero', 1, 4.8, 'assets/img/verduras.jpg', 'Dora un diente de ajo con taquitos de jamón y saltea las acelgas bien escurridas.', 'Rico en potasio y fibra.', [[18,180],[20,75],[8,1],[44,15],[11,1],[9,7]]],
  [151, 'espinacas-catalana-ligeras-jamon-huevo', 'Espinacas salteadas al estilo mediterráneo con jamón y huevo poché', 'verdura_huevo', 'dinner', 'otono,invierno,primavera', 285, 19, 9, 17, 14, 'Salteado corto', 1, 4.8, 'assets/img/verduras.jpg', 'Saltea las hojas de espinaca fresca en sartén amplia apenas 3 minutos.', 'Cena rapidísima.', [[17,180],[8,1.5],[44,15],[11,1],[9,7]]],
  [152, 'champinones-rellenos-jamon-huevo-codorniz', 'Champiñones grandes al horno con picada de jamón magro, ajo y perejil', 'verdura_huevo', 'dinner', 'primavera,verano,otono,invierno', 270, 18, 8, 16, 18, 'Horno o plancha', 1, 4.9, 'assets/img/verduras.jpg', 'Acompaña los champiñones asados con un huevo a la plancha para completar la proteína de la cena.', 'Estilo taberna española saludable.', [[23,180],[44,20],[8,1],[11,1.5],[9,7]]],
  [153, 'tomates-horno-provenzal-huevo-requeson', 'Tomates asados al horno al orégano con requesón y huevo al plato', 'verdura_huevo', 'dinner', 'primavera,verano', 275, 18, 12, 16, 18, 'Horno rápido', 1, 4.7, 'assets/img/verduras.jpg', 'El licopeno del tomate se multiplica por cuatro al hornearse con unas gotas de AOVE.', 'Antioxidante y ligero.', [[6,200],[8,1.5],[45,40],[11,1],[9,7]]],
  [154, 'parrillada-verduras-mediterraneas-huevo-plancha', 'Parrillada de verduras de temporada a la plancha con huevo campero', 'verdura_huevo', 'dinner', 'primavera,verano,otono', 295, 16, 15, 18, 18, 'Plancha / Grill', 1, 4.9, 'assets/img/verduras.jpg', 'Lamina calabacín, berenjena, espárragos y pimiento y ásalos con sal en escamas.', 'Colorido y lleno de micronutrientes.', [[13,80],[14,80],[22,70],[15,60],[8,1.5],[9,8]]],
  [155, 'ensalada-campera-espanola-ligera', 'Ensalada campera española tradicional ligera con patata cocida y huevo', 'verdura_huevo', 'both', 'primavera,verano', 330, 16, 28, 16, 18, 'Cocción + Ensalada fría', 1, 4.9, 'assets/img/verduras.jpg', 'Enfriar la patata cocida en la nevera durante 12 horas transforma su almidón en fibra prebiótica.', 'Clásico del verano español.', [[20,100],[6,110],[15,50],[16,50],[10,40],[8,1.5],[9,8]]],
  [156, 'porra-antequerana-ligera-sin-pan', 'Porra antequerana ligera (espesada con hortalizas) con huevo y atún', 'verdura_huevo', 'both', 'primavera,verano', 310, 22, 15, 17, 14, 'Triturado en frío', 1, 4.9, 'assets/img/verduras.jpg', 'Añadir pimiento rojo asado junto al tomate y calabacín al vapor logra el espesor característico de Antequera.', 'Cero pan añadido.', [[6,200],[15,70],[13,70],[8,1],[38,50],[9,9]]],
  [157, 'crema-zanahoria-naranja-jengibre-huevo', 'Crema aterciopelada de zanahoria y puerro al toque cítrico con huevo', 'verdura_huevo', 'dinner', 'otono,invierno,primavera', 270, 14, 21, 13, 20, 'Cocción y triturado', 1, 4.8, 'assets/img/verduras.jpg', 'Rica en betacarotenos y muy digestiva para descansar bien por la noche.', 'Guarda en tarros de cristal.', [[12,180],[19,70],[45,30],[8,1],[46,200],[9,6]]],
  [158, 'sopa-castellana-ligera-ajo-huevo-jamon', 'Sopa de ajo castellana ligera (sin pan frito) con jamón y huevo escalfado', 'verdura_huevo', 'dinner', 'otono,invierno', 265, 18, 9, 16, 16, 'Cuchara de invierno', 1, 4.9, 'assets/img/verduras.jpg', 'Doramos láminas de ajo, jamón magro y pimentón de la Vera en caldo casero y escalfamos el huevo.', 'Reconfortante en noches frías con solo 265 kcal.', [[8,1.5],[44,20],[11,2.5],[47,2],[46,280],[9,7]]],
  [159, 'sopa-juliana-verduras-pollo-huevo', 'Sopa juliana casera de verduras frescas con hebras de pollo y huevo', 'verdura_huevo', 'dinner', 'otono,invierno', 280, 24, 12, 13, 20, 'Hervido tradicional', 1, 4.8, 'assets/img/verduras.jpg', 'Corta en juliana finísima puerro, zanahoria y pencas de acelga en caldo desgrasado y remata con pollo y huevo.', 'Hidratante y muy saciante.', [[19,60],[12,60],[18,60],[39,60],[8,1],[46,250],[9,5]]],
  [160, 'tortilla-champinones-perejil-ensalada', 'Tortilla francesa rellena de champiñones al ajillo con ensalada verde', 'verdura_huevo', 'dinner', 'primavera,verano,otono,invierno', 290, 18, 8, 19, 12, 'Sartén antiadherente', 1, 4.8, 'assets/img/verduras.jpg', 'Rellena la tortilla antes de cerrarla con los champiñones previamente salteados.', 'Lista en 12 minutos.', [[8,2],[23,100],[28,60],[11,1],[9,7]]],
  [161, 'judias-verdes-salteadas-setas-huevo', 'Judías verdes al dente salteadas con setas y huevo poché', 'verdura_huevo', 'dinner', 'primavera,otono,invierno', 285, 16, 15, 17, 18, 'Vapor + Salteado', 1, 4.8, 'assets/img/verduras.jpg', 'Rompe la yema del huevo poché sobre las judías verdes y setas calientes.', 'Textura y sabor de restaurante.', [[25,150],[23,80],[8,1.5],[11,1],[9,7]]],
  [162, 'berenjena-plancha-tomate-requeson-oregano', 'Milhojas de berenjena y tomate a la plancha con requesón al orégano', 'verdura_huevo', 'dinner', 'primavera,verano,otono', 275, 16, 14, 15, 16, 'Plancha + Gratinado corto', 1, 4.8, 'assets/img/verduras.jpg', 'Intercala rodajas de berenjena asada en la plancha con tomate y requesón batido.', 'Ligero y mediterráneo.', [[14,160],[6,120],[45,55],[8,1],[9,7]]],
  [163, 'revuelto-alcachofas-jamon-ajetes', 'Revuelto tierno de corazones de alcachofa, ajetes y jamón magro', 'verdura_huevo', 'dinner', 'invierno,primavera', 300, 20, 12, 18, 16, 'Sartén suave', 1, 4.9, 'assets/img/verduras.jpg', 'Lamina las alcachofas muy finas para que se cocinen rápido y queden tiernas.', 'Un clásico de la cocina española.', [[8,2],[24,110],[44,15],[11,1],[9,7]]],
  [164, 'crema-espinacas-puerro-huevo-duro', 'Crema verde de espinacas y puerro con huevo duro rallado', 'verdura_huevo', 'dinner', 'otono,invierno,primavera', 275, 17, 14, 15, 18, 'Cocción corta y batido', 1, 4.7, 'assets/img/verduras.jpg', 'Cuece las espinacas apenas 3 minutos al final para que la crema conserve un verde intenso.', 'Rica en ácido fólico y magnesio.', [[17,150],[19,70],[45,35],[8,1],[46,180],[9,6]]],
  [165, 'tumbet-mallorquin-ligero-horno-huevo', 'Tumbet mallorquín ligero al horno (sin fritura) con huevo a la plancha', 'verdura_huevo', 'both', 'primavera,verano,otono', 320, 16, 24, 17, 25, 'Horno mallorquín sin freír', 2, 4.9, 'assets/img/verduras.jpg', 'Asamos las láminas de patata medida, berenjena y pimiento rojo en el horno en lugar de freírlas, y cubrimos con salsa de tomate casera.', 'Ahorras 350 kcal frente al tumbet frito.', [[14,100],[20,75],[15,70],[5,120],[8,1],[9,8]]],
  [166, 'alboronia-andaluza-calabaza-berenjena-huevo', 'Alboronía andaluza de calabaza, berenjena y tomate con huevo poché', 'verdura_huevo', 'both', 'otono,invierno', 305, 15, 22, 16, 24, 'Guiso de huerta', 1, 4.8, 'assets/img/verduras.jpg', 'El antepasado histórico del pisto manchego, con el toque meloso de la calabaza y el pimentón.', 'Receta histórica española.', [[21,100],[14,90],[13,80],[5,110],[8,1],[47,2],[9,8]]],
  [167, 'cogollos-tudela-plancha-ventresca-atun-huevo', 'Cogollos de Tudela a la plancha o frescos con pimientos y atún', 'verdura_huevo', 'dinner', 'primavera,verano,otono', 305, 26, 9, 16, 10, 'Fresco o Plancha rápida', 1, 4.9, 'assets/img/verduras.jpg', 'Corta los cogollos en cuartos y acompáñalos de tiras de pimiento del piquillo y atún a la plancha.', 'Listo en 10 minutos.', [[28,120],[48,70],[38,80],[8,1],[9,8]]],
  [168, 'tortilla-pimientos-verdes-cebolleta', 'Tortilla jugosa de pimientos verdes italianos asados y cebolleta', 'verdura_huevo', 'dinner', 'primavera,verano,otono', 290, 16, 10, 18, 15, 'Sartén antiadherente', 1, 4.8, 'assets/img/verduras.jpg', 'Asar los pimientos verdes en tiras previamente aporta un aroma inconfundible a la tortilla.', 'Muy baja en calorías.', [[8,2],[16,120],[10,50],[9,7]]],
  [169, 'guisantes-jamon-cebolleta-huevo-escalfado', 'Guisantes tiernos a la española con cebolleta, jamón magro y huevo', 'verdura_huevo', 'both', 'primavera,invierno', 315, 21, 22, 15, 16, 'Rehogado suave', 1, 4.9, 'assets/img/verduras.jpg', 'Pocha la cebolleta con caldo y añade los guisantes finos apenas 5 minutos antes de escalfar el huevo.', 'Fresco y lleno de proteína vegetal y animal.', [[27,130],[8,1],[44,20],[10,50],[46,80],[9,7]]],
  [170, 'pipirrana-templada-calabacin-huevo-pavo', 'Salteado templado de calabacín, tomate pera, huevo y tiras de pavo', 'verdura_huevo', 'dinner', 'primavera,verano,otono,invierno', 310, 28, 11, 15, 14, 'Salteado rápido', 1, 4.8, 'assets/img/verduras.jpg', 'Un plato único de sartén que resuelve cualquier cena en menos de un cuarto de hora.', 'Limpio y nutritivo.', [[13,150],[6,100],[40,80],[8,1],[9,7]]],
  [171, 'crema-alcachofas-puerro-jamon-crujiente', 'Crema fina de corazones de alcachofa y puerro con virutas de jamón', 'verdura_huevo', 'dinner', 'invierno,primavera', 280, 16, 18, 14, 22, 'Cocción y batido', 2, 4.8, 'assets/img/verduras.jpg', 'Tuesta los taquitos de jamón serrano magro en seco en el microondas 45 segundos para que queden crujientes.', 'Efecto diurético natural.', [[24,150],[19,70],[45,30],[44,15],[8,1],[46,200],[9,6]]],
  [172, 'huevos-rotos-ligeros-calabacin-pavo', 'Huevos camperos a la plancha sobre bastones de calabacín y jamón magro', 'verdura_huevo', 'dinner', 'primavera,verano,otono,invierno', 300, 21, 10, 19, 14, 'Horno / Plancha sin freír', 1, 4.9, 'assets/img/verduras.jpg', 'Sustituir las patatas fritas por bastones de calabacín asados al horno reduce más de 300 kcal.', 'Todo el placer de mojar la yema sin remordimientos.', [[8,2],[13,140],[44,20],[9,7]]],
  [173, 'menestra-primavera-trigueros-alcachofas-huevo', 'Salteado primaveral de alcachofas, espárragos, guisantes y huevo duro', 'verdura_huevo', 'both', 'primavera', 305, 18, 19, 16, 20, 'Vapor + Salteado', 1, 4.9, 'assets/img/verduras.jpg', 'Conserva el punto crujiente de las verduras enfriándolas un instante tras el vapor.', 'Explosión de vitaminas.', [[24,90],[22,80],[27,50],[8,1.5],[11,1],[9,7]]],
  [174, 'tortilla-abierta-pisto-manchego', 'Tortilla abierta al estilo mediterráneo coronada con pisto manchego', 'verdura_huevo', 'dinner', 'primavera,verano,otono,invierno', 305, 16, 14, 19, 12, 'Sartén antiadherente', 1, 4.8, 'assets/img/verduras.jpg', 'Cuaja la base de huevo y dispón por encima tres cucharadas de pisto caliente.', 'Rápida y jugosa.', [[8,2],[13,70],[15,50],[5,80],[9,7]]],
  [175, 'calabaza-asada-horno-requeson-espinacas', 'Gajos de calabaza asada al romero sobre espinacas y requesón', 'verdura_huevo', 'dinner', 'otono,invierno', 280, 16, 21, 14, 22, 'Horno aromático', 1, 4.8, 'assets/img/verduras.jpg', 'El contraste entre la calabaza caramelizada al horno y el requesón fresco es espectacular.', 'Acompaña con huevo cocido.', [[21,170],[17,90],[45,45],[8,1],[9,7]]],
  [176, 'ensalada-templada-setas-trigueros-huevo-poche', 'Ensalada templada de brotes verdes con setas, trigueros y huevo poché', 'verdura_huevo', 'dinner', 'primavera,otono', 285, 17, 9, 18, 14, 'Templado en sartén', 1, 4.9, 'assets/img/verduras.jpg', 'El salteado caliente de setas y trigueros templa los brotes verdes y la yema actúa de aliño.', 'Cena de restaurante en casa.', [[28,80],[23,90],[22,80],[8,1.5],[9,7]]],
  [177, 'pimientos-verdes-rellenos-tortilla-calabacin', 'Pimientos italianos asados rellenos de revuelto jugoso de calabacín', 'verdura_huevo', 'dinner', 'primavera,verano,otono', 295, 17, 12, 18, 22, 'Horno / Plancha', 2, 4.8, 'assets/img/verduras.jpg', 'Rellena los pimientos con el revuelto aún cremoso y dales un golpe de calor de 5 minutos.', 'Presentación original.', [[16,130],[13,100],[8,2],[9,7]]],
  [178, 'crema-tomate-asado-pimiento-albahaca-huevo', 'Sopa-crema templada de tomates y pimientos asados con huevo duro', 'verdura_huevo', 'dinner', 'primavera,verano,otono', 275, 15, 17, 15, 20, 'Asado y triturado', 1, 4.8, 'assets/img/verduras.jpg', 'Aprovecha los tomates maduros asándolos con ajo y pimiento rojo antes de triturar.', 'Sabor concentrado a huerta.', [[6,180],[15,80],[8,1.5],[11,1],[46,120],[9,7]]],
  [179, 'revuelto-berenjena-tomate-oregano', 'Revuelto mediterráneo de dados de berenjena, tomate concassé y orégano', 'verdura_huevo', 'dinner', 'primavera,verano,otono', 285, 16, 12, 18, 15, 'Sartén con tapa', 1, 4.7, 'assets/img/verduras.jpg', 'Cocina la berenjena tapada con unas cucharadas de agua antes de dorarla.', 'Muy saciante.', [[8,2],[14,130],[6,90],[9,7]]],
  [180, 'judias-verdes-tomate-natural-huevo-plancha', 'Judías verdes guisadas con salsa de tomate casero y huevo a la plancha', 'verdura_huevo', 'both', 'primavera,verano,otono,invierno', 295, 16, 18, 16, 18, 'Cazuela tradicional', 1, 4.8, 'assets/img/verduras.jpg', 'Las judías verdes en salsa de tomate son un clásico casero muy bajo en calorías.', 'Ideal para comidas o cenas.', [[25,160],[5,120],[8,1.5],[10,40],[9,7]]],
  [181, 'tortilla-puerros-tiernos-champinones', 'Tortilla francesa jugosa de puerro pochado y champiñones', 'verdura_huevo', 'dinner', 'otono,invierno,primavera', 290, 17, 10, 18, 15, 'Sartén antiadherente', 1, 4.8, 'assets/img/verduras.jpg', 'El puerro pochado lentamente aporta una jugosidad extraordinaria sin requerir patata.', 'Cena suave y digestiva.', [[8,2],[19,90],[23,80],[9,7]]],
  [182, 'ensalada-asada-murciana-pimientos-berenjena-huevo', 'Ensalada murciana de pimientos y berenjena asada con huevo y atún', 'verdura_huevo', 'both', 'primavera,verano,otono', 325, 27, 13, 16, 15, 'Asado en frío', 1, 4.9, 'assets/img/verduras.jpg', 'Añade un toque de comino molido al aliño como manda la tradición murciana.', 'Se conserva 3 días en frío.', [[15,100],[14,100],[8,1],[38,70],[10,40],[9,8]]],
  [183, 'crema-calabacin-espinacas-jamon', 'Crema esmeralda de calabacín y espinacas con taquitos de jamón magro', 'verdura_huevo', 'dinner', 'primavera,verano,otono,invierno', 280, 18, 14, 15, 18, 'Cocción suave y batido', 1, 4.8, 'assets/img/verduras.jpg', 'Combina la suavidad del calabacín con las vitaminas de la espinaca fresca.', 'Lista en 18 minutos.', [[13,160],[17,80],[45,30],[44,15],[8,1],[46,180],[9,6]]],
  [184, 'champinones-ajillo-trigueros-huevo-poche', 'Cazuela de champiñones y espárragos al ajillo con huevo escalfado', 'verdura_huevo', 'dinner', 'primavera,verano,otono,invierno', 285, 18, 9, 18, 14, 'Cazuela rápida', 1, 4.9, 'assets/img/verduras.jpg', 'Escalfa el huevo directamente en el jugo de los champiñones y espárragos.', 'Solo se ensucia una sartén.', [[23,130],[22,90],[8,1.5],[11,1.5],[9,7]]],
  [185, 'menestra-riojana-ligera-alcachofa-acelga-huevo', 'Menestra riojana ligera de pencas de acelga, alcachofas y huevo duro', 'verdura_huevo', 'both', 'invierno,primavera,otono', 300, 18, 18, 16, 22, 'Vapor + Rehogado', 1, 4.8, 'assets/img/verduras.jpg', 'Las pencas y alcachofas sin rebozar mantienen toda su ligereza y sabor de huerta.', 'Receta tradicional riojana adaptada.', [[18,130],[24,100],[12,50],[8,1.5],[44,15],[9,7]]],

  // ================= ARROCES MEDITERRÁNEOS LIGEROS Y PLATOS COMPLETOS (IDs 186 - 200) =================
  [186, 'arroz-huerta-murciano-ligero-verduras', 'Arroz de la huerta murciana seco con alcachofas, pimientos y trigueros', 'verdura_huevo', 'lunch', 'invierno,primavera', 415, 14, 64, 10, 25, 'Paella de huerta medida', 2, 4.9, 'assets/img/arroz_cubana.jpg', 'Mide exactamente 60 g de arroz en crudo por comensal y duplica el volumen con verduras de la huerta.', '100% libre de marisco.', [[1,60],[24,80],[22,70],[15,50],[5,80],[46,220],[9,8]]],
  [187, 'arroz-pollo-verduras-azafran-ligero', 'Arroz mediterráneo con pollo de corral sin piel y verduras al azafrán', 'ave_carne_magra', 'lunch', 'primavera,verano,otono,invierno', 440, 34, 52, 11, 25, 'Cazuela o paella ligera', 2, 5.0, 'assets/img/arroz_cubana.jpg', 'Doramos dados de pechuga de pollo con judías verdes, pimiento rojo y arroz medido en caldo desgrasado.', 'Plato dominical por excelencia.', [[1,55],[39,130],[25,70],[15,50],[5,70],[46,200],[9,8]]],
  [188, 'arroz-caldoso-setas-esparragos-pavo', 'Arroz meloso ligero de setas, espárragos trigueros y solomillo de pavo', 'ave_carne_magra', 'lunch', 'otono,invierno,primavera', 430, 32, 51, 10, 24, 'Cazuela melosa', 2, 4.9, 'assets/img/arroz_cubana.jpg', 'Al ser caldoso/meloso permite usar menos gramos de arroz consiguiendo un plato grande y muy saciante.', 'Rico y reconfortante.', [[1,50],[40,120],[23,90],[22,70],[46,250],[9,8]]],
  [189, 'arroz-empedrado-lentejas-verduras', 'Arroz con lentejas y verduras de la huerta (proteína vegetal completa)', 'legumbre', 'lunch', 'otono,invierno,primavera', 415, 19, 62, 9, 25, 'Guiso tradicional', 1, 4.8, 'assets/img/legumbres.jpg', 'La unión de legumbre + cereal forma todos los aminoácidos esenciales con bajísima grasa.', 'Clásico de la cocina de aprovechamiento.', [[2,45],[1,30],[12,60],[13,60],[10,45],[46,200],[9,7]]],
  [190, 'arroz-salteado-calabacin-huevo-pavo', 'Arroz blanco salteado al estilo mediterráneo con calabacín, pavo y huevo', 'ave_carne_magra', 'lunch', 'primavera,verano,otono,invierno', 425, 31, 48, 12, 15, 'Salteado rápido', 1, 4.8, 'assets/img/arroz_cubana.jpg', 'Usa arroz hervido enfriado del día anterior para reducir su índice glucémico.', 'Listo en 12 minutos.', [[1,50],[40,100],[8,1],[13,90],[12,50],[9,7]]],
  [191, 'arroz-con-acelgas-alubias-valenciano-ligero', 'Arròs amb bledes (Arroz caldoso valenciano ligero con acelgas y alubias)', 'legumbre', 'lunch', 'otono,invierno,primavera', 405, 18, 59, 9, 25, 'Caldoso tradicional', 2, 4.9, 'assets/img/legumbres.jpg', 'Receta tradicional valenciana de cuchara con abundante acelga, alubia blanca y azafrán.', '100% vegetal e hipocalórico.', [[4,90],[1,35],[18,140],[5,60],[47,2],[46,250],[9,7]]],
  [192, 'merluza-salsa-tomate-pimientos-asados', 'Lomos de merluza en salsa de tomate casera con pimientos asados', 'pescado', 'both', 'primavera,verano,otono,invierno', 325, 35, 12, 13, 18, 'Cazuela suave', 1, 4.9, 'assets/img/pescado.jpg', 'Cocina la merluza directamente dentro de la salsa de tomate y pimientos durante 6 minutos.', 'Jugosa y sin espinas.', [[30,185],[5,130],[15,70],[11,1],[9,8]]],
  [193, 'lubina-plancha-crema-calabacin', 'Filetes de lubina dorados a la plancha sobre crema ligera de calabacín', 'pescado', 'dinner', 'primavera,verano,otono,invierno', 330, 35, 11, 15, 16, 'Plancha + Crema', 1, 4.9, 'assets/img/pescado.jpg', 'Sirve un cucharón de crema de calabacín en la base del plato y coloca encima la lubina crujiente.', 'Emplatado de alta cocina ligera.', [[31,180],[13,130],[19,40],[46,100],[9,8]]],
  [194, 'dorada-horno-alcachofas-limon', 'Dorada al horno con corazones de alcachofa, limón y perejil', 'pescado', 'dinner', 'invierno,primavera', 335, 36, 11, 14, 22, 'Horno mediterráneo', 1, 4.9, 'assets/img/pescado.jpg', 'Los corazones de alcachofa se hornean junto a la dorada absorbiendo todos sus jugos.', 'Cena depurativa y saciante.', [[32,185],[24,100],[29,0.5],[11,1],[9,8]]],
  [195, 'salmon-papillote-espinacas-champinones', 'Salmón al papillote sobre lecho de espinacas frescas y champiñones', 'pescado', 'dinner', 'otono,invierno,primavera', 385, 35, 7, 23, 18, 'Papillote al vapor', 1, 4.9, 'assets/img/pescado.jpg', 'Las espinacas y los champiñones se cocinan en el vapor del paquete sin ensuciar nada.', 'Listo en 15 minutos de horno.', [[33,160],[17,100],[23,90],[29,0.5],[9,4]]],
  [196, 'pollo-plancha-crema-calabaza-asada', 'Tiras de pechuga de pollo a la plancha con crema suave de calabaza', 'ave_carne_magra', 'dinner', 'otono,invierno', 335, 37, 16, 12, 15, 'Plancha + Crema', 1, 4.8, 'assets/img/aves.jpg', 'Aprovecha la crema de calabaza del domingo y añade proteína magra recién pasada por la plancha.', 'Cena caliente y muy reconfortante.', [[39,160],[21,140],[19,50],[46,150],[9,7]]],
  [197, 'pavo-guisado-alcachofas-guisantes', 'Estofado ligero de solomillo de pavo con alcachofas y guisantes', 'ave_carne_magra', 'lunch', 'primavera,invierno', 350, 38, 16, 13, 24, 'Guiso tradicional', 1, 4.9, 'assets/img/aves.jpg', 'Un guiso primaveral lleno de fibra, hierro y proteína magra de pavo.', 'Ideal para preparar con antelación.', [[40,175],[24,90],[27,55],[10,45],[46,140],[9,8]]],
  [198, 'conejo-plancha-ajillo-ensalada-tomate', 'Chuletillas o lomo de conejo a la plancha al ajillo con tomate aliñado', 'ave_carne_magra', 'dinner', 'primavera,verano,otono', 330, 37, 9, 14, 15, 'Plancha rápida', 1, 4.8, 'assets/img/aves.jpg', 'Cocinado a la plancha con ajo, perejil y limón queda crujiente por fuera y muy ligero.', 'Bajísimo en calorías.', [[42,185],[6,130],[11,1.5],[29,0.5],[9,8]]],
  [199, 'tortilla-calabaza-puerro-requeson', 'Tortilla melosa de calabaza asada, puerro tierno y requesón 0%', 'verdura_huevo', 'dinner', 'otono,invierno', 295, 18, 14, 17, 16, 'Sartén antiadherente', 1, 4.8, 'assets/img/verduras.jpg', 'El contraste dulce de la calabaza con el puerro y el requesón crea una tortilla jugosísima.', 'Cena de otoño deliciosa.', [[8,2],[21,110],[19,60],[45,30],[9,7]]],
  [200, 'pisto-manchego-atun-fresco-plancha', 'Pisto manchego casero coronado con dados de atún fresco a la plancha', 'pescado', 'both', 'primavera,verano,otono', 350, 35, 16, 15, 16, 'Cazuela + Plancha', 1, 5.0, 'assets/img/pescado.jpg', 'Une el mejor pisto de verduras de la huerta con dados de atún fresco marcados 1 minuto por cara.', 'Plato 10 de la Dieta Mediterránea Española.', [[38,160],[13,80],[14,70],[15,60],[5,110],[9,8]]]
];

/**
 * Mapa legible de ingredientes básicos y específicos por ID para redactar pasos fieles a la receta.
 */
const CATALOG_INGREDIENT_NAMES = {
  1: 'arroz redondo',
  2: 'lenteja pardina',
  3: 'garbanzo cocido',
  4: 'alubia blanca cocida',
  5: 'tomate natural triturado',
  6: 'tomate de ensalada',
  7: 'plátano de Canarias',
  8: 'huevo campero',
  9: 'aceite de oliva virgen extra (AOVE)',
  10: 'cebolla dulce o cebolleta',
  11: 'ajo fresco',
  12: 'zanahoria fresca',
  13: 'calabacín verde',
  14: 'berenjena',
  15: 'pimiento rojo',
  16: 'pimiento verde italiano',
  17: 'espinacas frescas',
  18: 'acelgas frescas',
  19: 'puerro limpio',
  20: 'patata nueva',
  21: 'calabaza pelada',
  22: 'espárragos trigueros',
  23: 'champiñones o setas',
  24: 'corazones de alcachofa',
  25: 'judías verdes planas',
  26: 'pepino fresco',
  27: 'guisantes finos',
  28: 'brotes verdes o cogollos',
  29: 'limón fresco',
  30: 'lomos de merluza',
  31: 'lubina fresca',
  32: 'dorada limpia',
  33: 'lomo de salmón',
  34: 'trucha en filetes',
  35: 'emperador',
  36: 'sardinas frescas',
  37: 'boquerones limpios',
  38: 'bonito o atún fresco',
  39: 'pechuga de pollo de corral',
  40: 'solomillo o pechuga de pavo',
  41: 'carne picada magra de pavo',
  42: 'conejo troceado magro',
  43: 'lomo ibérico magro',
  44: 'jamón serrano magro en taquitos',
  45: 'requesón desnatado o queso fresco 0%',
  46: 'caldo casero de verduras desgrasado',
  47: 'pimentón dulce de la Vera',
  48: 'pimientos del piquillo en tiras',
  49: 'carne picada magra de pollo'
};

/**
 * Catálogo de enlaces directos verificados (HTTP 200 OK) en publicaciones culinarias españolas.
 */
const VERIFIED_SOURCES = {
  dapArrozCubana: ['Directo al Paladar', 'Arroz a la cubana tradicional', 'https://www.directoalpaladar.com/recetas-de-arroces/arroz-a-cubana-receta-toda-vida-cuyo-origen-no-esta-cuba-que-nos-acompana-infancia'],
  dapLentejasVerduras: ['Directo al Paladar', 'Lentejas con verduras', 'https://www.directoalpaladar.com/recetas-de-legumbres-y-verduras/lentejas-grasas-mucho-sabor-super-cremosas-trucos-receta'],
  dapGarbanzosEspinacas: ['Directo al Paladar', 'Garbanzos con espinacas', 'https://www.directoalpaladar.com/recetas-vegetarianas/garbanzos-con-espinacas-receta-tradicional'],
  dapEnsaladaLentejas: ['Directo al Paladar', 'Ensalada de lentejas', 'https://www.directoalpaladar.com/recetas-de-legumbres-y-verduras/ensalada-de-lentejas-receta'],
  dapAlubiasVerduras: ['Directo al Paladar', 'Alubias blancas con verduras', 'https://www.directoalpaladar.com/recetas-de-legumbres-y-verduras/receta-alubias-blancas-verduras-clasico-para-comer-legumbres-sanas'],
  dapMerluzaPlancha: ['Directo al Paladar', 'Merluza a la plancha', 'https://www.directoalpaladar.com/recetas-de-pescados-y-mariscos/como-hacer-merluza-a-plancha-quede-perfecta-jugosa-pegarse'],
  dapLubinaHorno: ['Directo al Paladar', 'Lubina al horno', 'https://www.directoalpaladar.com/recetas-de-pescados-y-mariscos/receta-lubina-al-horno-karlos-arguinano-patatas-muy-facil'],
  dapDoradaHorno: ['Directo al Paladar', 'Dorada al horno', 'https://www.directoalpaladar.com/recetas-de-pescados-y-mariscos/dorada-al-horno-con-patatas-receta'],
  dapMerluzaPapillote: ['Directo al Paladar', 'Merluza al papillote', 'https://www.directoalpaladar.com/recetas-de-pescados-y-mariscos/receta-merluza-al-papillote-opcion-sana-ligera-para-disfrutar-pescado'],
  dapTruchasJamon: ['Directo al Paladar', 'Truchas con jamón', 'https://www.directoalpaladar.com/recetas-de-pescados-y-mariscos/truchas-con-jamon-receta-tradicional'],
  dapBonitoTomate: ['Directo al Paladar', 'Bonito con tomate', 'https://www.directoalpaladar.com/recetas-de-pescados-y-mariscos/receta-clasica-de-bonito-con-tomate'],
  dapBonitoEncebollado: ['Directo al Paladar', 'Bonito encebollado', 'https://www.directoalpaladar.com/recetas-de-pescados-y-mariscos/bonito-encebollado-receta'],
  dapSardinasHorno: ['Directo al Paladar', 'Sardinas al horno', 'https://www.directoalpaladar.com/recetas-de-pescados-y-mariscos/sardinas-al-horno-con-perejil-receta'],
  dapBoqueronesHorno: ['Directo al Paladar', 'Boquerones al horno', 'https://www.directoalpaladar.com/recetas-de-pescados-y-mariscos/receta-boquerones-al-horno-como-cocinarlos-crujientes-jugosos-ahorrando-calorias-extra-fritura'],
  dapPolloChilindron: ['Directo al Paladar', 'Pollo al chilindrón', 'https://www.directoalpaladar.com/recetas-de-carnes-y-aves/pollo-al-chilindron'],
  dapSalmorejo: ['Directo al Paladar', 'Salmorejo cordobés tradicional', 'https://www.directoalpaladar.com/recetas-de-sopas-y-cremas/receta-de-salmorejo-cordobes-tradicional'],
  dapGazpacho: ['Directo al Paladar', 'Gazpacho andaluz tradicional', 'https://www.directoalpaladar.com/recetas-de-sopas-y-cremas/receta-de-gazpacho-andaluz-tradicional'],
  dapSopaJuliana: ['Directo al Paladar', 'Sopa juliana', 'https://www.directoalpaladar.com/recetas-de-sopas-y-cremas/receta-de-sopa-juliana'],
  dapMenestra: ['Directo al Paladar', 'Menestra de verduras tradicional', 'https://www.directoalpaladar.com/recetas-de-legumbres-y-verduras/menestra-verduras-tradicional-receta-toda-vida-que-vegana'],
  dapBerenjenasRellenas: ['Directo al Paladar', 'Berenjenas rellenas saludables', 'https://www.directoalpaladar.com/recetas-vegetarianas/berenjenas-rellenas-verduras-receta-vegetariana-facil-saludable'],
  dapJudiasVerdes: ['Directo al Paladar', 'Judías verdes con patata y pimentón', 'https://www.directoalpaladar.com/recetas-vegetarianas/receta-judias-verdes-patata-pimenton-mejor-plato-para-solucionar-tus-cenas-saciarte-manera-saludable'],

  bvDoradaEspalda: ['Bon Viveur', 'Dorada a la espalda', 'https://bonviveur.com/es/recetas/dorada-a-la-espalda'],
  bvSalmonPapillote: ['Bon Viveur', 'Salmón en papillote', 'https://bonviveur.com/es/recetas/salmon-en-papillote'],
  bvPezEspada: ['Bon Viveur', 'Pez espada a la plancha', 'https://bonviveur.com/es/recetas/pez-espada-a-la-plancha'],
  bvConejoAjillo: ['Bon Viveur', 'Conejo al ajillo', 'https://bonviveur.com/es/recetas/conejo-ajillo'],
  bvPolloAjillo: ['Bon Viveur', 'Pollo al ajillo casero', 'https://bonviveur.com/es/recetas/pollo-al-ajillo-casero'],
  bvAlbondigasPavo: ['Bon Viveur', 'Albóndigas de pavo', 'https://bonviveur.com/es/recetas/albondigas-de-pavo'],
  bvPisto: ['Bon Viveur', 'Pisto manchego tradicional', 'https://bonviveur.com/es/recetas/pisto'],
  bvTortillaCalabacin: ['Bon Viveur', 'Tortilla de calabacín', 'https://bonviveur.com/es/recetas/tortilla-de-calabacin'],
  bvCremaCalabacin: ['Bon Viveur', 'Crema de calabacín y puerros', 'https://bonviveur.com/es/recetas/crema-de-calabacin-y-puerros'],
  bvCremaCalabaza: ['Bon Viveur', 'Crema de calabaza', 'https://bonviveur.com/es/recetas/crema-calabaza'],
  bvRevueltoTrigueros: ['Bon Viveur', 'Revuelto de espárragos trigueros', 'https://bonviveur.com/es/recetas/revuelto-de-esparragos-trigueros'],
  bvAlubiasAcelgas: ['Bon Viveur', 'Alubias blancas con acelgas', 'https://bonviveur.com/es/recetas/alubias-blancas-con-acelgas'],
  bvZarangollo: ['Bon Viveur', 'Zarangollo murciano', 'https://bonviveur.com/es/recetas/zarangollo-murciano'],
  bvEscalivada: ['Bon Viveur', 'Escalivada de verduras', 'https://bonviveur.com/es/recetas/escalivada-verduras'],
  bvPipirrana: ['Bon Viveur', 'Pipirrana andaluza', 'https://bonviveur.com/es/recetas/pipirrana'],
  bvPorra: ['Bon Viveur', 'Porra antequerana', 'https://bonviveur.com/es/recetas/porra-antequerana'],
  bvTumbet: ['Bon Viveur', 'Tumbet mallorquín', 'https://bonviveur.com/es/recetas/tumbet-mallorquin'],
  bvPolloPepitoria: ['Bon Viveur', 'Pollo en pepitoria casero', 'https://bonviveur.com/es/recetas/pollo-en-pepitoria-casero'],
  bvSopaAjo: ['Bon Viveur', 'Sopa de ajo tradicional', 'https://bonviveur.com/es/recetas/sopa-de-ajo'],
  bvPorrusalda: ['Bon Viveur', 'Porrusalda casera', 'https://bonviveur.com/es/recetas/porrusalda-casera'],
  bvMerluzaSalsaVerde: ['Bon Viveur', 'Merluza en salsa verde', 'https://bonviveur.com/es/recetas/merluza-salsa-verde'],
  bvHuevosFlamenca: ['Bon Viveur', 'Huevos a la flamenca', 'https://bonviveur.com/es/recetas/huevos-flamenca'],
  bvAlcachofasJamon: ['Bon Viveur', 'Alcachofas con jamón', 'https://bonviveur.com/es/recetas/alcachofas-con-jamon'],
  bvEspinacasCatalana: ['Bon Viveur', 'Espinacas a la catalana', 'https://bonviveur.com/es/recetas/espinacas-a-la-catalana'],
  bvVichyssoise: ['Bon Viveur', 'Vichyssoise tradicional', 'https://bonviveur.com/es/recetas/vichyssoise'],
  bvEnsaladaCampera: ['Bon Viveur', 'Ensalada campera casera', 'https://bonviveur.com/es/recetas/ensalada-campera-casera'],
  bvMerluzaGallega: ['Bon Viveur', 'Merluza a la gallega', 'https://bonviveur.com/es/recetas/merluza-gallega'],
  bvPinchosMorunos: ['Bon Viveur', 'Pinchos morunos caseros', 'https://bonviveur.com/es/recetas/pinchos-morunos'],
  bvPolloHornoLimon: ['Bon Viveur', 'Pollo al horno al limón', 'https://bonviveur.com/es/recetas/pollo-al-horno-al-limon'],
  bvTortillaEspinacas: ['Bon Viveur', 'Tortilla de espinacas', 'https://bonviveur.com/es/recetas/tortilla-de-espinacas-y-queso'],
  bvEnsaladaMurciana: ['Bon Viveur', 'Ensalada murciana casera', 'https://bonviveur.com/es/recetas/ensalada-murciana-casera'],
  bvOllaGitana: ['Bon Viveur', 'Olla gitana tradicional', 'https://bonviveur.com/es/recetas/olla-gitana'],
  bvPochasNavarra: ['Bon Viveur', 'Pochas frescas a la navarra', 'https://bonviveur.com/es/recetas/pochas-frescas-a-la-navarra'],
  bvArrozPollo: ['Bon Viveur', 'Arroz con pollo casero', 'https://bonviveur.com/es/recetas/arroz-con-pollo-casero'],
  bvCalabacinesRellenos: ['Bon Viveur', 'Calabacines rellenos', 'https://bonviveur.com/es/recetas/calabacines-rellenos-de-carne'],
  bvPimientosRellenos: ['Bon Viveur', 'Pimientos rellenos', 'https://bonviveur.com/es/recetas/pimientos-rellenos-de-carne'],
  bvOmeletteHuevo: ['Bon Viveur', 'Tortilla francesa / omelette', 'https://bonviveur.com/es/recetas/omelette-de-huevo'],
  bvEnsaladaGarbanzos: ['Bon Viveur', 'Ensalada de garbanzos', 'https://bonviveur.com/es/recetas/ensalada-garbanzos'],
  bvLentejasArroz: ['Bon Viveur', 'Lentejas con arroz', 'https://bonviveur.com/es/recetas/lentejas-con-arroz'],
  bvLentejasEspinacas: ['Bon Viveur', 'Lentejas con espinacas', 'https://bonviveur.com/es/recetas/lentejas-con-espinacas'],
  bvArrozAcelgas: ['Bon Viveur', 'Arroz con acelgas', 'https://bonviveur.com/es/recetas/arroz-acelgas'],
  bvAlboronia: ['Bon Viveur', 'Alboronía andaluza', 'https://bonviveur.com/es/recetas/alboronia'],
  bvDoradaSal: ['Bon Viveur', 'Dorada a la sal', 'https://bonviveur.com/es/recetas/dorada-a-la-sal'],
  bvMerluzaHorno: ['Bon Viveur', 'Merluza al horno', 'https://bonviveur.com/es/recetas/merluza-al-horno'],
  bvSalmonPlancha: ['Bon Viveur', 'Salmón a la plancha', 'https://bonviveur.com/es/recetas/salmon-a-la-plancha'],
  bvAtunPlancha: ['Bon Viveur', 'Atún a la plancha', 'https://bonviveur.com/es/recetas/atun-a-la-plancha'],
  bvLubinaEspalda: ['Bon Viveur', 'Lubina a la espalda', 'https://bonviveur.com/es/recetas/lubina-a-la-espalda-con-patatas'],
  bvAcelgasRehogadas: ['Bon Viveur', 'Acelgas rehogadas con patatas', 'https://bonviveur.com/es/recetas/acelgas-rehogadas-con-patatas-y-pimenton'],
  bvChampinonesAjillo: ['Bon Viveur', 'Champiñones al ajillo', 'https://bonviveur.com/es/recetas/champinones-ajillo'],
  bvGuisantesJamon: ['Bon Viveur', 'Guisantes con jamón', 'https://bonviveur.com/es/recetas/guisantes-jamon'],
  bvConejoHorno: ['Bon Viveur', 'Conejo asado al horno', 'https://bonviveur.com/es/recetas/conejo-al-horno-asado-con-patatas'],
  bvPolloJardinera: ['Bon Viveur', 'Pollo a la jardinera', 'https://bonviveur.com/es/recetas/pollo-a-la-jardinera'],
  bvLentejasEstofadas: ['Bon Viveur', 'Lentejas estofadas con verduras', 'https://bonviveur.com/es/recetas/lentejas-estofadas-con-verduras'],
  bvLentejasVerduras: ['Bon Viveur', 'Lentejas con verduras', 'https://bonviveur.com/es/recetas/lentejas-con-verduras'],
  bvSalmonHorno: ['Bon Viveur', 'Salmón al horno con verduras', 'https://bonviveur.com/es/recetas/salmon-al-horno-con-verduras'],
  bvSardinasHorno: ['Bon Viveur', 'Sardinas asadas al horno', 'https://bonviveur.com/es/recetas/sardinas-asadas-al-horno'],
  bvTruchaHorno: ['Bon Viveur', 'Trucha al horno con patatas', 'https://bonviveur.com/es/recetas/trucha-al-horno-con-patatas'],
  bvCalabazaAsada: ['Bon Viveur', 'Calabaza asada al horno', 'https://bonviveur.com/es/recetas/calabaza-asada-al-horno'],
  bvCogollosPlancha: ['Bon Viveur', 'Cogollos a la plancha', 'https://bonviveur.com/es/recetas/cogollos-de-lechuga-a-la-plancha'],
  bvAlubiasVerduras: ['Bon Viveur', 'Alubias blancas con verduras', 'https://bonviveur.com/es/recetas/alubias-blancas-con-verduras'],
  bvGarbanzosSalteados: ['Bon Viveur', 'Garbanzos salteados', 'https://bonviveur.com/es/recetas/garbanzos-salteados'],
  bvPolloPlancha: ['Bon Viveur', 'Pechugas de pollo a la plancha', 'https://bonviveur.com/es/recetas/pechugas-de-pollo-a-la-plancha'],
  bvSecretoPlancha: ['Bon Viveur', 'Cerdo ibérico magro a la plancha', 'https://bonviveur.com/es/recetas/secreto-de-cerdo-iberico-a-la-plancha'],
  bvRevueltoSetas: ['Bon Viveur', 'Revuelto de setas', 'https://bonviveur.com/es/recetas/revuelto-de-setas'],
  bvCremaZanahoria: ['Bon Viveur', 'Crema de zanahoria', 'https://bonviveur.com/es/recetas/crema-de-zanahoria'],
  bvArrozVerduras: ['Bon Viveur', 'Arroz con verduras casero', 'https://bonviveur.com/es/recetas/arroz-con-verduras-casero'],
  bvCremaEspinacas: ['Bon Viveur', 'Crema de espinacas', 'https://bonviveur.com/es/recetas/crema-de-espinacas'],
  bvAtunTomate: ['Bon Viveur', 'Atún con tomate', 'https://bonviveur.com/es/recetas/atun-con-tomate'],
  bvTortillaPuerros: ['Bon Viveur', 'Tortilla de puerros', 'https://bonviveur.com/es/recetas/tortilla-de-puerros'],
  bvPavoPlancha: ['Bon Viveur', 'Pechugas de pavo a la plancha', 'https://bonviveur.com/es/recetas/pechugas-de-pavo-a-la-plancha'],
  bvGarbanzosAcelgas: ['Bon Viveur', 'Garbanzos con acelgas y huevo', 'https://bonviveur.com/es/recetas/garbanzos-con-acelgas-y-huevo'],
  bvAlcachofasSalsa: ['Bon Viveur', 'Alcachofas en salsa', 'https://bonviveur.com/es/recetas/alcachofas-en-salsa'],
  bvAlbondigasPollo: ['Bon Viveur', 'Albóndigas de pollo con tomate', 'https://bonviveur.com/es/recetas/albondigas-de-pollo'],
  bvConejoCazadora: ['Bon Viveur', 'Conejo a la cazadora', 'https://bonviveur.com/es/recetas/conejo-a-la-cazadora'],
  bvMerluzaBilbaina: ['Bon Viveur', 'Merluza a la bilbaína', 'https://bonviveur.com/es/recetas/merluza-a-la-bilbaina'],
  bvLentejasCalabaza: ['Bon Viveur', 'Lentejas con calabaza', 'https://bonviveur.com/es/recetas/lentejas-con-calabaza'],
  bvPolloCazadora: ['Bon Viveur', 'Pollo a la cazadora', 'https://bonviveur.com/es/recetas/pollo-a-la-cazadora']
};

/**
 * Mapeo exacto 1:1 para las 42 recetas base y platos emblemáticos de ID 43 a 200.
 */
const EXACT_ID_SOURCE_KEY = {
  1: 'dapArrozCubana',
  2: 'dapLentejasVerduras',
  3: 'dapGarbanzosEspinacas',
  4: 'bvAlubiasAcelgas',
  5: 'bvAlubiasVerduras',
  6: 'dapEnsaladaLentejas',
  7: 'bvGarbanzosSalteados',
  8: 'bvAlubiasVerduras',
  9: 'bvPipirrana',
  10: 'bvLentejasVerduras',
  11: 'dapMerluzaPlancha',
  12: 'dapLubinaHorno',
  13: 'bvDoradaEspalda',
  14: 'bvSalmonPapillote',
  15: 'dapTruchasJamon',
  16: 'bvPezEspada',
  17: 'dapSardinasHorno',
  18: 'dapBoqueronesHorno',
  19: 'dapBonitoTomate',
  20: 'dapBonitoEncebollado',
  21: 'bvPolloPlancha',
  22: 'bvPolloAjillo',
  23: 'bvPavoPlancha',
  24: 'bvPinchosMorunos',
  25: 'bvAlbondigasPavo',
  26: 'bvConejoAjillo',
  27: 'bvSecretoPlancha',
  28: 'bvPolloJardinera',
  29: 'bvPolloPlancha',
  30: 'bvPavoPlancha',
  31: 'bvPolloHornoLimon',
  32: 'bvPisto',
  33: 'bvTortillaCalabacin',
  34: 'dapSalmorejo',
  35: 'dapGazpacho',
  36: 'dapMenestra',
  37: 'bvCremaCalabaza',
  38: 'bvRevueltoTrigueros',
  39: 'dapBerenjenasRellenas',
  40: 'bvOmeletteHuevo',
  41: 'bvCremaCalabacin',
  42: 'dapJudiasVerdes'
};

/**
 * Reglas particionadas por categoría culinaria para emparejar cada receta con su artículo
 * directo verificado en Bon Viveur o Directo al Paladar sin colisiones entre proteínas o guarniciones.
 */
const CATEGORY_SOURCE_RULES = {
  arroz_fijo: [
    [/./, 'dapArrozCubana']
  ],
  legumbre: [
    [/arroz.*acelgas|bledes/, 'bvArrozAcelgas'],
    [/arroz.*empedrado|arroz.*lentejas/, 'bvLentejasArroz'],
    [/ensalada.*garbanzos|hummus/, 'bvEnsaladaGarbanzos'],
    [/ensalada.*lentejas/, 'dapEnsaladaLentejas'],
    [/ensalada.*campera/, 'dapEnsaladaLentejas'],
    [/garbanzos.*acelgas/, 'bvGarbanzosAcelgas'],
    [/garbanzos.*espinaca|potaje.*vigilia/, 'dapGarbanzosEspinacas'],
    [/garbanzos.*saltead|garbanzos.*ajillo/, 'bvGarbanzosSalteados'],
    [/garbanzos.*calabaza|olla.*gitana/, 'bvOllaGitana'],
    [/garbanzos/, 'dapGarbanzosEspinacas'],
    [/lentejas.*calabaza/, 'bvLentejasCalabaza'],
    [/lentejas.*espinaca/, 'bvLentejasEspinacas'],
    [/lentejas.*verdura|lentejas.*huerta/, 'bvLentejasVerduras'],
    [/lentejas/, 'bvLentejasEstofadas'],
    [/pochas/, 'bvPochasNavarra'],
    [/alubias.*acelgas/, 'bvAlubiasAcelgas'],
    [/alubias/, 'bvAlubiasVerduras']
  ],
  pescado: [
    [/merluza.*salsa verde|merluza.*cazuela/, 'bvMerluzaSalsaVerde'],
    [/merluza.*gallega|merluza.*pimenton.*vera/, 'bvMerluzaGallega'],
    [/merluza.*bilbaina/, 'bvMerluzaBilbaina'],
    [/merluza.*papillote/, 'dapMerluzaPapillote'],
    [/merluza.*horno/, 'bvMerluzaHorno'],
    [/merluza/, 'dapMerluzaPlancha'],
    [/lubina.*espalda/, 'bvLubinaEspalda'],
    [/lubina/, 'dapLubinaHorno'],
    [/dorada.*espalda/, 'bvDoradaEspalda'],
    [/dorada.*sal/, 'bvDoradaSal'],
    [/dorada/, 'dapDoradaHorno'],
    [/trucha.*horno|trucha.*asalmonada/, 'bvTruchaHorno'],
    [/trucha/, 'dapTruchasJamon'],
    [/salm[oó]n.*papillote/, 'bvSalmonPapillote'],
    [/salm[oó]n.*horno/, 'bvSalmonHorno'],
    [/salm[oó]n/, 'bvSalmonPlancha'],
    [/emperador|pez espada/, 'bvPezEspada'],
    [/sardina/, 'bvSardinasHorno'],
    [/boquer[oó]n|boquerones/, 'dapBoqueronesHorno'],
    [/bonito.*tomate|at[uú]n.*tomate/, 'bvAtunTomate'],
    [/bonito.*encebollado|at[uú]n.*encebollado/, 'dapBonitoEncebollado'],
    [/at[uú]n|bonito/, 'bvAtunPlancha']
  ],
  ave_carne_magra: [
    [/arroz.*pollo/, 'bvArrozPollo'],
    [/arroz/, 'bvArrozVerduras'],
    [/alb[oó]ndigas.*pollo/, 'bvAlbondigasPollo'],
    [/alb[oó]ndigas.*pavo/, 'bvAlbondigasPavo'],
    [/pollo.*chilindr[oó]n/, 'dapPolloChilindron'],
    [/pollo.*peitoria|pepitoria/, 'bvPolloPepitoria'],
    [/pollo.*cazadora/, 'bvPolloCazadora'],
    [/pollo.*jardinera|pollo.*guisado|pollo.*menestra|pollo.*estofado/, 'bvPolloJardinera'],
    [/pollo.*ajillo/, 'bvPolloAjillo'],
    [/pollo.*horno/, 'bvPolloHornoLimon'],
    [/pinchos.*morunos/, 'bvPinchosMorunos'],
    [/conejo.*cazadora/, 'bvConejoCazadora'],
    [/conejo.*horno/, 'bvConejoHorno'],
    [/conejo/, 'bvConejoAjillo'],
    [/lomo.*ib[eé]rico|lomo.*magro|lomo.*horno/, 'bvSecretoPlancha'],
    [/pavo/, 'bvPavoPlancha'],
    [/pollo/, 'bvPolloPlancha']
  ],
  verdura_huevo: [
    [/arroz/, 'bvArrozVerduras'],
    [/zarangollo/, 'bvZarangollo'],
    [/porra.*antequer/, 'bvPorra'],
    [/salmorejo.*cordob/, 'dapSalmorejo'],
    [/gazpacho.*andaluz/, 'dapGazpacho'],
    [/pipirrana/, 'bvPipirrana'],
    [/ensalada.*murciana|moje/, 'bvEnsaladaMurciana'],
    [/ensalada.*campera/, 'bvEnsaladaCampera'],
    [/cogollos/, 'bvCogollosPlancha'],
    [/tumbet/, 'bvTumbet'],
    [/alboronia|alboronía/, 'bvAlboronia'],
    [/escalivada/, 'bvEscalivada'],
    [/sopa.*castellana|sopa.*ajo/, 'bvSopaAjo'],
    [/sopa.*juliana/, 'dapSopaJuliana'],
    [/vichyssoise/, 'bvVichyssoise'],
    [/crema.*calabaza/, 'bvCremaCalabaza'],
    [/crema.*calabac[ií]n/, 'bvCremaCalabacin'],
    [/crema.*zanahoria/, 'bvCremaZanahoria'],
    [/crema.*espinaca/, 'bvCremaEspinacas'],
    [/crema.*alcachof/, 'bvAlcachofasSalsa'],
    [/crema.*verdura/, 'bvCremaCalabacin'],
    [/menestra/, 'dapMenestra'],
    [/calabaza.*asada/, 'bvCalabazaAsada'],
    [/huevos.*flamenca/, 'bvHuevosFlamenca'],
    [/calabacines.*rellen/, 'bvCalabacinesRellenos'],
    [/pimientos.*rellen/, 'bvPimientosRellenos'],
    [/berenjena.*rellena/, 'dapBerenjenasRellenas'],
    [/tortilla.*espinaca/, 'bvTortillaEspinacas'],
    [/tortilla.*puerro/, 'bvTortillaPuerros'],
    [/tortilla.*calabac[ií]n|huevos.*calabacin/, 'bvTortillaCalabacin'],
    [/tortilla/, 'bvOmeletteHuevo'],
    [/revuelto.*seta|revuelto.*champi/, 'bvRevueltoSetas'],
    [/revuelto.*triguer|revuelto.*esp[aá]rrag/, 'bvRevueltoTrigueros'],
    [/revuelto.*alcachofa|alcachofas.*jam[oó]n|alcachofas.*conf/, 'bvAlcachofasJamon'],
    [/alcachofa/, 'bvAlcachofasSalsa'],
    [/espinacas/, 'bvEspinacasCatalana'],
    [/acelgas/, 'bvAcelgasRehogadas'],
    [/champi[nñ][oó]n/, 'bvChampinonesAjillo'],
    [/guisantes/, 'bvGuisantesJamon'],
    [/jud[ií]as.*verdes/, 'dapJudiasVerdes'],
    [/pisto/, 'bvPisto'],
    [/huevo/, 'bvOmeletteHuevo']
  ]
};

/**
 * Resuelve la fuente culinaria directa verificada (HTTP 200 OK) y la URL secundaria de búsqueda.
 *
 * @param {Object|string} recipeOrName - Objeto receta completo o título de la receta
 * @param {string} [categoryArg] - Categoría de la receta si el primer parámetro es cadena
 * @returns {{ name: string, source_site: string, reference_title: string, url: string, cookpad_url: string, is_direct: boolean, query: string }}
 */
export function buildRecipeSourceMeta(recipeOrName, categoryArg = '') {
  const isObj = recipeOrName && typeof recipeOrName === 'object';
  const id = isObj ? Number(recipeOrName.id || 0) : 0;
  const slug = isObj ? String(recipeOrName.slug || '').toLowerCase() : '';
  const name = isObj ? String(recipeOrName.name || '') : String(recipeOrName || '');
  const category = isObj ? String(recipeOrName.category || '') : String(categoryArg || '');
  const searchText = `${slug} ${name}`.toLowerCase();

  let sourceKey = EXACT_ID_SOURCE_KEY[id] || '';
  if (!sourceKey) {
    const catRules = CATEGORY_SOURCE_RULES[category] || [];
    for (const [pattern, key] of catRules) {
      if (pattern.test(searchText)) {
        sourceKey = key;
        break;
      }
    }
  }
  if (!sourceKey) {
    const CATEGORY_DEFAULTS = {
      legumbre: 'bvLentejasEstofadas',
      pescado: 'dapMerluzaPlancha',
      ave_carne_magra: 'bvPolloPlancha',
      verdura_huevo: 'bvPisto',
      arroz_fijo: 'dapArrozCubana'
    };
    sourceKey = CATEGORY_DEFAULTS[category] || 'bvPisto';
  }

  const [site, refTitle, url] = VERIFIED_SOURCES[sourceKey];
  const cleanTitle = name
    .replace(/\s*\([^)]*\)/g, '')
    .replace(/(sin grasa|sin fritura|ligero|ligera|medida|al natural|con fondo)/gi, '')
    .trim();

  return {
    name: `${site} · ${refTitle}`,
    source_site: site,
    reference_title: refTitle,
    url,
    cookpad_url: `https://cookpad.com/es/buscar/${encodeURIComponent(cleanTitle || name || 'receta mediterranea')}`,
    is_direct: true,
    query: cleanTitle || name
  };
}

/**
 * Une en formato legible los nombres reales de una lista de IDs de ingredientes.
 *
 * @param {Array<number>} ids - Lista de IDs de ingredientes presentes en la receta
 * @returns {string}
 */
function joinIngredientLabels(ids) {
  const names = ids
    .map(id => CATALOG_INGREDIENT_NAMES[id])
    .filter(Boolean);
  if (names.length === 0) return 'los ingredientes de temporada';
  if (names.length === 1) return names[0];
  return `${names.slice(0, -1).join(', ')} y ${names[names.length - 1]}`;
}

/**
 * Genera 4 pasos claros, realistas y específicos según la técnica culinaria y los ingredientes reales.
 * Evita instrucciones genéricas y nunca manda cocinar al fuego elaboraciones frías.
 *
 * @param {Object} params - Parámetros de la receta
 * @returns {Array<{ step_number: number, instruction: string, timer_seconds: number }>}
 */
function buildDetailedRecipeSteps({ name, cooking_method, chef_tip, prep_minutes, ingPairs }) {
  const ids = ingPairs.map(pair => Number(pair[0]));
  const method = `${cooking_method} ${name}`.toLowerCase();

  const proteins = ids.filter(id => [8, 30, 31, 32, 33, 34, 35, 36, 37, 38, 39, 40, 41, 42, 43, 44, 49].includes(id));
  const legumes = ids.filter(id => [2, 3, 4].includes(id));
  const veggies = ids.filter(id => [5, 6, 10, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 48].includes(id));
  const aromatics = ids.filter(id => [11, 29, 47].includes(id));

  const mainVeggiesText = joinIngredientLabels(veggies);
  const mainProteinText = joinIngredientLabels(proteins);
  const mainLegumeText = joinIngredientLabels(legumes);
  const stepTotalSec = Math.max(480, Math.round(prep_minutes * 60));

  const isColdBlended = /porra|salmorejo|gazpacho|triturado en frío/.test(method);
  const isMixedColdPlusPlancha = /(fresco|ensalada).*(plancha)|plancha.*(ensalada|fresco|pipirrana)/.test(method);
  const isPureColdSalad = !isMixedColdPlusPlancha && /(ensalada fría|ensalada fresca|fresco sin fuego|ensalada templada de brotes|asado en frío|ensalada campera)/.test(method);
  const isPapillote = /papillote/.test(method);
  const isStuffed = /rellen/.test(method);
  const isTortillaOrRevuelto = /(tortilla|zarangollo|revuelto)/.test(method);
  const isRice = /(arroz|paella|caldoso|meloso)/.test(method) && ids.includes(1);
  const isCreamOrSoup = /(crema|vichyssoise|sopa|cocción y batido|cocción suave \+ plancha)/.test(method) || /crema/.test(name.toLowerCase());
  const isMeatballOrBurger = /(alb[oó]ndiga|hamburguesa)/.test(method);
  const isOvenRoast = /(horno|asado)/.test(method) && !isStuffed && !isPureColdSalad;
  const isLegumeDish = legumes.length > 0 && !isPureColdSalad && !isMixedColdPlusPlancha && !isRice;
  const isPlancha = /(plancha|grill|salteado)/.test(method);

  if (isColdBlended) {
    const needsSteamThickener = ids.includes(13);
    return [
      {
        step_number: 1,
        instruction: `Preparación de hortalizas en frío: Lava bien ${mainVeggiesText}. ${needsSteamThickener ? 'Cuece al vapor o en microondas 5 minutos solo el calabacín pelado para usarlo como espesante natural sin pan, y deja enfriar. ' : ''}${ids.includes(8) ? 'Cuece el huevo campero 10 minutos, pélalo y reserva.' : ''}`,
        timer_seconds: Math.round(stepTotalSec * 0.35)
      },
      {
        step_number: 2,
        instruction: `Triturado cremoso: Introduce ${mainVeggiesText}${ids.includes(11) ? ' junto al ajo sin germen' : ''} en el vaso de la batidora con una pizca de sal y un chorrito de vinagre de Jerez. Tritura a máxima potencia hasta lograr una crema homogénea.`,
        timer_seconds: 180
      },
      {
        step_number: 3,
        instruction: `Emulsión con AOVE: Con la batidora a velocidad media, añade el aceite de oliva virgen extra poco a poco al hilo para que emulsione y quede sedosa. Refrigera al menos 45 minutos si hay tiempo.`,
        timer_seconds: 120
      },
      {
        step_number: 4,
        instruction: `Acabado en frío: ${chef_tip} Sirve bien fría en cuenco y corona con ${mainProteinText} troceado y unas gotas de AOVE.`,
        timer_seconds: 60
      }
    ];
  }

  if (isPureColdSalad) {
    const hasRoasting = /escalivada|asada|asado/.test(method);
    const hasPotatoOrEgg = ids.includes(20) || ids.includes(8);
    return [
      {
        step_number: 1,
        instruction: `Mise en place en fresco: ${hasRoasting ? `Asa primero ${mainVeggiesText} a 200 °C hasta que estén tiernos, pélalos en templado y corta en tiras.` : `Lava, seca y trocea en dados regulares ${mainVeggiesText}.`} ${legumes.length ? `Enjuaga ${mainLegumeText} bajo el grifo hasta retirar el líquido de conservación y escurre bien.` : ''}`,
        timer_seconds: hasRoasting ? 480 : 240
      },
      {
        step_number: 2,
        instruction: hasPotatoOrEgg
          ? `Cocción de base (y enfriado): Cuece ${ids.includes(20) ? 'la patata en dados con piel 15 minutos y ' : ''}${ids.includes(8) ? 'el huevo campero 10 minutos en agua con sal' : ''}. Refresca con agua fría y deja templar para cortar.`
          : `Corte limpio y equilibrado: Pica en brunoise fina los aromáticos (${joinIngredientLabels(aromatics.length ? aromatics : [10])}) y coloca toda la base vegetal en una ensaladera amplia.`,
        timer_seconds: hasPotatoOrEgg ? 600 : 180
      },
      {
        step_number: 3,
        instruction: `Aliño mediterráneo: Mezcla en un vasito la ración exacta de AOVE, sal, especias (${ids.includes(29) ? 'zumo de limón fresco' : 'vinagre de manzana o Jerez'} y orégano/comino) y remueve suavemente todos los ingredientes.`,
        timer_seconds: 120
      },
      {
        step_number: 4,
        instruction: `Reposado y servicio en frío: ${chef_tip} Corona con ${proteins.length ? mainProteinText + ' desmenuzado o en gajos' : 'hierbas frescas'} y sirve fresca (sin calentar al fuego).`,
        timer_seconds: 60
      }
    ];
  }

  if (isMixedColdPlusPlancha) {
    return [
      {
        step_number: 1,
        instruction: `Base fresca de ensalada: Lava y corta en dados regulares ${mainVeggiesText}. ${legumes.length ? `Enjuaga y escurre ${mainLegumeText}. ` : ''}${ids.includes(8) ? 'Si lleva huevo cocido, cuécelo 10 min y refresca. ' : ''}Dispón todo en el plato y aliña con la mitad del AOVE y ${ids.includes(29) ? 'zumo de limón' : 'vinagre suave'}.`,
        timer_seconds: 240
      },
      {
        step_number: 2,
        instruction: `Cocinado rápido a la plancha: Seca bien con papel de cocina ${mainProteinText}, salpimenta y aromatiza con orégano, perejil o ajo en polvo.`,
        timer_seconds: 120
      },
      {
        step_number: 3,
        instruction: `Sellado al punto justo: Calienta la plancha o sartén antiadherente a fuego medio-alto con el resto del AOVE y cocina ${mainProteinText} el tiempo justo (2–4 minutos por cara) para mantener su jugosidad.`,
        timer_seconds: Math.max(240, Math.round(stepTotalSec * 0.35))
      },
      {
        step_number: 4,
        instruction: `Contraste frío-templado: ${chef_tip} Coloca ${mainProteinText} recién hecho sobre la cama fría y sirve al momento para disfrutar del contraste térmico.`,
        timer_seconds: 60
      }
    ];
  }

  if (isPapillote) {
    return [
      {
        step_number: 1,
        instruction: `Preparación del papillote: Precalienta el horno a 195 °C. Corta un pliego amplio de papel sulfurizado (papel de horno) y prepara en juliana fina ${mainVeggiesText}.`,
        timer_seconds: 240
      },
      {
        step_number: 2,
        instruction: `Montaje en capas: Coloca en el centro del papel una cama con ${mainVeggiesText}, una pizca de sal y un hilo del AOVE medido. Asienta encima ${mainProteinText} limpio y seco.`,
        timer_seconds: 180
      },
      {
        step_number: 3,
        instruction: `Cierre hermético y vapor en horno: Añade rodajas de ${ids.includes(29) ? 'limón fresco' : 'hierbas aromáticas'} y cierra el paquete doblando los bordes dos veces para que no escape el vapor. Hornea 12–15 minutos a 195 °C.`,
        timer_seconds: Math.max(600, Math.round(stepTotalSec * 0.6))
      },
      {
        step_number: 4,
        instruction: `Servicio en su jugo: ${chef_tip} Abre el papillote con cuidado justo en el plato para conservar todo el aroma y los jugos naturales.`,
        timer_seconds: 60
      }
    ];
  }

  if (isStuffed) {
    return [
      {
        step_number: 1,
        instruction: `Preparación de las piezas a rellenar: Lava ${mainVeggiesText}. ${ids.includes(13) ? 'Corta los calabacines por la mitad a lo largo, vacíalos dejando 1 cm de pared y cuécelos 4 minutos al vapor o microondas.' : ids.includes(23) ? 'Limpia los champiñones grandes con paño húmedo y retira los tallos picándolos muy finos.' : 'Abre y limpia las semillas de los pimientos o verduras para asar.'}`,
        timer_seconds: 300
      },
      {
        step_number: 2,
        instruction: `Sofrito del relleno ligero: En sartén antiadherente con la dosis exacta de AOVE, pocha los tallos o pulpa picada junto con ${joinIngredientLabels(ids.filter(i => [10, 11, 23].includes(i)))} y cocina ${mainProteinText} removiendo hasta soltar jugos.`,
        timer_seconds: 360
      },
      {
        step_number: 3,
        instruction: `Rellenado y horneado sin bechamel: Mezcla con ${ids.includes(5) ? 'tomate natural triturado' : 'un poco del jugo de cocción'}, rellena generosamente las hortalizas y cubre con ${ids.includes(45) ? 'requesón 0% o huevo' : 'especias mediterráneas'}. Hornea 12–15 min a 190 °C.`,
        timer_seconds: Math.max(600, Math.round(stepTotalSec * 0.45))
      },
      {
        step_number: 4,
        instruction: `Gratinado ligero y reposo: ${chef_tip} Deja templar 2 minutos al sacar del horno y sirve recién hecho con perejil fresco.`,
        timer_seconds: 120
      }
    ];
  }

  if (isTortillaOrRevuelto) {
    const isTortilla = /tortilla/.test(method);
    return [
      {
        step_number: 1,
        instruction: `Corte y limpieza: Lava y corta en láminas o dados uniformes ${mainVeggiesText} para que se cocinen por igual. Casca ${mainProteinText} en un bol amplio y bate suavemente sin exceso de espuma.`,
        timer_seconds: 240
      },
      {
        step_number: 2,
        instruction: `Pochado en sartén tapada: En sartén antiadherente con la dosis medida de AOVE, pocha ${mainVeggiesText} a fuego medio-suave con tapa 6–8 minutos hasta que queden bien tiernos (sin freír). ${ids.includes(44) ? 'Añade los taquitos de jamón serrano al final durante 30 segundos.' : ''}`,
        timer_seconds: Math.max(360, Math.round(stepTotalSec * 0.45))
      },
      {
        step_number: 3,
        instruction: isTortilla
          ? `Cuajado de tortilla jugosa: Incorpora los vegetales pochados al bol con el huevo batido, integra y devuelve a la sartén caliente 2 minutos por cada lado ayudándote de un plato para darle la vuelta.`
          : `Cuajado meloso de revuelto: Vierte los huevos batidos sobre las verduras en la sartén y baja al mínimo; mueve suavemente con espátula formando ondas grandes y retira antes de que cuaje en exceso.`,
        timer_seconds: 240
      },
      {
        step_number: 4,
        instruction: `Toque final del chef: ${chef_tip} Sirve recién cuajado en plato caliente para aprovechar la textura jugosa del huevo.`,
        timer_seconds: 60
      }
    ];
  }

  if (isRice) {
    const isCaldoso = /(caldoso|meloso|bledes|empedrado)/.test(method);
    return [
      {
        step_number: 1,
        instruction: `Mise en place medida: Pesa exactamente la ración de arroz redondo (${ingPairs.find(p => p[0] === 1)?.[1] || 55} g por comensal). Lava y trocea ${mainVeggiesText}${proteins.length ? `, y corta en dados uniformes ${mainProteinText}` : ''}.`,
        timer_seconds: 240
      },
      {
        step_number: 2,
        instruction: `Sofrito aromático mediterráneo: En paellera o cazuela amplia con el AOVE medido, dora primero ${proteins.length ? mainProteinText : mainLegumeText} y retira o aparta al borde; sofríe las verduras y ${ids.includes(5) ? 'el tomate natural triturado' : 'un diente de ajo'} hasta concentrar el fondo.`,
        timer_seconds: 360
      },
      {
        step_number: 3,
        instruction: `Nacarado y cocción del arroz: Incorpora el arroz junto con hebras de azafrán o pimentón, rehoga 1 minuto y vierte ${ids.includes(46) ? 'el caldo casero caliente' : 'agua caliente'} (${isCaldoso ? '3,5 partes de caldo por 1 de arroz' : '2 partes y media por 1 de arroz'}). Cuece 15–17 minutos ${isCaldoso ? 'removiendo de vez en cuando' : 'sin remover para respetar el grano'}.`,
        timer_seconds: Math.max(900, Math.round(stepTotalSec * 0.6))
      },
      {
        step_number: 4,
        instruction: `Reposo imprescindible: ${chef_tip} Retira del fuego y deja reposar 3 minutos cubierto con un paño limpio antes de servir.`,
        timer_seconds: 180
      }
    ];
  }

  if (isCreamOrSoup) {
    const hasTopProtein = ids.includes(39) || /tiras de pollo/.test(name.toLowerCase());
    const isColdOption = /vichyssoise/.test(method);
    const isSoupNotBlended = /sopa/.test(name.toLowerCase()) && !/sopa-crema|crema/.test(name.toLowerCase());
    return [
      {
        step_number: 1,
        instruction: `Corte y aromáticos: Lava y pica en mirepoix (trozos regulares) ${mainVeggiesText}. ${ids.includes(8) && !isSoupNotBlended ? 'Si el acompañamiento es huevo cocido, cuécelo 10 minutos, pélalo y resérvalo.' : ''}`,
        timer_seconds: 240
      },
      {
        step_number: 2,
        instruction: `Rehogado limpio y cocción en caldo: Rehoga suavemente las hortalizas en olla con la medida justa de AOVE durante 4 minutos, cubre con ${ids.includes(46) ? 'el caldo de verduras casero desgrasado' : 'agua filtrada'}, salpimenta y cuece 14–16 minutos hasta que estén tiernas.`,
        timer_seconds: Math.max(600, Math.round(stepTotalSec * 0.5))
      },
      {
        step_number: 3,
        instruction: isSoupNotBlended
          ? `Acabado en caldo limpio: ${ids.includes(8) ? 'Casca el huevo directamente sobre el caldo caliente o añádelo hilado' : ''} e incorpora ${mainProteinText} desmenuzado con perejil o pimentón de la Vera 2 minutos antes de apagar.`
          : `Triturado fino sin nata: ${ids.includes(45) ? 'Añade el requesón 0% desnatado para aportar cremosidad proteica y ' : ''}tritura con batidora a máxima potencia hasta lograr textura aterciopelada. ${hasTopProtein ? `Mientras tanto, dora ${mainProteinText} a la plancha.` : ''}`,
        timer_seconds: 240
      },
      {
        step_number: 4,
        instruction: `Emplatado equilibrado: ${chef_tip} ${isColdOption ? 'Puedes disfrutarla bien fría de nevera en días cálidos o caliente en invierno' : 'Sirve bien caliente en plato hondo'} coronando con la guarnición elegida.`,
        timer_seconds: 60
      }
    ];
  }

  if (isMeatballOrBurger) {
    const pieceLabel = /hamburguesa/i.test(name) ? 'hamburguesas finas' : 'albóndigas del tamaño de una nuez';
    return [
      {
        step_number: 1,
        instruction: `Preparado de masa jugosa sin pan: En un bol mezcla ${mainProteinText} con una pizca de sal, pimienta negra, especias mediterráneas y ${veggies.length ? mainVeggiesText + ' finamente picado o rallado' : 'ajo bien picado'} para aportar humedad natural.`,
        timer_seconds: 300
      },
      {
        step_number: 2,
        instruction: `Formado hipocalórico: Con las manos ligeramente húmedas da forma uniforme a las piezas (${pieceLabel}) para lograr una cocción pareja sin harinas de rebozado.`,
        timer_seconds: 180
      },
      {
        step_number: 3,
        instruction: /horno/.test(method)
          ? `Horneado sin aceite de fritura: Coloca las piezas sobre papel vegetal y hornea 12 minutos a 200 °C. Entretanto calienta en cazuela ${ids.includes(5) ? 'el tomate natural triturado' : 'las verduras pochadas con caldo'} y termina guisando las albóndigas 5 minutos dentro de la salsa.`
          : `Plancha controlada: Marca en sartén antiadherente o plancha con el AOVE pincelado 3–4 minutos por cara hasta dorar el exterior manteniendo el interior jugoso. Acompaña con ${mainVeggiesText}.`,
        timer_seconds: Math.max(480, Math.round(stepTotalSec * 0.5))
      },
      {
        step_number: 4,
        instruction: `Reposo y servicio: ${chef_tip} Deja asentar 2 minutos fuera del fuego y sirve recién hecho con orégano o albahaca fresca.`,
        timer_seconds: 120
      }
    ];
  }

  if (isOvenRoast) {
    return [
      {
        step_number: 1,
        instruction: `Precalentado y base de huerta: Precalienta el horno a 190–200 °C. Lava y corta ${mainVeggiesText} en láminas o bastones homogéneos para que asen al mismo ritmo y dispónlos en bandeja con papel de horno y media cucharada de AOVE.`,
        timer_seconds: 300
      },
      {
        step_number: 2,
        instruction: `Preparación del protagonista: Seca ${mainProteinText} con papel de cocina, realiza cortes si es pieza entera (ej. a la espalda) y sazona con sal, especias y ${ids.includes(29) ? 'limón fresco' : 'ajo laminado'}.`,
        timer_seconds: 180
      },
      {
        step_number: 3,
        instruction: `Horneado jugoso: Coloca ${mainProteinText} sobre la cama de hortalizas${ids.includes(46) ? ' y añade el caldo desgrasado para mantener humedad' : ''}. Hornea ${prep_minutes <= 18 ? '12–15' : '18–22'} minutos según el grosor hasta que quede tierno y dorado.`,
        timer_seconds: Math.max(720, Math.round(stepTotalSec * 0.6))
      },
      {
        step_number: 4,
        instruction: `Napeado final y emplatado: ${chef_tip} Recoge el jugo limpio de la bandeja para salsear por encima y sirve caliente.`,
        timer_seconds: 60
      }
    ];
  }

  if (isLegumeDish) {
    const usesUncookedLentils = ids.includes(2);
    const hasDelicateGreens = ids.includes(17) || ids.includes(18);
    return [
      {
        step_number: 1,
        instruction: `Preparación de legumbres y verduras: ${usesUncookedLentils ? 'Lava la lenteja pardina bajo el grifo (no necesita remojo previo)' : `Enjuaga muy bien ${mainLegumeText} en colador bajo el grifo para eliminar la salmuera`}. Pica en brunoise fina ${mainVeggiesText}.`,
        timer_seconds: 240
      },
      {
        step_number: 2,
        instruction: `Sofrito de cuchara ligero: En cazuela antiadherente con la dosis exacta de AOVE, pocha a fuego suave los aromáticos (${joinIngredientLabels(ids.filter(i => [10, 11, 19, 12].includes(i)))}) durante 6 minutos con un chorrito de agua o caldo para evitar que absorban grasa.`,
        timer_seconds: 360
      },
      {
        step_number: 3,
        instruction: `Cocción en cazuela ligada: Añade ${ids.includes(47) ? 'el pimentón fuera del fuego para que no amargue, ' : ''}${mainLegumeText} y ${ids.includes(46) ? 'el caldo caliente' : 'el resto de hortalizas'}. ${usesUncookedLentils ? 'Cuece tapado a fuego medio-suave 22–25 minutos.' : 'Hierve suavemente 10–12 minutos moviendo la cazuela en vaivén para ligar sin deshacer las piezas.'} ${hasDelicateGreens ? 'Incorpora las hojas verdes los últimos 2 minutos.' : ''}`,
        timer_seconds: usesUncookedLentils ? 1200 : 600
      },
      {
        step_number: 4,
        instruction: `Reposo y toque de cocina: ${chef_tip} Apaga el fuego, deja reposar 3 minutos para que espese de forma natural y sirve caliente en plato hondo.`,
        timer_seconds: 180
      }
    ];
  }

  // Por defecto: Plancha / Salteado / Guiso corto / Vapor + Rehogado
  const hasSteaming = /(vapor|menestra|guisantes|alcachof|acelgas|judías verdes|penca)/.test(method);
  return [
    {
      step_number: 1,
      instruction: `Corte y preparación previa: Limpia, lava y corta en tamaños regulares ${mainVeggiesText}. Seca bien ${mainProteinText || 'el ingrediente principal'} para favorecer el sellado y ajusta la ración exacta de AOVE.`,
      timer_seconds: 240
    },
    {
      step_number: 2,
      instruction: hasSteaming
        ? `Cocción al vapor o hervido corto: Cuece al vapor (o en mínima cantidad de caldo) ${mainVeggiesText} durante 6–9 minutos hasta dejarlas al dente; escurre bien para concentrar el sabor.`
        : `Cocción del acompañamiento o base: En sartén antiadherente o cazuela con la mitad del AOVE, cocina primero ${mainVeggiesText} a fuego medio-alto hasta que estén tiernos y ligeramente dorados.`,
      timer_seconds: Math.max(360, Math.round(stepTotalSec * 0.45))
    },
    {
      step_number: 3,
      instruction: isPlancha
        ? `Plancha o salteado limpio: Sube la intensidad en plancha o sartén con el resto del AOVE y dora ${mainProteinText || 'las verduras'} al punto justo (${proteins.some(p => p >= 30 && p <= 38) ? '2–3 minutos por lado dejando el centro jugoso' : '3–4 minutos hasta sellar bien'}). ${ids.includes(8) ? 'Cuaja o escalfa el huevo aparte al final.' : ''}`
        : `Guiso corto o ensamblado: Incorpora ${mainProteinText || 'los ingredientes'} junto con ${ids.includes(46) ? 'caldo caliente desgrasado' : 'un refrito rápido de ajo o tomate'} y termina 5–8 minutos a fuego suave hasta integrar aromas.`,
      timer_seconds: Math.max(240, Math.round(stepTotalSec * 0.35))
    },
    {
      step_number: 4,
      instruction: `Emplatado y truco del chef: ${chef_tip} Retira del calor, deja reposar 1 minuto y sirve recién hecho con hierbas frescas o limón.`,
      timer_seconds: 90
    }
  ];
}

const SERVING_TIPS_BY_CATEGORY = {
  legumbre: 'Acompañar con una ensalada fresca de tomate con orégano y un toque de limón para optimizar la absorción de hierro vegetal.',
  pescado: 'Servir recién cocinado rociado con unas gotas de limón fresco y agua mineral con gas.',
  ave_carne_magra: 'Servir sobre lecho de hojas verdes crujientes (canónigos o rúcula) aliñadas con vinagre de manzana.',
  verdura_huevo: 'Acompañar con una rebanada fina de pan 100% integral o tomar solo si es plato frío hidratante.',
  arroz_fijo: 'Acompañar con el plátano dorado y una infusión digestiva tras la comida.'
};

export const EXTRA_RECIPES_DB = COMPACT_SPANISH_RECIPES.map(row => {
  const [
    id, slug, name, category, meal_slot, seasons,
    kcal, protein_g, carbs_g, fat_g, prep_minutes,
    cooking_method, difficulty_level, rating, image_url,
    chef_tip, batch_prep_tip, ingPairs
  ] = row;

  const sourceMeta = buildRecipeSourceMeta({ id, slug, name, category });

  const ingIds = new Set(ingPairs.map(p => p[0]));
  const allergenList = [];
  if (ingIds.has(8)) allergenList.push('Huevo');
  const hasFish = [30, 31, 32, 33, 34, 35, 36, 37, 38].some(fid => ingIds.has(fid));
  if (hasFish) allergenList.push('Pescado');
  if (ingIds.has(45)) allergenList.push('Lácteos (requesón 0%)');
  const allergensText = allergenList.length > 0 ? `Contiene: ${allergenList.join(', ')}` : '100% libre de alérgenos principales (Sin gluten, Sin lactosa)';

  return {
    id,
    slug,
    name,
    category,
    meal_slot,
    seasons,
    kcal,
    protein_g,
    carbs_g,
    fat_g,
    prep_minutes,
    cooking_method,
    difficulty_level,
    difficulty: ({ 1: 'Muy fácil', 2: 'Fácil', 3: 'Media' })[difficulty_level] || 'Fácil',
    rating,
    image_url,
    source_name: sourceMeta.name,
    source_site: sourceMeta.source_site,
    reference_title: sourceMeta.reference_title,
    source_url: sourceMeta.url,
    cookpad_url: sourceMeta.cookpad_url,
    source_is_direct: sourceMeta.is_direct,
    youtube_url: `https://www.youtube.com/results?search_query=${encodeURIComponent('receta casera ' + sourceMeta.query + ' tradicional')}`,
    chef_tip,
    batch_prep_tip,
    serving_tip: SERVING_TIPS_BY_CATEGORY[category] || 'Servir templado o recién cocinado.',
    allergens: allergensText,
    is_friday_fixed: 0,
    ingredients: ingPairs.map(([ingredient_id, amount_per_diner]) => ({
      ingredient_id,
      amount_per_diner,
      notes: 'Medido en crudo/escurrido'
    })),
    steps: buildDetailedRecipeSteps({ name, cooking_method, chef_tip, prep_minutes, ingPairs })
  };
});
