// >>>>>>>>>>>> Password Generator <<<<<<<<<<<<<<
let passwordBox = document.getElementById("password");
let upper = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
let lower = "abcdefghijklmnopqrstuvwxyz";
let number = "0123456789";
let symbole = "@#$%^&*)(_+~|{}[]<>/-=";

const allCha = upper + lower + number + symbole ;

function create(){
    let password = '';
    password += upper[Math.floor( Math.random()* upper.length)];
    password += lower[Math.floor( Math.random()* lower.length)];
    password += number[Math.floor( Math.random()* number.length)];
    password += symbole[Math.floor( Math.random()* symbole.length)];

    while(password.length < 12){
        password += allCha[Math.floor( Math.random()* allCha.length)];
    }
    passwordBox.value = password;
}

function change(){
   passwordBox.type="text";
}
