<?php

class Employee {

    private $conn;
    private $table = "users";

    public function __construct($db) {
        $this->conn = $db;
    }

    // 🧑‍🔧 CREATE EMPLOYEE
    public function createEmployee($data) {

        $hashedPassword = password_hash($data['password'], PASSWORD_DEFAULT);

        $stmt = $this->conn->prepare("
            INSERT INTO {$this->table}
            (full_name, email, phone, zone, password, role, status)
            VALUES (?, ?, ?, ?, ?, ?, 'active')
        ");

        $stmt->bind_param(
            "ssssss",
            $data['full_name'],
            $data['email'],
            $data['phone'],
            $data['zone'],
            $hashedPassword,
            $data['role']
        );

        return $stmt->execute();
    }

    // 📥 GET EMPLOYEES ONLY
    public function getEmployees() {

        $stmt = $this->conn->prepare("
            SELECT id, full_name, email, role, status, zone
            FROM {$this->table}
            WHERE role IN ('driver','collector')
            ORDER BY id DESC
        ");

        $stmt->execute();

        return $stmt->get_result()->fetch_all(MYSQLI_ASSOC);
    }
}