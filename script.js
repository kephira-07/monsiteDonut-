// Gestion du menu de navigation au scroll
const navbar = document.querySelector("nav");
let valeurlast = 0;

window.addEventListener("scroll", () => {
    if (window.scrollY > valeurlast && window.scrollY > 100) {
        navbar.style.top = "-100px"; // Cache la barre quand on descend
    } else {
        navbar.style.top = "0"; // Réapparaît quand on remonte
    }
    valeurlast = window.scrollY;
});

// Validation du formulaire de contact
function valideForm() {
    const name = document.forms["contactForm"]["name"].value;
    const email = document.forms["contactForm"]["email"].value; 
    const message = document.forms["contactForm"]["message"].value;

    if (name.trim() === "" || email.trim() === "" || message.trim() === "") {
        alert("Veuillez remplir tous les champs.");
        return false;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email)) {
        alert("Veuillez entrer une adresse email valide.");
        return false;
    }

    alert("Formulaire soumis avec succès !");
    return true;
}

// Animation au défilement (Intersection Observer)
const elements = document.querySelectorAll('.fade-in');

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible'); // Ajoute la classe CSS pour déclencher l'animation
            observer.unobserve(entry.target); // Optionnel : arrête d'observer une fois animé
        }
    });
}, { threshold: 0.1 });

elements.forEach(el => {
    observer.observe(el);
});