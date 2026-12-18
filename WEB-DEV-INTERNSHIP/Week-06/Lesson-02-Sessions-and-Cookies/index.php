<?php
session_start();

if ($_SERVER["REQUEST_METHOD"] === "POST") {

    $name = trim($_POST["username"] ?? "");

    if (!empty($name)) {
        $_SESSION["username"] = $name;

        header("Location: welcome.php");
        exit;
    }
}
?>

<!DOCTYPE html>
<html>

<head>
    <title>Login Page</title>
</head>

<body>

    <h1>Welcome to My Website</h1>

    <form method="POST">
        <label>Enter your name:</label>

        <input type="text" name="username" required>

        <button type="submit">Submit</button>
    </form>

</body>

</html>