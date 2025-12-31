 
//arrays
let a=[12,30,"Tharun",false,null];
console.log(a);
//how to access
console.log(a[0]);
console.log(a[1]);
console.log(a[2]);
console.log(a[3]);
console.log(a[4]);
console.log(a[5]);//starts from 0 so 5th element is not so prints undefined
console.log(a.length);//counting starts from 1
//changing a old to new value to the array
a[2]="Friends";
//adding a new value to the array
a[5]=true;
console.log(a);
console.log(typeof a)

/**
for(let i=0;i<a.length;i++){
    console.log(a[i])
}
*/
//array methods
 
let num=[1,2,3,4,5]
let a1=num.toString();//converts the array into string
console.log(a1);
console.log(typeof a1);
let c=num.join("+");//join the array elements by using given value inside parenthesis
console.log(c);
let d=num.pop();//pop removes the last element from the array
console.log(d);//prints removed element
console.log(num);//prints the upadated array after the element removed
let r=num.push(6);//insert the new element to array end
console.log(num);
console.log(r);//returns the index value of new added element
let r1=num.shift();//removes the first element from array
console.log(num);
console.log(r1);
let r2=num.unshift(8);//insert  the new element as first element to array
console.log(num);
console.log(r2);

 
let num1=[1,2,3,4,5,6,7,8,9,10];
delete num1[1];//deletes the given index value element but not affects the length,it is also an operator not a method 
console.log(num1);
console.log(num1.length);


let b1=[1,2];
let b2=[3,4];
let b3=[5,6];
let b4=b1.concat(b2,b3);//joins the more than one arrays
console.log(b4);

//if you want arrange the elements in ascending order use compare function it combines with sort automatically
let compare = (a,b)=>{
    return a-b;//b-s descending order whereas a-b ascending order
}
//interview question array sort treats array elements as string during sort method
let n=[20,2,101,1,40,4];//1 then 2 then 3 then... as working
let n1=["a","b","A","d"];//ascii value
//let s=n.sort(compare);//ascending order
let q=n.sort();
//n1.sort()
console.log(q);//arranges the element to correct order it treats the elements as string 
//console.log(n1);
//console.log(s.reverse());//reverse the array elements
//use slice function also
console.log(n.slice(2,5));

let spl=n.splice(3,3,46,78,89);// splice method add more than one value to array.syntax(position,no of elements to be added,,new element)
console.log(n);

//looping in arrays
let arr=[10,20,30,40,50,60];
for(let i=0;i<arr.length;i++){
    console.log(arr[i]);
}
//another way of  looping in arrays.it is mostly used in react based application
arr.forEach((element,index) => {
    console.log(element,index); //index and array is optional
});
arr.forEach((element,index) => {
    console.log(element,index); //index and array is optional
});
arr.forEach((item,index,array) => {
    array[index]=item+item;
    console.log(array[index]);
});
//Array.From converts the any object to array
let str="Harry";
let str1=Array.from(str);
console.log(str1);
console.log(typeof str1);
//for of and for in
for(let j of arr){
    console.log(j);
}
for(let z in arr){
    console.log(z);
}
//map method
let arr1=arr.map((item,index,array) => {
    array[index]=item+item;   //map function creates a new array from old array whereas foreach iterates a array
    console.log(array[index]);
});
//filter method
let arr2=[2,4,6,8,10,12,14,16,18,20];
let b=arr2.filter((a)=>{
    return a<13;
});
console.log(b);
//reduce method
let z=arr2.reduce((a,b)=>{
    return a+b;
})
console.log(z);
//exercise 1
let e1=[1,2,3,4,5,6,7,8];
let e21=prompt("enter the number:");
e21=Number.parseInt(e21);
e1.push(e21);
console.log(e1);
//2
 let e2=[1,2,3,4,5,6,7,8];
 do{
     var a=prompt("enter the number:");
     a=Number.parseInt(a);
     e1.push(a);
     console.log(e1);
}while(a!=0)
//3
let e3=[5,10,15,20,25,30,40];
let m=e3.filter(item=>{
    return item%10==0;
})
console.log(m);
//4
let e4=[2,3,4,5,6,7,8];
let m1=e4.map(element =>{
    return element**2;
})
console.log(m1);
//5
let e5=[1,2,3,4,5];
let m2=e5.reduce((x,y)=>{
    return x*y;
})
console.log(m2);

//exercise one
let x=Math.floor((Math.random()*100)+1);
let g=6;
let chance=0;
do{
    let p=prompt("enter the number");
    p=Number.parseInt(p);
    if(p==g){
        console.log("the guess is correct");
        break;
    }
    else if(p<g){
        console.log("the guess is wrong less than g");
    }
    else{
        console.log("the guess is wrong greater than g");
    }
    chance++;
}while(p!=x);