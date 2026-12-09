
<?php

echo "Hello World!";
echo "<br>";
echo "I am learning PHP";
echo "<br>";

// 1. Data Types

$name = "Tahira Ayaz";
$age = 20;
$city = "Abbaspur";
$address = null;
$skill = ["HTML", "CSS", "PHP"];

echo $name . "<br>";
echo $age . "<br>";
echo $city . "<br>";
echo $skill[0] . "<br>";

var_dump($address);
echo "<br>";

echo "My name is " . $name . "<br>";

// 2. PHP Constants

$name = "Tahira";
$name = "Sara";

echo $name . "<br>";

define("UNIVERSITY", "MUST");
define("COURSE", "Software Engineering");

echo UNIVERSITY . "<br>";
echo COURSE;
echo "<br>";


// 3. PHP Operators

$a = 10;
$b = 5;
echo $a + $b;
echo "<br>";
echo $a - $b;
echo "<br>";
echo $a * $b;
echo "<br>";
echo $a % $b;


// 4.Comparison Operators


$a = 10;
$b = 5;

var_dump($a > $b);
echo "<br>";

var_dump($a == $b);
echo "<br>";

var_dump($a != $b);
echo "<br>";

var_dump($a === "10");

// 5. PHP Logical Operators

// AND (&&)

$age = 20;

var_dump($age >= 18 && $age <= 25);

// OR (||)



$marks = 40;

var_dump($marks >= 50 || $marks >= 35);

// NOT (!)


$is_student = true;

var_dump(!$is_student);
