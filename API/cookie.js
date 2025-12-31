//cookie is a small file of information like login credential
//you will allow the cookie it will save the data next time you will visit automatically login or autoupdate 
//it is like key-value pair
console.log(document.cookie)
document.cookie="name=harry123"
document.cookie="name2=harry12345"
document.cookie="name3=harry"
let key=prompt()
let value=prompt()
document.cookie=`${encodeURIComponent(key)}=${encodeURIComponent(value)}`//without encodecomponent does not accept special symbols
console.log(document.cookie)