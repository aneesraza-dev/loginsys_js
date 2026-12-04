//LOCAL STORAGE
/* 
1) SetItem()
2) GetItem()
3) RemoveItem()
4) Clear()
*/
// console.log("abdullah");
// localStorage.setItem("name","Abdullah");
// localStorage.setItem("age",20);
// localStorage.setItem("is_gender_male",true);

// console.log(localStorage.getItem("name"));
// console.log(localStorage.getItem("age"));
// console.log(localStorage.getItem("is_gender_male"));


// localStorage.removeItem("name");
// localStorage.removeItem("age");
// localStorage.removeItem("is_gender_male");

// localStorage.clear();
let data = [
    {
        "name": "basit",
        "email": "basit@gmail.com",
        "username": "basit123",
        "password": "basit123@"

    },
    {
        "name": "abdullah",
        "email": "abdullah@gmail.com",
        "username": "abdullah123",
        "password": "abdullah123@"

    },
    {
        "name": "shoul",
        "email": "shoul@gmail.com",
        "username": "shoul123",
        "password": "shoul123@"

    },
    {
        "name": "hadi",
        "email": "hadi@gmail.com",
        "username": "hadi123",
        "password": "hadi123@"

    }

];
let loginbtn = document.querySelector("#login");
let loginform = document.getElementById("login-form");
let dashboard = document.getElementById("dasbhoard");
let userlogin = false;
let is_found = false;
let is_found_data = [];
let userdata = JSON.parse(localStorage.getItem("userdata"));
// let userdata = localStorage.getItem("userdata");

loginbtn.addEventListener("click", function () {
    let emailinput = document.querySelector("#email").value;
    let password = document.querySelector("#password").value;
    for (let i = 0; i < data.length; i++) {
        if (emailinput == data[i]["email"] && password == data[i]["password"]) {

            is_found = true;
            is_found_data.push(data[i]);
            break;
        }

    }
    if (is_found) {
        localStorage.setItem("userdata", JSON.stringify(is_found_data));
        userlogin = true;
        window.location.href = "";
    } else {

        alert("invalid Data: " + emailinput);
    }

});


if (localStorage.getItem("userdata") != null) {
    loginform.style.display = "none";
    dashboard.style.display = "block";
    let heading = document.getElementsByClassName("name");
    let username = document.querySelector(".username");
    let email = document.querySelector(".email");
    for(let i=0;i<heading.length;i++){
        heading[i].innerHTML =userdata[0]["name"]; 
    }
    username.innerHTML= userdata[0]["username"];
    email.innerHTML= userdata[0]["email"];

    let logout = document.getElementById("logout");
    logout.addEventListener("click", function () {
        localStorage.removeItem("userdata");
        userlogin = true;
        window.location.href = "";

    });





}
else {
    dashboard.style.display = "none";
    loginform.style.display = "block";
}





