//static method is a method,it is for whole class not for individual object
class Animal{
    static count=0//static variable
    constructor(name){
        this.name=Animal.capitalize(name)//capitalize() method is static so accessed this method using class name Animal
        Animal.count++//this static variable is accessed by class name Animal
    }
    walk(){
        console.log(`Animal ${this.name} is walking`)
    }
    static capitalize(name){//static method
        return name.charAt(0).toUpperCase()+name.substr(1,name.length)
    }
    static number(){//static method
        console.log("The number of animals is "+Animal.count)//this static variable is accessed by class name Animal
    }
}
let a=new Animal('fox')
let b=new Animal('tiger')
let c=new Animal('lion')
a.walk()
b.walk()
c.walk()
Animal.number()
//a.capitalize("jack")//it will throw error because static method is accessed by object 
//static method is only accessed by class name does not accessed by individual object 
//static variable is also accessed by class name not by object 