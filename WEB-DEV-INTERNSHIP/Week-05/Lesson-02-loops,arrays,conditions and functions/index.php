             // 1. PHP Conditions

             <?php
                $age = 20;
                if ($age >= 18) {
                    echo "You are eligible to vote.";
                } else {
                    echo "You are not eligible to vote.";
                }

                echo "<br>";
                $marks = 75;

                if ($marks >= 80) {
                    echo "Excellent";
                } elseif ($marks >= 60) {
                    echo "Good";
                } elseif ($marks >= 40) {
                    echo "Pass";
                } else {
                    echo "Fail";
                }


                // 2: Loops in PHP

                // FOR LOOP 

                for ($i = 1; $i <= 5; $i++) {
                    echo $i . "<br>";
                }


                // While Loop

                $i = 1;

                while ($i <= 5) {
                    echo $i . "<br>";
                    $i++;
                }



                //  Foreach Loop in PHP



                $fruits = ["Apple", "Banana", "Mango", "Orange"];

                foreach ($fruits as $fruit) {
                    echo $fruit . "<br>";
                }


                // 3. Arrays in PHP

                $fruits = ["Apple", "Banana", "Mango"];

                echo $fruits[0] . "<br>";
                echo $fruits[1] . "<br>";
                echo $fruits[2];
                $fruits[] = "Orange";
                $fruits[1] = "Grapes";

                // Associative Arrays in PHP


                $student = [
                    "name" => "Sara",
                    "age" => 21,
                    "semester" => 5,
                    "city" => "Muzaffarabad"
                ];

                echo $student["name"] . "<br>";
                echo $student["age"] . "<br>";
                echo $student["semester"] . "<br>";
                echo $student["city"];


                $student["age"] = 22;       // Update
                $student["skills"] = "PHP"; // New key add


                // Multidimensional Arrays in PHP



                $students = [
                    [
                        "name" => "Sara",
                        "age" => 21,
                        "semester" => 5
                    ],
                    [
                        "name" => "Ali",
                        "age" => 22,
                        "semester" => 6
                    ],
                    [
                        "name" => "Ayesha",
                        "age" => 20,
                        "semester" => 4
                    ]
                ];

                echo $students[0]["name"] . "<br>";
                echo $students[1]["name"] . "<br>";
                echo $students[2]["name"];


                foreach ($students as $student) {
                    echo $student["name"] . "<br>";
                    echo $student["age"] . "<br>";
                    echo $student["semester"] . "<br>";
                }


                // 4. Functions in PHP

                function greet()
                {
                    echo "Welcome to PHP!";
                }

                greet();


                // Function Parameters in PHP

                function studentInfo($name, $semester)
                {
                    echo "Name: " . $name . "<br>";
                    echo "Semester: " . $semester . "<br>";
                }

                studentInfo("Sara", 5);
                studentInfo("Ali", 6);





                // Function with parameters and return

                function calculateMarks($english, $math, $computer)
                {
                    $total = $english + $math + $computer;

                    return $total;
                }

                // Function calls

                $totalMarks = calculateMarks(80, 75, 90);

                echo "Total Marks: " . $totalMarks . "<br>";

                $average = $totalMarks / 3;

                echo "Average Marks: " . $average;
