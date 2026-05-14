<?php

require_once __DIR__ . "/../config/database.php";
require_once __DIR__ . "/../middleware/AuthMiddleware.php";

$database = new Database();
$db = $database->connect();

/** @var mysqli $db */

$uri = parse_url($_SERVER["REQUEST_URI"], PHP_URL_PATH);

// =======================
// 📊 DASHBOARD STATS (UPDATED)
// =======================
if (strpos($uri, "dashboard/stats") !== false) {

    AuthMiddleware::check();

    // =======================
    // 👥 RESIDENTS
    // =======================
    $stmt = $db->query("SELECT COUNT(*) as total FROM users WHERE role = 'resident'");
    $residents = $stmt ? $stmt->fetch_assoc()["total"] : 0;


    // =======================
    // 🚦 OPERATIONS
    // =======================

    // Pending (NOT paid yet)
    $stmt = $db->query("SELECT COUNT(*) as total FROM pickup_requests WHERE status = 'awaiting_payment'");
    $pending = $stmt ? $stmt->fetch_assoc()["total"] : 0;

    // Paid (payments received)
    $stmt = $db->query("SELECT COUNT(*) as total FROM payments WHERE status = 'paid'");
    $paid = $stmt ? $stmt->fetch_assoc()["total"] : 0;

    // Total requests
    $stmt = $db->query("SELECT COUNT(*) as total FROM pickup_requests");
    $totalRequests = $stmt ? $stmt->fetch_assoc()["total"] : 0;


    // =======================
    // 🚚 RESOURCES
    // =======================

    // Drivers
    $stmt = $db->query("SELECT COUNT(*) as total FROM users WHERE role = 'driver'");
    $drivers = $stmt ? $stmt->fetch_assoc()["total"] : 0;

    // Collectors
    $stmt = $db->query("SELECT COUNT(*) as total FROM users WHERE role = 'collector'");
    $collectors = $stmt ? $stmt->fetch_assoc()["total"] : 0;


    // =======================
    // 💰 FINANCIALS
    // =======================

    // Paid today
    $stmt = $db->query("
        SELECT SUM(amount) as total 
        FROM payments 
        WHERE status = 'paid' 
        AND DATE(created_at) = CURDATE()
    ");
    $result = $stmt ? $stmt->fetch_assoc() : null;
    $paidToday = $result && $result["total"] ? $result["total"] : 0;

    // Total paid
    $stmt = $db->query("
        SELECT SUM(amount) as total 
        FROM payments 
        WHERE status = 'paid'
    ");
    $result = $stmt ? $stmt->fetch_assoc() : null;
    $totalPaid = $result && $result["total"] ? $result["total"] : 0;

    // Pending payments
    $stmt = $db->query("
        SELECT SUM(amount) as total 
        FROM payments 
        WHERE status = 'unpaid'
    ");
    $result = $stmt ? $stmt->fetch_assoc() : null;
    $pendingPayments = $result && $result["total"] ? $result["total"] : 0;


    // =======================
    // 📦 RESPONSE
    // =======================
    echo json_encode([
        "status" => "success",
        "data" => [

            "residents" => $residents,

            "operations" => [
                "pending" => $pending,
                "paid" => $paid,
                "total" => $totalRequests
            ],

            "resources" => [
                "drivers" => $drivers,
                "collectors" => $collectors
            ],

            "financials" => [
                "paid_today" => $paidToday,
                "total_paid" => $totalPaid,
                "pending" => $pendingPayments
            ]

        ]
    ]);

    exit();
}


// =======================
// 🚛 RECENT PICKUPS
// =======================
if (strpos($uri, "pickups/recent") !== false) {

    AuthMiddleware::check();

    $stmt = $db->query("
        SELECT 
            pr.id,
            u.full_name AS resident,
            pr.status,
            NOW() AS date
        FROM pickup_requests pr
        JOIN users u ON pr.resident_id = u.id
        ORDER BY pr.id DESC
        LIMIT 5
    ");

    $data = [];

    if ($stmt) {
        while ($row = $stmt->fetch_assoc()) {
            $data[] = $row;
        }
    }

    echo json_encode([
        "status" => "success",
        "data" => $data
    ]);

    exit();
}
// =======================
// 💳 RECENT PAYMENTS
// =======================
if (strpos($uri, "payments/recent") !== false) {

    AuthMiddleware::check();

    // We join payments -> pickup_requests -> users 
    // to get the resident's name associated with the payment
    $stmt = $db->query("
        SELECT 
            p.id,
            u.full_name AS resident,
            p.amount,
            p.status,
            p.transaction_code,
            p.created_at AS date
        FROM payments p
        JOIN pickup_requests pr ON p.pickup_id = pr.id
        JOIN users u ON pr.resident_id = u.id
        ORDER BY p.id DESC
        LIMIT 5
    ");

    $data = [];

    if ($stmt) {
        while ($row = $stmt->fetch_assoc()) {
            // Formatting the amount to 2 decimal places if needed
            $row['amount'] = number_format($row['amount'], 2);
            $data[] = $row;
        }
    }

    echo json_encode([
        "status" => "success",
        "data" => $data
    ]);

    exit();
}