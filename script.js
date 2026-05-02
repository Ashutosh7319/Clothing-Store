// Image Slider.

const slides = document.querySelectorAll(".hero-slide");

const dots = document.querySelectorAll(".dot");

let currentSlide = 0;


function showSlide(index) {

    slides.forEach(slide =>
        slide.classList.remove("active")
    );

    dots.forEach(dot =>
        dot.classList.remove("active")
    );


    slides[index].classList.add("active");

    dots[index].classList.add("active");

}


function nextSlide() {

    currentSlide++;

    if (currentSlide >= slides.length) {

        currentSlide = 0;

    }

    showSlide(currentSlide);

}


setInterval(nextSlide, 4000);


dots.forEach((dot, index) => {

    dot.addEventListener("click", () => {

        currentSlide = index;

        showSlide(index);

    });

});

// Demo Pop Up for message sent.

const contactForm =
    document.querySelector(".contact-form");

const popup =
    document.querySelector(".message-popup");

const popupText =
    document.querySelector(".popup-text");

const messageID =
    document.querySelector(".message-id");

const closePopup =
    document.querySelector(".close-popup");


contactForm.addEventListener(
    "submit",
    function (e) {

        e.preventDefault();


        const name =
            this.querySelector(
                'input[type="text"]'
            ).value;


        const randomID =
            "VL-" +
            Math.floor(
                1000 + Math.random() * 9000
            );


        popupText.textContent =
            `Thank you, ${name}. We’ll get back shortly.`;


        messageID.textContent =
            `ID: ${randomID}`;


        popup.classList.add("show");


        this.reset();

    });


closePopup.addEventListener(
    "click",
    () => {

        popup.classList.remove("show");

    });

// Menu Toggle.

const menuBtn =
document.querySelector(".menu-toggle");

const navbar =
document.querySelector(".navbar");

const icon =
menuBtn.querySelector("i");


menuBtn.addEventListener(
"click",
()=>{

    navbar.classList.toggle("active");


    if(navbar.classList.contains("active")){

        icon.className =
        "ri-close-line";

    }

    else{

        icon.className =
        "ri-menu-3-line";

    }

});






window.addEventListener(
    "load",
    () => {

        const loader =
            document.querySelector(".loader");


        setTimeout(() => {

            loader.classList.add("hide");

        }, 3000);

    });