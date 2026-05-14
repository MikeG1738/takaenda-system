<?php

class AuthMiddleware {

    // 🔐 Check if user is logged in
    public static function check() {

        if (!isset($_SESSION["user"])) {

            echo json_encode([
                "status" => "error",
                "message" => "Unauthorized - Please login"
            ]);

            exit();
        }
    }
}