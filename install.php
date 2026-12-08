<?php
/**
 * MedDiet Pro — Instalador Web Automático en 1 Clic (cPanel / Plesk / Hosting Compartido)
 * Verifica la conexión a MySQL configurada en config/db.php e importa /sql/database_install.sql
 */

declare(strict_types=1);

if (!headers_sent()) {
    header('X-Frame-Options: DENY');
    header('X-Content-Type-Options: nosniff');
    header('X-Robots-Tag: noindex, nofollow');
    header('Referrer-Policy: no-referrer');
    header('Cache-Control: no-store, no-cache, must-revalidate, max-age=0');
    header("Content-Security-Policy: default-src 'self'; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src 'self' https://fonts.gstatic.com; img-src 'self' data:; object-src 'none'; base-uri 'self'; frame-ancestors 'none'; form-action 'self'");
}

$isHttps = !empty($_SERVER['HTTPS']) && $_SERVER['HTTPS'] !== 'off';
session_set_cookie_params([
    'lifetime' => 0,
    'path' => '/',
    'secure' => $isHttps,
    'httponly' => true,
    'samesite' => 'Strict'
]);
session_start();
if (empty($_SESSION['meddiet_install_csrf'])) {
    $_SESSION['meddiet_install_csrf'] = bin2hex(random_bytes(32));
}
$csrfToken = (string)$_SESSION['meddiet_install_csrf'];

require_once __DIR__ . '/config/db.php';

$status = null;
$errorMsg = null;
$stats = [];
$alreadyInstalled = false;

try {
    $pdoCheck = getDbConnection();
    $stats['recipes'] = (int)$pdoCheck->query("SELECT COUNT(*) FROM recipes")->fetchColumn();
    $stats['ingredients'] = (int)$pdoCheck->query("SELECT COUNT(*) FROM ingredients")->fetchColumn();
    $stats['steps'] = (int)$pdoCheck->query("SELECT COUNT(*) FROM recipe_steps")->fetchColumn();
    $stats['weekly_slots'] = (int)$pdoCheck->query("SELECT COUNT(*) FROM weekly_plans")->fetchColumn();
    $alreadyInstalled = $stats['recipes'] > 0;
    $status = 'ready';
} catch (Throwable $e) {
    $status = 'pending';
    $errorMsg = IS_PRODUCTION_HOSTING
        ? 'Base de datos pendiente de inicializar o revisa config/db.local.php.'
        : $e->getMessage();
}

if ($_SERVER['REQUEST_METHOD'] === 'POST' && isset($_POST['run_install'])) {
    try {
        $postedToken = (string)($_POST['csrf_token'] ?? '');
        if ($postedToken === '' || !hash_equals($csrfToken, $postedToken)) {
            throw new RuntimeException('Token de seguridad CSRF inválido. Recarga la página e inténtalo de nuevo.');
        }

        if ($alreadyInstalled && empty($_POST['confirm_reset'])) {
            throw new RuntimeException('La base de datos ya contiene datos. Marca la casilla de confirmación explícita para reinicializarla.');
        }

        $options = [
            PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
            PDO::MYSQL_ATTR_INIT_COMMAND => "SET NAMES utf8mb4 COLLATE utf8mb4_unicode_ci",
            PDO::MYSQL_ATTR_MULTI_STATEMENTS => true
        ];

        // 1. Intento de conexión directa con la base de datos (óptimo para Hosting Compartido / cPanel)
        try {
            $dsnWithDb = sprintf('mysql:host=%s;port=%s;dbname=%s;charset=%s', DB_HOST, DB_PORT, DB_NAME, DB_CHARSET);
            $pdoRoot = new PDO($dsnWithDb, DB_USER, DB_PASS, $options);
        } catch (PDOException $eDb) {
            // 2. Fallback: Conexión al servidor sin base de datos seleccionada para crearla (Docker / Local / VPS)
            $dsnNoDb = sprintf('mysql:host=%s;port=%s;charset=%s', DB_HOST, DB_PORT, DB_CHARSET);
            $pdoRoot = new PDO($dsnNoDb, DB_USER, DB_PASS, $options);
            $dbNameSafe = str_replace('`', '``', DB_NAME);
            $pdoRoot->exec("CREATE DATABASE IF NOT EXISTS `{$dbNameSafe}` CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci");
            $pdoRoot->exec("USE `{$dbNameSafe}`");
        }

        $sqlFile = __DIR__ . '/sql/database_install.sql';
        if (!file_exists($sqlFile)) {
            throw new RuntimeException('No se encontró el archivo /sql/database_install.sql');
        }

        $sqlContent = (string)file_get_contents($sqlFile);
        $pdoRoot->exec($sqlContent);

        $stats['recipes'] = (int)$pdoRoot->query("SELECT COUNT(*) FROM recipes")->fetchColumn();
        $stats['ingredients'] = (int)$pdoRoot->query("SELECT COUNT(*) FROM ingredients")->fetchColumn();
        $stats['steps'] = (int)$pdoRoot->query("SELECT COUNT(*) FROM recipe_steps")->fetchColumn();
        $stats['weekly_slots'] = (int)$pdoRoot->query("SELECT COUNT(*) FROM weekly_plans")->fetchColumn();

        $_SESSION['meddiet_install_csrf'] = bin2hex(random_bytes(32));
        $csrfToken = (string)$_SESSION['meddiet_install_csrf'];
        $status = 'installed';
        $errorMsg = null;
    } catch (Throwable $e) {
        $status = 'error';
        $errorMsg = $e->getMessage();
    }
}
?>
<!doctype html>
<html lang="es">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Instalador Web — MedDiet Pro (LAMP / Hosting Compartido)</title>
  <link rel="stylesheet" href="assets/css/styles.css" />
</head>
<body class="installer-body">
  <main class="installer-card">
    <p class="eyebrow">Asistente de Despliegue LAMP · MySQL / MariaDB</p>
    <h1>Instalador Web de MedDiet Pro</h1>
    <p class="subtitle">
      <?php if (IS_PRODUCTION_HOSTING): ?>
        Configuración de producción detectada en <code>config/db.local.php</code> · Base de datos: <strong><?= htmlspecialchars(DB_NAME) ?></strong>
      <?php else: ?>
        Configuración local Docker: Host <strong><?= htmlspecialchars(DB_HOST) ?></strong> · Base de datos <strong><?= htmlspecialchars(DB_NAME) ?></strong>
      <?php endif; ?>
    </p>

    <?php if ($status === 'installed'): ?>
      <div class="alert alert-success">
        <strong>¡Instalación completada con éxito!</strong> Se han importado <?= $stats['recipes'] ?> recetas españolas hipocalóricas, <?= $stats['ingredients'] ?> ingredientes, <?= $stats['steps'] ?> pasos cronometrados y <?= $stats['weekly_slots'] ?> tomas semanales.
        <p style="margin-top: 0.5rem; font-size: 0.85rem;"><em>Recomendación de seguridad:</em> Una vez verificado el funcionamiento, elimina o renombra este archivo <code>install.php</code> para proteger tu servidor de producción.</p>
      </div>
    <?php elseif ($status === 'ready'): ?>
      <div class="alert alert-info">
        <strong>Base de datos operativa:</strong> Conectado correctamente. Actualmente existen <?= $stats['recipes'] ?> recetas cargadas en MySQL.
      </div>
    <?php elseif ($status === 'error'): ?>
      <div class="alert alert-danger">
        <strong>Error durante la instalación:</strong> <?= htmlspecialchars((string)$errorMsg) ?>
      </div>
    <?php else: ?>
      <div class="alert alert-warning">
        <strong>Base de datos pendiente de inicializar:</strong> <?= htmlspecialchars((string)$errorMsg) ?>
      </div>
    <?php endif; ?>

    <form method="post" class="installer-actions" style="flex-direction: column; align-items: stretch;">
      <input type="hidden" name="csrf_token" value="<?= htmlspecialchars($csrfToken) ?>" />
      <?php if ($alreadyInstalled && $status !== 'installed'): ?>
        <label style="display: flex; align-items: center; gap: 0.5rem; font-size: 0.88rem; margin-bottom: 0.75rem; cursor: pointer;">
          <input type="checkbox" name="confirm_reset" value="1" required />
          <span>Entiendo que esta acción reiniciará las tablas de recetas y el menú semanal actual en MySQL.</span>
        </label>
      <?php endif; ?>
      <div style="display: flex; flex-wrap: wrap; gap: 0.75rem;">
        <button type="submit" name="run_install" value="1" class="btn-primary">
          <?= $alreadyInstalled ? 'Reinicializar Base de Datos (Seguro)' : 'Instalar Base de Datos (1 Clic)' ?>
        </button>
        <a href="index.php" class="btn-secondary">Abrir MedDiet Pro</a>
      </div>
    </form>
  </main>
</body>
</html>
