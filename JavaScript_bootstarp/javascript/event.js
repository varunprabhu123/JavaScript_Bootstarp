
//syntax
//addEventListener(event,Function,usecapture)
 /*
const dosomething=()=>{
	alert("doing some thing")
};


div.addEventListener("click",dosomething,false)

div.removeEventListener("click",dosomething,false)

div.addEventListener("click",(event)=>{
	event.target.textContent="subscribed"
	console.log(event.target)
})*/

document.addEventListener("readystatechange",(event)=>{
	if(event.target.readyState==="complete"){
		console.log("complete")
		initApp()
	}
})
	
const initApp=()=>{
	const div=document.querySelector("div")
console.log(div)

const h2=div.querySelector("h2")
console.log(h2)

const main=document.querySelector("main")
console.log(main)

div.addEventListener("click",(event)=>{
	//event.stopPropagation()
	div.style.backgroundColor="#e9d206"
},true)
h2.addEventListener("click",(event)=>{
	//event.stopPropagation()
	h2.style.color="white"
},true)
h2.addEventListener("click",(event)=>{
	//event.stopPropagation()
	event.target.textContent="subscribed"
},true)

main.addEventListener("click",(event)=>{
	//event.stopPropagation()
	main.classList.toggle("pink")
	main.classList.toggle("blue")
})
}