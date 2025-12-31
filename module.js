import c, { fillGas } from './modules.js';//import statement is used to use the other js code in using file
//syntax:import name,{function} from './module name'-with function
//syntax:import name from './module name'-without function  
let car1=new c()//name used in syntax will used in after new keyword
//you will specify the export keyword in imorting other js code 
//export default class_name
//export {function_names} 
car1.drive()
fillGas()