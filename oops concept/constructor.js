class railwayform{ 
    constructor(name){//it is the constructor and it is also has amethod,it is called by create object using new
        console.log("constructor is called...")
        this.name=name
    }
    submit(){
        console.log("submitted "+this.name)
    }
    cancel(){
        console.log(this.name+ " cancelled")    //this keyword will refer this object
        this.name="stalin"//the value of name is updated 
    }
}
let frd1=new railwayform("Tharun")//this will call constructor and tharun is passed as a argument to name parameter in constructor
let frd2=new railwayform("joshwa")//this will call constructor and joshwa is passed as a argument to name parameter in constructor
frd1.submit()
frd1.cancel()
frd2.submit()
frd2.cancel()
//frd1.submit()

//quiz
class User{
    constructor(name,age,dob,place){
        this.name=name
        this.age=age
        this.dob=dob
        this.place=place
    }
    display(){
        console.log(this.name+"age is"+this.age+"and date of birth is"+this.dob+"living in"+this.place)
    }
}
let user1=new User("Tharun",21,1/6/2004,"Chennai")