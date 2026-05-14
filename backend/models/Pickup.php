<?php

require_once __DIR__ . "/../config/database.php";

class Pickup
{

    private $conn;

    public function __construct()
    {
        $db = new Database();
        $this->conn = $db->connect();
    }

    public function create($data)
    {
        $stmt = $this->conn->prepare("
        INSERT INTO pickup_requests 
        (resident_id, waste_type, description, location, area, zone, preferred_date, is_urgent, status)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, 'awaiting_payment')
    ");

        $stmt->bind_param(
            "issssssi",
            $data['resident_id'],
            $data['waste_type'],
            $data['description'],
            $data['location'],
            $data['area'],
            $data['zone'],
            $data['preferred_date'],
            $data['is_urgent']
        );

        if ($stmt->execute()) {
            return $this->conn->insert_id; // ✅ RETURN REAL PICKUP ID
        }

        return false;
    }

    public function getByUser($userId)
    {
        $stmt = $this->conn->prepare("
    SELECT 
        pr.id,
        pr.waste_type,
        pr.location,
        pr.preferred_date,
        pr.status,
        pr.is_urgent,
        p.status AS payment_status
    FROM pickup_requests pr
    LEFT JOIN payments p ON pr.id = p.pickup_id
    WHERE pr.resident_id = ?
    ORDER BY pr.created_at DESC
");

        if (!$stmt) {
            die(json_encode([
                "status" => "error",
                "message" => "Prepare failed",
                "details" => $this->conn->error
            ]));
        }

        $stmt->bind_param("i", $userId);
        $stmt->execute();

        $result = $stmt->get_result();

        return $result->fetch_all(MYSQLI_ASSOC);
    }

    public function cancel($id)
    {

        $stmt = $this->conn->prepare("
        UPDATE pickup_requests
        SET status = 'cancelled'
        WHERE id = ?
    ");

        if (!$stmt) {
            return false;
        }

        $stmt->bind_param("i", $id);

        return $stmt->execute();
    }

    public function updateStatus($id, $status)
    {

        $stmt = $this->conn->prepare("
        UPDATE pickup_requests 
        SET status = ?
        WHERE id = ?
    ");

        $stmt->bind_param("si", $status, $id);

        return $stmt->execute();
    }
}
