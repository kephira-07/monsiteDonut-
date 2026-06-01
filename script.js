// --- 1. GESTION DE LA BARRE DE NAVIGATION AU SCROLL ---
const navbar = document.querySelector("nav");
let valeurlast = 0;

window.addEventListener("scroll", () => {
    // Si on descend de plus de 150px, on cache le menu pour libérer de la place
    if (window.scrollY > valeurlast && window.scrollY > 150) {
        navbar.style.top = "-120px";
    } else {
        // Si on remonte, le menu réapparaît
        navbar.style.top = "0";
    }
    valeurlast = window.scrollY;
});

// --- 2. VALIDATION DU FORMULAIRE DE CONTACT ---
function valideForm() {
    const name = document.forms["contactForm"]["name"].value.trim();
    const email = document.forms["contactForm"]["email"].value.trim(); 
    const message = document.forms["contactForm"]["message"].value.trim();

    if (name === "" || email === "" || message === "") {
        alert("Oups ! Veuillez remplir tous les champs du formulaire. 🍩");
        return false;
    }

    // Expression régulière pour vérifier la structure d'un email
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email)) {
        alert("Veuillez entrer une adresse email valide.");
        return false;
    }

    alert("Formulaire soumis avec succès ! Merci pour votre message. ✨");
    return true;
}

// --- 3. ANIMATION AU SCROLL INTERSECTION OBSERVER ---
const elementsAAnimer = document.querySelectorAll('.fade-in');

const optionsObserver = {
    root: null,          // Utilise le viewport du navigateur
    threshold: 0.15,     // Déclenche l'animation quand 15% de l'élément est visible
    rootMargin: "0px"
};

const scrollObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            // On ajoute la classe "active" définie dans le CSS pour lancer le fadeIn
            entry.target.classList.add('active');
            // Une fois animé, on arrête de l'observer pour de meilleures performances
            observer.unobserve(entry.target);
        }
    });
}, optionsObserver);

// On attache l'observateur à tous nos éléments ciblés
elementsAAnimer.forEach(element => {
    scrollObserver.observe(element);
});