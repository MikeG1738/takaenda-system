<?php

require_once __DIR__ . "/../models/Employee.php";

class EmployeeController
{
    private $employee;

    public function __construct($db)
    {
        $this->employee = new Employee($db);
    }

    // ➕ CREATE EMPLOYEE
    public function createEmployee()
    {
        $data = json_decode(file_get_contents("php://input"), true);

        if (!$data) {
            echo json_encode([
                "status" => "error",
                "message" => "Invalid data"
            ]);
            return;
        }

        $success = $this->employee->createEmployee($data);

        echo json_encode([
            "status" => $success ? "success" : "error",
            "message" => $success ? "Employee created" : "Failed to create employee"
        ]);
    }

    // 📥 GET EMPLOYEES
    public function getEmployees()
{
    header("Content-Type: application/json");

    $employees = $this->employee->getEmployees();

    echo json_encode([
        "status" => "success",
        "data" => $employees
    ]);
}
}