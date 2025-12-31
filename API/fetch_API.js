//the below code for get 

//API(application programming interface) is interface for interacting between two programs.simply says to interact the client side program and server side program of stored data
let promise=fetch('https://emojihub.yurace.pro/api/all/group/animal-bird')//fetch(url,option)=in option you can give get,put(change),post methods of data
promise.then((value)=>{//it will return promise
    //console.log(value.ok)//boolean value,true if http status code is 200-299 otherwise false
    //console.log(value.status)//http status code
    //console.log(value.text())//return as text in result of promise
    //console.log(value.headers)//it will request to print header
    console.log( value.json())//json() returns the value as json object only use anyof one does not use two of json and text
//after fetch you need to convert the api into json()
//json-javascript object notation it is a text format for storing and transporting data from client to server and server to client
}).then((value1)=>{
    console.log(value1[1].group)
})

//json.parse() for converting string into object
//json.stringify() for converting object into string
 let a=`
 {
 "name":"tharun"
 }`
 let b=JSON.parse(a)
 let c=JSON.stringify(c)
 console.log(b)