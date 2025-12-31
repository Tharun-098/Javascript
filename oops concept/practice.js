class ComplexNumber{
    constructor(real,imaginary){
        this._real=real
        this._imaginary=imaginary
    }
    display(){
        console.log(`The complex number is ${this._real}+${this._imaginary}i`)
    }
    get realno(){
        return `${this._real} and ${this._imaginary}`
    }
    set realno(r){
        this._real=r
    }
    set imaginaryno(i){
        this._imaginary=i
    }
    add(num){
        this._real=this._real+num._real
        this._imaginary=this._imaginary+num._imaginary
        return`${this._real}+${this._imaginary}i`
    }
}
let a=new ComplexNumber(2,4)
a.realno=9
a.imaginaryno=10
let b=new ComplexNumber(1,3)
a.display()
b.display()

console.log(a.add(b))
console.log(a.realno)

class Human{
    constructor(name){
        this.name=name
    }
    characteristics(){
        console.log(`${this.name} has several characteristics like discipline,honesty,affection,etc....`)
    }
}
class Student extends Human{
    characteristics()
    {
         console.log(`${this.name} has characteristics such as punctuality,discipline,confidence,etc....`)
     }
}
let s1=new Student("tharun")
s1.characteristics()
let s=new Student()
console.log(s instanceof Human)