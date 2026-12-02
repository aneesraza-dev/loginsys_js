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
            "name":"basit",
            "email":"basit@gmail.com",
            "username":"basit123",
            "password":"basit123@"
            
    },
      {
        "name":"abdullah",
        "email":"abdullah@gmail.com",
        "username":"abdullah123",
        "password":"abdullah123@"

    },
    {
        "name":"shoul",
        "email":"shoul@gmail.com",
        "username":"shoul123",
        "password":"shoul123@"
        
    }

];
let loginbtn = document.querySelector("#login");

loginbtn.addEventListener("click",function(){
    let emailinput = document.querySelector("#email").value;
    let password = document.querySelector("#password").value;
    let is_found = false;
    let is_found_data = [];
     for(let i =0;i<data.length;i++){
        if(emailinput == data[i]["email"]){
           
           is_found=true;
           is_found_data.push(data[i]);
           break;
        }
        
    }   
    if(is_found){

        console.log(is_found_data[0]["name"] );
    }else{

        console.log("invalid email:"+emailinput);
    }
  
});
 



