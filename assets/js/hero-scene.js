// Pauses the hero background animation while the hero is off-screen
function setupHeroScene(){

    const hero = document.querySelector("section.hero");

    if(!hero || !("IntersectionObserver" in window)) return;

    new IntersectionObserver(function(entries){

        hero.classList.toggle("scene-paused", !entries[0].isIntersecting);

    }).observe(hero);

}
