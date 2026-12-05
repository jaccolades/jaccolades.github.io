// Interactive Gallery Module

document.addEventListener("DOMContentLoaded", function(){
    // Initialize all interactive galleries on the page
    const galleries = document.querySelectorAll(".interactive-gallery");
    
    galleries.forEach(function(gallery){
        initializeGallery(gallery);
    });

    function initializeGallery(galleryContainer){
        const thumbnails = galleryContainer.querySelectorAll(".gallery-thumb");
        
        // Set initial opacity for all thumbnails
        thumbnails.forEach(function(thumb){
            thumb.style.opacity = getComputedStyle(document.documentElement)
                .getPropertyValue('--gallery-thumb-opacity-default')
                .trim();
        });

        // Add event listeners to each thumbnail
        thumbnails.forEach(function(thumb){
            // Mouse enter - increase opacity
            thumb.addEventListener("mouseenter", function(){
                thumb.style.opacity = getComputedStyle(document.documentElement)
                    .getPropertyValue('--gallery-thumb-opacity-hover')
                    .trim();
            });

            // Mouse leave - decrease opacity
            thumb.addEventListener("mouseleave", function(){
                thumb.style.opacity = getComputedStyle(document.documentElement)
                    .getPropertyValue('--gallery-thumb-opacity-default')
                    .trim();
            });

            // Click - navigate to URL stored in data-link attribute
            thumb.addEventListener("click", function(){
                const targetUrl = thumb.getAttribute("data-link");
                if(targetUrl){
                    window.location.href = targetUrl;
                }
            });
        });
    }
});