let btnElement = document.getElementById("btn");
let inputElement = document.getElementById("nom");
let liste = document.getElementById("liste");



btnElement.addEventListener("click", function(e){

let liElement = document.createElement("li");
let text = inputElement.value ;
let myliText =document.createTextNode(text);
let deletebtn = document.createElement("button");
let textbtn = document.createTextNode("DELETE");



liElement.appendChild(myliText);
liste.appendChild(liElement);
deletebtn.appendChild(textbtn);
liElement.appendChild(deletebtn);

deletebtn.addEventListener("click",function(){
  liElement.remove();
})

if(text.trim()===""){
  alert("you didn't write your task  ");
  return ;
}

inputElement.value = "";


});