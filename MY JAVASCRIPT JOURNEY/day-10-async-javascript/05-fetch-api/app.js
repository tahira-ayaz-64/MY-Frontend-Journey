fetch("https://jsonplaceholder.typicode.com/users/2")

    .then(response => response.json())

    .then(data => {
        console.log(data.name);
        console.log(data.email);
        console.log(data.username);
       console.log(data.phone);
    });


                    // Fetch Data on Webpage


    let userData = document.getElementById("user-data");

fetch("https://jsonplaceholder.typicode.com/users/1")

    .then(response => response.json())

    .then(data => {
        userData.innerHTML = `
            <h2>${data.name}</h2>
            <p>${data.email}</p>
            <p>${data.username}</p>
        `;
    })

    .catch(error => {
        userData.textContent = "Failed to load data!";
    });
    

              // POST JavaScript Code

let newUser = {
    name: "Tahira",
    email: "tahira@example.com"
};

fetch("https://jsonplaceholder.typicode.com/users", {

    method: "POST",

    headers: {
        "Content-Type": "application/json"
    },

    body: JSON.stringify(newUser)

})

.then(response => response.json())

.then(data => {
    console.log("User Created:", data);

    console.log("Name:", data.name);
    console.log("Email:", data.email);
})

.catch(error => {
    console.log("Error:", error);
});