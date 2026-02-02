// let age = 24;
// const house=12;

// let count = 5;
// let name ="roshini";
// age=25;
// var lenght = 24;
// lenght =25;
// console.log(age);
// console.log(lenght);
// console.log(name);
// console.log(count);

// const product = {
//     title : "ball pen",
//     rating : 4,
//     offer :5,
//     price:270,
// };
// console.log(product);
// console.log(product["offer"]);
// product["offer"]=product["offer"]+1;
// console.log(product["offer"]);
// console.log(product["title"]);

// let a=5;
// let b=10;
// let d=1;
// let e="2";
// let c=a+b;
// console.log("a+b=",c);
// console.log(a==b);
// console.log(d==e);
// console.log(d===e);
// let cond1 = a<b;
// let cond2 = a===5;
// console.log("cond1  && cond2" , cond1&&cond2);

// let obj={
//     item:"pen",
//     price:10,
// }
// console.log(obj.item);
// console.log("the cost of ",obj["item"],"is," ,obj.price);
// let output= 'the cost is  $(obj.item) is:$(obj.price)';
// console.log(output);

//for of loop is mainly used for string
// let name="roshini singh is loves his family too much";
// let size=0;
// for(let val of name){
//     size++;
// }
// console.log("size is:",size);

//for in loop is mainly used for object
// let student ={
//   name:"preethi",
//   age:20,
//   cgpa:9.0,
//   ispass :true,
// };
// for (let  val in student){
//     console.log("key:",val,"value:",student[val]);   
// }

// let str="  apna college  ";
// let str1=" course";
// console.log(str.length);
// console.log(str[10]);
// console.log(str.toUpperCase());
// console.log(str.toLowerCase());
// console.log(str.trim());//it remove the white space
// console.log(str.slice(1,3));
// let val= str.concat(str1);
// console.log(val);
// console.log(str.replace("e","a"));
// console.log(str.charAt(8));

//array
// let arr=["roshini","preethi","pushpa","deepika","spandana","aditi"];
// let result="";
// console.log(" ");//for one line space
// for(let i=0;i<arr.length;i++){
//   result+=arr[i]+" ";   
// }
// console.log(result.trim());
// console.log(arr.toString());//it is used to convert the array to string
// arr.push("siri");
// arr.push("archana");
// console.log(arr.join(" "));//no need to write the for loop (shortcut to print)
// arr.pop();
// console.log(arr.join(" "));
// arr.unshift("sanjana");
// console.log(arr.join(" "));
// arr.shift();
// console.log(arr.join(" "));
// let newarr =arr.slice(0,3);//1,2,3....
// console.log(arr.join(" "));
// arr.splice(2,4);//(startremove ,endremove)
// console.log(arr.join(" "));

//array function
// let num = [1,2,3,4,5,6];
// let sum=0;
// let count=0;
// num.forEach ((val)=>{
//     sum+=val;
// });
// console.log(sum);
// num.forEach (function numsum(val){
//    count++;
// });
// console.log(count);

// let nums=[1,2,3,4];
// let multi =1;
// function multiple(val){
//     for(let arr of val){
//         multi*=arr;
// }
// return multi;
// }
// let count= multiple(nums);
// console.log(count);

// let arr=[5,2,4];
// let add=0;
// const arrsum = (val)=>{
//   for(let arr of val){
//     add+=arr;
//   }  
//   return add;
// }
// let ans = arrsum(arr);
// console.log(ans);

//map
// let arr =[0,1,2,3,4,5];
// arr.map((val)=>{
//   let ans=  arr[val]+1;
//     console.log(ans);    
// });
// arr.map(function(val){
//     let ans = arr[val]*2;
//     console.log(ans);   
// });

// let marks=[86,45,92,13,80,18];
// marks.filter((val)=>{
//     if(val >50){
//         console.log(val);    
//     }
// });

// const ans= marks.reduce((prev ,curr )=>{
//   return prev+curr;
// });
// console.log(ans);

//concat
// let nums=[1,2,3,4];
// let nums2 =[5,6,7,8];
// let ans = nums.concat(nums2);
// console.log(ans);
//another method for join
// let newans = [...nums,...nums2];
// console.log(newans);


//rear we use this method
// const arr=[1,2,3,[4,5,6],7,[6,7,[4,5]]];
// const newrealarray = arr.flat(Infinity);//print in a array
// console.log(newrealarray);


// console.log(Array.isArray("roshini"));//it is uesd to check
// console.log(Array.from("roshini"));//it is used to convert into array ,also use for object

// let score=100;
// let score2=200;
// let score3=300;
// console.log(Array.of(score,score2,score3));//it convert into array

//object literals
// const mysym =Symbol("key1");//to use this symbol value then with brackets in object
// const user ={
//    [mysym]:"mykey1", 
//  "fullname":"roshini singh",//it is never access by using dot
//   email:"roshini@singh",
// };
// console.log(user["fullname"]);
// console.log(user.email);
// console.log(user["email"]);
// console.log(user[mysym]);
// user.email="roshini";//to change the value
// Object.freeze(user);//it is used to lock the value ,it's not change now
// user.email="rose";
// console.log(user);//here email not change into rose

// user.greeting=function(){
//     console.log("hello user");
// }
// user.greetingTwo=function(){
//     console.log('hello user ,${this.fullname}');
// }
// console.log(user.greeting());
// console.log(user.greetingTwo());

//singleton (or) constructor object
// const tinerUser = new Object();//sigleton object 
// const tinerUser ={};//non singleton object
// tinerUser.id = "123abc";
// tinerUser.name ="roshini";
// tinerUser.isLoggedIn = false;
// console.log(tinerUser);
// console.log(Object.keys(tinerUser));//it print only keys
// console.log(Object.values(tinerUser));//it print only value
// console.log(Object.entries(tinerUser));//it convert the keys into array
// console.log(tinerUser.hasOwnProperty('isLoggedIn'));//it used to check the property there or not
//here object inside object
// const regularUser ={
//   email:"some@gmail.com",
//   fullname:{
//     username:{
//         firstname:"roshini",
//         lastname:"singh",
//     }
//   }
// }
// console.log(regularUser.fullname);
// console.log(regularUser.fullname.username);
// console.log(regularUser.fullname.username.firstname);

//object combinations
// const obj1 = {1:"a" , 2:"b"};//here we can go in console in broswer and declare it and  write obj1 then get prototype
// const obj2 = {3:"a" ,4:"b"};
//method-1
// const obj3 ={obj1 ,obj2};
// console.log(obj3);
//method-2
// const obj3 = Object.assign(obj1,obj2);
// console.log(obj3);
//method-3
// const obj3 = Object.assign({},obj1,obj2);
// console.log(obj3);
// const obj3 = {...obj1 , ...obj2};//spread opertor
// console.log(obj3);

//array of object
// const user =[
//     {
//         id:1,
//         email:"roshini@email.com",
//     },
//      {
//         id:2,
//         email:"aditi@email.com",
//     },
//      {
//         id:3,
//         email:"preeti@email.com",
//     },
// ]
// console.log(user[2].email);
// user.forEach (u=>{
//  console.log(u.email);
// });
// user.forEach(function(val){
//     console.log(val.id);
    
// });

//object destructure 
// const course={
//     coursename :"js in hindi",
//     price:"999",
//     courseInstructor:"roshini",
// }
// console.log(course.price);//simple method
//destructure
// const {courseInstructor}=course;
// console.log(courseInstructor);

// const {courseInstructor:Instructure}=course; //here we use short name to initiate
// console.log(Instructure);


// function calculator1 (...num1){//here by using dot all value print and without dot it's print only one value
//     return num1;
// }
// console.log(calculator1(10,2,0,30));

// function calculator2 (num1){//by sending in the array form
//     return num1;
// }
// console.log(calculator2([10,2,0,30]));

// function calculator3( num1 , num2 , num3, num4){//by using each variables
//    console.log(num1,num2,num3,num4);
// }
// calculator3(10,2,0,30);

// const user ={
//     name:"roshini",
//     price:199,
// };
//  function handleObject(anyobject){
//   console.log(`user name ${anyobject.name} and price is ${anyobject.price}`);//here use the backtick(``)  
// }
// handleObject(user);

//this method
// const user={
//     name:"sanjana",
//     price:100,

//     welcomeMessage:function(){
//          console.log(`${this.name}, welcome to website`);
//          console.log(this);//here it print the all value
//     }
// }
// user.welcomeMessage();
// user.name="sam";
// user.welcomeMessage();
// console.log(this);//here it print the empty value but if you write in browser then you get the window list;

//if -else condition
//var varible value we can access outside the (if) condition but in let and const it is show error 
// let iscount =true;
// if(iscount){
//     console.log("true");
// } 
// let marks = 15;
// if(marks>50){
//   console.log("better");
// }
// else if(marks> 30){
//     console.log("good");
// }
// else{
//     console.log("bad");
//     const power="hardwork";
//     console.log(`do ,${power}`);
// }
// let flower ="marigold ";//here without comparing method, by using the true and false value it is printing output
// if(flower){
//     console.log("rose");
// }
// else{
//     console.log("marigold");
// }
//false value : 0,-0,BigInt on ."",null,undefined,NaN
//true value :"0",'false'," ",[],{},function(){},
// array if- else condition
// const user = [];
// if(user.length === 0){
//     console.log("array is empty");
// }
//object if-else condition
// const user ={};
// if (Object.keys(user).length===0){
//     console.log("obj is empty");
    
// }


//switch
// const days = 1;
// switch (days){
//     case 1:
//         console.log("monday");
//         break;
//     case 2:
//         console.log("tuesday");
//         break;
        
//     default:
//         console.log("not found");
//         break;    
// }

// let val1 ;//it is return the first assign value and if it null and undefined then it's return the second value
// val1 =5 ?? 10;
// console.log(val1);
// val1=null ?? 10;
// console.log(val1);
// val1= undefined ?? 10;
// console.log(val1);

//ternary operator
// const num =100;
// num <= 80 ? console.log("less than 80"):console.log("more than 80");

//  let arr =[1,2,3,4,5];
//  for(let i=0;i<arr.length;i++){
//     console.log(arr[i]);
    
//  }
// let name = [ "anu" ,"siri" , "pooja","rani" ,"rose"];
// console.log(name.length);
// for(let i =0;i<name.length ;i++){
//    const element= name[i];
//    console.log(element);
// }

// for (let i=0;i<10;i++){
//  if(i==5){
//     console.log("detected 5");
//     continue;
//  }
//  console.log(i);
// }

// for (let i=0;i<10;i++){
//  if(i==5){
//     console.log("detected 5");
//     break;
//  }
//  console.log(i);
// }

// let i=0;
// while(i<5){
//  console.log(`value is ${i}`);
//  i++;
// }
// let name = [ "anu" ,"siri" , "pooja","rani" ,"rose"];
// let i=0;
// while(i<name.length){
//  console.log(`name is ${name[i]}`);
//  i=i+1;
// }

// let score=0;
// do{
//     console.log(`score is: ${score}`);
//     score++;
    
// }while(score<5);

//map ->unique values//here we cannot use the (in) for loop
// const map =new Map();
// map .set('in' ,"india");
// map.set("USA","united states of america");
// map.set("fr","france");
// console.log(map);
// for( const  key  of map){//here it is print like array
//     console.log(key);
// }
// for (const [key ,value] of map){//here it print prefect but it is for object
//   console.log(key ,':-' ,value); 
//}

// const  language ={
//   js:"javascript",
//   cpp:"c++",
//   rb:"ruby",
//   swift :"swift by apple",
// }
// for(const key in language){//here print one by one
//     console.log(key);
//     console.log(language[key]);
//     console.log(`${key} short cut is for ${language[key]}`);   
//  }

// let program =["js" ,"rb","py","java","cpp"]; 
// for(let key in program){
//     console.log(key);//here by using (in) we get the index value in array 
//     console.log(program[key]);//here it is print the value
// }

//  const num =[1,2,3,4,5,6,7,8,9,10];
//         const newnum = num
//                  .map((num)=>num*10)
//                  .map((num)=>num+2)
//                  .filter((num )=>num>=40);
//          console.log(newnum);        

// const item =[
//     {
//         itamname :"rice",
//         price:12,
//     },
//      {
//         itamname :"sugar",
//         price:120,
//     },
//      {
//         itamname :"dal",
//         price:150,
//     },
//      {
//         itamname :"salt",
//         price:120,
//     },
// ] 
// const ans=item.reduce((acc ,item)=>acc+item.price,0);
// console.log(ans);

//setTimeout concept -> it's print only one time
//  setTimeout(function(){
//     console.log("roshini");
//  },2000);


//setinterval concept ->it's print the regularly
// const change = function(){
//     console.log("roshini");
//  };
//  const stop = setInterval(change , 3000);
//   to the setinterval
//  clearInterval(stop);

//promise concept
//resolve is connected to then function.
// const promise = new Promise(function(resolve  , reject ){
//     //Do an async task
//     //DB calls, cryptography,network calls
// setTimeout(function(){
//     console.log("roshini");
//     resolve();
// },1000);
// });
// promise.then(function(){
//     console.log("promise consumed");
// });

//method-2
// new Promise (function(resolve , reject ){
//     setTimeout(function(){
//         console.log("Async task");
//         resolve();
//     },1000);
    
// }).then(function(){
//     console.log("Async consumed");
// })

// const promise = new Promise(function(resolve , reject){
//     setTimeout(function(){
//         resolve({username:"roshini" , email:"roshini@example.com" });
//     },1000);
// });
// promise.then(function(user){
//  console.log(user);
// })

// const promise = new Promise(function(resolve , reject){
//     setTimeout(function(){
//       let error = false;//if it is true then it is reject and catch is print 
//       if(!error){
//         resolve({username :"roshini" , password:"1234"});
//       }
//       else{
//         reject(`ERROR :something went wrong`);
//       }
//     },1000);
// })
// promise.then((user)=>{
//   console.log(user);
//   return user.username;//it is not store in other variable you have write the other then function
// }).then((username)=>{
//   console.log(username);
// }).catch(function(error){
//   console.log(error);
// }).finally(function(){
//     console.log("The promise is either resolved and rejected")
// })

// const promise = new Promise((resolve ,reject)=>{
//      setTimeout(function(){
//       let error = true;//if it is true then it is reject and catch is print 
//       if(!error){
//         resolve({username :"javascript" , password:"1234"});
//       }
//       else{
//         reject(`ERROR :JS went wrong`);
//       }
//     },1000);
// });

// async function consumepromise(){
//    try {
//        const response = await promise;
//        console.log(response);   
//     } catch(error) {
//       console.log(error);
//     }
// }
//  consumepromise();

// async function consumepromise(){ //it is without the catch function
//  const response = await promise;
//  console.log(response);
// }
// consumepromise();

//with fetch concept 
// async function getAllusers(){
//     try{
//         const response = await fetch('link');//here you to attach the link
//         const data  = await response.json();//here link is converted into json //here also you have to write the await because it's taking time to convert
//         console.log(data);
//     }catch {
//         console.log("E: ",error);
//     }
// }
// getAllusers();

 // fetch with then function
//  fetch('link')//have to attach the link
//  .then((response)=>{
//     return response.json()
//  })
//  .then((data)=>{
//   console.log(data);
//  })
//  .catch((error)=>{
//    console.log(error);
//  })

//here fetch is very fast so, fetch is first print then async ,await ,promise then , try ,catch ,because it is in micro task queue (high priority)
//it is fast that why it's print first then above code

//oops concepts

//new keyword
// const promise = new Promise();//new keyword is give the property to create the one object many instences
// const date = new Date();//here also same

//object literals
// const user ={
//   username :"roshini",
//   password :"1234",
//   color:"blue",
//   height:"5.6",

//   getuserDetails :function(){
//     console.log("get user details from database");
//     console.log(this.username);//here this keyword is takeout the value for outside
//     console.log(this);

//   }
// };

 // console.log(user.username);
// console.log(user.getuserDetails());
// console.log(this);//here if write this keyword -> empty is print

// constructor function
// function User(username ,password , color,height){
//     this.username = username;
//     this.password = password;
//     this.color = color;
//     this.height= height;
//     // return this;//if you are written new keyword then no need to write.
   
//   this.greeting = function(){
//     console.log(`welcome ${this.username}`);
//   }

//  };
// const userOne = User("anu" ,4567 , "red" , 6.0);
// console.log(userOne);
// const userTwo = User("javascript is have class",123,"green",5.3);
// console.log(userOne);//here i could not write the console.log(userTwo) then also constructor print the output because it mix in same object that if be use (new) keyword to separete the object

// //this is best 
// const userOne = new User("anu" ,4567 , "red" , 6.0);
// const userTwo = new User("javascript is have class",123,"green",5.3);
// console.log(userOne.constructor);//here by constructor we get function. 
// console.log(userTwo);


//prototype concept
//in prototype when you write in live server const newHero = ["hulk","spiderman"] then newHero -> it is print the array with prototype so,by using 
//prototype we can able access the new,this keywords and class , inheritance properties and in prototype it's also contains the other properties prototypes
//array ,string , and  function also  act like a  object in prototype
// function multiple(num){
//   return num*5;
// }
// multiple.power=2;
// console.log(multiple(5));
// console.log(multiple.power);//here function act like a object
// console.log(multiple.prototype);//here we are seeing funcion can print the prototype then it is print only empty


// function createUser(username , score){
//   this.username = username;
//   this.score = score ;
// }
// createUser.prototype.increment = function(){//here increment is function name
//   this.score++;//here this keyword is get the clarify that which function score have to increase
  
// }
// createUser.prototype.printMe = function(){
//   console.log(`price is ${this.score}`);
// }
// const chai = new createUser("chai" , 25);
// const tea = new createUser("tea" , 250);
// chai.increment();
// chai.printMe();
// tea.increment();
// tea.printMe();

/* Here's what happens behind the scenes when the new keyword is used:
a new object is created: The new keyword initiates the creation of a new javascript object.

A prototype is linked:The newly created object gets linked to the prototype property of the constructor function. This means that it has
access to properties and methods defined on the constructor's prototype.

The constructor is called:The constructor function is called with specified arguments and this is bound to the newly created object. 
if no explicit return value is specified from the constructor object,to be the intended return value.

the new obiect is returned: After the constructor function has been called, if it doesn't return a non-primitive value (object ,array,function,etc.)
the newly created object is returned.
*/

// let myheros = ["thor","spiderman"];
// let heropower = {
//   thor:"hammer",
//   spiderman :"sling",

//   getspiderman :function(){
//     console.log(`spidy power is ${this.spiderman}`);
    
//   }
// }
// console.log(heropower.getspiderman);

// Object.prototype.roshini = function(){
//   console.log(`roshini is present in all objects`);
// }

// heropower.roshini();
// myheros.roshini();

// Array.prototype.heyRoshini = function(){
//   console.log(`roshini says hello`);

// }
// myheros.heyRoshini();
// heropower.heyRoshini();//here it is throw the error

//old prototype inheritence
// const User={
//   name :"roshini",
//   email:"rose@goole",
// }
// const Teacher ={
//   makeVideo :true,
// }
// const TeachingSupport = {
//   isAvailable :false,
// }
// let obj = TeachingSupport;
// while (obj != null){
//     console.log(obj);
//     obj = Object.getPrototypeOf(obj);
// }

// const TASupport ={
//   makeAssignment :'Js assignment',
//   fullTime :true,
//   __proto__ :TeachingSupport,//inside connect
// }
// Teacher.__proto__ = User;//outside connect

//modern syntax(prototype inhertence)
// Object.setPrototypeOf(TeachingSupport , Teacher);
// console.log(Object.setPrototypeOf(TeachingSupport , Teacher));

//here it is print the length of line
// let anotherUsername ="chaiAurcode    ";
// String.prototype.trueLength = function(){
//   console.log(`${this}`);
//   console.log(`True lenght is :${this.trim().length}`);

// }
// anotherUsername.trueLength()
// "roshini".trueLength();
// "icecream".trueLength();

//call concept->to send the current location
// function Setusername(username){
//   this.username = username;
// }
// function createUser(username , password , email){
//   //here calls the above function but it is not print the value then we write the (.call) to call the above function and this is also send for current location 
//   Setusername.call(this,username);

//   this.password=password;  
//   this.email = email;

// }
//  const ans = new createUser("roshini" , 1234 ,"roshini@mail");
//  console.log(ans);

//class constructor
// class User{
//   constructor(username ,email , password){
//      this.username = username;
//       this.email = email;
//       this.password=password;
//   }
//   encryptPassword(){
//     return `${this.password}abc`
//   }
//   changeUsername(){
//     return `${this.username.toUpperCase()}`;

//   }
// }
//  const chai = new User("chai" ,"chai@gmail" , "123");
// console.log(chai.encryptPassword());
// console.log(chai.changeUsername());

//behind the scene
// function User(username ,email , password){
//      this.username = username;
//       this.email = email;
//       this.password=password;
//   }
//    User.prototype.encryptPassword = function(){
//     return `${this.password}abc`
//   }
//   User.prototype.changeUsername =function(){
//     return `${this.username.toUpperCase()}`
//   }
//    const tea = new User("chai" ,"chai@gmail" , "123");
//    console.log(tea.encryptPassword());
//    console.log(tea.changeUsername());
  
//inheritance constructor 
// class User {
//   constructor (username){
//     this.username = username;
//   }
//   logMe(){
//     console.log(`USERNAME is ${this.username}`); 
//   }
// }
// class Teacher extends User{
//   constructor(username ,  email , password){
//     super(username);
//     this. logMe();
//     this.email = email;
//     this.password =password;

//   }
//   addCourse(){
//     console.log(`A new course was added by ${this.username}`);
//   }
// }
// const chai = new Teacher ("roshini" ,"rose@emai", "1234");
// chai.addCourse();
// chai.logMe();
// const ans = new User ("sanjana");
// ans.logMe();

// console.log(chai == Teacher);//false
// console.log(chai instanceof User);
// console.log(chai instanceof Teacher);

//static prop concept
// class User {
//   constructor(username){
//     this.username=username;
//   }
//   logMe(){
//     console.log(`username : ${this.username}`);
    
//   }
//    static createId(){//here we use static keyword ,if some class which are inheritant we don't want to give that function to class
//     return `123`
//   }
// }
// const roshini=new User("roshini");
// // console.log(roshini.createId());//here it is give the error because it is in static key

// class Teacher extends User{
//   constructor(username , email){
//     super(username);
//     this.email =email;
//   }
// }
// const iphone =new Teacher("iphone" , "i@phone.com");
// iphone.logMe();//here it inheritant the value
// console.log(iphone.createId());//here by using static key that why above class is inheritant