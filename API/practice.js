let a=prompt("enter your note:")
localStorage.setItem("note",a) //2
let n=localStorage.getItem("note") //3
alert("your note is "+n)
let c=confirm("you want to delete")//4
if(c){
    localStorage.removeItem("note")
}
