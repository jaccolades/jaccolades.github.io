/**
 * Award Categories Component
 * 
 * Usage in HTML:
 * <div id="awardCategory-bestStreamMoment"></div>
 * <script>
 *   const categoryData = { ... };
 *   generateAwardCategory('bestStreamMoment', categoryData);
 * </script>
 */

function generateAwardCategory(categoryId, categoryData) {
    const {
        title,
        description,
        nominees
    } = categoryData;

    if (!title || !nominees || !Array.isArray(nominees)) {
        console.error('Invalid category data:', categoryData);
        return;
    }

    // Create the main category section
    const categorySection = document.createElement('section');
    categorySection.className = 'award-category';
    categorySection.setAttribute('aria-labelledby', `${categoryId}-title`);

    // Create header
    const header = document.createElement('header');
    header.className = 'award-category-header';

    const titleElement = document.createElement('h2');
    titleElement.id = `${categoryId}-title`;
    titleElement.textContent = title;

    header.appendChild(titleElement);

    if (description) {
        const descElement = document.createElement('p');
        descElement.textContent = description;
        header.appendChild(descElement);
    }

    categorySection.appendChild(header);

    // Create nominees container
    const nomineesContainer = document.createElement('div');
    nomineesContainer.className = 'award-nominees';

    // Generate each nominee
    nominees.forEach((nominee) => {
        const article = document.createElement('article');
        article.className = 'award-nominee';

        if (nominee.isWinner) {
            article.classList.add('award-nominee--winner');
        }

        

        // Media (handles different media types)
        const mediaContainer = createMediaElement(nominee);
        article.appendChild(mediaContainer);

        // Winner label
        if (nominee.isWinner) {
            const label = document.createElement('p');
            label.className = 'winner-label';
            label.textContent = 'Winner';
            article.appendChild(label);
        }
        

        // Title
        const title = document.createElement('h3');
        title.textContent = nominee.title;
        article.appendChild(title);

        nomineesContainer.appendChild(article);
    });

    categorySection.appendChild(nomineesContainer);

    // Insert into DOM
    const targetElement = document.getElementById(`awardCategory-${categoryId}`);
    if (targetElement) {
        targetElement.appendChild(categorySection);
    } else {
        console.warn(`Target element #awardCategory-${categoryId} not found`);
    }
}

/**
 * Creates appropriate media element based on nominee type
 * @param {Object} nominee - Nominee data object
 * Properties:
 *   - imageUrl: URL to the image file (for image, linked-image types)
 *   - linkUrl: URL for external link (for linked-image, video-link types)
 *   - mediaType: 'image' | 'linked-image' | 'video-link' | 'embed'
 *   - mediaTitle: Description or title for the media
 *   - isWinner: Boolean to show winner badge
 * @returns {HTMLElement} - Media container element
 */
function createMediaElement(nominee) {
    const { mediaType = 'image', imageUrl, linkUrl, mediaTitle = '', isWinner } = nominee;

    const mediaContainer = document.createElement('div');
    mediaContainer.className = 'award-media';

    switch (mediaType) {
        case 'image':
            mediaContainer.style.aspectRatio = '16 / 9';
            const img = document.createElement('img');
            img.src = imageUrl;
            img.alt = mediaTitle || 'Award nominee';
            mediaContainer.appendChild(img);

            if (isWinner) {
                const badge = document.createElement('span');
                badge.className = 'winner-badge';
                badge.setAttribute('aria-label', 'Winner');
                badge.innerHTML = '&#9733;'; // Star symbol
                mediaContainer.appendChild(badge);
            }
            break;

        case 'linked-image':
            mediaContainer.style.aspectRatio = '4 / 3';
            const imgLink = document.createElement('a');
            imgLink.href = linkUrl;
            imgLink.target = '_blank';
            imgLink.rel = 'noopener noreferrer';
            imgLink.setAttribute('aria-label', mediaTitle || 'Award nominee');

            const imgElement = document.createElement('img');
            imgElement.src = imageUrl;
            imgElement.alt = mediaTitle || 'Award nominee';
            imgLink.appendChild(imgElement);
            mediaContainer.appendChild(imgLink);

            if (isWinner) {
                const badge = document.createElement('span');
                badge.className = 'winner-badge';
                badge.setAttribute('aria-label', 'Winner');
                badge.innerHTML = '&#9733;'; // Star symbol
                mediaContainer.appendChild(badge);
            }
            break;

        case 'video-link':
            mediaContainer.classList.add('award-media--video');
            const link = document.createElement('a');
            link.href = linkUrl;
            link.target = '_blank';
            link.rel = 'noopener noreferrer';
            link.textContent = `Watch ${mediaTitle} on YouTube`;
            mediaContainer.appendChild(link);
            break;

        case 'embed':
            mediaContainer.classList.add('award-media--embed');
            const iframe = document.createElement('iframe');
            iframe.src = imageUrl;
            iframe.title = mediaTitle || 'Award nominee video';
            iframe.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share';
            iframe.referrerPolicy = 'strict-origin-when-cross-origin';
            iframe.allowFullscreen = true;
            iframe.style.border = '0';
            mediaContainer.appendChild(iframe);
            break;

        default:
            console.warn(`Unknown media type: ${mediaType}`);
    }

    return mediaContainer;
}