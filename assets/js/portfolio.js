// ==========================================
// PORTFOLIO PAGE
// Loads the shared navbar and footer, and points their
// "#section" links back to the home page (those sections
// only exist on index.html).
// ==========================================

function pointAnchorsHome(containerId){

    const container = document.getElementById(containerId);

    if(!container){
        return;
    }

    container.querySelectorAll("a[href^='#']").forEach(function(link){

        const hash = link.getAttribute("href");

        if(hash.length > 1){
            link.setAttribute("href", "index.html" + hash);
        }

    });

}

document.addEventListener("DOMContentLoaded", function(){

    loadComponent(
        "navbar",
        "components/navbar.html",
        function(){

            pointAnchorsHome("navbar");

            // mark the current page in the menu
            const current = document.querySelector(
                ".nav-links a[href='portfolio.html']"
            );

            if(current){
                current.setAttribute("aria-current", "page");
            }

            setupNavigation();

        }
    );

    loadComponent(
        "footer",
        "components/footer.html",
        function(){

            pointAnchorsHome("footer");

            const year = document.getElementById("year");

            if(year){
                year.textContent = new Date().getFullYear();
            }

        }
    );

});
