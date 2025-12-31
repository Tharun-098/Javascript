async function hello() {
    return 5
}
console.log(hello())
hello().then((msg)=>{
    console.log(msg)
})
let a=new Promise((resolve, reject) => {
    let b=false
    if(b==true)
        setTimeout(resolve,3000,"harry")
    else
        reject("not")
})
async function hell() {
    try{
    let c= await a
    console.log(c)
    }
     catch(error){
         console.log(error)
    }
}
hell()
//it is used instead of promise
//async with await helps to convert given asynchronous program into synchronous
//async always return the function as promise
//await for waiting the output for given function
//without async await is not used 
