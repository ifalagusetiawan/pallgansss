// ======================================
// GIFT WEBSITE PREMIUM
// SCRIPT.JS - PART 1
// ======================================

// ---------- ELEMENT ----------

const popup = document.getElementById("popup");
const music = document.getElementById("music");
const loading = document.getElementById("loading");
const gift = document.querySelector(".gift-box");

// ---------- LOADING ----------

window.onload = function () {

    const loading = document.getElementById("loading");

    if (loading) {
        loading.style.display = "none";
    }

};

// ---------- OPEN GIFT ----------

function openGift(){

    const gift = document.querySelector(".gift-box");

    if(!gift) return;

    gift.classList.add("open");

    if(music){

        music.currentTime = 0;

        music.play().catch(err=>{

            console.log(err);

        });

    }

    createConfetti();

launchFireworks();

    setTimeout(()=>{

        if(popup){

            popup.style.display="flex";

        }

    },1000);

}  

// ---------- CLOSE POPUP ----------

function closePopup() {

    popup.style.display = "none";

}

// ---------- MUSIC ----------

function playMusic() {

    music.play();

}

function pauseMusic() {

    music.pause();

}

// ---------- LOVE ----------

function showLove() {

    alert("❤️ Terima kasih sudah membuka hadiah ini ❤️");

}
// ======================================
// SCRIPT.JS - PART 2
// ======================================

// ---------- CONFETTI ----------
function launchFireworks(){

    const duration = 3000;
    const end = Date.now() + duration;

    const interval = setInterval(() => {

        if(Date.now() > end){
            clearInterval(interval);
            return;
        }

        confetti({
            particleCount: 50,
            spread: 100,
            startVelocity: 30,
            origin:{
                x: Math.random(),
                y: Math.random() * 0.5
            }
        });

    },250);

}

function createConfetti() {

    if (typeof confetti === "undefined") return;

    confetti({
        particleCount: 180,
        spread: 120,
        origin: { y: 0.6 }
    });

}

// ---------- FLOATING HEART ----------

const heartContainer = document.getElementById("floating-hearts");

function createHeart() {

    if (!heartContainer) return;

    const heart = document.createElement("div");

    heart.className = "heart";
    heart.innerHTML = "❤️";

    heart.style.left = Math.random() * 100 + "%";
    heart.style.fontSize = (20 + Math.random() * 20) + "px";
    heart.style.animationDuration = (3 + Math.random() * 3) + "s";

    heartContainer.appendChild(heart);

    setTimeout(() => {

        heart.remove();

    }, 6000);

}

// Membuat hati setiap 400ms
setInterval(createHeart, 400);

// ---------- TYPING EFFECT ----------

const typing = document.getElementById("typing");

const message =
"Terima kasih sudah membuka hadiah ini ❤️ Semoga harimu selalu dipenuhi kebahagiaan, kesehatan, dan semua impianmu dapat tercapai.";

if (typing) {

    typing.innerHTML = "";

    let index = 0;

    function typeText() {

        if (index < message.length) {

            typing.innerHTML += message.charAt(index);

            index++;

            setTimeout(typeText, 40);

        }

    }

    typeText();

}
// ======================================
// SCRIPT.JS - PART 3
// ======================================

// ---------- COUNTDOWN ----------

const timer = document.getElementById("timer");

const targetDate = new Date("December 31, 2026 23:59:59").getTime();

setInterval(() => {

    if (!timer) return;

    const now = new Date().getTime();

    const distance = targetDate - now;

    if (distance <= 0) {

        timer.innerHTML = "🎉 Selamat!";

        return;

    }

    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((distance % (1000 * 60)) / 1000);

    timer.innerHTML =
        days + " Hari : " +
        hours + " Jam : " +
        minutes + " Menit : " +
        seconds + " Detik";

}, 1000);
const slideImage = document.getElementById("slideImage");

const photos = [
    "assets/photo1.jpeg",
    "assets/photo2.jpeg",
    "assets/photo3.jpeg",
    "assets/photo4.jpeg",
    "assets/photo5.jpeg"
];

let currentPhoto = 0;

setInterval(() => {

    if(!slideImage) return;

    currentPhoto++;

    if(currentPhoto >= photos.length){
        currentPhoto = 0;
    }

    slideImage.src = photos[currentPhoto];

},3000);
// ================= LIGHTBOX =================

const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightbox-img");

document.querySelectorAll(".gallery img").forEach(img=>{

    img.addEventListener("click",()=>{

        lightbox.style.display="flex";
        lightboxImg.src=img.src;

    });

});

lightbox.addEventListener("click",()=>{

    lightbox.style.display="none";

});  
const sakuraContainer = document.getElementById("sakura-container");

function createSakura(){

    if(!sakuraContainer) return;

    const flower = document.createElement("div");

    flower.className = "sakura";
    flower.innerHTML = "🌸";

    flower.style.left = Math.random()*100+"%";
    flower.style.animationDuration = (5+Math.random()*5)+"s";

    sakuraContainer.appendChild(flower);

    setTimeout(()=>{
        flower.remove();
    },10000);

}

setInterval(createSakura,500);