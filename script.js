  // window.onload = function() {
  //   alert("les meilleurs donuts de la capitale");
  // };
   const navbar =document.querySelector("nav");
   let valeurlast = 0;
  window.addEventListener("scroll",()=>{
       if (window.scrollY > valeurlast){
        navbar.style.top="-100px";
       }
       else{
         navbar.style.top = 0;
       }
       valeurlast = window.scrollY;
  })
  function valideForm() {
    // Validation du formulaire
    const name = document.forms["contactForm"]["name"].value;
    const email = document.forms["contactForm"]["email"].value; 
    const message = document.forms["contactForm"]["message"].value;

    if (name === "" || email === "" || message === "") {
        alert("Veuillez remplir tous les champs.");
        return false;
    }

    // Validation de l'email
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email)) {
        alert("Veuillez entrer une adresse email valide.");
        return false;
    }

    alert("Formulaire soumis avec succès !");
    return true;
}

  const elements = document.querySelectorAll('.fade-in');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = 1;
        entry.target.style.animationPlayState = 'running';
      }
    });
  }, { threshold: 0.1 });

  elements.forEach(el => {
    el.style.animationPlayState = 'paused';
    observer.observe(el);
  });


