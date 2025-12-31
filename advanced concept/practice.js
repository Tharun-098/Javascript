let a=async(name,n)=>{
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            resolve(name)
        }, 1000*n);
    })
}
(async()=>{
     let text=await a("Hello")
     console.log(text)
     text=await a("World")
     console.log(text)
})()

//2
let arr=[1,2,3,4,5]
let len=arr.length
function add(n1,n2,n3,n4,n5) {
    return (n1+n2+n3+n4+n5)/len
}
console.log(add(...arr));

//3
(async()=>{
    let text=await a("I am resolving promises after n seconds",1)
    console.log(text)
    text=await a("I am resolving promises after n seconds",5)
    console.log(text)
})()
//4
function simpleInterest(p,r,t) {
    return (p*r*t)/100
}
console.log(simpleInterest(2000,10,12))