//for loops

 
for(let i=0;i<10;i++){
    console.log(i);
}
for(let j=10;j>0;j--){
    console.log(j);
}

//add n naturals numbers
 
let no=prompt("enter the number:");
let sum=0;
n=Number.parseInt(n);
for(let i=0;i<=n;i++){
    sum=sum+i;
}
alert(sum);


//for in loop
//in prints key in object
 
let obj={
    harry:90,
    shubh:45,
    ritika:60,
    shiv:23,
    shiva:20
}
for(let a in obj){
    console.log(a); //it is only print key value
    console.log("marks of "+ a +" is "+ obj[a]);  //it shows value also obj[a]
}


//for of loop
//of print value in object
 
for(let a of "tharun"){
    console.log(a);  //it prints value of string incase use "in" instead of "of" print key value like 1,2,...
}
for(let a in "tharun"){
    console.log(a);  //it prints value of string incase use "in" instead of "of" print key value like 1,2,...
}


//while loop

let n=prompt("enter the number:");
n=Number.parseInt(n);
let i=0;
while(i<n){
    console.log(i);
    i++;
}

//do while loop

let n1=prompt("enter the number:");
n1=Number.parseInt(n);
let j=0;
do{
    console.log(j);
    j++;
}while(j<n1)

