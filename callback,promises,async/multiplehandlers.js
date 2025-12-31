var p=new Promise((resolve, reject) => {
    setTimeout(() => {
        resolve(1)
    }, 2000);
})

p.then(()=>{
    console.log("value")
    return new Promise((resolve, reject) => {
        setTimeout(()=>{
            resolve(4)
        },6000)
    })
}).then((value)=>{
    console.log(value)
})
.then(()=>{
    console.log("value1")
})
//.then  is independent does not depend on another then result
