document.addEventListener("keydown",function(e){
document.getElementById("keyText").innerText="You Pressed: "+e.key;
});

function addEvent(){
let title=document.getElementById("title").value;
let date=document.getElementById("date").value;
let category=document.getElementById("category").value;
let desc=document.getElementById("desc").value;

if(title==""||date==""){
alert("Fill required fields");
return;
}

document.getElementById("emptyText").style.display="none";

let card=document.createElement("div");
card.classList.add("card");

card.innerHTML=`
<button class="delete" onclick="removeCard(this)">x</button>
<h4>${title}</h4>
<p>${date}</p>
<span class="category">${category}</span>
<p>${desc}</p>
`;

document.getElementById("events").appendChild(card);

}

function removeCard(btn){
btn.parentElement.remove();
}

function clearAll(){
document.getElementById("events").innerHTML='<p id="emptyText">No events yet. Add your first event!</p>';
}

function addSample(){
document.getElementById("title").value="JavaScript Workshop";
document.getElementById("date").value="2026-02-20";
document.getElementById("category").value="Workshop";
document.getElementById("desc").value="Hands-on JavaScript learning session.";
addEvent();
}

