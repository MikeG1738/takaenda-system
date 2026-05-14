<?php

require_once __DIR__ . "/../models/User.php";

class AuthController
{
    private $user;

    public function __construct($db)
    {
        $this->user = new User($db);
    }

    // =======================
    // SIGNUP
    // =======================
    public function signup($data)
    {
        $full_name = $data['full_name'] ?? null;
        $email = $data['email'] ?? null;
        $phone = $data['phone'] ?? null;
        $zone = $data['zone'] ?? null;
        $password = $data['password'] ?? null;

        // Clean name
        if ($full_name) {
            $full_name = ucwords(strtolower(trim(preg_replace('/\s+/', ' ', $full_name))));
        }

        // Validate
        if (!$full_name || !$email || !$phone || !$zone || !$password) {
            return [
                "status" => "error",
                "message" => "All fields are required"
            ];
        }

        // Check duplicate user
        $existingUser = $this->user->findByEmail($email);

        if ($existingUser) {
            return [
                "status" => "error",
                "message" => "User already exists"
            ];
        }

        // Create user (password hashed inside model OR controller - we choose MODEL)
        $created = $this->user->create([
            "full_name" => $full_name,
            "email" => $email,
            "phone" => $phone,
            "zone" => $zone,
            "password" => $password
        ]);

        if (!$created) {
            return [
                "status" => "error",
                "message" => "Signup failed"
            ];
        }

        return [
            "status" => "success",
            "message" => "Signup successful"
        ];
    }

    // =======================
    // LOGIN
    // =======================
    public function login($data)
{
    try {

        $email = $data['email'] ?? null;
        $password = $data['password'] ?? null;

        // Validate input
        if (!$email || !$password) {
            return [
                "status" => "error",
                "message" => "Missing fields"
            ];
        }

        // Find user
        $user = $this->user->findByEmail($email);

        if (!$user) {
            return [
                "status" => "error",
                "message" => "Invalid credentials"
            ];
        }

        // Verify password
        if (!password_verify($password, $user["password"])) {
            return [
                "status" => "error",
                "message" => "Invalid credentials"
            ];
        }

        // Safe session start
        if (session_status() === PHP_SESSION_NONE) {
            session_start();
        }

        $_SESSION["user"] = [
            "id" => $user["id"],
            "email" => $user["email"],
            "role" => $user["role"]
        ];

        return [
            "status" => "success",
            "message" => "Login successful",
            "user" => $_SESSION["user"]
        ];

    } catch (Throwable $e) {

        // 🚨 This prevents HTML error leakage (your current issue)
        http_response_code(500);

        return [
            "status" => "error",
            "message" => "Server error during login",
            "debug" => $e->getMessage()
        ];
    }
}
}