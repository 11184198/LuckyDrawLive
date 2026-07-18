import { db, doc, getDoc, setDoc } from "./firebase.js";

const winnerBox = document.getElementById("winner");
const startBtn = document.getElementById("startBtn");
const historyList = document.getElementById("historyList");

let invoices = [];
let winners = [];

async function loadData(){

const snap = await getDoc(doc(db,"luckydraw","current"));

if(snap.exists()){

const data=snap.data();

if(data.invoices){
invoices=data.invoices;
}else{

for(let i=1;i<=100;i++){

invoices.push("INV"+String(i).padStart(3,"0"));

}

}

if(data.winners){
winners=data.winners;
}

}else{

for(let i=1;i<=100;i++){

invoices.push("INV"+String(i).padStart(3,"0"));

}

await setDoc(doc(db,"luckydraw","current"),{

winner:"READY TO DRAW",

invoices:invoices,

winners:[]

});

}

showHistory();

}

loadData();

function showHistory(){

historyList.innerHTML="";

winners.forEach(item=>{

const li=document.createElement("li");

li.innerText=item;

historyList.appendChild(li);

});

}startBtn.addEventListener("click",startDraw);

async function startDraw(){

if(invoices.length===0){

alert("All Winners Completed");

return;

}

startBtn.disabled=true;

let count=0;

const rolling=setInterval(()=>{

const random=invoices[Math.floor(Math.random()*invoices.length)];

winnerBox.innerHTML=random;

count++;

if(count>60){

clearInterval(rolling);

finishDraw();

}

},80);

}async function finishDraw(){

const index=Math.floor(Math.random()*invoices.length);

const winner=invoices[index];

winnerBox.innerHTML="🏆 "+winner;

winners.unshift(winner);

invoices.splice(index,1);

showHistory();

await setDoc(doc(db,"luckydraw","current"),{

winner:winner,

invoices:invoices,

winners:winners

});

startBtn.disabled=false;

}