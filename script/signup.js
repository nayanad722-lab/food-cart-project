let myform=document.querySelector('form')
console.log(myform);

// myform.onsubmit
// Event handler
// Runs when form is submitted
// Without this → JS won’t run on submit

myform.onsubmit=(e)=>{

    // If removed: Page refreshes Data lost
    e.preventDefault()
    // console.log("form submitted");

    let inputBox=document.querySelectorAll('input')
    // It prints the entire NodeList
    console.log(inputBox);

    //create one duplicate object i.e. empty used to store key-value pairs
    let formData={}

    // input is just a variable name
    // forEach go through that collection one by one
    inputBox.forEach((input)=>{
        console.log(input)
        formData[input.name]=input.value
    })
    console.log(formData);

    // localStorage only stores strings

    let jsonData=JSON.stringify(formData)
    console.log(jsonData);

    localStorage.setItem('userData',jsonData)
    alert("User registered successfully")
    window.location.href='../login.html'
}

//?Work Flow

// User clicks submit
// Event triggers
// Stop reload
// Collect all inputs
// Store in object
// Convert to string
// Save in localStorage
// Show success message
// Redirect