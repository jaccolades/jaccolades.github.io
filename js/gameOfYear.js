/**
 * Game of the Year Carousel Component
 * 
 * A reusable carousel component for displaying game nominees and winners.
 * Features sliding animations, navigation bubbles, and arrow controls.
 * 
 * Usage in HTML:
 * <section class="game-of-year" aria-labelledby="gameOfYear-title">
 *     <div id="gameOfYear-container"></div>
 * </section>
 * 
 * <script>
 *   const gameOfYearData = [
 *     {
 *       title: 'Game Title',
 *       award: 'Award Name',
 *       image: 'path/to/image.jpg',
 *       description: 'Game description text...'
 *     },
 *     // ... more games
 *   ];
 *   
 *   document.addEventListener('DOMContentLoaded', function() {
 *     generateGameOfYear('gameOfYear', gameOfYearData);
 *   });
 * </script>
 */

let inputCode = "";

document.addEventListener('DOMContentLoaded', function () {
    



    

});


function updateCode(selection) {
    //variables
    let finalCode = "351241";


    inputCode = inputCode.toString() + selection.toString();


    if (inputCode === finalCode) {
        window.location.href = 'extra/justsourcetest.html';
    }

    const length = inputCode.length;

    for (let i = 0; i < length; i++) {
        if (inputCode[i] !== finalCode[i]) {
            inputCode = "";
            inputCode = inputCode.toString() + selection.toString();
        }
    }

    console.log(inputCode);
}

function generateGameOfYear(componentId, gamesData) {
    if (!gamesData || !Array.isArray(gamesData) || gamesData.length === 0) {
        console.error('Invalid games data:', gamesData);
        return;
    }

    const container = document.getElementById(componentId + '-container');
    if (!container) {
        console.warn(`Target element #${componentId}-container not found`);
        return;
    }

    // Create header
    const header = document.createElement('div');
    header.className = 'game-of-year-header';

    const title = document.createElement('h2');
    title.id = componentId + '-title';
    title.textContent = 'Game of the Year';

    header.appendChild(title);
    container.appendChild(header);

    // Create carousel container
    const carouselContainer = document.createElement('div');
    carouselContainer.className = 'game-of-year-container';

    // Create left arrow
    const leftArrow = document.createElement('button');
    leftArrow.type = 'button';
    leftArrow.className = 'game-nav-arrow left';
    leftArrow.setAttribute('aria-label', 'Previous game');
    leftArrow.innerHTML = '&#10094;';

    leftArrow.addEventListener('click', function() {
        showSlide(currentIndex - 1);
    });

    // Create carousel window
    const window = document.createElement('div');
    window.className = 'game-carousel-window';

    // Create carousel track
    const track = document.createElement('div');
    track.className = 'game-carousel-track';

    // Create slides
    gamesData.forEach((game) => {
        const slide = document.createElement('div');
        slide.className = 'game-carousel-slide';

        // Image section
        const imageDiv = document.createElement('div');
        imageDiv.className = 'game-slide-image';

        const img = document.createElement('img');
        img.src = game.image;
        img.alt = game.title;

        imageDiv.appendChild(img);

        // Content section
        const contentDiv = document.createElement('div');
        contentDiv.className = 'game-slide-content';

        const gameTitle = document.createElement('h3');
        gameTitle.className = 'game-slide-title';
        gameTitle.textContent = game.title;

        const award = document.createElement('p');
        award.className = 'game-slide-award';
        award.textContent = game.award;

        const description = document.createElement('p');
        description.className = 'game-slide-description';
        description.textContent = game.description;

        contentDiv.appendChild(gameTitle);
        contentDiv.appendChild(award);
        contentDiv.appendChild(description);

        slide.appendChild(imageDiv);
        slide.appendChild(contentDiv);
        track.appendChild(slide);
    });

    window.appendChild(track);

    // Create right arrow
    const rightArrow = document.createElement('button');
    rightArrow.type = 'button';
    rightArrow.className = 'game-nav-arrow right';
    rightArrow.setAttribute('aria-label', 'Next game');
    rightArrow.innerHTML = '&#10095;';

    rightArrow.addEventListener('click', function() {
        showSlide(currentIndex + 1);
    });

    // Assemble carousel
    carouselContainer.appendChild(leftArrow);
    carouselContainer.appendChild(window);
    carouselContainer.appendChild(rightArrow);

    container.appendChild(carouselContainer);

    // Create bubbles navigation AFTER carousel
    const bubblesContainer = document.createElement('div');
    bubblesContainer.className = 'game-of-year-bubbles';

    const bubbles = [];
    gamesData.forEach((game, index) => {
        const bubble = document.createElement('button');
        bubble.type = 'button';
        bubble.className = 'game-bubble' + (index === 0 ? ' active' : '');
        bubble.setAttribute('aria-label', 'View ' + game.title);
        bubble.textContent = index + 1;
        bubble.dataset.index = index;

        bubble.addEventListener('click', function() {
            showSlide(index);
            updateCode(index + 1); // Update code based on bubble index (1-based)
        });

        bubbles.push(bubble);
        bubblesContainer.appendChild(bubble);
    });

    container.appendChild(bubblesContainer);

    // State management
    let currentIndex = 0;

    // Update slide display
    function showSlide(index) {
        currentIndex = (index + gamesData.length) % gamesData.length;

        // Update track position
        const offset = -currentIndex * 100;
        track.style.transform = 'translateX(' + offset + '%)';

        // Update bubble states
        bubbles.forEach((bubble, bubbleIndex) => {
            if (bubbleIndex === currentIndex) {
                bubble.classList.add('active');
                bubble.setAttribute('aria-current', 'true');
            } else {
                bubble.classList.remove('active');
                bubble.setAttribute('aria-current', 'false');
            }
        });
    }

    // Keyboard navigation
    container.addEventListener('keydown', function(event) {
        if (event.key === 'ArrowLeft') {
            event.preventDefault();
            showSlide(currentIndex - 1);
        } else if (event.key === 'ArrowRight') {
            event.preventDefault();
            showSlide(currentIndex + 1);
        }
    });

    // Initialize
    showSlide(0);
}