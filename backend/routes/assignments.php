<?php
require_once __DIR__ . "/../config/database.php";
require_once __DIR__ . "/../controllers/AssignmentController.php";
require_once __DIR__ . "/../middleware/AuthMiddleware.php";

$uri = $_SERVER["REQUEST_URI"];

// ⛔ STOP if not assignments route
if (!preg_match("#/assignments/#", $uri)) {
    return;
}

$db = (new Database())->connect();
$controller = new AssignmentController($db);

$method = $_SERVER['REQUEST_METHOD'];

// 🔐 Protect routes
AuthMiddleware::check();

// ==========================
// GET RESOURCES
// ==========================
if ($method === "GET" && strpos($uri, "/assignments/resources") !== false) {
    $controller->getResources();
    exit();
}

// ==========================
// CREATE ASSIGNMENT
// ==========================
if ($method === "POST" && strpos($uri, "/assignments/create") !== false) {
    $controller->create();
    exit();
}

// ==========================
// FALLBACK
// ==========================
http_response_code(404);
echo json_encode([
    "status" => "error",
    "message" => "Assignment route not found"
]);
































