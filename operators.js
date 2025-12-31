// arithmetic operators 
let a=45
let b=4
console.log("a+b=",a+b)
console.log("a-b=",a-b)
console.log("a/b=",a/b)
console.log("a*b=",a*b)
console.log("a**b=",a**b)
console.log("a++=",a++) //(45)does not print the incremented number but stores the value as incremented by 1(46)
console.log("++a=",++a)//it will shows incremented number  not like previous(47) 
console.log("a--=",a--)//similar to a++
console.log("--a=",--a)//similar to --a

//Assignment Operators
let c=20
let d=2
console.log("c=",c)
console.log("c+d=",c+=d)//c=c+d
console.log("c-d=",c-=d)//c=c-d
console.log("c*d=",c*=d)//c=c*d
console.log("c/d=",c/=d)//c=c/d
console.log("c%d=",c%=d)//c=c%d
console.log("c**d=",c**=d)//c=c**d

//Comparison Operators
let e=30
let f=30
console.log(e==f)
console.log(e!=f)
console.log(e===f)//it shows type of data equal
console.log(e!==f)//it shows tyoe of data not equal
e=79
f=80
console.log(e>f)
console.log(e<f)
console.log(e<=f)
console.log(e>=f)

//Logical Operators
console.log(e==f && f==e)//both are true prints true otherwise False
console.log(e==f || f==e)//any one are true prints true otherwise False
console.log(!false)//prints oppositely 



