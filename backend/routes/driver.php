<?php

require_once __DIR__ . "/../config/database.php";
require_once __DIR__ . "/../middleware/AuthMiddleware.php";
require_once __DIR__ . "/../middleware/RoleMiddleware.php";

$database = new Database();
$db = $database->connect();

$uri = $_SERVER["REQUEST_URI"];
$method = $_SERVER["REQUEST_METHOD"];

// ⛔ Only handle /driver routes
if (strpos($uri, "/driver") === false) {
    return;
}

// 🔐 Protect routes
AuthMiddleware::check();
RoleMiddleware::check(["driver"]);

// =======================
// 🚛 GET DRIVER ASSIGNMENTS
// ===================JOIN
if ($method === "GET" && strpos($uri, "/driver/assignments") !== false) {

    $user = $_SESSION["user"];
    $driverId = $user["id"];

    $stmt = $db->prepare("
        SELECT 
            a.id,
            a.status,
            a.assigned_at,

            pr.id AS pickup_id,
            pr.zone,

            u.full_name AS resident,

            t.plate_number,
            t.truck_type

        FROM assignments a
        JOIN pickup_requests pr ON a.pickup_id = pr.id
        JOIN users u ON pr.resident_id = u.id
        JOIN trucks t ON a.truck_id = t.id

        WHERE a.driver_id = ?
        AND a.status IN ('assigned', 'in_progress')

        ORDER BY a.id DESC
    ");

    $stmt->bind_param("i", $driverId);
    $stmt->execute();

    $result = $stmt->get_result();

    $data = [];
    while ($row = $result->fetch_assoc()) {
        $data[] = $row;
    }

    echo json_encode([
        "status" => "success",
        "data" => $data
    ]);

    exit();
}

// =======================
// 🔄 UPDATE ASSIGNMENT STATUS
// =======================
if ($method === "POST" && strpos($uri, "/driver/update-status") !== false) {

    $data = json_decode(file_get_contents("php://input"), true);

    $assignmentId = $data["assignment_id"] ?? null;
    $status = $data["status"] ?? null;

    // Basic validation
    if (!$assignmentId || !in_array($status, ["in_progress", "completed"])) {
        echo json_encode([
            "status" => "error",
            "message" => "Invalid data"
        ]);
        exit();
    }

    // Update assignment
    $stmt = $db->prepare("UPDATE assignments SET status = ? WHERE id = ?");
    $stmt->bind_param("si", $status, $assignmentId);
    $stmt->execute();

    // 🔥 ALSO update pickup_requests when completed
    if ($status === "completed") {
        $stmt2 = $db->prepare("
            UPDATE pickup_requests 
            SET status = 'completed' 
            WHERE id = (
                SELECT pickup_id FROM assignments WHERE id = ?
            )
        ");
        $stmt2->bind_param("i", $assignmentId);
        $stmt2->execute();
    }

    echo json_encode([
        "status" => "success",
        "message" => "Status updated"
    ]);

    exit();
}

// =======================
// ❌ FALLBACK
// =======================
http_response_code(404);
echo json_encode([
    "status" => "error",
    "message" => "Driver endpoint not found"
]);