let generate=document.querySelector(".generate")
let qt=document.querySelector(".qt")
let name=document.querySelector(".name")
const url = 'https://api.freeapi.app/api/v1/public/quotes/quote/random';

async function quotes() {
    let data = await fetch(url)
    let response = await data.json()
    console.log(response);
   qt.innerHTML=response.data.content
    name.innerHTML=` ~ ${response.data.author}`
   
    
}



generate.addEventListener("click",()=>{

    
    quotes()
})