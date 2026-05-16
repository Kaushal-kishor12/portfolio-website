/* Contact Form */

document
.getElementById("contact-form")

.addEventListener("submit", function(event){

    event.preventDefault();

    emailjs.sendForm(

        "service_gg4y7ha",
        "template_kypq47k",
        this

    )

    .then(function(){

        alert("Message Sent Successfully!");

    })

    .catch(function(error){

        alert("Failed To Send Message");

    });

});


/* Typing Animation */

const typing =
document.querySelector(".typing");

const words = [

    "Python Developer",
    "Django Developer",
    "Flask Developer",
    "Freelancer"

];

let wordIndex = 0;

let charIndex = 0;

let currentWord = "";

let isDeleting = false;

function typeEffect(){

    currentWord = words[wordIndex];

    if(isDeleting){

        typing.textContent =
        currentWord.substring(0,charIndex--);

    }

    else{

        typing.textContent =
        currentWord.substring(0,charIndex++);

    }

    if(!isDeleting &&
       charIndex === currentWord.length){

        isDeleting = true;

        setTimeout(typeEffect,1000);

    }

    else if(isDeleting &&
            charIndex === 0){

        isDeleting = false;

        wordIndex++;

        if(wordIndex === words.length){

            wordIndex = 0;

        }

        setTimeout(typeEffect,300);

    }

    else{

        setTimeout(typeEffect,
                   isDeleting ? 60 : 120);

    }

}

typeEffect();


/* Mobile Menu */

const menuToggle =
document.querySelector(".menu-toggle");

const navLinks =
document.querySelector("nav ul");

menuToggle.addEventListener("click", ()=>{

    navLinks.classList.toggle("active");

});