/*console.log("hello world");
console.log("hi varun prabhu");
console.log(typeof("varun"));
console.log(typeof(34))*/

/*
//String
const myVaribale="mathematics";
console.log(myVaribale);
//length
console.log(myVaribale.length);
//string method-charAt(),indexOf(),slice(),toUpperCase(),toLowerCase(),includes(),split()
console.log(myVaribale.charAt(1));
console.log(myVaribale.indexOf("at"));
console.log(myVaribale.lastIndexOf("at")); //to print the last index
console.log(myVaribale.slice(2,5));
console.log(myVaribale.toUpperCase())
console.log(myVaribale.toLowerCase())
console.log(myVaribale.includes("atic"))
console.log(myVaribale.split("t"))
console.log("earn,grow,give".split(","))
*/

/*//Number
const myVaribale="45.067aa"
const myNymber=45
const myfloat=45.3233
console.log(myNymber)
console.log(myfloat)
console.log(myfloat===myNymber)
console.log(myVaribale)
console.log(myVaribale===myNymber)
console.log(Number(myVaribale)+myfloat)  //type casting Number() string into int()
console.log(myVaribale+34)

//number method isInteger(),parseFloat(),parseInt(),toFixed(),isNaN(),Number.isNaN()
console.log(Number.isInteger(myNymber))
console.log(Number.parseFloat(myfloat))
console.log(Number.parseInt(myVaribale))
console.log(Number.parseFloat(myfloat).toFixed(2)) //convert float into string
console.log(myfloat.toString()) //convert float into string

console.log(Number.isNaN("varun"))
console.log(isNaN("prabhu"))  //NAN=not an number */

/*//math property Math.trunc(),Math.round(),Math.ceil(),Math.floor(),Math.pow(),Math.min(),Math.max(),Math.random()
console.log(parseFloat(Math.PI.toFixed(3)))
console.log(Math.PI)
console.log(Math.trunc(Math.PI))
console.log(Math.round(3.8))
console.log(Math.ceil(5.1))
console.log(Math.floor(7.8))
console.log(Math.pow(3,2))
console.log(Math.max(7,8,4,3,10))
console.log(Math.min(7,8,4,3,10))
console.log(Math.floor(Math.random()*10)+1)*/

/*const name="varun"
console.log(name.charAt(Math.floor(Math.random()*name.length)))*/

/*//if statements
if (coditio){
	//run code
}
else{
	//run code
}*/

/*let costumerbanned=true
let viewer="varun js full course"
let reply;
if (costumerbanned){
	reply="sorry";
}
else if(viewer){
	reply=`enjoy ${viewer}`;
}
else{
	reply="sorry i am still working" 
}
console.log(reply)*/
/*
let mark=55;
let grade;
let collegeStudent=true;
if (mark>=90){
	grade="A";
}
else if(mark>=80){
	grade="B";
}
else if(mark>=70){
	grade="C";
}
else if(mark>=60){
	grade="D";
}
else{
	if(collegeStudent){
		grade="RA";
	}
	else{
	grade="FAIL";
	}
}
console.log(grade)*/

//swite statment

/*switch(expression or value){
	case choice1:
	//run code
	break;
	case choice2:
	//run different code
	break;
	
	default:
	//run different code*/
	
/*switch("2"){
case 1:
	console.log(1)
	break;
case 2:
	console.log(2)
	break;
default:
	console.log("no match")
}

switch(Math.floor(Math.random()*4)){
case 1:
	console.log(1)
	break;
case 2:
	console.log(2)
	break;
default:
	console.log("no match")
}

let player="rock"
let computer="scissors"
switch(player){
	case computer:
		console.log("tie!")
		break;
	case "rock":
		if(computer!=="scissors"){
		console.log("player wins")
		}
	else{
		console.log("computer win")
	}
	break;
	
	default:
	console.log("no tie")
}*/

/*//ternary operation (condition? "exptrue":"expfalse")
console.log((2>5)?true:false)

let age=22
let beverage=age>=21?"beer":"juice"
console.log(beverage)

let subscribe="subscribe"
let respond=subscribe?"welcome to my channel":"subscribe to channel"
console.log(respond)

let mark=75
let grade=mark>89?"A":mark>77?"B":"c"
console.log(grade)

let player="paper"
let computer="rock"
let result=(computer===player)?"tie":(player==="rock" && computer==="scissors")?"player win":(player==="paper" && computer==="rock")?"player win":(player==="scissors" && computer==="paper")?"player win":"computer win"
console.log(result)*/
/*
//user input (confirm=to return boolean value)
let myboolean=confirm("hi varun prabhu")
console.log(myboolean)

//prompt-to get input from the user ?? null colesion trim()-remove unwanted space in input
let my=prompt("enter the value")
if(my){
console.log(my ?? "you didn't enter your name")
}
else{
	console.log("you didn't enter the name")
}
console.log(my.trim().length)
*/
/*let playgame=confirm("do u want to play rock paper scissors?");
if (playgame){
	let playerChoice=prompt("enter rock paper or scissors");
	if(playerChoice){
	let playerone=playerChoice.trim().toLowerCase(); 
	if(playerone==="rock"||playerone==="paper"||playerone==="scissors")
	{		
	let computerchose=Math.floor(Math.random()*3+1)
	let computer=computerchose===1?"rock":computerchose===2?"paper":"scissors" 
	let result=(computer===playerone)?"tie":(playerone==="rock" && computer==="paper")?`playerone: ${playerone} computer: ${computer} computer wins`:(playerone==="paper" && computer==="scissors")?`playerone: ${playerone} computer:${computer} computer wins`:(playerone==="scissors" && computer==="rock")?`playerone: ${playerone} computer: ${computer} computer wins`:`playerone: ${playerone} computer: ${computer} player wins`
    alert(result)
	let playagain=confirm("play again")
	playagain ? location.reload():alert("thanks for coming")
    }else{
		alert("you didn't enter correctly")
	 }
}else{
	alert("I guess you change your mind next time")
}
}else{
	alert("ok maybe next time")
}
*/
/*//loop concept
let i=1
while (i<5){
	console.log(i)
i+=1
}

let n=50
do{
	console.log(n)
	i=i+10
}while(i<50)	
	

for(i=1;i<5;i++){
	console.log(i)
}

let name="varun"
for(i=0;i<name.length;i++){
	console.log(name.charAt(i))
}

let text1=""
for (i=0;i<5;i++){
	if (i===1){
		continue;
	}
	text1=text1+i
}
console.log(text1)	
*/
/*
console.log("varun".charAt(0).toUpperCase())

function sum(num1,num2){
	return num1+num2
}

console.log(sum(10,23))

function num1(num1,num2){
	console.log(num1)
	console.log(num2)
	if(num2===undefined){
	   return num1+num1
	}
	return num1+num2
}
console.log(num1(10))

console.log("varunprabhu1306@gmail.com".slice(0,"varunprabhu1306@gmail.com".indexOf("@")))

let email="ananthi@gmail.com"
console.log(email.slice(0,email.indexOf("@")))

function GetUserNameFromEmail(email){
	return email.slice(0,email.indexOf("@"))
}
console.log(GetUserNameFromEmail("karmuhiltk@gmail.com"))

function name(email){
	let num3=email.indexOf("@")
	return email.slice(0,num3)
}
console.log(name("srikanthgk@gmail.com"))

function toProperCase(name){
	return name.charAt(0).toUpperCase()+name.slice(1).toLowerCase()
}
console.log(toProperCase("varun prabhu"))*/

/*//global scope
var x=1;
let y=2
const z=3

console.log(`global:  ${x}`) 
console.log(`global:  ${y}`)
console.log(`global: ${z}`)

//local function scope
function myFunction(){
	let z=5;
	console.log(`function: ${x}`)
	console.log(`function: ${y}`)
	console.log(`function: ${z}`)
	{
		let y=4
		console.log(`block: ${x}`)
		console.log(`block: ${y}`)
		console.log(`block: ${z}`)
	}
}
myFunction()
*/

//Array pusp(),POP(),unshift(),shift(),splice(),slice(),join()
/*const myArray=[];
myArray[0]="varun"
myArray[1]="prabhu"
myArray[2]=23
myArray[3]=true
console.log(myArray.length)
*/
/*myArray.push("click")
console.log(myArray)
myArray.pop()
console.log(myArray)
myArray.unshift("welcome")
console.log(myArray)
const firstItem=myArray.shift()
console.log(firstItem)
console.log(myArray)
myArray.splice(1,1)
myArray.splice(1,1,54)
console.log(myArray)
const newArray=myArray.slice(1)
const newlist=myArray.join()
console.log(newArray)
console.log(newlist)*/

/*console.log(myArray)

const myArray1=["srikanth","gk",53,false]
console.log(myArray.concat(myArray1))

const finalarr=[...myArray1,...myArray]
console.log(finalarr)
*/

/*const myObject={name:"varun"};
console.log(myObject.name)

const newObject={subscribe:true,no:1000,content:{earn:"js",grow:"stocks"},subDivision:["earn","grow","give"],action:function(){ return `earn by learning ${this.content.earn}`}};
console.log(newObject.content.earn)
console.log(newObject["subDivision"])
console.log(newObject.action())

/*
//inhertance
const vechile={
	door:2,
	engine:function(){
		return "vrrrooo!"
	}
};
console.log(vechile.engine())

const car=Object.create(vechile)
car.wheels=4  //add new feature
car.engine=function(){ //modifie the function
	return "whoosh!"
}
console.log(car.engine())

const tesla=Object.create(car)
tesla.door=4
tesla.engine=function(){return "shhhh"}
console.log(tesla.engine())
console.log(tesla.door)*/
/*
const movie={
	actor:"kavin",
	music:"U1",
	director:"lokesh",
	producer:"anbu"
};

delete movie.producer
movie.actor="vijay"
movie.actress="ananthi"
console.log(movie.hasOwnProperty("producer"))
console.log(Object.keys(movie))
console.log(Object.values(movie))


for(let job in movie){
    console.log(`${job} it's ${movie[job]}`)
}

const {music,actor,actress,director}=movie

//destructure the object
function singer({music}){
	return music
}
console.log(singer(movie))*/

/*
//class new(),this()
const myPizzea={
	size:"medium",
	crust:"original",
	bake:function(){
		return console.log(`baking a ${this.size} ${this.crust} crust pizza.`);
	}
};
myPizzea.bake()
console.log(myPizzea.size)

class pizza{
	constructor(pizzaname,pizzasize,crustpizza){
		this.name=pizzaname
		this.size=pizzasize
		this.crust=crustpizza
		this.topping=[]
	}   
	 
    gettoppingpizze(){
        return this.topping
	}
	settoppingpizze(toppingpizze){
		this.topping.push(toppingpizze)
	}
	/bake(confirme){
		return console.log(`baking a ${this.size} ${this.name} ${this.crust} crust pizza with ${this.topping}.`);
    }
}

//const anothepizza=new pizza("varun","small","original")
//anothepizza.settoppingpizze("sauages")
//anothepizza.settoppingpizze("egg")
//anothepizza.bake()
//console.log(anothepizza.size)
//const pizza2=new pizza("pepperonni","medium","original")
//pizza2.bake()
*/

/*class pizza{
	    #sauce="tomato"
		crust="original"
	constructor(pizzasize){
		this.size=pizzasize
		
	}   
	 
    getcrust(){
        return this.crust
	}
	setcrust(modcrust){
		this.crust=modcrust
	}
	bake(){
		return console.log(`baking a ${this.size} ${this.crust} ${this.#sauce} pizze`)
	}
}
*/
/*class spicalpizze extends pizza{
	constructor(pizzasize){
		super(pizzasize)
		this.type="margarita"
	}
	slice(){
		console.log(`our ${this.type} ${this.crust} ${this.size} pizza has 8 slice`);
	}
}

const myspicalpizze=new spicalpizze("medium")
myspicalpizze.setcrust("spice")
myspicalpizze.slice()
*/
/*const ppizze=new pizza("small")
ppizze.bake()*/

/*function myPizze(pizzasize){
	const crust="spice"
	const size=pizzasize
	return{
		bake:()=> console.log(`baking a ${pizzasize} ${crust} crust pizza`)
	}
}

const pizze=new myPizze("small")
pizze.bake()*/

/*
//JSON json.stringify()=sender side,json.parse()=receiver side
const myobj={
	name:"varun",
	content:["earn","grow","give"],
	sub:()=>{
		return "thanks for subscribe the channel"
	}
};
 console.log(myobj)
console.log(myobj.name)
console.log(myobj.sub())

const sendjson=JSON.stringify(myobj)
console.log(sendjson)
console.log(sendjson.name)
console.log(typeof sendjson)
console.log(typeof myobj)

const receivejson=JSON.parse(sendjson)
console.log(receivejson)
console.log(receivejson.content[2])*/


/*let student=[{name:"kumar",dataofyear:1994},
	         {name:"sundar",dataofyear:1992},
			 {name:"prakash",dataofyear:1993}]
let ages=[]
for (let i of student){
let age=new Date().getFullYear()-i.dataofyear
ages.push(age)
}

console.log(ages)
console.log(student[1])*/

/*let student=[{name:"kumar",dataofyear:77},
	         {name:"sundar",dataofyear:34}]

function sample(student){
	for (let i of student){
		console.log(i)
	}
}

sample(student)*/

/*function interveiw(job){
	switch(job){
		case "teacher":
		return function(name){
			console.log(`what subject do you teach `+name)
		}
		case "designer":
		return function(name){
			console.log(name+` can you please explain what ux design is ?`) 
		}
		default:
		return function(name){
			console.log(`hi `+name+` how are you doing today`)
		}
	}
}
interveiw("teacher")('mark')*/

/*let flight='BNB289'
let person={name:"varun",passport:123456}
function checkin(flight,passenger){
	passenger.name='mr.'+passenger.name
	if(passenger.passport===123456){
		console.log(`${passenger.name} you are checked in for flight ${flight}`)
	}
	else{
		console.log("invalid")
	}
}
checkin(flight,person)*/
/*
function getYearBefore(birthday,age=70){
	let currentYear=new Date().getFullYear()
	let ages=currentYear-birthday
	let yearleft=age-ages
	return yearleft
}
let year=getYearBefore(1999,60)
console.log(`remainder years left ${year}`)*/

const viewer=document.getElementById("view1")
console.log(viewer)

const view2=document.querySelector("#view2")
console.log(view2)

viewer.style.display= "flex";

view2.style.display="none";

const views=document.getElementsByClassName("view")
console.log(views)

const sameviwer=document.querySelectorAll(".view")
console.log(sameviwer)

const divs=view1.querySelectorAll("div")
console.log(divs)

divs[2].style.backgroundColor="pink"

const samediv=view1.getElementsByTagName("div")
console.log(samediv)

const evendivs=view1.querySelectorAll("div:nth-of-type(2n)")
console.log(evendivs)

for (i=0;i<evendivs.length;i++){
	evendivs[i].style.backgroundColor="red"
	
}
evendivs[1].style.backgroundColor="green"

const nav=document.querySelector("nav h1")
console.log(nav)
nav.textContent="welcome to me web page"

const navbar=document.querySelector("nav")
navbar.innerHTML="<h1> varun </h1> <p> subscribe! Click bell icon </p>"
console.log(navbar)
navbar.style.justifyContent="flex-start"
navbar.style.gap="6px"

