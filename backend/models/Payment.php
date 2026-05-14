<?php

require_once __DIR__ . "/../config/database.php";

class Payment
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
            INSERT INTO payments (pickup_id, amount, status)
            VALUES (?, ?, 'unpaid')
        ");

        if (!$stmt) return false;

        $stmt->bind_param(
            "id",
            $data['pickup_id'],
            $data['amount']
        );

        return $stmt->execute();
    }

    public function getByUser($userId)
    {

        $stmt = $this->conn->prepare("
            SELECT p.*, DATE_FORMAT(p.created_at, '%d %b %Y') as created_at, pr.waste_type, pr.location
            FROM payments p
            JOIN pickup_requests pr ON p.pickup_id = pr.id
            WHERE pr.resident_id = ?
            ORDER BY p.created_at DESC
        ");

        $stmt->bind_param("i", $userId);
        $stmt->execute();

        return $stmt->get_result()->fetch_all(MYSQLI_ASSOC);
    }

    public function markAsPaid($id)
    {

        $stmt = $this->conn->prepare("
            UPDATE payments
            SET status = 'paid'
            WHERE id = ?
        ");

        $stmt->bind_param("i", $id);
        return $stmt->execute();
    }
    public function existsByPickup($pickupId)
    {

        $stmt = $this->conn->prepare("
        SELECT id FROM payments WHERE pickup_id = ?
    ");

        $stmt->bind_param("i", $pickupId);
        $stmt->execute();

        $result = $stmt->get_result();

        return $result->num_rows > 0;
    }
}
