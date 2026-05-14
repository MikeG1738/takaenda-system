<?php

require_once __DIR__ . "/../controllers/PaymentController.php";

$paymentController = new PaymentController();

$uri = parse_url($_SERVER['REQUEST_URI'], PHP_URL_PATH);
$method = $_SERVER['REQUEST_METHOD'];

/**
 * ✅ FIX:
 * - Using preg_match with END ($) to avoid route collisions
 * - Prevents /user or other routes from hijacking this
 */

if (preg_match("#/payments/user$#", $uri) && $method === "GET") {
    $paymentController->getUserPayments();
    exit();
}

if (preg_match("#/payments/mark-paid$#", $uri) && $method === "POST") {
    $paymentController->markPaid();
    exit();
}