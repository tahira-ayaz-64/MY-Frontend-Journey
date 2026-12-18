<!DOCTYPE html>
<html>

<head>
    <title>Safe PHP Form</title>
</head>

<body>

    <h1>My First PHP Form</h1>

    <form method="POST" action="">

        <label>Enter your name:</label>
        <input type="text" name="username">

        <button type="submit">Submit</button>

    </form>

    <?php

    if ($_SERVER["REQUEST_METHOD"] === "POST") {

        $name = trim($_POST["username"] ?? "");

        if (empty($name)) {

            echo "<p>Please enter your name!</p>";
        } else {

            $safeName = htmlspecialchars($name, ENT_QUOTES, "UTF-8");

            echo "<h2>Welcome, $safeName!</h2>";
        }
    }

    ?>

</body>

</html>