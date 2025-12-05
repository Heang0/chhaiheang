const navLinks = document.querySelectorAll('header nav a');
const logoLink = document.querySelector('.logo');
const sections = document.querySelectorAll('section');
const menuIcon = document.querySelector('#menu-icon');
const navbar = document.querySelector('header nav');

menuIcon.addEventListener('click', () => {
    menuIcon.classList.toggle('bx-x');
    navbar.classList.toggle('active');
});

const closeNavbar = () => {
    menuIcon.classList.remove('bx-x');
    navbar.classList.remove('active');
};

const activePage = (sectionId) => {
    sections.forEach(section => {
        section.classList.add('hidden'); // Hide all sections
    });

    const targetSection = document.getElementById(sectionId);
    if (targetSection) {
        targetSection.classList.remove('hidden'); // Show target section
    }

    navLinks.forEach(link => {
        link.classList.remove('active');
    });

    // Ensure the initially active section is shown on page load
    if (sectionId === 'home') {
        sections[0].classList.remove('hidden');
    }

    closeNavbar(); // Close the navbar after navigating
};

navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault(); // Prevent default anchor behavior
        e.stopPropagation(); // Stop event bubbling
        const sectionId = link.getAttribute('data-section');
        console.log(`Navigating to: ${sectionId}`); // Log navigation
        activePage(sectionId);
        link.classList.add('active');
    });
});

logoLink.addEventListener('click', (e) => {
    e.preventDefault();
    e.stopPropagation(); // Stop event bubbling
    activePage('home');
    navLinks[0].classList.add('active');
});

const resumeBtns = document.querySelectorAll('.resume-buttons .resume-btn');
const resumeDetails = document.querySelectorAll('.resume-detail');

resumeBtns.forEach((btn, idx) => {
    btn.addEventListener('click', () => {
        resumeBtns.forEach(btn => btn.classList.remove('active'));
        resumeDetails.forEach(detail => detail.classList.remove('active'));

        btn.classList.add('active');
        resumeDetails[idx].classList.add('active');
    });
});

// Portfolio Carousel (Keep your existing Carousel JS)
const portfolioCarousels = document.querySelectorAll('.portfolio-carousel');

portfolioCarousels.forEach(carousel => {
    const imgSlide = carousel.querySelector('.img-slide');
    const imgItems = carousel.querySelectorAll('.img-item');
    const navLeft = carousel.querySelector('.arrow-left');
    const navRight = carousel.querySelector('.arrow-right');

    let currentSlide = 0;

    const updateCarousel = () => {
        imgSlide.style.transform = `translateX(-${currentSlide * 100}%)`;
    };

    const initCarousel = () => {
        updateCarousel(); // Initial setup

        navRight.addEventListener('click', () => {
            currentSlide = (currentSlide + 1) % imgItems.length;
            updateCarousel();
        });

        navLeft.addEventListener('click', () => {
            currentSlide = (currentSlide - 1 + imgItems.length) % imgItems.length;
            updateCarousel();
        });
    };

    initCarousel(); // Initialize carousel
});

// Portfolio Grid
const artworkItems = document.querySelectorAll('.artwork-item');
const modal = document.getElementById('artwork-modal');
const modalImage = document.getElementById('modal-image');
const modalCaption = document.getElementById('modal-caption');
const closeBtn = document.querySelector('.close');

// New Portfolio Details Selectors
const portfolioDetailsContainer = document.querySelector('.portfolio-details-container');
const portfolioDetails = document.querySelectorAll('.portfolio-detail');

// Function to handle artwork detail display
const showArtworkDetail = (item) => {
    portfolioDetailsContainer.classList.add('active'); // Show container
    portfolioDetails.forEach(detail => detail.classList.remove('active')); // Hide all details
    const targetDetailId = item.dataset.detail;
    const targetDetail = document.getElementById(targetDetailId);
    if (targetDetail) {
        targetDetail.classList.add('active'); // Show selected detail
    }
};

// Function to handle modal display
const showModal = (item, event) => {
    event.stopPropagation(); // Prevent click from triggering other events
    modal.style.display = 'block';
    modalImage.src = item.dataset.artwork;
    modalCaption.textContent = item.querySelector('h3').textContent;
    window.scrollTo(0, 0);
};

const hideModal = () => {
    modal.style.display = 'none';
};

artworkItems.forEach(item => {
    // **Change: Use event delegation on the portfolio section**
    document.getElementById('portfolio').addEventListener('click', (e) => {
        const clickedItem = e.target.closest('.artwork-item');
        if (clickedItem) {
            e.preventDefault(); // Prevent any default behavior
            if (e.target === clickedItem.querySelector('img')) {
                showModal(clickedItem, e); // Pass the event object
            } else if (e.target.tagName === 'H3') {
                showModal(clickedItem, e);
            } else {
                showArtworkDetail(clickedItem);
            }
        }
    });
});

// Separate event listener for the close button
closeBtn.addEventListener('click', (e) => {
    e.preventDefault(); // Prevent default anchor behavior
    hideModal();
});

window.addEventListener('click', (event) => {
    if (event.target === modal) {
        hideModal();
    }
});

// Global Scroll Animations (Keep your existing Global Scroll Animations)
const animatedElements = document.querySelectorAll('.animate-on-scroll');

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('show');
            observer.unobserve(entry.target); // Optional: Stop observing after animating
        }
    });
}, {
    rootMargin: '-50px 0px -50px 0px' // Adjust as needed
});

animatedElements.forEach(el => {
    observer.observe(el);
});

// Initial Modal State
hideModal();