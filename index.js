document.querySelector("#grandparent")
.addEventListener("click",(e) => {
  console.log("Grandparent clicked");
  e.stopPropagation();
}, true) //capture

document.querySelector("#parent")
.addEventListener("click",(e) => {
  console.log("Parent clicked");
  
}, true)  //bubble


document.querySelector("#child")
.addEventListener("click",(e) => {
  console.log("Child clicked");
//   e.stopPropagation();
}, true)  //bubble