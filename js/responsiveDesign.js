// JavaScript Document

//wait until the HTML document has been completely loaded
document.addEventListener("DOMContentLoaded", function(){
    var left = document.querySelector("#left");                    //retrieve the left page region
    var nav = document.querySelector("#nav");                      //retrieve the topic navigation
    var navContent = document.querySelector("#navContent");        //retrieve the collapsible navigation content
    var backToTop = document.querySelector("#backToTop");          //retrieve the back-to-top button

    navContent.innerHTML = navigationContent;                       //load the shared navigation content

    // Apply accent color to logo
    var navLogo = document.querySelector("#navLogo");
    if (navLogo) {
        // Wait for image to load, then apply coloring
        if (navLogo.complete) {
            colorizeLogoWhitePixels(navLogo);
        } else {
            navLogo.addEventListener('load', function() {
                colorizeLogoWhitePixels(navLogo);
            });
        }
    }

    var currentPage = window.location.pathname.split("/").pop() || "index.html";
    navContent.querySelectorAll("[data-page]").forEach(function(link){
        if( link.getAttribute("data-page") === currentPage )
        {
            link.setAttribute("aria-current", "page");
        }
    });

    function closeSubmenus(){
        navContent.querySelectorAll(".nav-submenu").forEach(function(submenu){
            var toggle = submenu.querySelector(".nav-submenu-toggle");
            var submenuList = submenu.querySelector(".nav-submenu-list");

            toggle.setAttribute("aria-expanded", "false");
            submenuList.hidden = true;
            submenu.classList.remove("is-open");
        });
    }

    navContent.querySelectorAll(".nav-submenu-toggle").forEach(function(toggle){
        toggle.addEventListener("click", function(event){
            event.stopPropagation();

            var submenu = toggle.closest(".nav-submenu");
            var submenuList = submenu.querySelector(".nav-submenu-list");
            var isOpen = toggle.getAttribute("aria-expanded") === "true";

            closeSubmenus();

            if( !isOpen ) {
                toggle.setAttribute("aria-expanded", "true");
                submenuList.hidden = false;
                submenu.classList.add("is-open");
            }
        });
    });

    navContent.querySelectorAll(".nav-link:not(.nav-submenu-toggle)").forEach(function(link){
        link.addEventListener("click", closeSubmenus);
    });

    document.addEventListener("click", function(event){
        if( !navContent.contains(event.target) ) {
            closeSubmenus();
        }
    });

    document.addEventListener("keydown", function(event){
        if( event.key === "Escape" ) {
            closeSubmenus();
        }
    });

    backToTop.addEventListener("click", function(){
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    });

    left.appendChild(nav);           //place the topic navigation in the top region

});

/**
 * Colorizes white pixels in the logo to match the page accent color
 * Uses canvas to directly manipulate pixel data for precise control
 * @param {HTMLImageElement} logoImg - The logo image element
 */
function colorizeLogoWhitePixels(logoImg) {
    var accentColorStr = getComputedStyle(document.body).getPropertyValue('--accent-blue').trim();
    var rgb = hexToRgb(accentColorStr);
    
    if (!rgb) {
        console.warn('Could not parse accent color:', accentColorStr);
        return;
    }
    
    try {
        // Create canvas
        var canvas = document.createElement('canvas');
        canvas.width = logoImg.naturalWidth || logoImg.width;
        canvas.height = logoImg.naturalHeight || logoImg.height;
        
        var ctx = canvas.getContext('2d', { willReadFrequently: true });
        
        // Draw image to canvas
        ctx.drawImage(logoImg, 0, 0);
        
        // Get image data
        var imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
        var data = imageData.data;
        
        // Iterate through pixels and replace white with accent color
        for (var i = 0; i < data.length; i += 4) {
            var r = data[i];
            var g = data[i + 1];
            var b = data[i + 2];
            var a = data[i + 3];
            
            // Check if pixel is white (255, 255, 255) with some tolerance
            // We use a simple check: if all RGB values are very high and alpha is visible
            if (r > 240 && g > 240 && b > 240 && a > 200) {
                // Replace with accent color, maintaining alpha
                data[i] = rgb.r;
                data[i + 1] = rgb.g;
                data[i + 2] = rgb.b;
                // data[i + 3] stays the same (alpha preserved)
            }
        }
        
        // Put modified image data back on canvas
        ctx.putImageData(imageData, 0, 0);
        
        // Replace image with canvas data
        logoImg.src = canvas.toDataURL('image/png');
        
    } catch (error) {
        console.error('Error colorizing logo:', error);
    }
}

/**
 * Converts hex color string to RGB object
 * @param {string} hex - Hex color code (e.g., '#4cff00' or '4cff00')
 * @returns {object|null} - RGB object with r, g, b properties, or null if invalid
 */
function hexToRgb(hex) {
    // Remove # if present
    hex = hex.replace('#', '');
    
    // Handle 3-digit hex
    if (hex.length === 3) {
        hex = hex[0] + hex[0] + hex[1] + hex[1] + hex[2] + hex[2];
    }
    
    var result = /^([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
    return result ? {
        r: parseInt(result[1], 16),
        g: parseInt(result[2], 16),
        b: parseInt(result[3], 16)
    } : null;
}
