<?php
require_once __DIR__ . "/../config/database.php";

class AssignmentController
{
    private $db;

    public function __construct($db)
    {
        $this->db = $db;
    }

    // 1. Fetch data for the Modal dropdowns
    public function getResources()
    {
        $db = $this->db;

        // Fetch Trucks
        $trucks_res = $db->query("SELECT id, plate_number, truck_type FROM trucks WHERE status = 'active'");
        $trucks = [];
        while ($row = $trucks_res->fetch_assoc()) $trucks[] = $row;

        // Fetch Drivers
        $drivers_res = $db->query("SELECT id, full_name FROM users WHERE role = 'driver'");
        $drivers = [];
        while ($row = $drivers_res->fetch_assoc()) $drivers[] = $row;

        // Fetch Collectors
        $collectors_res = $db->query("SELECT id, full_name FROM users WHERE role = 'collector'");
        $collectors = [];
        while ($row = $collectors_res->fetch_assoc()) $collectors[] = $row;

        echo json_encode([
            "status" => "success",
            "data" => [
                "trucks" => $trucks,
                "drivers" => $drivers,
                "collectors" => $collectors
            ]
        ]);
    }

    // 2. Process the assignment
    public function create()
    {
        $data = json_decode(file_get_contents("php://input"), true);

        $pickupId = $data['pickup_id'];
        $driverId = $data['driver_id'];
        $truckId = $data['truck_id'];
        $collectorIds = $data['collector_ids']; // Array of IDs

        $this->db->begin_transaction();

        try {
            // A. Insert into assignments table
            $stmt = $this->db->prepare("INSERT INTO assignments (pickup_id, driver_id, truck_id) VALUES (?, ?, ?)");
            $stmt->bind_param("iii", $pickupId, $driverId, $truckId);
            $stmt->execute();
            $assignmentId = $this->db->insert_id;

            // B. Insert multiple collectors
            $stmtCol = $this->db->prepare("INSERT INTO assignment_collectors (assignment_id, collector_id) VALUES (?, ?)");
            foreach ($collectorIds as $cId) {
                $stmtCol->bind_param("ii", $assignmentId, $cId);
                $stmtCol->execute();
            }

            // C. CRITICAL: Update pickup request status to 'assigned'
            $stmtStatus = $this->db->prepare("UPDATE pickup_requests SET status = 'assigned' WHERE id = ?");
            $stmtStatus->bind_param("i", $pickupId);
            $stmtStatus->execute();

            $this->db->commit();
            echo json_encode(["status" => "success", "message" => "Task assigned successfully!"]);
        } catch (Exception $e) {
            $this->db->rollback();
            echo json_encode(["status" => "error", "message" => $e->getMessage()]);
        }
    }
}
