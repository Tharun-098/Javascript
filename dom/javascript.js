console.log(document.body.firstChild)//shows first child
console.log(document.body.lastChild)//shows last child
console.log(document.body.childNodes)//shows all child
console.log(typeof document.body.childNodes)//it is like array but it is object
let arr=Array.from(document.body.childNodes)//it converts object into array
console.log(arr)
//text space also considers a child in js
/* <body><!--child2-->
<p>this is my html page</p><!--it is a child of head -->
<span>wtf</span><!--it is a child of head and also sibling of child1(p)-->
<div>hmmm...</div>
<script src="javascript.js"></script>
</body> */

//above code after the body the comment is child

/* <body>
    <!--child2-->
    <p>this is my html page</p><!--it is a child of head -->
    <span>wtf</span><!--it is a child of head and also sibling of child1(p)-->
    <div>hmmm...</div>
    <script src="javascript.js"></script>
</body> */

//in this above code text space is considered as child
console.log(document.body.hasChildNodes())//it return true if the element has child otherwise false
console.log(document.body.nextSibling)//return the sibling node of body
console.log(document.body.firstChild)
let a=document.body.firstChild
console.log(a.parentNode)//it return the something if it is the node is parent 
console.log(a.parentElement)//it will return only parent is the element
console.log(a.firstChild.nextSibling)

