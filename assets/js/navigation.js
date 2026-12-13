// ==========================================
// SWEET STUDIOS NAVIGATION
// ==========================================


function setupNavigation(){


    console.log("🍒 Navigation loaded");


    // Smooth scrolling

    const links = document.querySelectorAll(
        "a[href^='#']"
    );


    links.forEach(function(link){


        link.addEventListener(
            "click",
            function(event){


                const target =
                    document.querySelector(
                        this.getAttribute("href")
                    );


                if(target){


                    event.preventDefault();


                    target.scrollIntoView({

                        behavior:"smooth"

                    });


                }


            }
        );


    });


    setupBottomNav();
    setupNavbarBackground();


}


// ==========================================
// BOTTOM NAV (mobile)
// Highlights the link for the section you are reading.
// Sections are loaded in after the page starts, so they are looked
// up again on every scroll instead of once at the start.
// ==========================================

function setupBottomNav(){

    const links = document.querySelectorAll(
        ".bottom-nav a[data-section]"
    );

    // only the home page has these sections
    if(!links.length || !document.getElementById("hero")){
        return;
    }

    let waiting = false;

    function update(){

        waiting = false;

        const line = window.innerHeight * 0.4;

        let current = null;

        links.forEach(function(link){

            const section = document.getElementById(
                link.dataset.section
            );

            if(!section){
                return;
            }

            const box = section.getBoundingClientRect();

            if(box.top <= line && box.bottom > line){
                current = link.dataset.section;
            }

        });

        links.forEach(function(link){

            link.classList.toggle(
                "active",
                link.dataset.section === current
            );

        });

    }

    function onScroll(){

        if(!waiting){

            waiting = true;

            requestAnimationFrame(update);

        }

    }

    window.addEventListener("scroll", onScroll, { passive:true });

    window.addEventListener("resize", onScroll);

    // sections finish loading a moment after the navbar does
    setTimeout(update, 600);
    setTimeout(update, 1800);

}


// Navbar background only appears once the page is scrolled away from the very top
function setupNavbarBackground(){

    const navbar = document.querySelector(".navbar");

    if(!navbar || navbar.dataset.bgBound) return;

    navbar.dataset.bgBound = "1";

    const update = function(){
        navbar.classList.toggle("scrolled", window.scrollY > 0);
    };

    window.addEventListener("scroll", update, { passive:true });

    update();

}
