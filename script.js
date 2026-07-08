const rain = document.getElementById("kebap-rain");

const images = [
"https://images.unsplash.com/photo-1544025162-d76694265947?w=300",
"https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=300",
"https://images.unsplash.com/photo-1529193591184-b1d58069ecdd?w=300"
];

function createKebap(){

const img=document.createElement("img");

img.src=images[Math.floor(Math.random()*images.length)];

img.className="kebap";

img.style.left=Math.random()*100+"vw";

img.style.animationDuration=(5+Math.random()*5)+"s";

img.style.width=(50+Math.random()*50)+"px";

rain.appendChild(img);

setTimeout(()=>{
img.remove();
},10000);

}

setInterval(createKebap,500);
