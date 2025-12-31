//destructuring assignment is used to unpack the values from array,properties from objects into an distinct variables 
let arr=[1,2,3,4,5,6,7]
//usually use the index value of array to assign the value of variables
//let a=arr[0]
//let b=arr[1]
//this will increase the line of code and not efficient so use destructuring
let [a,b,c,d,...rest]=arr
console.log(a,b,c,d,rest)//rest is for using ignoring values of array values (i.e)not used for variables.it is in the form of array
//let [a, ,b,...rest]=arr//if the empty variable is declared the value corresponding to that variable is disappeared
//console.log(a,b,rest)
let obj={x:1,y:2}
let {x,y}=obj
console.log(x,y)

//spread operator
//(...)copies the whole value of arrayor object into another array or object
let arr1=[1,2,3]
let obj1={...arr1}
console.log(obj1)//returns as key value object
function add(n1,n2,n3){
    return n1=+n2+n3
}
console.log(add(...arr1))

let obj2={
    name:"tharun",
    address:"xyz",
    age:21
}
console.log({...obj2,name:'john'})//you want to override the value of property in object use after 
//console.log({name:'john',...obj2})//before will override does not work,this statement prints the given object value
 

const u="the",v="no"
const w={u,v}
console.log(u,v)

function myFunction(v, w, x, y, z) {
    console.log( v,w,x,y,z)                                 
}
const args = [0, 1];
myFunction(-1, ...args, 2, ...[3])
