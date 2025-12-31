//lexical scoping-inner function access the variables outside the inner function block
let a=100;
function outer(){
    let j="bread"
    function inner() {
        let i="jam"
        console.log(j)
        console.log(i)
        console.log(a)
    }
    inner()
}
outer()
//Closure-it is a function having access to the parent scope,even after the parent function has closed
function add(x){
    return function add1(y) {
        return x+y;
    }
}
let c=add(10)//10 is constant because it is closure
console.log(c(5))
console.log(c(20))

function increment(){
    let count=0;
    return function inner(){
        count+=1;
        console.log(count);
    }
}
const inc=increment();
inc();
inc();
inc();