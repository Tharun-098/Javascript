let name="Harry"
console.log(name)
console.log(name.length)
//template literals
let boy1="tharun"
let boy2="rajaram"
let sent=`${boy1} is a friend of ${boy2}`
console.log(sent)
//escape sequence characters(\)
let fruit=`bana\'na`//backslash is escape character so does not consider 
console.log(fruit)
console.log(fruit.length)
let fruit1='bana\nna'
//incase a string with quote symbol (i.e)tharun's
//but in program shows error('tharun's')extra single quote there.
//this case use 'tharun\'s' backslash with quote solves the error 
console.log(fruit1)
let fruit2='banan\ra'
console.log(fruit2)

//Methods
let name1="Harry";
console.log(name1.length);
let name2="Harr\'y";
console.log(name1.length);
//property is without parenthesis whereas methods is with parentesis
console.log(name1.toUpperCase());
console.log(name1.toLowerCase())
console.log(name1.slice(2,4));//4 th character is not included
console.log(name1.slice(2));
console.log(name1.replace("Har","Per"));
console.log(name1.concat(" Bhai"));
let name3="      harry     "
console.log(name3.trim());
console.log(name1[2]);

//exercise 1
let exe="HAR\"";
console.log(exe.length);
//3
console.log(exe.toLowerCase());
//4
let str="Please give Rs 1000";
let amt=Number.parseInt(str.slice(15));
console.log(amt);
console.log(typeof amt);
//5
console.log(str.replace("e","r"));  
let str1="Deepika";
str1[3]="r";//string is immutable so does not change
console.log(str1);
//2
let sentence="The quick brown fox jumps over the lazy dog.";
let word="fox";
console.log(`The word "${word}" ${sentence.includes(word)?'is':' is not'} in the sentence`);
//includes(),startswith(),endswith() methods 