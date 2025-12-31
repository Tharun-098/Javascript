let a=()=>console.log("hi");console.log("hello")
a()
//let b=(name)=>console.log("hi"+name)
let b=name=>console.log("hi"+name)//if we use single parameter use with or without paranthesis 
b("Tharun")
let c=(name,greet)=>console.log(greet+" "+name);//if we use two parameters use the paranthesis
c("Tharun","Good Morning")
// const obj={
//     name:"Tharun",
//     age:20,
//     show:function(){
//         console.log(this.name)//if this keyword used inside the settimeout functionthis become window object.so use outside as stored in that variable
//         let that=this
//         setTimeout(function() {
//             console.log(that.age)
//         }, 2000);
//     }
// }
// obj.show()
const obj={
    name:"Tharun",
    age:20,
    show:function(){
        console.log(this.name)
        // let that=this//if we use normal function inside the settimeout and setinterval use this(that)
        setTimeout(()=>{//if we use arrow function does not need above statement(use this keyword)
            console.log(this.age)
        }, 2000);
    }
}
obj.show()