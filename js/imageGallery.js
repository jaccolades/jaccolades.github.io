document.addEventListener("DOMContentLoaded", function(){
    document.querySelectorAll(".image-gallery").forEach(function(gallery){
        var slides = Array.from(gallery.querySelectorAll(".gallery-slide"));
        var previousButton = gallery.querySelector(".gallery-previous");
        var nextButton = gallery.querySelector(".gallery-next");
        var caption = gallery.querySelector(".gallery-caption");
        var status = gallery.querySelector(".gallery-status");
        var pagination = gallery.querySelector(".gallery-pagination");
        var currentIndex = 0;

        if( slides.length === 0 ) {
            return;
        }

        function showSlide(index){
            currentIndex = (index + slides.length) % slides.length;

            slides.forEach(function(slide, slideIndex){
                var isCurrent = slideIndex === currentIndex;
                var image = slide.querySelector("img");

                slide.hidden = !isCurrent;
                slide.setAttribute("aria-hidden", !isCurrent);

                if( isCurrent && image && caption ) {
                    caption.textContent = image.dataset.caption || image.alt || "";
                }
            });

            if( status ) {
                status.textContent = "Image " + (currentIndex + 1) + " of " + slides.length;
            }

            if( pagination ) {
                pagination.querySelectorAll("button").forEach(function(button, buttonIndex){
                    button.setAttribute("aria-current", buttonIndex === currentIndex ? "true" : "false");
                });
            }
        }

        if( pagination ) {
            slides.forEach(function(slide, slideIndex){
                var slideImage = slide.querySelector("img");
                var pageButton = document.createElement("button");
                pageButton.type = "button";
                pageButton.className = "gallery-page";
                pageButton.setAttribute("aria-label", "Show image " + (slideIndex + 1));

                if( slideImage ) {
                    var thumbnail = document.createElement("img");
                    thumbnail.src = slideImage.src;
                    thumbnail.alt = "";
                    thumbnail.setAttribute("aria-hidden", "true");
                    pageButton.appendChild(thumbnail);
                }

                pageButton.addEventListener("click", function(){
                    showSlide(slideIndex);
                });
                pagination.appendChild(pageButton);
            });
        }

        if( previousButton ) {
            previousButton.addEventListener("click", function(){
                showSlide(currentIndex - 1);
            });
        }

        if( nextButton ) {
            nextButton.addEventListener("click", function(){
                showSlide(currentIndex + 1);
            });
        }

        gallery.addEventListener("keydown", function(event){
            if( event.key === "ArrowLeft" ) {
                event.preventDefault();
                showSlide(currentIndex - 1);
            }

            if( event.key === "ArrowRight" ) {
                event.preventDefault();
                showSlide(currentIndex + 1);
            }
        });

        showSlide(0);
    });
});
