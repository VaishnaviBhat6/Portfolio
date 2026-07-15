/*==========================================
  PORTFOLIO JAVASCRIPT - PART 1
==========================================*/


/*============ MOBILE MENU ============*/

const menuBtn = document.querySelector(".menu-btn");
const navbar = document.querySelector(".navbar");

menuBtn.addEventListener("click", () => {
    navbar.classList.toggle("active");
});


/*============ CLOSE MENU WHEN LINK IS CLICKED ============*/

document.querySelectorAll(".navbar a").forEach(link => {

    link.addEventListener("click", () => {

        navbar.classList.remove("active");

    });

});


/*============ STICKY HEADER ============*/

const header = document.querySelector(".header");

window.addEventListener("scroll", () => {

    if (window.scrollY > 50) {

        header.style.background = "rgba(15,23,42,0.95)";
        header.style.boxShadow = "0 8px 25px rgba(0,0,0,0.15)";

    } else {

        header.style.background = "rgba(15,23,42,0.75)";
        header.style.boxShadow = "none";

    }

});


/*============ ACTIVE NAVIGATION ============*/

const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll(".navbar a");

window.addEventListener("scroll", () => {

    let current = "";

    sections.forEach(section => {

        const sectionTop = section.offsetTop - 150;
        const sectionHeight = section.offsetHeight;

        if (window.scrollY >= sectionTop) {

            current = section.getAttribute("id");

        }

    });

    navLinks.forEach(link => {

        link.classList.remove("active");

        if (link.getAttribute("href") === "#" + current) {

            link.classList.add("active");

        }

    });

});


/*============ SCROLL TO TOP BUTTON ============*/

const scrollBtn = document.getElementById("scroll-top");

window.addEventListener("scroll", () => {

    if (window.scrollY > 400) {

        scrollBtn.style.display = "block";

    } else {

        scrollBtn.style.display = "none";

    }

});


scrollBtn.addEventListener("click", () => {

    window.scrollTo({

        top: 0,

        behavior: "smooth"

    });

});


/*============ SMOOTH SCROLL FOR NAVIGATION ============*/

document.querySelectorAll('a[href^="#"]').forEach(anchor => {

    anchor.addEventListener("click", function(e) {

        e.preventDefault();

        const target = document.querySelector(this.getAttribute("href"));

        if(target){

            target.scrollIntoView({

                behavior: "smooth"

            });

        }

    });

});
/*==========================================
  PORTFOLIO JAVASCRIPT - PART 2
==========================================*/


/*============ SCROLL REVEAL ANIMATION ============*/

const revealSections = document.querySelectorAll("section");

function revealOnScroll() {

    const triggerBottom = window.innerHeight * 0.85;

    revealSections.forEach(section => {

        const sectionTop = section.getBoundingClientRect().top;

        if(sectionTop < triggerBottom){

            section.classList.add("show");

        }

    });

}

window.addEventListener("scroll", revealOnScroll);

revealOnScroll();



/*============ CARD ANIMATION ============*/

const cards = document.querySelectorAll(

".skill-card, .project-card, .certificate-card, .achievement-card, .stat-card, .info-box"

);

function animateCards(){

    const trigger = window.innerHeight * 0.9;

    cards.forEach(card=>{

        const top = card.getBoundingClientRect().top;

        if(top<trigger){

            card.style.opacity="1";

            card.style.transform="translateY(0)";

        }

    });

}

cards.forEach(card=>{

    card.style.opacity="0";

    card.style.transform="translateY(60px)";

    card.style.transition=".8s ease";

});

window.addEventListener("scroll",animateCards);

animateCards();



/*============ COUNTER ANIMATION ============*/

const counters=document.querySelectorAll(".counter");

let counterStarted=false;

function startCounters(){

    if(counterStarted) return;

    const stats=document.querySelector(".stats");

    if(!stats) return;

    const top=stats.getBoundingClientRect().top;

    if(top<window.innerHeight-100){

        counterStarted=true;

        counters.forEach(counter=>{

            const target=+counter.getAttribute("data-target");

            let count=0;

            const speed=Math.max(20,Math.floor(target/100));

            const update=()=>{

                if(count<target){

                    count+=speed;

                    if(count>target) count=target;

                    counter.innerText=count;

                    requestAnimationFrame(update);

                }

            };

            update();

        });

    }

}

window.addEventListener("scroll",startCounters);

startCounters();



/*============ IMAGE PARALLAX EFFECT ============*/

const profile=document.querySelector(".image-box");

window.addEventListener("mousemove",(e)=>{

    if(!profile) return;

    const x=(window.innerWidth/2-e.pageX)/40;

    const y=(window.innerHeight/2-e.pageY)/40;

    profile.style.transform=`translate(${x}px,${y}px)`;

});



/*============ BUTTON RIPPLE EFFECT ============*/

document.querySelectorAll(".btn,.btn-small").forEach(button=>{

    button.addEventListener("mouseenter",()=>{

        button.style.transform="translateY(-6px) scale(1.03)";

    });

    button.addEventListener("mouseleave",()=>{

        button.style.transform="translateY(0) scale(1)";

    });

});
/*==========================================
  PORTFOLIO JAVASCRIPT - PART 3
==========================================*/


/*============ TYPING EFFECT ============*/

const typingElement = document.querySelector(".typing");

const words = [
    "Artificial Intelligence Student",
    "Data Analyst",
    "Machine Learning Enthusiast",
    "Python Developer"
];

let wordIndex = 0;
let charIndex = 0;
let deleting = false;

function typingEffect(){

    if(!typingElement) return;

    const currentWord = words[wordIndex];

    if(!deleting){

        typingElement.textContent = currentWord.substring(0,charIndex++);
    }
    else{

        typingElement.textContent = currentWord.substring(0,charIndex--);
    }

    let speed = deleting ? 60 : 120;

    if(!deleting && charIndex === currentWord.length + 1){

        deleting = true;
        speed = 1500;
    }

    if(deleting && charIndex === 0){

        deleting = false;
        wordIndex = (wordIndex + 1) % words.length;
        speed = 300;
    }

    setTimeout(typingEffect,speed);

}

typingEffect();



/*============ SCROLL PROGRESS BAR ============*/

const progressBar = document.createElement("div");

progressBar.style.position = "fixed";
progressBar.style.top = "0";
progressBar.style.left = "0";
progressBar.style.height = "4px";
progressBar.style.width = "0%";
progressBar.style.zIndex = "9999";
progressBar.style.background =
"linear-gradient(90deg,#2563eb,#7c3aed,#06b6d4)";

document.body.appendChild(progressBar);

window.addEventListener("scroll",()=>{

    const scroll =
    document.documentElement.scrollTop;

    const height =
    document.documentElement.scrollHeight -
    document.documentElement.clientHeight;

    progressBar.style.width =
    (scroll/height)*100 + "%";

});



/*============ LOADER ============*/

window.addEventListener("load",()=>{

    const loader = document.querySelector(".loader");

    if(loader){

        loader.style.opacity="0";

        setTimeout(()=>{

            loader.style.display="none";

        },600);

    }

});



/*============ ACTIVE BUTTON EFFECT ============*/

document.querySelectorAll(".btn,.btn-small").forEach(btn=>{

    btn.addEventListener("mousedown",()=>{

        btn.style.transform="scale(.96)";

    });

    btn.addEventListener("mouseup",()=>{

        btn.style.transform="scale(1)";

    });

});



/*============ CURRENT YEAR IN FOOTER ============*/

const year = document.querySelector("#year");

if(year){

    year.textContent = new Date().getFullYear();

}



console.log("Portfolio Loaded Successfully 🚀");