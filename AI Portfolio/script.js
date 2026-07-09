const words = [
    "AI Engineer",
    "Machine Learning Engineer",
    "GenAI Developer",
    "Data Analyst",
    "Python Developer"
];

let wordIndex = 0;
let charIndex = 0;
let isDeleting = false;

const typing = document.getElementById("typing");

function type() {

    const current = words[wordIndex];

    if (!isDeleting) {

        typing.textContent = current.substring(0, charIndex++);

        if (charIndex > current.length) {

            isDeleting = true;

            setTimeout(type, 1500);

            return;

        }

    } else {

        typing.textContent = current.substring(0, charIndex--);

        if (charIndex < 0) {

            isDeleting = false;

            wordIndex++;

            if (wordIndex === words.length)
                wordIndex = 0;

        }

    }

    setTimeout(type, isDeleting ? 50 : 120);

}

type();

/* ==========================
    SKILL ANIMATION
========================== */

const skillBars = document.querySelectorAll(".progress-bar");

const observer = new IntersectionObserver((entries)=>{

    entries.forEach(entry=>{

        if(entry.isIntersecting){

            const bar = entry.target;

            bar.style.width = bar.dataset.width;

        }

    });

},{
    threshold:0.5
});

skillBars.forEach(bar=>observer.observe(bar));
document.querySelectorAll(".circle").forEach(circle=>{

    const value=circle.dataset.percent;

    circle.style.setProperty("--percent",value);

});