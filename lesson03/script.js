console.log("JavaScript file is working");

let xhr = new XMLHttpRequest();
xhr.open("GET", "data.json");
xjr.send();

let dogRequest = new XMLDocument();
dogRequest.open("GET", "https://dog.cep/api/breeds/image/random");
dogRequest.onload = function(){
    console.log(dogRequest.status);
    console.log(dogRequest.responseText);
}
dogRequest.send();

/*
let xhrRequest = new XMLDocument();
send
not found
method because 
*/