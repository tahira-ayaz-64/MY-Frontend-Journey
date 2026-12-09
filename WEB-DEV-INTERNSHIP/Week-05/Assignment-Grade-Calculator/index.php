<?php

$title = "Grade Calculator";
include "header.php";

$students = [
    [
        "name" => "Sara",
        "marks" => 85
    ],
    [
        "name" => "Ali",
        "marks" => 72
    ],
    [
        "name" => "Ayesha",
        "marks" => 90
    ],
    [
        "name" => "Hina",
        "marks" => 65
    ],
    [
        "name" => "Ahmed",
        "marks" => 55
    ]
];

function calculateGrade($marks)
{
    if ($marks >= 80) {
        return "A";
    } elseif ($marks >= 70) {
        return "B";
    } elseif ($marks >= 60) {
        return "C";
    } elseif ($marks >= 50) {
        return "D";
    } else {
        return "F";
    }
}

// Calculate Class Average
$totalMarks = 0;

foreach ($students as $student) {
    $totalMarks += $student["marks"];
}

$average = $totalMarks / count($students);

?>

<h2>Student Results</h2>

<table border="1" cellpadding="10">

    <tr>
        <th>Student Name</th>
        <th>Marks</th>
        <th>Grade</th>
    </tr>

    <?php foreach ($students as $student): ?>

        <tr>
            <td><?= $student["name"] ?></td>
            <td><?= $student["marks"] ?></td>
            <td><?= calculateGrade($student["marks"]) ?></td>
        </tr>

    <?php endforeach; ?>

</table>

<h3>Class Average: <?= $average ?></h3>

<?php include "footer.php"; ?>