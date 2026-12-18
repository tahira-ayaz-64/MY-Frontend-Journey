<?php

try {
    // 1. Connect to database
    $pdo = new PDO("sqlite:" . __DIR__ . "/data.sqlite");

    $pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);

    // 2. Create messages table
    $pdo->exec("
        CREATE TABLE IF NOT EXISTS messages (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            name TEXT NOT NULL,
            body TEXT NOT NULL
        )
    ");

    // 3. Receive and save form data
    if ($_SERVER["REQUEST_METHOD"] === "POST") {

        $name = trim($_POST["name"] ?? "");
        $body = trim($_POST["body"] ?? "");

        if ($name !== "" && $body !== "") {

            // Prepared statement
            $stmt = $pdo->prepare(
                "INSERT INTO messages (name, body) VALUES (?, ?)"
            );

            $stmt->execute([$name, $body]);

            echo "<p>Message saved successfully!</p>";
        } else {
            echo "<p>Please fill in both fields.</p>";
        }
    }

    // 4. Read messages
    $messages = $pdo->query(
        "SELECT * FROM messages ORDER BY id DESC"
    );
} catch (PDOException $e) {
    die("Error: " . $e->getMessage());
}

?>

<!DOCTYPE html>
<html>

<head>
    <title>Message App</title>
</head>

<body>

    <h1>Send a Message</h1>

    <form method="POST">

        <label>Your Name:</label>
        <input type="text" name="name" required>

        <br><br>

        <label>Your Message:</label>
        <textarea name="body" required></textarea>

        <br><br>

        <button type="submit">Send Message</button>

    </form>

    <h2>All Messages</h2>

    <ul>
        <?php foreach ($messages as $row): ?>

            <li>
                <strong>
                    <?= htmlspecialchars($row["name"], ENT_QUOTES, "UTF-8") ?>
                </strong>:

                <?= htmlspecialchars($row["body"], ENT_QUOTES, "UTF-8") ?>
            </li>

        <?php endforeach; ?>
    </ul>

</body>

</html>