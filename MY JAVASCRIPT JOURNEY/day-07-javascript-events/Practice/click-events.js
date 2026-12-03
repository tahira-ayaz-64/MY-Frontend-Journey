          // select buttons 

let singlebutton=document.getElementById("singleClick");
let doublebutton=document.getElementById("doubleClick");
singlebutton.addEventListener("click",function(){
    console.log("You clicked the button!");
});
doublebutton.addEventListener("dblclick",function(){
    console.log("You double clicked the button!");
});