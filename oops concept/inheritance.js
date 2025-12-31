//inheritance is defined as derive the one class(sub class) from another one class(base class)
//all the properties and methods in base class is also for sub class but the properties and methods in sub class is not for base class
class User{//base class
    constructor(name,password){
        this.name=name
        this.password=password
    }
    login(){
        console.log(this.name+" is logged in")
    }
    error(){
        console.log(this.name+" is not login because password mismatched "+this.password)
    }
    logout(){
        console.log(this.name+" is logged out")
    }
}
class paidUsers extends User{
    storage(){
        console.log("You have extra storage than non paid users 100GB")
    }
}
let user1=new User("Tharun","Tharun@123")
user1.login()
let paiduser1=new paidUsers("stalin","stalin@123")
paiduser1.storage()
paiduser1.error()
user1.storage()//it will throw error because storage is not function for User class only for paidUsers
