const hearts=document.querySelector(".hearts");

function createHeart(){

const heart=document.createElement("div");

heart.className="heart";

heart.innerHTML="❤️";

heart.style.left=Math.random()*100+"vw";

heart.style.fontSize=20+Math.random()*25+"px";

heart.style.animationDuration=4+Math.random()*4+"s";

hearts.appendChild(heart);

setTimeout(()=>{

heart.remove();

},8000);

}

setInterval(createHeart,300);

document.getElementById("openBtn").onclick=function(){

window.location.href="letter.html";

}