<?php

require_once __DIR__ . "/../controllers/AuthController.php";
require_once __DIR__ . "/../config/database.php";
require_once __DIR__ . "/../middleware/AuthMiddleware.php";
require_once __DIR__ . "/../middleware/RoleMiddleware.php";

// 🧠 Initialize DB
$database = new Database();
$db = $database->connect();

// Initialize controller
$controller = new AuthController($db);

// Get request data (JSON)
$data = json_decode(file_get_contents("php://input"), true);

// Get current URL
$uri = $_SERVER["REQUEST_URI"];

// ONLY handle /auth routes
if (strpos($uri, "/auth") === false) {
    return;
}
// =======================
// SIGNUP
// =======================
if (preg_match("#/auth/signup$#", $uri)) {

    echo json_encode($controller->signup($data));
    exit();
}


// LOGIN
elseif (preg_match("#/auth/login$#", $uri)) {

    echo json_encode($controller->login($data));
    exit();
}


// =======================
// 👤 GET CURRENT USER
// =======================
elseif (preg_match("#/auth/me$#", $uri)) {

    if (isset($_SESSION["user"])) {

        echo json_encode([
            "status" => "success",
            "user" => $_SESSION["user"]
        ]);
    } elseif (preg_match("#/auth/me$#", $uri)) {

        if (!isset($_SESSION["user"])) {
            echo json_encode([
                "status" => "error",
                "message" => "Not authenticated"
            ]);
            exit();
        }

        echo json_encode([
            "status" => "success",
            "user" => $_SESSION["user"]
        ]);

        exit();
    } else {

        echo json_encode([
            "status" => "error",
            "message" => "Not authenticated"
        ]);
    }

    exit();
}
// =======================
// 🛡️ ADMIN ROUTE
// =======================
elseif (preg_match("#/auth/admin$#", $uri)) {

    AuthMiddleware::check(); // 🔐 must be logged in
    RoleMiddleware::check("admin"); // 🔐 must be admin

    echo json_encode([
        "status" => "success",
        "message" => "Welcome Admin 👑"
    ]);

    exit();
}
// =======================
// RESIDENT ROUTE
// =======================
elseif (preg_match("#/auth/resident$#", $uri)) {

    AuthMiddleware::check();
    RoleMiddleware::check(["resident"]);

    echo json_encode([
        "status" => "success",
        "message" => "Welcome Resident"
    ]);

    exit();
}
// =======================
// DRIVER ROUTE
// =======================
elseif (preg_match("#/auth/driver$#", $uri)) {

    AuthMiddleware::check();
    RoleMiddleware::check(["driver"]);

    echo json_encode([
        "status" => "success",
        "message" => "Welcome Driver"
    ]);

    exit();
}
// =======================
// COLLECTOR ROUTE
// =======================
elseif (preg_match("#/auth/collector$#", $uri)) {

    AuthMiddleware::check();
    RoleMiddleware::check(["collector"]);

    echo json_encode([
        "status" => "success",
        "message" => "Welcome Collector 🚛"
    ]);

    exit();
}
// =======================
// 🚪 LOGOUT
// =======================
elseif (preg_match("#/auth/logout$#", $uri)) {

    // 🧠 Destroy session
    session_unset();
    session_destroy();

    echo json_encode([
        "status" => "success",
        "message" => "Logged out successfully"
    ]);

    exit();
}
