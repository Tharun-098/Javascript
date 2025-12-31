//Immediately invoked function expression is a function,it will runs by automatically does not call the function like normal function
//also pass the arguments like normal function
//it is also used in normal function also
//it is used to avoidglobal-namespace
let a=() =>{
    return new Promise((resolve,reject) => {
        setTimeout(() => {
            resolve(100)
        }, 4000);
    })
}
(async ()=>{
    let c=await a()
    console.log(c)
    let e=await a()
    console.log(e)
    let d= await a()
    console.log(d)
})()