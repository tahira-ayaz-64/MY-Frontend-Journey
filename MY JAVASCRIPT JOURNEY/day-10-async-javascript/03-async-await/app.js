let promiseThree = new Promise(function(resolve, reject) {

    resolve("Data Received Successfully!");

});

async function getData() {

    let result = await promiseThree;

    console.log(result);

}

getData();