document.addEventListener('DOMContentLoaded', () => {

    // --- FUNÇÃO PARA INICIALIZAR MODO ESCURO ---
    function initDarkMode() {
        const themeToggle = document.getElementById('theme-toggle');
        const currentTheme = localStorage.getItem('theme');

        if (currentTheme) {
            document.documentElement.setAttribute('data-theme', currentTheme);
        }

        themeToggle.addEventListener('click', () => {
            let theme = document.documentElement.getAttribute('data-theme');
            if (theme === 'dark') {
                document.documentElement.setAttribute('data-theme', 'light');
                localStorage.setItem('theme', 'light');
            } else {
                document.documentElement.setAttribute('data-theme', 'dark');
                localStorage.setItem('theme', 'dark');
            }
        });
    }

    // --- FUNÇÃO PARA INICIALIZAR CONTADORES ANIMADOS ---
    function initCounters() {
        const counters = document.querySelectorAll('.counter');
        const speed = 200;

        const observer = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const counter = entry.target;
                    const animate = () => {
                        const target = +counter.getAttribute('data-target');
                        const count = +counter.innerText;
                        const inc = target / speed;

                        if (count < target) {
                            counter.innerText = Math.ceil(count + inc);
                            setTimeout(animate, 10);
                        } else {
                            counter.innerText = target;
                        }
                    };
                    animate();
                    observer.unobserve(counter);
                }
            });
        }, { threshold: 0.5 });

        counters.forEach(counter => observer.observe(counter));
    }
    
    // --- FUNÇÃO PARA INICIALIZAR MODAIS (CASE STUDIES) ---
    function initModals() {
        const modal = document.getElementById('project-modal');
        if (!modal) return;
        
        const closeBtn = modal.querySelector('.close-button');
        const detailButtons = document.querySelectorAll('.project-details-button');

        detailButtons.forEach(button => {
            button.addEventListener('click', () => {
                const card = button.closest('.project-card');
                modal.querySelector('#modal-title').innerText = card.dataset.title;
                modal.querySelector('#modal-challenge').innerText = card.dataset.challenge;
                modal.querySelector('#modal-solution').innerText = card.dataset.solution;
                modal.querySelector('#modal-tech').innerText = card.dataset.tech;
                
                modal.classList.add('visible');
                document.body.classList.add('modal-open');
            });
        });

        const closeModal = () => {
            modal.classList.remove('visible');
            document.body.classList.remove('modal-open');
        };

        closeBtn.addEventListener('click', closeModal);
        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                closeModal();
            }
        });
        document.addEventListener('keydown', (e) => {
            if (e.key === "Escape" && modal.classList.contains('visible')) {
                closeModal();
            }
        });
    }

    // --- FUNÇÃO PARA INICIALIZAR CARROSSEL DE DEPOIMENTOS ---
    function initTestimonialCarousel() {
        const carousel = document.querySelector('.testimonial-carousel');
        if (!carousel) return;

        const cards = carousel.querySelectorAll('.testimonial-card');
        const nextBtn = carousel.querySelector('.carousel-button.next');
        const prevBtn = carousel.querySelector('.carousel-button.prev');
        let currentIndex = 0;

        function showCard(index) {
            cards.forEach((card, i) => {
                card.classList.remove('active');
                if (i === index) {
                    card.classList.add('active');
                }
            });
        }

        nextBtn.addEventListener('click', () => {
            currentIndex = (currentIndex + 1) % cards.length;
            showCard(currentIndex);
        });

        prevBtn.addEventListener('click', () => {
            currentIndex = (currentIndex - 1 + cards.length) % cards.length;
            showCard(currentIndex);
        });
    }

    // --- FUNÇÃO PARA ANIMAÇÃO DE REVELAR AO ROLAR ---
    function initScrollReveal() {
        const elementsToReveal = document.querySelectorAll('.reveal-on-scroll');
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                }
            });
        }, { threshold: 0.1 });
        elementsToReveal.forEach(element => observer.observe(element));
    }

    // --- FUNÇÃO PARA HEADER QUE MUDA COM O SCROLL ---
    function initHeaderScroll() {
        const header = document.getElementById('main-header');
        window.addEventListener('scroll', () => {
            if (window.scrollY > 50) {
                header.classList.add('scrolled');
            } else {
                header.classList.remove('scrolled');
            }
        });
    }

    // --- FUNÇÃO PARA MENU HAMBURGER (MOBILE) ---
    function initNavSlide() {
        const burger = document.querySelector('.burger');
        const nav = document.querySelector('.nav-links');
        const navLinks = document.querySelectorAll('.nav-links li');

        burger.addEventListener('click', () => {
            nav.classList.toggle('nav-active');
            navLinks.forEach((link, index) => {
                if (link.style.animation) {
                    link.style.animation = '';
                } else {
                    link.style.animation = `navLinkFade 0.5s ease forwards ${index / 7 + 0.3}s`;
                }
            });
            burger.classList.toggle('toggle');
        });
    }

    // --- CONFIGURAÇÃO DO LIGHTBOX ---
    lightbox.option({
      'resizeDuration': 200,
      'wrapAround': true
    });

    // --- FUNÇÃO PARA PAGINAÇÃO DE CERTIFICADOS (NOVO) ---
    function initCertificatePagination() {
        const certsPerPage = 5;
        const certificateList = document.getElementById('certificate-list');
        if (!certificateList) return;

        const certificates = Array.from(certificateList.getElementsByClassName('certificate-item'));
        const prevBtn = document.getElementById('prev-cert-btn');
        const nextBtn = document.getElementById('next-cert-btn');
        const paginationContainer = document.getElementById('certificate-pagination');
        const pageNumbersContainer = document.createElement('div'); // New container for page numbers
        pageNumbersContainer.classList.add('page-numbers'); // Add a class for styling
        paginationContainer.insertBefore(pageNumbersContainer, nextBtn); // Insert before next button

        if (certificates.length <= certsPerPage) {
            paginationContainer.style.display = 'none';
            return;
        }

        let currentPage = 1;
        const totalPages = Math.ceil(certificates.length / certsPerPage);
        
        function renderPageNumbers() {
            pageNumbersContainer.innerHTML = ''; // Clear previous page numbers
            const maxVisiblePages = 5; // Number of page buttons to show at once

            let startPage = Math.max(1, currentPage - Math.floor(maxVisiblePages / 2));
            let endPage = Math.min(totalPages, startPage + maxVisiblePages - 1);

            // Adjust startPage if we're at the end to always show maxVisiblePages
            if (endPage - startPage + 1 < maxVisiblePages) {
                startPage = Math.max(1, endPage - maxVisiblePages + 1);
            }

            if (startPage > 1) {
                const ellipsisSpan = document.createElement('span');
                ellipsisSpan.textContent = '...';
                ellipsisSpan.classList.add('page-ellipsis');
                pageNumbersContainer.appendChild(ellipsisSpan);
            }

            for (let i = startPage; i <= endPage; i++) {
                const pageBtn = document.createElement('button');
                pageBtn.textContent = i;
                pageBtn.classList.add('pagination-page-number');
                if (i === currentPage) {
                    pageBtn.classList.add('active');
                }
                pageBtn.addEventListener('click', () => {
                    currentPage = i;
                    showPage(currentPage);
                });
                pageNumbersContainer.appendChild(pageBtn);
            }

            if (endPage < totalPages) {
                const ellipsisSpan = document.createElement('span');
                ellipsisSpan.textContent = '...';
                ellipsisSpan.classList.add('page-ellipsis');
                pageNumbersContainer.appendChild(ellipsisSpan);
            }
        }

        function showPage(page) {
            const startIndex = (page - 1) * certsPerPage;
            const endIndex = startIndex + certsPerPage;

            certificates.forEach((cert, index) => {
                cert.style.display = (index >= startIndex && index < endIndex) ? '' : 'none';
            });

            prevBtn.disabled = page === 1;
            nextBtn.disabled = page === totalPages;
            renderPageNumbers(); // Re-render page numbers on page change
        }

        prevBtn.addEventListener('click', () => {
            if (currentPage > 1) {
                currentPage--;
                showPage(currentPage);
            } else {
            }
        });

        nextBtn.addEventListener('click', () => {
            if (currentPage < totalPages) {
                currentPage++;
                showPage(currentPage);
            }
        });

        showPage(currentPage);
    }

    // --- FUNÇÃO PARA CARROSSEL DE IMAGENS DA GALERIA (NOVO) ---
    function initImageCarousel(containerId, intervalTime) {
        const carouselContainer = document.getElementById(containerId);
        if (!carouselContainer) return;

        const mainImage = document.getElementById('main-carousel-image');
        const thumbnails = carouselContainer.querySelectorAll('.carousel-thumbnail-img');
        const prevBtn = carouselContainer.querySelector('.carousel-arrow.prev');
        const nextBtn = carouselContainer.querySelector('.carousel-arrow.next');

        if (!mainImage || thumbnails.length === 0) return;

        let currentIndex = 0;
        let autoPlayInterval = setInterval(playNext, intervalTime);

        function updateCarousel(newIndex) {
            // Atualiza a imagem principal
            mainImage.style.opacity = 0;
            setTimeout(() => {
                mainImage.src = thumbnails[newIndex].src;
                mainImage.alt = thumbnails[newIndex].alt;
                mainImage.style.opacity = 1;
            }, 200); // Tempo para o fade-out

            // Atualiza a miniatura ativa
            thumbnails[currentIndex].classList.remove('active');
            thumbnails[newIndex].classList.add('active');

            currentIndex = newIndex;
        }

        function playNext() {
            const newIndex = (currentIndex + 1) % thumbnails.length;
            updateCarousel(newIndex);
        }

        function resetInterval() {
            clearInterval(autoPlayInterval);
            autoPlayInterval = setInterval(playNext, intervalTime);
        }

        prevBtn.addEventListener('click', () => {
            const newIndex = (currentIndex - 1 + thumbnails.length) % thumbnails.length;
            updateCarousel(newIndex);
            resetInterval();
        });

        nextBtn.addEventListener('click', () => {
            playNext();
            resetInterval();
        });

        thumbnails.forEach(thumb => {
            thumb.addEventListener('click', () => {
                const newIndex = parseInt(thumb.dataset.index, 10);
                updateCarousel(newIndex);
                resetInterval();
            });
        });
    }


    // --- CHAMADA DE TODAS AS FUNÇÕES DE INICIALIZAÇÃO ---
    initDarkMode();
    initCounters();
    initModals();
    initTestimonialCarousel();
    initScrollReveal();
    initHeaderScroll();
    initNavSlide();
    initCertificatePagination();
    initImageCarousel('ensiduc-gallery', 8000); // 8000ms = 8 segundos
});