//hoisting means moves the declarations at the bottom to top
//the below function call is first written then function is written but it gives output not gives error because js hoisting 
console.log(a)
greet()
var greet=function(){
    console.log("Good morning")
}
var a=1;//if you use let it gives error as "Cannot access 'a' before initialization"
console.log(a)
//declarations only hoisted to the above not initaializtion
//let and var also plays a role in functions 
//let->Cannot access 'greet()' before initialization,var->greet is not a function