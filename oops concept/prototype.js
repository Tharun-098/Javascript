let obj={
    name:"tharun",
    age:21,
    speak(){
        console.log(this.name+"is speaking")
    },
    run: ()=>{
        alert("self run")
    }
}
console.log(obj)
//prototype is a special property for object either it is null or references another object.every object has prototype
//if any property is missing in object it takes automatically
//prototype consists of some methods
 let p={
     run:()=>{
         alert("run")
     }
}
p.__proto__={
    name1:"friend"//it is for set the prototype to prototype
}
//obj.prototype.run=()=>{alert("run")} it is another method to set prototype
obj.__proto__=p//you can set a prototype to object using __proto__ 
console.log(obj)
//if the method is alredy in obj,obj will use this than added method.if it is not exist use the extra added method.(ex)run,it is alredy in obj so used it print self run
