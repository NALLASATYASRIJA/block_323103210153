let usedNonces=new Set();

function randomNonce(){

let n;

do{
n=Math.floor(Math.random()*1000000)+1;
}while(usedNonces.has(n));

usedNonces.add(n);

return n;
}

window.onload=function(){

for(let i=1;i<=5;i++){

let nonce=randomNonce();

document.getElementById("nonce"+i).value=nonce;

updateBlock(i);

}

}

async function sha256(message){

const msgBuffer=new TextEncoder().encode(message);
const hashBuffer=await crypto.subtle.digest("SHA-256",msgBuffer);
const hashArray=Array.from(new Uint8Array(hashBuffer));

return hashArray.map(b=>b.toString(16).padStart(2,'0')).join('');
}

async function updateBlock(num){

let blockNum=document.getElementById("blocknum"+num).value;
let data=document.getElementById("data"+num).value;
let prev=document.getElementById("prev"+num).value;
let nonce=document.getElementById("nonce"+num).value;

let hash=await sha256(blockNum+data+prev+nonce);

document.getElementById("hash"+num).value=hash;

let block=document.getElementById("block"+num);

if(hash.substring(0,4)=="0000"){

block.classList.add("valid");

}else{

block.classList.remove("valid");

}

if(num<5){

document.getElementById("prev"+(num+1)).value=hash;

}

}

async function mine(num){

let newNonce=randomNonce();

document.getElementById("nonce"+num).value=newNonce;

await updateBlock(num);

}

for(let i=1;i<=5;i++){

document.getElementById("data"+i).addEventListener("input",()=>updateBlock(i));

document.getElementById("nonce"+i).addEventListener("input",()=>updateBlock(i));

document.getElementById("blocknum"+i).addEventListener("input",()=>updateBlock(i));

}