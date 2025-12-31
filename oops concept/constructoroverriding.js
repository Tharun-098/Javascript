//Overrides the constructor using super keyword
class Employee{
    constructor(name){
        this.name=name
        console.log(`${this.name}-Employee has here`)
    }
    login(){
        console.log(`${this.name}-Employee has logged in`)
    }    
    logout(){
        console.log("log out")
    }
}
class Programmer extends Employee{
     constructor(name){//this constructor is overrided,without super(name) does not accessesed gives error,you want to give extra variables in this constructor and use this keyword but that variable does not in base class constructor
        super(name)
        console.log("It is new constructor")
    }
}
let e=new Programmer("Tharun")
e.login()
e.logout()


//method chaining
class Employee{
    constructor(name){
        this.name=name
        console.log(`${this.name}-Employee has here`)
    }
    login(){
        console.log(`${this.name}-Employee has logged in`)
        return this
    }    
    logout(){
        console.log("log out")
    }
}
class Programmer extends Employee{
     constructor(name){//this constructor is overrided,without super(name) does not accessesed gives error,you want to give extra variables in this constructor and use this keyword but that variable does not in base class constructor
        super(name)
        console.log("It is new constructor")
    }
}
let e1=new Programmer("Tharun")
e1.login().logout()


//the commented code demo code
class Employee {
  constructor(name) {
    this.name = name;
    console.log(`${this.name} - Employee has here`);
  }
}

class Programmer extends Employee {
  constructor(name, lang) {
    super(name); // calls parent constructor
    this.lang = lang; // extra property in child
    console.log("It is new constructor");
  }
}

let p = new Programmer("Tharun", "JS");
