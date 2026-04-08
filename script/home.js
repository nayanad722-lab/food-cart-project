let profile=document.querySelector('#profileimg')
console.log(profile);

let storedData=JSON.parse(localStorage.getItem('userData'))
console.log(storedData);

let personimage=storedData.image
//print img url
console.log(personimage); 

//set this url in img tag inside src=""
//for displaying in web page
profile.src=`${personimage}`