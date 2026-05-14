<?php

require_once __DIR__ . "/../models/Payment.php";
require_once __DIR__ . "/../config/database.php"; // 

class PaymentController
{

    public function getUserPayments()
    {
        // ✅ FIX: safe session start
        if (session_status() === PHP_SESSION_NONE) {
            session_start();
        }

        $userId = $_SESSION['user']['id'] ?? null;

        if (!$userId) {
            echo json_encode([
                "status" => "error",
                "message" => "User not logged in"
            ]);
            return;
        }

        $payment = new Payment();
        $data = $payment->getByUser($userId);

        // ✅ FIX: consistent response structure
        echo json_encode([
            "status" => "success",
            "data" => $data
        ]);
    }

    public function markPaid()
    {
        $data = json_decode(file_get_contents("php://input"), true);

        if (!$data || !isset($data['id'])) {
            echo json_encode(["status" => "error", "message" => "Missing Payment ID"]);
            return;
        }

        $db = (new Database())->connect();

        // Start a transaction so both updates happen together
        $db->begin_transaction();

        try {
            // 1. Update Payment Status
            $stmt1 = $db->prepare("UPDATE payments SET status = 'paid' WHERE id = ?");
            $stmt1->bind_param("i", $data['id']);
            $stmt1->execute();

            // 2. Double Update: Update Pickup Request Status
            $stmt2 = $db->prepare("
                UPDATE pickup_requests 
                SET status = 'approved' 
                WHERE id = (SELECT pickup_id FROM payments WHERE id = ? LIMIT 1)
            ");
            $stmt2->bind_param("i", $data['id']);
            $stmt2->execute();

            $db->commit();
            echo json_encode(["status" => "success", "message" => "Payment processed"]);
        } catch (Exception $e) {
            $db->rollback();
            echo json_encode(["status" => "error", "message" => "Transaction failed"]);
        }
    }

    public function approve()
    {
        $data = json_decode(file_get_contents("php://input"), true);

        if (!$data || !isset($data['id'])) {
            echo json_encode(["status" => "error"]);
            return;
        }

        $pickupId = $data['id'];

        $db = (new Database())->connect();

        // ✅ NEW: ONLY allow approval if payment is paid
        $check = $db->prepare("
            SELECT status FROM payments WHERE pickup_id = ?
        ");
        $check->bind_param("i", $pickupId);
        $check->execute();
        $result = $check->get_result()->fetch_assoc();

        if (!$result || $result['status'] !== 'paid') {
            echo json_encode([
                "status" => "error",
                "message" => "Payment not completed"
            ]);
            return;
        }

        // ✅ FIX: now only approve (NO payment creation here anymore)
        $stmt = $db->prepare("
            UPDATE pickup_requests
            SET status = 'approved'
            WHERE id = ?
        ");
        $stmt->bind_param("i", $pickupId);
        $stmt->execute();

        echo json_encode([
            "status" => "success",
            "message" => "Pickup approved"
        ]);
    }
}
