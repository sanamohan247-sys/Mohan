document.addEventListener('DOMContentLoaded', () => {
    
    // ================= DYNAMIC TAB SWITCHING (SPA) =================
    const sections = document.querySelectorAll('.app-section');
    const navLinks = document.querySelectorAll('.nav-tab');
    const navLinksMenu = document.getElementById('navLinks');
    const menuBtn = document.getElementById('menuBtn');
    
    function switchTab(targetId, formSubject = null) {
        if (!targetId) return;
        
        // Remove active class from all sections & add to target
        sections.forEach(sec => {
            if (sec.id === targetId) {
                sec.classList.add('active');
            } else {
                sec.classList.remove('active');
            }
        });
        
        // Update active class on nav links
        navLinks.forEach(link => {
            if (link.getAttribute('data-target') === targetId) {
                link.classList.add('active');
            } else {
                link.classList.remove('active');
            }
        });
        
        // Scroll to top of section smoothly
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
        
        // If switching to contact and subject is supplied, pre-fill it
        if (targetId === 'contact' && formSubject) {
            const subjectInput = document.getElementById('formSubject');
            const messageInput = document.getElementById('formMessage');
            if (subjectInput) {
                subjectInput.value = formSubject;
                // Focus on message area after a brief delay for transition
                setTimeout(() => messageInput.focus(), 250);
            }
        }
        
        // Update URL hash without reload
        history.pushState(null, null, `#${targetId}`);
        
        // Close mobile menu if open
        if (navLinksMenu.classList.contains('open')) {
            toggleMobileMenu();
        }
    }
    
    // Add Click listeners to main navbar links
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const target = link.getAttribute('data-target');
            switchTab(target);
        });
    });
    
    // Add Click listeners to inline trigger anchors
    document.body.addEventListener('click', (e) => {
        const trigger = e.target.closest('.nav-tab-trigger');
        if (trigger) {
            e.preventDefault();
            const target = trigger.getAttribute('data-target');
            const subject = trigger.getAttribute('data-form-subject');
            switchTab(target, subject);
        }
    });

    // Handle logo redirect click to Home
    const logoTab = document.querySelector('.logonav-tab');
    if (logoTab) {
        logoTab.addEventListener('click', (e) => {
            e.preventDefault();
            switchTab('home');
        });
    }

    // Handle deep-linking via URL hash on initial load
    function handleInitialHash() {
        const hash = window.location.hash.substring(1);
        if (hash) {
            const targetSection = document.getElementById(hash);
            if (targetSection && targetSection.classList.contains('app-section')) {
                switchTab(hash);
            }
        }
    }
    handleInitialHash();
    
    // ================= MOBILE HAMBURGER MENU =================
    function toggleMobileMenu() {
        navLinksMenu.classList.toggle('open');
        menuBtn.classList.toggle('open');
    }
    
    menuBtn.addEventListener('click', toggleMobileMenu);
    
    // Close mobile menu when clicking outside
    document.addEventListener('click', (e) => {
        if (!navLinksMenu.contains(e.target) && !menuBtn.contains(e.target) && navLinksMenu.classList.contains('open')) {
            toggleMobileMenu();
        }
    });
    
    // ================= CATALOG FILTER SYSTEM =================
    const filterButtons = document.querySelectorAll('.filter-btn');
    const catalogCards = document.querySelectorAll('#catalogGrid .product-card');
    
    filterButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            // Remove active status
            filterButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            
            const filterValue = btn.getAttribute('data-filter');
            
            catalogCards.forEach(card => {
                const category = card.getAttribute('data-category');
                
                // Add filter fading transition animation
                card.style.transition = 'opacity 0.25s ease, transform 0.25s ease';
                card.style.opacity = '0';
                card.style.transform = 'scale(0.95)';
                
                setTimeout(() => {
                    if (filterValue === 'all' || category === filterValue) {
                        card.style.display = 'flex';
                        // Re-trigger visual entry
                        setTimeout(() => {
                            card.style.opacity = '1';
                            card.style.transform = 'scale(1)';
                        }, 50);
                    } else {
                        card.style.display = 'none';
                    }
                }, 250);
            });
        });
    });
    
    // ================= CONTACT FORM SUBMISSION =================
    const contactForm = document.getElementById('contactForm');
    const successToast = document.getElementById('successToast');
    
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            // Collect Form Values (Simulating API submit or LocalStorage)
            const name = document.getElementById('formName').value;
            const phone = document.getElementById('formPhone').value;
            const email = document.getElementById('formEmail').value;
            const equipment = document.getElementById('formEquipment').value;
            const subject = document.getElementById('formSubject').value;
            const message = document.getElementById('formMessage').value;
            
            const queryData = {
                name,
                phone,
                email,
                equipment,
                subject,
                message,
                timestamp: new Date().toISOString()
            };
            
            // Save to localStorage so submissions persist locally for demo purposes
            let submissions = JSON.parse(localStorage.getItem('lst_inquiries') || '[]');
            submissions.push(queryData);
            localStorage.setItem('lst_inquiries', JSON.stringify(submissions));
            
            // Clear inputs
            contactForm.reset();
            
            // Trigger visual toast confirmation
            successToast.classList.add('show');
            
            setTimeout(() => {
                successToast.classList.remove('show');
            }, 4000);
        });
    }
    
    // ================= WORK GALLERY LIGHTBOX MODAL =================
    const lightboxModal = document.getElementById('lightboxModal');
    const lightboxImg = document.getElementById('lightboxImg');
    const lightboxClose = document.getElementById('lightboxClose');
    const workItems = document.querySelectorAll('.work-item');
    
    workItems.forEach(item => {
        item.addEventListener('click', () => {
            const imgSrc = item.getAttribute('data-img-src');
            if (imgSrc) {
                lightboxImg.setAttribute('src', imgSrc);
                lightboxModal.classList.add('show');
                document.body.style.overflow = 'hidden'; // Stop background scrolling
            }
        });
    });
    
    function closeLightbox() {
        lightboxModal.classList.remove('show');
        document.body.style.overflow = 'auto'; // Restore background scrolling
    }
    
    lightboxClose.addEventListener('click', closeLightbox);
    
    lightboxModal.addEventListener('click', (e) => {
        if (e.target === lightboxModal) {
            closeLightbox();
        }
    });
    
    // Support ESC key to exit lightbox modal
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && lightboxModal.classList.contains('show')) {
            closeLightbox();
        }
    });
});
