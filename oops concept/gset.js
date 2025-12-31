//get is used to get the value of instance variable(default variable)
//set is used to set the value of instance variable(default variable)
class Temperature{
    constructor(temp){
        this._temp=temp//_temp is private variable it is used when the get and set is used
    }
    display(){
        console.log("the temperature is "+this.temp+" deg celcius")
    }
    get temp(){
        return `${this._temp}`//get method is used to get the value
    }
    set temp(temp){
        this._temp=temp//set method is used when the value of variable to set based on certain condition
    }
}
class City extends Temperature{

}
let t1=new Temperature(50)
t1.display()
t1.temp=20
let d=10
let c1=new City()
console.log(t1.temp)//you will also use t1._temp but it is not correct because _temp is private variable,private variable does not use outside the class
console.log(t1 instanceof Temperature)//instanceof operator is used to check whether the object is creted by class or not
console.log(d instanceof Temperature)
console.log(c1 instanceof Temperature)//true because city class is extended by temperature class
