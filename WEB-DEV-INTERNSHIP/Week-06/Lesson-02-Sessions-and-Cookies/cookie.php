
<?php

setcookie("username", "Tahira Ayaz", time() + 3600, "/");

echo "Cookie has been created!";

echo "<br>";

if (isset($_COOKIE["username"])) {
    echo "Welcome, " . $_COOKIE["username"];
} else {
    echo "Cookie not found!";
}

?>
