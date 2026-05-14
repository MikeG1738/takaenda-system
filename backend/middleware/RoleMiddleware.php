<?php

class RoleMiddleware {

    // 🔐 Accept multiple roles
    public static function check($allowedRoles = []) {

        if (!isset($_SESSION["user"])) {

            echo json_encode([
                "status" => "error",
                "message" => "Unauthorized"
            ]);
            exit();
        }

        $userRole = $_SESSION["user"]["role"];

        // 🔥 Check if role is allowed
        if (!in_array($userRole, $allowedRoles)) {

            echo json_encode([
                "status" => "error",
                "message" => "Forbidden - Access denied"
            ]);
            exit();
        }
    }
}