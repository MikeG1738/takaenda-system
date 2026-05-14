<?php

require_once __DIR__ . "/../controllers/PickupController.php";

$pickupController = new PickupController();

$uri = $_SERVER['REQUEST_URI'];
$method = $_SERVER['REQUEST_METHOD'];

// CREATE
if (strpos($uri, "/pickups/create") !== false && $method === "POST") {
    $pickupController->create();
    exit();
}

// USER REQUESTS
if (strpos($uri, "/pickups/user") !== false && $method === "GET") {
    $pickupController->getUserPickups();
    exit();
}


if (strpos($uri, "/pickups/cancel") !== false && $method === "POST") {
    $pickupController->cancel();
    exit();
}