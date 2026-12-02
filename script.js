let input = document.querySelector("#search");
let form  = document.querySelector("form");
let searchbtn = document.querySelector("#searchbtn");
let resultShow = document.querySelector("#resultShow");

const ACCESS_KEY = "etPTjcSP9jcBjOy2l_G6A1JJQgkD6oYjmhUrMIkwG84";

form.addEventListener("submit", (e)=>{
    e.preventDefault();
    let query = input.value;
    console.log(query);
    fetchImages(query);
})

async function fetchImages(query){
   let data = await fetch(`https://api.unsplash.com/search/photos?page=1&per_page=12&query=${query}&client_id=${ACCESS_KEY}`);
   console.log(data);
   let response = await data.json();
console.log("Status:", data.status);
console.log("Response:", response);
console.log("Images:", response.results);
show(response.results);
}
function show(images){
 resultShow.innerHTML = "";
 images.forEach((image)=>{
 const element = document.createElement("img");
 element.src = image.urls.small;
 console.log("Image URL:", image.urls.small);
 resultShow.append(element);
 });
}
