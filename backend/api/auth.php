<?php
require_once '../config.php';

$action = $_GET['action'] ?? '';

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $data = json_decode(file_get_contents("php://input"), true);

    if ($action === 'register') {
        $email = $data['email'] ?? '';
        $password = password_hash($data['password'] ?? '', PASSWORD_DEFAULT);
        $full_name = $data['full_name'] ?? '';
        $role = $data['role'] ?? 'student';
        $uni_id = $data['university_id'] ?? null;
        $nic = $data['nic'] ?? null;

        try {
            $stmt = $conn->prepare("INSERT INTO users (email, password, full_name, role, university_id, nic) VALUES (?, ?, ?, ?, ?, ?)");
            $stmt->execute([$email, $password, $full_name, $role, $uni_id, $nic]);
            echo json_encode(["message" => "Registration successful"]);
        } catch (PDOException $e) {
            http_response_code(400);
            echo json_encode(["error" => "Registration failed: " . $e->getMessage()]);
        }
    } 
    
    elseif ($action === 'login') {
        $email = $data['email'] ?? '';
        $password = $data['password'] ?? '';

        $stmt = $conn->prepare("SELECT * FROM users WHERE email = ?");
        $stmt->execute([$email]);
        $user = $stmt->fetch(PDO::FETCH_ASSOC);

        if ($user && password_verify($password, $user['password'])) {
            unset($user['password']); // Don't send password back
            echo json_encode(["message" => "Login successful", "user" => $user]);
        } else {
            http_response_code(401);
            echo json_encode(["error" => "Invalid credentials"]);
        }
    }
}
?>
