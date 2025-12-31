setTimeout(() => {
    console.log("hacking wifi.....plaese wait.....")
}, 1000);
const fun=()=>{
try{
    console.log("program")
    return
}
catch(error){
    console.log(error)
}
finally{                             //it will always run if the try and catch works completely or partially
    console.log("runs successfully")
}
}
fun()
setTimeout(() => {
    console.log("hacking username and password.....plaese wait.....")
}, 2000);
setTimeout(() => {
    console.log("hacking insta id.....plaese wait.....")
}, 3000);
setTimeout(() => {
    console.log("hacking insta password.....plaese wait.....")
}, 4000)

//if the error is occured use the error handling try..catch
//error is occured the rest of the code below the error line of code does not executed it will handled by try...catch
//it is synchronous based working
// try{
//     setTimeout(() => {
//         console.log("hacking wifi.....plaese wait.....")
//     }, 1000);
// }
// catch(err){
//     console.log(err)
// }
//the above code does not handle the error because synchronous
//if it is try catch inside settime out error will handled
// try{
//     setTimeout(() => {
//         try{
//         console.log(rahul)
//         }
//         catch(err){
//             console.log(err)
//         }
//     }, 1000);

// }
// catch(err){
//     console.log(err)
// }
//the error will handled for above code(line 23)



//practice
//1
// function link(src){
// let p=new Promise((resolve, reject) => {
//     var script=document.createElement("script")
//     script.src=src
//     document.head.append(script)
//     script.onload=function() {
//         resolve("when the load is complete")
//     }
// })
// p.then(alert)
// }
// link("https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/js/bootstrap.min.js")

//2

// function link(src){
//     let p=new Promise((resolve, reject) => {
//         var script=document.createElement("script")
//         script.src=src
//         document.head.append(script)
//         script.onload=function() {
//             resolve("when the load is complete")
//         }
//     })
//         p.then(alert)
//     }
    
// async function hello() {
//     let a=await link("https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/js/bootstrap.min.js")
//     console.log(a)
// }    
// hello()
    
//3
// let p=new Promise((resolve, reject) => {
//     setTimeout(() => {
//         reject("it's rejected")
//     }, 3000);
// })
// // p.catch((value)=>{
// // console.log(value)
// // })
// async function hello(){
//     try{
//     let a=await p
//     console.log(a)
//     }
//     catch(error){
//         console.log(error)
//     }
// }
// hello()

//4
// let p1=new Promise((resolve, reject) => {
//     setTimeout(() => {
//         resolve('first')
//     }, 1000);
// })
// let p2=new Promise((resolve, reject) => {
//     setTimeout(() => {
//         resolve('second')
//     }, 2000);
// })
// let p3=new Promise((resolve, reject) => {
//     setTimeout(() => {
//         resolve('third')
//     }, 3000);
// })

// let b=async () => {
//     let c=promise.all([p1,p2,p3])
//     let d=await c
//     console.log(d)
// }
// b()