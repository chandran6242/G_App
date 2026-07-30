/*==================================================
    FRIENDSHIP DAY APP
    script.js - Part 1
==================================================*/

// Loader
window.addEventListener("load", () => {
    setTimeout(() => {
        const loader = document.getElementById("loader");
        if (loader) {
            loader.style.opacity = "0";
            loader.style.visibility = "hidden";
        }
    }, 2000);
});

// Typewriter Effect
const typingText =
"Every friendship is beautiful, but ours is priceless. ❤️ Happy Friendship Day Princess Girija! Thank you for making every moment unforgettable.";

let typeIndex = 0;

function typeWriter() {
    const typing = document.getElementById("typing");

    if (!typing) return;

    if (typeIndex < typingText.length) {
        typing.innerHTML += typingText.charAt(typeIndex);
        typeIndex++;
        setTimeout(typeWriter, 50);
    }
}

window.onload = () => {
    typeWriter();
};

// Friendship Counter
const friendshipDate = new Date("2020-07-30");

function updateCounter() {

    const now = new Date();

    let diff = now - friendshipDate;

    let days = Math.floor(diff / (1000 * 60 * 60 * 24));

    let hours = Math.floor(diff / (1000 * 60 * 60));

    let minutes = Math.floor(diff / (1000 * 60));

    document.getElementById("days").textContent = days;
    document.getElementById("hours").textContent = hours;
    document.getElementById("minutes").textContent = minutes;
}

updateCounter();

setInterval(updateCounter,60000);

// Floating Hearts

function createHeart(){

const heart=document.createElement("div");

heart.className="heart";

heart.innerHTML="❤️";

heart.style.left=Math.random()*100+"vw";

heart.style.animationDuration=
(Math.random()*4+4)+"s";

heart.style.fontSize=
(Math.random()*20+20)+"px";

document.body.appendChild(heart);

setTimeout(()=>{

heart.remove();

},8000);

}

setInterval(createHeart,400);

// Music

const music=document.getElementById("bgMusic");

const musicBtn=document.getElementById("musicBtn");

if(musicBtn){

musicBtn.onclick=()=>{

if(music.paused){

music.play();

musicBtn.innerHTML="🔊";

}

else{

music.pause();

musicBtn.innerHTML="🎵";

}

}

}

// Smooth Scroll

document.querySelectorAll("nav a").forEach(link=>{

link.addEventListener("click",function(e){

e.preventDefault();

const target=document.querySelector(this.getAttribute("href"));

if(target){

target.scrollIntoView({

behavior:"smooth"

});

}

});

});

// Gift Box

const gift=document.getElementById("gift");

const message=document.getElementById("giftMessage");

if(gift){

gift.onclick=()=>{

gift.classList.add("openGift");

setTimeout(()=>{

gift.style.display="none";

message.style.display="block";

launchConfetti();

},700);

}

}
/*==================================================
    script.js - Part 2
==================================================*/

/* ===============================
   CONFETTI
================================= */

const canvas = document.getElementById("confetti");
const ctx = canvas.getContext("2d");

function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}

resizeCanvas();
window.addEventListener("resize", resizeCanvas);

let confetti = [];

function ConfettiPiece() {
    this.x = Math.random() * canvas.width;
    this.y = Math.random() * -canvas.height;
    this.size = Math.random() * 8 + 4;
    this.speed = Math.random() * 3 + 2;
    this.color = `hsl(${Math.random()*360},100%,60%)`;
}

ConfettiPiece.prototype.draw = function(){

    ctx.beginPath();
    ctx.arc(this.x,this.y,this.size,0,Math.PI*2);
    ctx.fillStyle=this.color;
    ctx.fill();

};

ConfettiPiece.prototype.update=function(){

    this.y += this.speed;

    if(this.y > canvas.height){

        this.y = -20;
        this.x = Math.random()*canvas.width;

    }

    this.draw();

};

function launchConfetti(){

    confetti=[];

    for(let i=0;i<250;i++){

        confetti.push(new ConfettiPiece());

    }

}

function animateConfetti(){

    ctx.clearRect(0,0,canvas.width,canvas.height);

    confetti.forEach(piece=>piece.update());

    requestAnimationFrame(animateConfetti);

}

animateConfetti();

/* ===============================
   PARTICLES
================================= */

const particles=document.getElementById("particles");

function createParticle(){

    const particle=document.createElement("span");

    particle.style.position="absolute";

    particle.style.width="6px";
    particle.style.height="6px";

    particle.style.borderRadius="50%";

    particle.style.background="rgba(255,255,255,.8)";

    particle.style.left=Math.random()*100+"vw";

    particle.style.top="100vh";

    particle.style.opacity=Math.random();

    particle.style.transition="6s linear";

    particles.appendChild(particle);

    setTimeout(()=>{

        particle.style.transform="translateY(-120vh)";
        particle.style.opacity="0";

    },100);

    setTimeout(()=>{

        particle.remove();

    },7000);

}

setInterval(createParticle,150);

/* ===============================
   GALLERY CLICK EFFECT
================================= */

document.querySelectorAll(".photo img").forEach(img=>{

img.addEventListener("click",()=>{

const overlay=document.createElement("div");

overlay.style.position="fixed";
overlay.style.left="0";
overlay.style.top="0";
overlay.style.width="100%";
overlay.style.height="100%";

overlay.style.background="rgba(0,0,0,.85)";

overlay.style.display="flex";

overlay.style.justifyContent="center";

overlay.style.alignItems="center";

overlay.style.zIndex="99999";

const image=document.createElement("img");

image.src=img.src;

image.style.maxWidth="90%";
image.style.maxHeight="90%";
image.style.borderRadius="20px";

overlay.appendChild(image);

document.body.appendChild(overlay);

overlay.onclick=()=>{

overlay.remove();

};

});

});

/* ===============================
   HERO BUTTON
================================= */

const startBtn=document.getElementById("startBtn");

if(startBtn){

startBtn.onclick=()=>{

document.querySelector(".counter-section").scrollIntoView({

behavior:"smooth"

});

};

}

/* ===============================
   END PART 2
================================= */