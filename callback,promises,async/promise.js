let promise2=new Promise((resolve, reject) => {
    alert("harry")   
    resolve(60)
})
console.log("hello world")
 setTimeout(() => {
    console.log("hello in 2")
}, 2000);
console.log("end")
 console.log(promise2)

//promise means code is either executed or rejected
//for resolve use then
let promise=new Promise((resolve, reject) => {
     setTimeout(() => {
        console.log("tharun")
        resolve("hi")
     }, 3000);    
})
promise.then(alert)
console.log(promise)//promise object gives two properties such as result and state

//for reject use catch
let promise1=new Promise((resolve, reject) => {
    setTimeout(() => {
       console.log("tharun")
       reject("hi")
    }, 3000);    
})
promise1.catch(alert)
console.log(promise1)



