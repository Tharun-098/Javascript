
function oneplus(x,y){
     return 1+(x+y)/2; //one type 
}
const sum=(p,q)=>{
    return p+q;  //another type also called arrow function
}
const hello=()=>{
     console.log("hi")//without parameter
     return "wtf" 
}
let v=hello();//calls the hello() function
let a=1;
let b=2;
let c=3;
console.log("One plus average of a and b is ",oneplus(a,b));
console.log("One plus average of b and c is ",oneplus(b,c));
console.log("One plus average of c and a is ",oneplus(c,a));
console.log(sum(7,9));
console.log(v)

//exercise
//1
const obj={
     harry:98,
     rohan:70,
     akash:7
}
for(let i in obj){
     console.log("The mark of "+i+" is "+obj[i])
}

//2
//similar to q1
//3

let cn=6;
let i;
while(i!=cn){
     i=prompt("enter the number:");
     console.log("try again");
}
console.log("You have entered correct number");

//4
function mean(x,y,z){
     console.log((x+y+z)/3);
}
mean(1,2,3)