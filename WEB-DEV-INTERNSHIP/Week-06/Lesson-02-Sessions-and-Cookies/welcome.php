<?php

session_start();

if (isset($_SESSION["username"])) {
    echo "Welcome, " . $_SESSION["username"];
} else {
    echo "No session found!";
}

?>

<br>
<a href="index.php">Go Back to Home</a>

<br>
<a href="logout.php">Logout</a>