// console.log(console);
// console.error("this is the error");
// console.warn("last warning");
// console.assert(55>100);
// console.assert(55<100);

// const a={
//     a:1,
//     b:2,
//     c:3
// }
// console.table(a);
// console.info("he....");
// console.clear();
console.time("forLoop");
for(let i=0;i<5;i++){
    console.log(233);
}
console.timeEnd("forLoop");
console.time("whileLoop");
let i=0;
while(i<5){
    console.log(233);
    i++;
}
console.timeEnd("whileLoop");

