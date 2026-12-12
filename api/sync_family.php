<?php
/**
 * MedDiet Pro — Endpoint API de Sincronización Familiar por Código Corto / QR (PHP 8 + PDO MySQL)
 * Permite compartir en tiempo real el menú semanal, los platos cumplidos y las casillas marcadas
 * de la lista de la compra entre familiares en el supermercado sin necesidad de registro.
 */

declare(strict_types=1);

header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store, no-cache, must-revalidate');

require_once __DIR__ . '/../config/db.php';

try {
    $pdo = getDbConnection();

    // Crear tabla ligera de sesiones familiares si aún no existe
    $pdo->exec("
        CREATE TABLE IF NOT EXISTS family_sync_sessions (
            family_code VARCHAR(32) NOT NULL PRIMARY KEY,
            sync_token TEXT NOT NULL,
            season VARCHAR(24) NOT NULL DEFAULT 'primavera',
            diners INT NOT NULL DEFAULT 2,
            plan_json JSON NULL,
            completed_slots_json JSON NULL,
            checked_ingredients_json JSON NULL,
            custom_shopping_json JSON NULL,
            updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
        ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
    ");

    $method = strtoupper($_SERVER['REQUEST_METHOD'] ?? 'GET');

    if ($method === 'GET') {
        $code = strtoupper(trim((string)($_GET['family_code'] ?? '')));
        if ($code === '') {
            echo json_encode(['ok' => false, 'error' => 'Falta family_code']);
            exit;
        }

        $stmt = $pdo->prepare('SELECT * FROM family_sync_sessions WHERE family_code = :code LIMIT 1');
        $stmt->execute([':code' => $code]);
        $row = $stmt->fetch(PDO::FETCH_ASSOC);

        if (!$row) {
            echo json_encode(['ok' => false, 'error' => 'Código familiar no encontrado']);
            exit;
        }

        echo json_encode([
            'ok' => true,
            'family_code' => $row['family_code'],
            'sync_token' => $row['sync_token'],
            'season' => $row['season'],
            'diners' => (int)$row['diners'],
            'updated_at' => $row['updated_at']
        ]);
        exit;
    }

    if ($method === 'POST') {
        $rawBody = file_get_contents('php://input');
        $payload = json_decode((string)$rawBody, true);
        if (!is_array($payload)) {
            echo json_encode(['ok' => false, 'error' => 'JSON inválido']);
            exit;
        }

        $code = strtoupper(trim((string)($payload['family_code'] ?? '')));
        $syncToken = trim((string)($payload['sync_token'] ?? ''));
        $season = trim((string)($payload['season'] ?? 'primavera'));
        $diners = max(1, min(12, (int)($payload['diners'] ?? 2)));

        if ($code === '' || $syncToken === '') {
            echo json_encode(['ok' => false, 'error' => 'Faltan parámetros family_code o sync_token']);
            exit;
        }

        $stmt = $pdo->prepare("
            INSERT INTO family_sync_sessions
                (family_code, sync_token, season, diners, plan_json, completed_slots_json, checked_ingredients_json, custom_shopping_json)
            VALUES
                (:code, :token, :season, :diners, :plan, :completed, :checked, :custom)
            ON DUPLICATE KEY UPDATE
                sync_token = VALUES(sync_token),
                season = VALUES(season),
                diners = VALUES(diners),
                plan_json = VALUES(plan_json),
                completed_slots_json = VALUES(completed_slots_json),
                checked_ingredients_json = VALUES(checked_ingredients_json),
                custom_shopping_json = VALUES(custom_shopping_json)
        ");

        $stmt->execute([
            ':code' => $code,
            ':token' => $syncToken,
            ':season' => $season,
            ':diners' => $diners,
            ':plan' => json_encode($payload['plan'] ?? new stdClass()),
            ':completed' => json_encode($payload['completed_slots'] ?? new stdClass()),
            ':checked' => json_encode($payload['checked_ingredients'] ?? new stdClass()),
            ':custom' => json_encode($payload['custom_shopping'] ?? [])
        ]);

        echo json_encode([
            'ok' => true,
            'family_code' => $code
        ]);
        exit;
    }

    echo json_encode(['ok' => false, 'error' => 'Método no soportado']);
} catch (Throwable $e) {
    http_response_code(200);
    echo json_encode([
        'ok' => false,
        'error' => 'Modo local activo (sin conexión MySQL)'
    ]);
}
