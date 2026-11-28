<?php
/**
 * MedDiet Pro — API: Motor de Intercambio de Platos ("Swap Engine")
 * Soporta:
 * - GET  /api/swap_recipe.php?day=martes&meal=comida&season=primavera (Lista todas las alternativas compatibles no repetidas en la semana)
 * - POST /api/swap_recipe.php { action: "quick_swap" | "apply_swap" | "regenerate_week" | "sync_plan", ... }
 */

declare(strict_types=1);

require_once __DIR__ . '/../config/db.php';

requireHttpMethods(['GET', 'POST']);

try {
    $pdo = getDbConnection();

    if ($_SERVER['REQUEST_METHOD'] === 'GET') {
        $day = sanitizeDayOfWeek((string)($_GET['day'] ?? 'lunes'));
        $meal = sanitizeMealType((string)($_GET['meal'] ?? 'comida'));
        $season = sanitizeSeason((string)($_GET['season'] ?? 'primavera'));
        $arrozDayRaw = strtolower(trim((string)($_GET['arroz_day'] ?? 'viernes')));
        $arrozDay = ($arrozDayRaw === 'ninguno') ? 'ninguno' : sanitizeDayOfWeek($arrozDayRaw, 'viernes');

        if ($arrozDay !== 'ninguno' && $day === $arrozDay && $meal === 'comida') {
            sendJsonResponse([
                'ok' => false,
                'locked' => true,
                'message' => 'Este día a mediodía está reservado a "Arroz blanco a la cubana (versión ligera)".'
            ], 400);
        }

        // Consultar qué receta y categoría ocupa actualmente ese hueco
        $currStmt = $pdo->prepare("
            SELECT wp.recipe_id, r.category, r.name
            FROM weekly_plans wp
            INNER JOIN recipes r ON wp.recipe_id = r.id
            WHERE wp.day_of_week = :day AND wp.meal_type = :meal
            LIMIT 1
        ");
        $currStmt->execute([':day' => $day, ':meal' => $meal]);
        $currentSlot = $currStmt->fetch();

        if (!$currentSlot) {
            sendJsonResponse(['ok' => false, 'error' => 'Hueco semanal no encontrado.'], 404);
        }

        // Obtener los IDs ya usados en el resto de la semana para evitar platos repetidos
        $usedStmt = $pdo->prepare("
            SELECT recipe_id
            FROM weekly_plans
            WHERE NOT (day_of_week = :day AND meal_type = :meal)
        ");
        $usedStmt->execute([':day' => $day, ':meal' => $meal]);
        $usedIds = array_map('intval', array_column($usedStmt->fetchAll(), 'recipe_id'));
        $excludeClause = count($usedIds) > 0 ? 'AND id NOT IN (' . implode(',', $usedIds) . ')' : '';

        $targetCategory = $currentSlot['category'];
        $slotFilter = ($meal === 'comida') ? "('lunch','both')" : "('dinner','both')";

        if (($meal === 'comida' && $targetCategory === 'legumbre') || ($meal === 'cena' && $targetCategory === 'pescado')) {
            $altSql = "
                SELECT id, slug, name, category, meal_slot, seasons, kcal, protein_g, carbs_g, fat_g, prep_minutes, cooking_method, image_url, source_name, source_url, chef_tip,
                       (FIND_IN_SET(:season, seasons) > 0) AS matches_season
                FROM recipes
                WHERE category = :cat AND is_friday_fixed = 0 $excludeClause
                ORDER BY matches_season DESC, prep_minutes ASC, kcal ASC
            ";
            $altStmt = $pdo->prepare($altSql);
            $altStmt->execute([':season' => $season, ':cat' => $targetCategory]);
        } else {
            $altSql = "
                SELECT id, slug, name, category, meal_slot, seasons, kcal, protein_g, carbs_g, fat_g, prep_minutes, cooking_method, image_url, source_name, source_url, chef_tip,
                       (FIND_IN_SET(:season, seasons) > 0) AS matches_season
                FROM recipes
                WHERE category IN ('ave_carne_magra', 'verdura_huevo')
                  AND meal_slot IN $slotFilter
                  AND is_friday_fixed = 0
                  $excludeClause
                ORDER BY matches_season DESC, prep_minutes ASC, kcal ASC
            ";
            $altStmt = $pdo->prepare($altSql);
            $altStmt->execute([':season' => $season]);
        }

        $alternatives = $altStmt->fetchAll();
        foreach ($alternatives as &$alt) {
            sanitizeRecipeSourceMetadata($alt);
        }
        unset($alt);

        sendJsonResponse([
            'ok' => true,
            'day' => $day,
            'meal' => $meal,
            'season' => $season,
            'current_recipe_id' => (int)$currentSlot['recipe_id'],
            'required_category' => $targetCategory,
            'total_alternatives' => count($alternatives),
            'alternatives' => $alternatives
        ]);
    }

    // POST actions
    requireHttpMethods(['POST']);
    $input = readJsonInput();
    $action = (string)($input['action'] ?? 'quick_swap');
    $season = sanitizeSeason((string)($input['season'] ?? 'primavera'));

    if ($action === 'apply_swap') {
        $day = sanitizeDayOfWeek((string)($input['day'] ?? 'lunes'));
        $meal = sanitizeMealType((string)($input['meal'] ?? 'comida'));
        $newRecipeId = max(1, (int)($input['recipe_id'] ?? 0));

        $chk = $pdo->prepare("SELECT id FROM recipes WHERE id = :id LIMIT 1");
        $chk->execute([':id' => $newRecipeId]);
        if (!$chk->fetch()) {
            sendJsonResponse(['ok' => false, 'error' => 'La receta solicitada no existe.'], 404);
        }

        $upd = $pdo->prepare("UPDATE weekly_plans SET recipe_id = :rid WHERE day_of_week = :day AND meal_type = :meal");
        $upd->execute([':rid' => $newRecipeId, ':day' => $day, ':meal' => $meal]);

        sendJsonResponse(['ok' => true, 'message' => 'Plato actualizado correctamente.', 'recipe_id' => $newRecipeId]);
    }

    if ($action === 'sync_plan' && isset($input['plan']) && is_array($input['plan'])) {
        $validRecipeIds = array_flip(array_map('intval', $pdo->query("SELECT id FROM recipes")->fetchAll(PDO::FETCH_COLUMN)));
        $pdo->beginTransaction();
        $upd = $pdo->prepare("UPDATE weekly_plans SET recipe_id = :rid, is_locked = :lck WHERE day_of_week = :day AND meal_type = :meal");
        $arrozDayRaw = strtolower(trim((string)($input['arroz_cubana_day'] ?? 'viernes')));
        $arrozDay = ($arrozDayRaw === 'ninguno') ? 'ninguno' : sanitizeDayOfWeek($arrozDayRaw, 'viernes');
        foreach ($input['plan'] as $day => $meals) {
            if (!is_array($meals)) continue;
            $safeDay = sanitizeDayOfWeek((string)$day);
            if (isset($meals['comida'])) {
                $cid = (int)$meals['comida'];
                if (isset($validRecipeIds[$cid])) {
                    $isLocked = ($safeDay === $arrozDay && $arrozDay !== 'ninguno') ? 1 : 0;
                    $upd->execute([':rid' => $cid, ':lck' => $isLocked, ':day' => $safeDay, ':meal' => 'comida']);
                }
            }
            if (isset($meals['cena'])) {
                $did = (int)$meals['cena'];
                if (isset($validRecipeIds[$did])) {
                    $upd->execute([':rid' => $did, ':lck' => 0, ':day' => $safeDay, ':meal' => 'cena']);
                }
            }
        }
        $pdo->commit();
        sendJsonResponse(['ok' => true, 'message' => 'Plan semanal sincronizado en base de datos.']);
    }

    if ($action === 'quick_swap') {
        $day = sanitizeDayOfWeek((string)($input['day'] ?? 'lunes'));
        $meal = sanitizeMealType((string)($input['meal'] ?? 'comida'));

        $currStmt = $pdo->prepare("
            SELECT wp.recipe_id, r.category
            FROM weekly_plans wp
            INNER JOIN recipes r ON wp.recipe_id = r.id
            WHERE wp.day_of_week = :day AND wp.meal_type = :meal
        ");
        $currStmt->execute([':day' => $day, ':meal' => $meal]);
        $curr = $currStmt->fetch();

        if (!$curr) {
            sendJsonResponse(['ok' => false, 'error' => 'Hueco no válido.'], 404);
        }

        $usedStmt = $pdo->query("SELECT recipe_id FROM weekly_plans");
        $usedIds = array_map('intval', array_column($usedStmt->fetchAll(), 'recipe_id'));
        $excludeClause = count($usedIds) > 0 ? 'AND id NOT IN (' . implode(',', $usedIds) . ')' : '';

        $cat = $curr['category'];
        $currId = (int)$curr['recipe_id'];
        $slotFilter = ($meal === 'comida') ? "('lunch','both')" : "('dinner','both')";

        if (($meal === 'comida' && $cat === 'legumbre') || ($meal === 'cena' && $cat === 'pescado')) {
            $q = $pdo->prepare("
                SELECT id FROM recipes
                WHERE category = :cat AND is_friday_fixed = 0 $excludeClause
                ORDER BY (FIND_IN_SET(:season, seasons) > 0) DESC, RAND()
                LIMIT 1
            ");
            $q->execute([':cat' => $cat, ':season' => $season]);
        } else {
            $q = $pdo->prepare("
                SELECT id FROM recipes
                WHERE category IN ('ave_carne_magra', 'verdura_huevo')
                  AND meal_slot IN $slotFilter
                  AND is_friday_fixed = 0
                  $excludeClause
                ORDER BY (FIND_IN_SET(:season, seasons) > 0) DESC, RAND()
                LIMIT 1
            ");
            $q->execute([':season' => $season]);
        }

        $picked = $q->fetch();
        if ($picked) {
            $upd = $pdo->prepare("UPDATE weekly_plans SET recipe_id = :rid WHERE day_of_week = :day AND meal_type = :meal");
            $upd->execute([':rid' => (int)$picked['id'], ':day' => $day, ':meal' => $meal]);
        }

        sendJsonResponse(['ok' => true, 'new_recipe_id' => (int)($picked['id'] ?? $currId)]);
    }

    if ($action === 'regenerate_week') {
        $arrozDay = strtolower(trim((string)($input['arroz_cubana_day'] ?? 'viernes')));
        $chosenLegumeDays = isset($input['legume_days']) && is_array($input['legume_days'])
            ? $input['legume_days']
            : ['martes', 'jueves'];
        $chosenFishNights = isset($input['fish_nights']) && is_array($input['fish_nights'])
            ? $input['fish_nights']
            : ['martes', 'jueves'];

        $legStmt = $pdo->prepare("SELECT id FROM recipes WHERE category = 'legumbre' ORDER BY (FIND_IN_SET(:s, seasons) > 0) DESC, RAND() LIMIT 7");
        $legStmt->execute([':s' => $season]);
        $legIds = array_column($legStmt->fetchAll(), 'id');

        $fishStmt = $pdo->prepare("SELECT id FROM recipes WHERE category = 'pescado' ORDER BY (FIND_IN_SET(:s, seasons) > 0) DESC, RAND() LIMIT 7");
        $fishStmt->execute([':s' => $season]);
        $fishIds = array_column($fishStmt->fetchAll(), 'id');

        $lunchStmt = $pdo->prepare("SELECT id FROM recipes WHERE category IN ('ave_carne_magra','verdura_huevo') AND meal_slot IN ('lunch','both') AND is_friday_fixed = 0 ORDER BY (FIND_IN_SET(:s, seasons) > 0) DESC, RAND() LIMIT 14");
        $lunchStmt->execute([':s' => $season]);
        $otherLunches = array_column($lunchStmt->fetchAll(), 'id');

        $dinnerStmt = $pdo->prepare("SELECT id FROM recipes WHERE category IN ('ave_carne_magra','verdura_huevo') AND meal_slot IN ('dinner','both') AND is_friday_fixed = 0 ORDER BY (FIND_IN_SET(:s, seasons) > 0) DESC, RAND() LIMIT 14");
        $dinnerStmt->execute([':s' => $season]);
        $otherDinners = array_column($dinnerStmt->fetchAll(), 'id');

        $allDays = ['lunes', 'martes', 'miercoles', 'jueves', 'viernes', 'sabado', 'domingo'];
        $upd = $pdo->prepare("UPDATE weekly_plans SET recipe_id = :rid, is_locked = :lck WHERE day_of_week = :day AND meal_type = :meal");

        $usedInWeek = ($arrozDay !== 'ninguno') ? [1 => true] : [];
        $pickNonRepeating = function (array $pool, int $fallback) use (&$usedInWeek): int {
            foreach ($pool as $cand) {
                $cid = (int)$cand;
                if (!isset($usedInWeek[$cid])) {
                    $usedInWeek[$cid] = true;
                    return $cid;
                }
            }
            return $fallback;
        };

        foreach ($allDays as $d) {
            if ($d === $arrozDay && $arrozDay !== 'ninguno') {
                $upd->execute([':rid' => 1, ':lck' => 1, ':day' => $d, ':meal' => 'comida']);
            } elseif (in_array($d, $chosenLegumeDays, true)) {
                $rid = $pickNonRepeating($legIds, 2);
                $upd->execute([':rid' => $rid, ':lck' => 0, ':day' => $d, ':meal' => 'comida']);
            } else {
                $rid = $pickNonRepeating($otherLunches, 21);
                $upd->execute([':rid' => $rid, ':lck' => 0, ':day' => $d, ':meal' => 'comida']);
            }

            if (in_array($d, $chosenFishNights, true)) {
                $rid = $pickNonRepeating($fishIds, 11);
                $upd->execute([':rid' => $rid, ':lck' => 0, ':day' => $d, ':meal' => 'cena']);
            } else {
                $rid = $pickNonRepeating($otherDinners, 32);
                $upd->execute([':rid' => $rid, ':lck' => 0, ':day' => $d, ':meal' => 'cena']);
            }
        }

        sendJsonResponse(['ok' => true, 'message' => 'Menú semanal regenerado sin platos repetidos.']);
    }

    sendJsonResponse(['ok' => false, 'error' => 'Acción no reconocida.'], 400);
} catch (Throwable $e) {
    handleApiException($e, 'Error al procesar el cambio de plato');
}
