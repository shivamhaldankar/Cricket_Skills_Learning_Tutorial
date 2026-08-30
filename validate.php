<?php
header('Content-Type: application/json');
$response = ['success' => false, 'message' => '', 'errors' => []];
if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    $response['message'] = 'Invalid request method.';
    echo json_encode($response);
    exit;
}
$data = json_decode(file_get_contents('php://input'), true);
if (!$data) {
    $response['message'] = 'No data provided in the request body.';
    echo json_encode($response);
    exit;
}
$action = $data['action'] ?? '';
$email = filter_var(trim($data['email'] ?? ''), FILTER_SANITIZE_EMAIL);
$password = $data['password'] ?? '';
$username = filter_var(trim($data['username'] ?? ''), FILTER_SANITIZE_STRING);
$errors = [];
if (empty($email)) {
    $errors['email'] = 'Email is required.';
} elseif (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
    $errors['email'] = 'Invalid email format.';
}
if (empty($password)) {
    $errors['password'] = 'Password is required.';
} elseif (strlen($password) < 8) {
    $errors['password'] = 'Password must be at least 8 characters long.';
}
if ($action === 'register') {
    if (empty($username)) {
        $errors['username'] = 'Username is required.';
    } elseif (strlen($username) < 3) {
        $errors['username'] = 'Username must be at least 3 characters long.';
    }
}
if (count($errors) > 0) {
    $response['message'] = 'Validation failed. Please correct the errors.';
    $response['errors'] = $errors;
} else {
    if ($action === 'register') {
        $response['success'] = true;
        $response['message'] = 'Registration successful! Please log in.';
        
    } elseif ($action === 'login') {
        $dummy_user = ['email' => 'test@example.com', 'password_hash' => password_hash('password123', PASSWORD_DEFAULT), 'username' => 'TestUser'];
        if ($email === $dummy_user['email']) {
            if (password_verify($password, $dummy_user['password_hash'])) {
                $response['success'] = true;
                $response['message'] = 'Login successful!';
                $response['user'] = ['username' => $dummy_user['username'], 'email' => $email];
            } else {
                $response['errors']['general'] = 'Invalid email or password.';
                $response['message'] = 'Login failed.';
            }
        } else {
            $response['errors']['general'] = 'Invalid email or password.';
            $response['message'] = 'Login failed.';
        }
        
    } else {
        $response['message'] = 'Action not specified or invalid.';
    }
}
echo json_encode($response);
?>