const clr = () => {
    document.body.firstElementChild.style.background="red"
}
let a=document.body
console.log("the first child of a is ",a.firstChild)
console.log("the first elementchild of a is ",a.firstElementChild)
console.log("the last elementchild of a is ",a.lastElementChild)
console.log(a.previousElementSibling)
let b=document.head
console.log(b.nextElementSibling)
console.log(a.children)