let title=document.getElementById("ctitle")//getElementById()
title.style.color="orange"
let titles=document.querySelectorAll(".card-title") //query.SelectorAll() does not apply to all index,if you want apply the index
// titles[1].style.color="blue"
// titles[2].style.color="green"
let font=document.querySelector(".card-text")//query selector
font.style.color="red"
console.log(document.getElementsByTagName("a"))
console.log(document.body.getElementsByTagName("a"))//getElementsByTagName()
console.log(document.querySelector(".card").getElementsByTagName("a"))//querySelectorAll is not used,only querySelector
console.log(document.getElementsByClassName("card-img-top"))//getElementsByClassName()
console.log(document.getElementsByName("search"))//getElementsByName
//dom methods
let m=document.getElementById("ctitle")
console.log(m.matches(".class"))//matches returns true if matches the first given id or class are matches with second given class or id,otherwise fales
console.log(m.matches(".card-title"))
console.log(m.closest(".card-body"))//closest checks the ancestor if the parent is confirmed return otherwise null
let a=document.getElementById("card")
console.log(a.contains(m))//contains returns true if m inside the a,otherwise false



//getelementbyclassname need index value to manipulate data in html because in html document same class name is labelled as multiple elements but getelementbyid does not needs because only one element has unique id
//getelementbyid does not work in document.body.getelementsbyid working like document.getelementsbyid
//getElementById() is only available as a method of the global document object, and not available as a method on all element objects in the DOM. Because ID values must be unique throughout the entire document, there is no need for "local" versions of the function.
//getelementsbytagname similar to getelementsbyclassname
//queryselectorall needs index value because it covers all given class or id
//queryselector only operates for single
