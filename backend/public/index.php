<?php

// Start session
session_start();

ini_set('display_errors', 1);
error_reporting(E_ALL);

// CORS
header("Access-Control-Allow-Origin: http://localhost:5173");
header("Access-Control-Allow-Headers: Content-Type");
header("Access-Control-Allow-Credentials: true");
header("Access-Control-Allow-Methods: POST, GET, OPTIONS");

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit();
}

header("Content-Type: application/json");



// Routes
require_once __DIR__ . "/../routes/auth.php";
require_once __DIR__ . "/../routes/dashboards.php";
require_once __DIR__ . "/../routes/assignments.php";
require_once __DIR__ . "/../routes/pickups.php";
require_once __DIR__ . "/../routes/payments.php";
require_once __DIR__ . "/../routes/employees.php";
require_once __DIR__ . "/../routes/driver.php";

