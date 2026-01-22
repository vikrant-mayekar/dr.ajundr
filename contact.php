<?php
require 'config.php';
require 'vendor/autoload.php'; // You'll need to install PHPMailer via Composer

use PHPMailer\PHPMailer\PHPMailer;
use PHPMailer\PHPMailer\Exception;

header('Content-Type: application/json');

// Function to sanitize input
function sanitize_input($data) {
    $data = trim($data);
    $data = stripslashes($data);
    $data = htmlspecialchars($data);
    return $data;
}

// Check if it's a POST request
if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    try {
        // Get and sanitize form data
        $name = sanitize_input($_POST['name'] ?? '');
        $email = sanitize_input($_POST['email'] ?? '');
        $phone = sanitize_input($_POST['phone'] ?? '');
        $message = sanitize_input($_POST['message'] ?? '');

        // Validate required fields
        if (empty($name) || empty($email) || empty($message)) {
            throw new Exception('Name, email, and message are required');
        }

        // Create new PHPMailer instance
        $mail = new PHPMailer(true);

        // Server settings
        $mail->isSMTP();
        $mail->Host = SMTP_HOST;
        $mail->SMTPAuth = true;
        $mail->Username = SMTP_USERNAME;
        $mail->Password = SMTP_PASSWORD;
        $mail->SMTPSecure = PHPMailer::ENCRYPTION_STARTTLS;
        $mail->Port = SMTP_PORT;

        // Recipients
        $mail->setFrom(SMTP_USERNAME, 'Contact Form');
        $mail->addAddress(CONTACT_EMAIL);
        $mail->addReplyTo($email, $name);

        // Content
        $mail->isHTML(true);
        $mail->Subject = "New Contact Form Submission from $name";
        
        // Email body
        $body = "
        <h2>New Contact Form Submission</h2>
        <p><strong>Name:</strong> $name</p>
        <p><strong>Email:</strong> $email</p>
        ";

        if (!empty($phone)) {
            $body .= "<p><strong>Phone:</strong> $phone</p>";
        }

        $body .= "<p><strong>Message:</strong></p><p>" . nl2br($message) . "</p>";

        $mail->Body = $body;
        $mail->AltBody = strip_tags($body);

        // Send email
        $mail->send();

        // Return success response
        echo json_encode([
            'success' => true,
            'message' => 'Message sent successfully!'
        ]);

    } catch (Exception $e) {
        // Return error response
        http_response_code(500);
        echo json_encode([
            'success' => false,
            'message' => 'Failed to send message: ' . $e->getMessage()
        ]);
    }
} else {
    // Return error for non-POST requests
    http_response_code(405);
    echo json_encode([
        'success' => false,
        'message' => 'Method not allowed'
    ]);
}
?> 