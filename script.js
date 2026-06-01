// --- 1. BARRE DE NAVIGATION DYNAMIQUE (DISPARAÎT AU SCROLL) ---
const navbar = document.querySelector("nav");
let valeurlast = 0;

window.addEventListener("scroll", () => {
    // Si on descend de plus de 150px, la navbar se cache pour le confort
    if (window.scrollY > valeurlast && window.scrollY > 150) {
        navbar.style.top = "-120px";
    } else {
        // Dès qu'on remonte d'un millimètre, elle réapparaît instantanément
        navbar.style.top = "0";
    }
    valeurlast = window.scrollY;
});

// --- 2. LOGIQUE DE VALIDATION DU FORMULAIRE DE CONTACT ---
function valideForm() {
    const name = document.forms["contactForm"]["name"].value.trim();
    const email = document.forms["contactForm"]["email"].value.trim(); 
    const message = document.forms["contactForm"]["message"].value.trim();

    // Vérifie si un champ est resté vide
    if (name === "" || email === "" || message === "") {
        alert("Oups ! Veuillez remplir tous les champs du formulaire. 🍩");
        return false;
    }

    // Filtre de validation d'email classique
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email)) {
        alert("Veuillez entrer une adresse email valide.");
        return false;
    }

    alert("Votre demande a été envoyée avec succès ! Notre équipe revient vers vous. ⚡");
    return true;
}

// --- 3. DETECTION DES SECTIONS ET ANIMATIONS AU SCROLL (INTERSECTION OBSERVER) ---
const elementsAAnimer = document.querySelectorAll('.fade-in');

const optionsObserver = {
    root: null,          // Cible la fenêtre principale (viewport)
    threshold: 0.12,     // L'animation s'active quand 12% du bloc apparaît à l'écran
    rootMargin: "0px"
};

const scrollObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            // Injection de la classe active pour déclencher les transitions CSS
            entry.target.classList.add('active');
            // On désactive le suivi de l'élément une fois qu'il est apparu (optimise la batterie/RAM)
            observer.unobserve(entry.target);
        }
    });
}, optionsObserver);

// Lancement du script d'observation sur chaque carte et titre
elementsAAnimer.forEach(element => {
    scrollObserver.observe(element);
});