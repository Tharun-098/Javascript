//MethodOverriding means overrides the base class method in subclass
//example in this code:requestLeave()
class Employee{
    login(){
        console.log("Employee has logged in")
    }
    logout(){
        console.log("Employee has logged out")
    }
    requestLeave(leave){//this method is overrided in subclass
        console.log(`Employee has requested ${leave} leaves`)
    }
}
class Programmer extends Employee{
    requestCoffee(x){
        console.log(`Employee has requested ${x} coffees`)
    }
    requestLeave(leave){//method overriding
        super.requestLeave(2)//super keyword calls the requestLeave method in parent class so does not defined again in child or sub class
        console.log(`Employee has requested ${leave+1} leaves (one extra leave)`)
    }
}
// let one=new Employee
let one=new Programmer
one.login() 
one.requestLeave(3)

