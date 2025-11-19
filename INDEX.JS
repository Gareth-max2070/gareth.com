document.getElementById("sign-up").addEventListener("submit",(event)=>{ 
    event.preventDefault()
   let name = document.getElementById("name").value.trim();

let age = document.getElementById("number").value.trim();

let email = document.getElementById("email").value.trim();

let password = document.getElementById("password").value;

let confirmpassword = document.getElementById("confirm-password").value;

let message = document.getElementById("message");

if(name === ""){
    message.textContent= "Name is required"
    message.style.color="red"
    return;
}
if(name.length<3){
    message.textContent="minimum character limit is 3";
    message.style.color="red"
    return;
}
if(email === ""){
    message.textContent= "email is required"
    message.style.color="red"
    return;
}
if(age === ""||isNaN(age)||age < 18){
    message.textContent= "Age is required and must be 18 and above";
    message.style.color="red"
    return;
}

if(password === ""||confirmpassword ===""){
    message.textContent= "password fields cannot be empty";
    message.style.color="red"
    return;
}
l
if(password !==confirmpassword){
message.textContent="password don't match";
message.style.color="red"
return;
}

message.textContent="Registration was successful"
message.style.color="green";


})




