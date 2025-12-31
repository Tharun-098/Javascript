let p=new Promise((resolve, reject) => {
    setTimeout(() => {
       console.log("resolved after 2 seconds")
       resolve(56) 
    },2000);
})
p.then((value)=>{
    console.log(value)
    let p1=new Promise((resolve, reject) => {
         setTimeout(() => {
             resolve("promise2")
         }, 2000);
     })
    return p1
}).then((value)=>{
    console.log("we are done")
    console.log(value)
    return 2
}).then((value)=>{
    console.log(value)
})

//chaining then means .then function for promise chaining and executes by .then
//it uses the result of another 