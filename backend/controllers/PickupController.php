<?php

require_once __DIR__ . "/../models/Pickup.php";
require_once __DIR__ . "/../models/Payment.php";

class PickupController
{

    // =========================
    // ✅ CREATE PICKUP + PAYMENT
    // =========================
    public function create()
    {
        if (session_status() === PHP_SESSION_NONE) {
            session_start();
        }

        $data = json_decode(file_get_contents("php://input"), true);

        if (!isset($_SESSION['user'])) {
            echo json_encode(["status" => "error", "message" => "Unauthorized"]);
            return;
        }

        $pickup = new Pickup();

        // ✅ NOW RETURNS pickupId
        $pickupId = $pickup->create([
            "resident_id" => $_SESSION['user']['id'],
            "preferred_date" => $data['preferred_date'],
            "waste_type" => $data['waste_type'],
            "location" => $data['location'],
            "area" => $data['area'],
            "zone" => $data['zone'],
            "description" => $data['description'],
            "is_urgent" => $data['is_urgent']
        ]);

        if ($pickupId) {

            $payment = new Payment();

            // ✅ PREVENT DUPLICATES
            if (!$payment->existsByPickup($pickupId)) {
                $payment->create([
                    "pickup_id" => $pickupId,
                    "amount" => 500
                ]);
            }

            echo json_encode(["status" => "success"]);
        } else {
            echo json_encode(["status" => "error"]);
        }
    }


    // =========================
    // GET USER REQUESTS
    // =========================
    public function getUserPickups()
    {

        if (session_status() === PHP_SESSION_NONE) {
            session_start();
        }

        if (!isset($_SESSION['user'])) {
            echo json_encode([
                "status" => "error",
                "message" => "Unauthorized"
            ]);
            return;
        }

        $pickup = new Pickup();

        $data = $pickup->getByUser($_SESSION['user']['id']);

        echo json_encode([
            "status" => "success",
            "data" => $data
        ]);
    }


    // =========================
    // CANCEL REQUEST
    // =========================
    public function cancel()
    {
        $data = json_decode(file_get_contents("php://input"), true);

        $pickup = new Pickup();
        $success = $pickup->cancel($data['id']);

        echo json_encode([
            "status" => $success ? "success" : "error"
        ]);
    }
}
