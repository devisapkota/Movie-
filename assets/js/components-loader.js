async function loadComponent(elementId, filePath, callback) {
    try {
        const response = await fetch(filePath); 
        if (response.ok) {
            const htmlContent = await response.text();
            document.getElementById(elementId).innerHTML = htmlContent;
            // RUN callback AFTER component loads
            if (callback) callback();
       
        } 
    }
    catch (error) {
        console.error(`Error loading component from ${filePath}:`, error);
    }   
}

document.addEventListener("DOMContentLoaded", function() {
    loadComponent("header", "/components/header.html");
    loadComponent("hero","/components/hero.html");
    loadComponent("banner","/components/banner.html");
    loadComponent("movies","/components/movies.html");
    loadComponent("musicstudio","/components/musicstudio.html");
    loadComponent("outdoor-event","/components/outdoor-event.html");    
    loadComponent("popular-event","/components/popular-event.html");
    loadComponent("sport","/components/sport.html");
    loadComponent("gaming-event","/components/gaming-event.html");
    loadComponent("trending","/components/trending.html");
    loadComponent("footer","/components/footer.html");
    loadComponent("map","/components/map.html", function() {
        // Initialize the map after loading the map component
        if (typeof initMap === 'function') {
            initMap();
        }
    });

})
