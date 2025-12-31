 // console.log("Hello world")
let a=7 //let usage  can be update but not redeclared again
console.log(a)
a=10  //  variable value can be change also during runtime
console.log(a)
var b="Tharun" //var usage
b=9
console.log(b)
const c=50 //const usage
console.log(c)
c=10   //this value cannot be changed during runtime because const(constant) is used
console.log(c)

{
    let a=10
    var b=20
    console.log(a) //a is printed because let keyword is local scope(i.e)defined inside the block
    console.log(b) //b is printed because var keyword is local scope (i.e)defined inside the block
}
console.log(a) //a is not printed because a is local scope it is only used inside let  defined block 
console.log(b)// b is printed var  is also a global scope (i.e)var is used inside and outside the block










//exercise
let str="Tharun"
console.log(str+3)
console.log(typeof str+3)
const item={
    tharun:7,
    Joshwa:8,
    Stalin:9,
    // "Stalin":1 value can be changed inside the object
}
item["rajaram"]="the"
console.log(item)
