
let myPromiseone = new Promise(function(resolve, reject) {

    let marks = 80;

    if (marks >= 50) {
        resolve("You Passed!");
    } 
    else {
        reject("You Failed!");
    }

});

console.log(myPromiseone);

// .then() and .catch()


let promiseTwo = new Promise(function(resolve, reject) {

    let marks = 80;

    if (marks >= 50) {
        resolve("You Passed!");
    } else {
        reject("You Failed!");
    }

});

promiseTwo
    .then(function(result) {
        console.log(result);
    })
    .catch(function(error) {
        console.log(error);
    });