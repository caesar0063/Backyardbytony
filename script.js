/* ===========================
   Mobile Navigation
=========================== */

const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

if(menuToggle){

    menuToggle.addEventListener("click",()=>{

        navLinks.classList.toggle("active");
        menuToggle.classList.toggle("active");

    });

}


/* ===========================
   Sticky Header
=========================== */

const header = document.querySelector("header");

window.addEventListener("scroll",()=>{

    if(window.scrollY > 60){

        header.classList.add("sticky");

    }else{

        header.classList.remove("sticky");

    }

});


/* ===========================
   Reveal Animation
=========================== */

const reveals = document.querySelectorAll(".reveal");

function revealSections(){

    reveals.forEach(section=>{

        const top = section.getBoundingClientRect().top;
        const visible = window.innerHeight - 100;

        if(top < visible){

            section.classList.add("active");

        }

    });

}

window.addEventListener("scroll",revealSections);
revealSections();


/* ===========================
   Smooth Closing Mobile Menu
=========================== */

document.querySelectorAll(".nav-links a").forEach(link=>{

    link.addEventListener("click",()=>{

        navLinks.classList.remove("active");
        menuToggle.classList.remove("active");

    });

});


/* ===========================
   Gallery Light Hover Effect
=========================== */

const galleryImages = document.querySelectorAll(".gallery img");

galleryImages.forEach(image=>{

    image.addEventListener("mouseenter",()=>{

        image.style.transform="scale(1.05)";

    });

    image.addEventListener("mouseleave",()=>{

        image.style.transform="scale(1)";

    });

});


/* ===========================
   Scroll To Top Button
=========================== */

const topButton = document.querySelector(".scroll-top");

if(topButton){

window.addEventListener("scroll",()=>{

    if(window.scrollY>500){

        topButton.classList.add("show");

    }else{

        topButton.classList.remove("show");

    }

});

topButton.addEventListener("click",()=>{

    window.scrollTo({

        top:0,
        behavior:"smooth"

    });

});

}