<?php
session_start();

// 1. Connect to SQLite database
try {
    $pdo = new PDO("sqlite:" . __DIR__ . "/guestbook.sqlite");
    $pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);

    // 2. Create table
    $pdo->exec("
        CREATE TABLE IF NOT EXISTS messages (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            name TEXT NOT NULL,
            body TEXT NOT NULL
        )
    ");
} catch (PDOException $e) {
    die("Database error: " . $e->getMessage());
}

// 3. Get temporary session data
$errors = $_SESSION["errors"] ?? [];
$name = $_SESSION["old_name"] ?? "";
$body = $_SESSION["old_body"] ?? "";
$success = $_SESSION["success"] ?? "";

// Clear session data after retrieving it
unset(
    $_SESSION["errors"],
    $_SESSION["old_name"],
    $_SESSION["old_body"],
    $_SESSION["success"]
);

// 4. Handle form submission
if ($_SERVER["REQUEST_METHOD"] === "POST") {

    $name = trim($_POST["name"] ?? "");
    $body = trim($_POST["body"] ?? "");

    $errors = [];

    // Validate name
    if ($name === "") {
        $errors[] = "Name is required.";
    } elseif (mb_strlen($name) < 3) {
        $errors[] = "Name must be at least 3 characters.";
    } elseif (mb_strlen($name) > 50) {
        $errors[] = "Name must not exceed 50 characters.";
    }

    // Validate message
    if ($body === "") {
        $errors[] = "Message is required.";
    } elseif (mb_strlen($body) < 5) {
        $errors[] = "Message must be at least 5 characters.";
    } elseif (mb_strlen($body) > 500) {
        $errors[] = "Message must not exceed 500 characters.";
    }

    // 5. If validation fails, save errors in session
    if (!empty($errors)) {

        $_SESSION["errors"] = $errors;
        $_SESSION["old_name"] = $name;
        $_SESSION["old_body"] = $body;

        header("Location: index.php");
        exit;
    }

    // 6. Save valid data using prepared statement
    $stmt = $pdo->prepare(
        "INSERT INTO messages (name, body) VALUES (?, ?)"
    );

    $stmt->execute([$name, $body]);

    // Save success message in session
    $_SESSION["success"] = "Your message has been saved successfully!";

    // Redirect after successful submission
    header("Location: index.php");
    exit;
}

// 7. Get latest messages
$stmt = $pdo->query(
    "SELECT * FROM messages ORDER BY id DESC"
);

$messages = $stmt->fetchAll(PDO::FETCH_ASSOC);

?>

<!DOCTYPE html>
<html lang="en">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>My Guestbook</title>
</head>

<body>

    <h1>Welcome to My Guestbook</h1>

    <p>Leave your name and message below.</p>

    <!-- Success message -->
    <?php if ($success !== ""): ?>
        <p style="color: green;">
            <?= htmlspecialchars($success, ENT_QUOTES, "UTF-8") ?>
        </p>
    <?php endif; ?>

    <!-- Validation errors -->
    <?php if (!empty($errors)): ?>
        <div style="color: red;">
            <h3>Please fix these errors:</h3>

            <ul>
                <?php foreach ($errors as $error): ?>
                    <li>
                        <?= htmlspecialchars($error, ENT_QUOTES, "UTF-8") ?>
                    </li>
                <?php endforeach; ?>
            </ul>
        </div>
    <?php endif; ?>

    <!-- Guestbook form -->
    <form method="POST">

        <label>Your Name:</label>
        <br>

        <input
            type="text"
            name="name"
            maxlength="50"
            value="<?= htmlspecialchars($name, ENT_QUOTES, "UTF-8") ?>">

        <br><br>

        <label>Your Message:</label>
        <br>

        <textarea
            name="body"
            maxlength="500"><?= htmlspecialchars($body, ENT_QUOTES, "UTF-8") ?></textarea>

        <br><br>

        <button type="submit">Submit Message</button>

    </form>

    <hr>

    <!-- Display saved messages -->
    <h2>Latest Messages</h2>

    <?php if (empty($messages)): ?>

        <p>No messages yet. Be the first to leave one!</p>

    <?php else: ?>

        <?php foreach ($messages as $message): ?>

            <div>
                <h3>
                    <?= htmlspecialchars($message["name"], ENT_QUOTES, "UTF-8") ?>
                </h3>

                <p>
                    <?= nl2br(htmlspecialchars($message["body"], ENT_QUOTES, "UTF-8")) ?>
                </p>

                <hr>
            </div>

        <?php endforeach; ?>

    <?php endif; ?>

</body>

</html>