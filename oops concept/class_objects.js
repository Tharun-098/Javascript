class railwayform{ //it is the class
    submit(){
        console.log("submitted")
    }
    cancel(){
        console.log(this.name+ " cancelled")    //this keyword will refer this object
    }
    fill(name){ i
        this.name=name
    }
}
let tharun=new railwayform()//it is object created by using new
tharun.fill("tharun")
let stalin=new railwayform()//it is another object created by using new
tharun.submit()
stalin.cancel()

//we also create a primitive data type into object
let a=new Number(19)
console.log(a)
