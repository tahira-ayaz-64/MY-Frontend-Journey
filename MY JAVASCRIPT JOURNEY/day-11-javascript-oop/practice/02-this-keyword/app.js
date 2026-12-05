let laptop = {
    brand: "Dell",
    price: 180000,

    showDetails: function() {
        console.log(this.brand);
        console.log(this.price);
    }
};

laptop.showDetails();

               // this in Normal Function vs Arrow Function

let car = {
    brand: "Toyota",

    normalFunction: function() {
        console.log("Normal:", this.brand);
    },

    arrowFunction: () => {
        console.log("Arrow:", this.brand);
    }
};

car.normalFunction();
car.arrowFunction();