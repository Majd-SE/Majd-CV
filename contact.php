<?php
if ($_SERVER["REQUEST_METHOD"] !== "POST") {
    header("Location: index.php");
    exit;
}

$name = trim($_POST["name"] ?? "");
$email = trim($_POST["email"] ?? "");
$message = trim($_POST["message"] ?? "");

if ($name === "" || $email === "" || $message === "") {
    header("Location: index.php?status=error");
    exit;
}

if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
    header("Location: index.php?status=error");
    exit;
}

$to = "majdalmajali099@email.com"; // ضع ايميلك الحقيقي هنا
$subject = "New Portfolio Contact Message";

$emailBody  = "Name: " . $name . "\n";
$emailBody .= "Email: " . $email . "\n\n";
$emailBody .= "Message:\n" . $message . "\n";

$headers  = "From: " . $email . "\r\n";
$headers .= "Reply-To: " . $email . "\r\n";
$headers .= "Content-Type: text/plain; charset=UTF-8\r\n";

if (mail($to, $subject, $emailBody, $headers)) {
    header("Location: index.php?status=success");
} else {
    header("Location: index.php?status=error");
}
exit;
?>
