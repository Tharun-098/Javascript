//prompt function ask the question to user in chrome console and print given answer
//alert function print(alerts aor warning) the given information inside alert function in browser console to user
 
let a=prompt("Hey what's your age?") 
a=Number.parseInt(a)
if(a<9){
    alert("You are a kid")   //If part
}
else if(a>9 && a<18){
    alert("you are now kid and drive after 18 age")  //If else if part
}
else{
    alert("valid age")   //If else part
}


//exercises
//1
 
let age=prompt("what's your age?");
age=Number.parseInt(age);
// let age=5;
if(age>=10 && age<=20){
    alert("your age lies between 10 and 20")
    // console.log("your age lies between 10 and 20");
}
else{
    alert("your age not lies between 10 and 20")
    // console.log("your age not lies between 10 and 20");
}

//2

// let program="React Js";
 
let program=prompt("Your programming Language");
switch(program){
    case 'html':
        // console.log("foundation of website");
        alert("foundation of website");
        break;
    case 'css':
        // console.log("style of website");
        alert("style of website");
        break;
    case 'Javascript':
        // console.log("react of elements  of website");
        alert("react of elements  of website");
        break;
    default:
        // console.log("Programming languages of website");
        alert("Programming languages of website");
}

//5
 
let age1=67
let a1=(age1>18)?"can drive":"cannot drive"; //ternary Operator
console.log(a1)

//3

let number=prompt("enter the number");
number=Number.parseInt(number);
if(number%2==0 && number%3==0){
    alert("Divisible by 2 and 3");
}
else{
    alert("Not Divisible by 2 and 3");
}

//4
let number1=prompt("enter the number");
number1=Number.parseInt(number1);
if(number1%2==0 || number%3==0){
    alert("either Divisible by 2 and 3");
}
else{
    alert("Not either  Divisible by 2 and 3");
}


//2


for(let i=0;i<10;i++){
    let p1=prompt("enter your choice snake,gun or water:")
    confirm("are you sure")
    let p2=prompt("enter your choice snake,gun or water:")
    confirm("are you sure")
    var k=0
    var j=0
    if(p1=="snake" && p2=="gun"){
        alert("p2 wins p1")
        j++
    }
    else if(p1=="snake" && p2=="water"){
        alert("p1 wins p2")
        k++
    }
    else if(p1=="gun" && p2=="snake"){
        alert("p1 wins p2")
        k++
    }
    else if(p1=="gun" && p2=="water"){
            alert("p2 wins p1")
            j++
    }
    else if(p1=="water" && p2=="gun"){
        alert("p1 wins p2")
        k++
    }    
    else if(p1=="water" && p2=="snake"){
        alert("p2 wins p1")
        j++
    }
    else{
        alert("same")
    }
}
if(k==10){
    alert("p1 wins")
}
else{
    alert("p2 wins")
}