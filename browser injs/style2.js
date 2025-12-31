// var a=10;
// var b=2;
// console.log(a+b);
//1,2,3
let b=true;
while(b){
let a=prompt("enter the age:")
a=Number.parseInt(a);
if(a>=18){
    alert("you can drive")
}
else if(a<18 && a>=1){
    alert("you cannot drive")
}
else{
    console.error("negative number");
}
confirm("do you want again")
}
//4
let number=prompt("enter the number:")
number=Number.parseInt(numberjkkkm)
if(number>4){
    location.href="https://www.google.com";
}
else{
    console.log("number is less than 4")
}
//5
let clr=prompt("enter the colour:");
document.body.style.background=clr;