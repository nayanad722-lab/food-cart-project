let myform=document.querySelector('form')
console.log(myform);

myform.onsubmit=(e)=>{
    e.preventDefault()
    let email=document.querySelectorAll('input')[0].value
    let password=document.querySelectorAll('input')[1].value
    // OR
    // let email = document.getElementById('email').value
    // let password = document.getElementById('psw').value
    console.log(email);
    console.log(password);



    // Object = real items 📦
    // JSON string = packed box 📦 with label
    // To store → pack it
    // To use → unpack it


    let storedData = JSON.parse(localStorage.getItem('userData'))
    console.log(storedData);
    //if -- Checks if data exists(If user never signed up)
    if(storedData){
        if(email===storedData.email && password===storedData.password){
            alert("Login Successfully")
            window.location.href='../Homepage.html'
        }else{
            alert("Invalid user")
        }
    }



}


// ? WORK FLOW

// User enters email & password
// Prevent reload
// Get input values
// Get stored signup data
// Convert to object
// Compare values
// If match → login success
// Else → invalid user


