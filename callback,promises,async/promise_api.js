let p1=new Promise((resolve, reject) => {
    setTimeout(() => {
        //resolve("value1")
        reject(10)
    }, 10000);
})
let p2=new Promise((resolve, reject) => {
     setTimeout(() => {
        resolve("value2")
    }, 2000);
})
let p3=new Promise((resolve, reject) => {
     setTimeout(() => {
      //resolve("value3")
       reject(10)
    }, 1000);
} )

//Promise.all-it will execute all the promises simultaneously,if any one fails or reject all the results are ignored
//let iall=Promise.all([p1,p2,p3])
//all.then((value)=>{
//    console.log(value)
//})
 
//promise.allsettled-it will execute the all promise with resolve and reject,reject promises also executed
//let all=Promise.allSettled([p1,p2,p3])
//all.then((value)=>{
//    console.log(value)
//})

//promise.race-executes the first promise if it is successfull otherwise result not displayed.first promise means less time to execute
//  let all=Promise.race([p1,p2,p3])
//  all.then((value)=>{
//      console.log(value)
// })

//similar to race but only considers the resolve or fulfilled state  not considers reject  
// let all=Promise.any([p1,p2,p3])
// all.then((value)=>{
//     console.log(value)
// })


//promise.resolve-it will resolve the given promise and also resolve reject promise
// let all=Promise.resolve(p3)
// all.then((value)=>{
//     console.log(value)
// })

//promise.reject-   it will reject promise
// let all=Promise.reject(p2)
// all.then((value)=>{
//     console.log(value)
// })