<?php
$uri = $_SERVER["REQUEST_URI"];

// ⛔ STOP if not employees route
if (strpos($uri, "/employees") === false) {
    return;
}

require_once __DIR__ . "/../config/database.php";
require_once __DIR__ . "/../controllers/EmployeeController.php";
require_once __DIR__ . "/../middleware/AuthMiddleware.php";

header("Content-Type: application/json");

$db = (new Database())->connect();
$controller = new EmployeeController($db);

$method = $_SERVER['REQUEST_METHOD'];

// ✅ CLEAN URI (VERY IMPORTANT)
$uri = parse_url($_SERVER['REQUEST_URI'], PHP_URL_PATH);

// 🔐 Protect routes
AuthMiddleware::check();


// =======================
// 👥 GET EMPLOYEES
// =======================
if ($method === "GET" && preg_match("#/employees$#", $uri)) {
    $controller->getEmployees();
    exit();
}


// =======================
// ➕ CREATE EMPLOYEE
// =======================
if ($method === "POST" && preg_match("#/employees/create$#", $uri)) {
    $controller->createEmployee();
    exit();
}


// =======================
// ❌ FALLBACK
// =======================
http_response_code(404);

echo json_encode([
    "status" => "error",
    "message" => "Employee route not found",
    "uri" => $uri
]);
