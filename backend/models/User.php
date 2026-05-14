<?php

class User {

    private $conn;
    private $table = "users";

    public function __construct($db) {
        $this->conn = $db;
    }

    // 🔍 FIND USER BY EMAIL (LOGIN)
    public function findByEmail($email) {

        $stmt = $this->conn->prepare("
            SELECT * FROM {$this->table}
            WHERE email = ?
            LIMIT 1
        ");

        $stmt->bind_param("s", $email);
        $stmt->execute();

        return $stmt->get_result()->fetch_assoc();
    }

    // 🆕 REGISTER RESIDENT
    public function create($data) {

        $hashedPassword = password_hash($data['password'], PASSWORD_DEFAULT);

        $stmt = $this->conn->prepare("
            INSERT INTO {$this->table}
            (full_name, email, phone, zone, password, role, status)
            VALUES (?, ?, ?, ?, ?, 'resident', 'active')
        ");

        $stmt->bind_param(
            "sssss",
            $data['full_name'],
            $data['email'],
            $data['phone'],
            $data['zone'],
            $hashedPassword
        );

        return $stmt->execute();
    }

    // 📥 GET RESIDENT PROFILE (OPTIONAL)
    public function getById($id) {

        $stmt = $this->conn->prepare("
            SELECT id, full_name, email, phone, zone, role, status
            FROM {$this->table}
            WHERE id = ?
            LIMIT 1
        ");

        $stmt->bind_param("i", $id);
        $stmt->execute();

        return $stmt->get_result()->fetch_assoc();
    }
}