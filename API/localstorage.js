localStorage.setItem("name","harry")
//cookies and localstorage saves the data in key value pairs
//cookies are stored data with each request and also close the page open the page again existed cookies are deleted 
//but localstorage saves the data with not each request and also close the page open the page again the datas are not deleted
//example same prompt for cookies and localstorage the datas are entered stored in local storage but in each time open the page the existed datas are saved
let key=prompt("enter the key:")
let value=prompt("enter the value:")
localStorage.setItem(key,value)//stores the data in local storage
console.log(`the value is ${key} at ${localStorage.getItem(key)}`)//get the value of given key
//the value is modified in the case of same key with different value
if(key==='color'){
    localStorage.removeItem(key)//removes the key-value pair from localstorage
}
if(key==="vehicle"){
    localStorage.clear()//deletes the entire data values
}
console.log(localStorage.key(0))//get the key of given index
console.log(localStorage.length)//length of the storage