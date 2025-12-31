//synchronous action executes and finishes the below lines one by one

// let a=prompt("enter name:")
// let b=prompt("enter age:")
// let c=prompt("enter palce:")
// console.log("the name is "+a+" and age is "+b+" and living in "+c)

//Asynchronous action the below code executes first line then last line and finally settimeout function executed because settimeout wait for time
//asynchronous executes does not one by one and orderly

//console.log("start")
//setTimeout(function(){
//    console.log("hey Tharun")
//},4000)
//console.log("end")

//callback function
//a function is passed as an argument to another function
//   function loadscript(src,callback){
//     var script=document.createElement("script")
//      script.src=src       script.onload=function(){   
//            console.log("loaded script with SRC:"+src)
//      callback(null,src);
//     }
//      script.onerror=function(){
//         console.log("error is "+src)//this function for error in link
//       }
//     document.head.append(script)
//   }    function hello(error,src) {
//    if(error){
//     console.log(error)
// //       return
// //     }
// //     alert("hello world"+src)
// //  }
// // loadscript("https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/js/bootstrap.min.js",hello)


//promise for the below code


// let loadscript=(src)=>{
//     return new Promise((resolve, reject) => {
//          var script=document.createElement("script")
//          script.src=src
//          document.head.append(script)    
//          script.onload=function() {
//                 resolve(1)
//          }
//          script.onerror=function(){
//             reject(0)
//          }     
//     })
// }
// let p1=loadscript("https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/js/bootstrap.min.js")
// p1.then((value)=>{
//     console.log(value)
// }).catch((error)=>{
//     console.log("the link has error")
// });


