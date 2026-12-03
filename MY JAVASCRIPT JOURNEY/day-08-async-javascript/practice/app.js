
console.log("First");

console.log("Second");

console.log("Third");



console.log("First");

setTimeout(function() {
    console.log("Second");
}, 2000);

console.log("Third");

                    // setTimeout()

console.log("Welcome!");

setTimeout(function() {
    console.log("JavaScript Student!");
}, 3000);

console.log("Keep Learning!");

                // Function Reference & Callback Function

function showMessage() {
    console.log("Hello Students!");
}

setTimeout(showMessage, 3000);

function sayHello() {
    console.log("Welcome to our JavaScript journey !");
}

setTimeout(sayHello, 2000);

                // setInterval()

setInterval(function() {
    console.log("I am learning JavaScript!");
}, 3000);

                 // Start and Stop Timer

let timer1;

document.getElementById("start").addEventListener("click", function() {

    timer1 = setInterval(function() {
        console.log("Timer is Running!");
    }, 1000);

});

document.getElementById("stop").addEventListener("click", function() {

    clearInterval(timer1);
    console.log("Timer Stopped!");

});


              // setInterval() with innerHTML


let count = 0;
let timer = null;

function startCounter() {


    if (timer !== null) {
        return;
    }

    timer = setInterval(function() {

        count++;

        document.getElementById("counter").innerHTML = count;

    }, 1000);
}

// Start Button
document.getElementById("start").addEventListener("click", function() {
    startCounter();
});

// Stop Button
document.getElementById("stop").addEventListener("click", function() {

    clearInterval(timer);
    timer = null;

});

// Reset Button
document.getElementById("reset").addEventListener("click", function() {

    count = 0;

    document.getElementById("counter").innerHTML = count;

});