document.addEventListener('DOMContentLoaded', () => {
    
    // Mobile Navigation Toggle
    const mobileToggle = document.querySelector('.mobile-toggle');
    const navLinks = document.querySelector('.nav-links');
    const navItems = document.querySelectorAll('.nav-item');

    if(mobileToggle) {
        mobileToggle.addEventListener('click', () => {
            navLinks.classList.toggle('active');
            const icon = mobileToggle.querySelector('i');
            if(navLinks.classList.contains('active')) {
                icon.classList.remove('fa-bars');
                icon.classList.add('fa-times');
            } else {
                icon.classList.remove('fa-times');
                icon.classList.add('fa-bars');
            }
        });
    }

    // Close mobile menu on link click
    navItems.forEach(item => {
        item.addEventListener('click', () => {
            if(navLinks.classList.contains('active')) {
                navLinks.classList.remove('active');
                mobileToggle.querySelector('i').classList.remove('fa-times');
                mobileToggle.querySelector('i').classList.add('fa-bars');
            }
        });
    });

    // Active Link State on Scroll
    const sections = document.querySelectorAll('section');

    const updateActiveLink = () => {
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (scrollY >= (sectionTop - 300)) {
                current = section.getAttribute('id');
            }
        });

        navItems.forEach(item => {
            item.classList.remove('active');
            if (item.getAttribute('href') === `#${current}`) {
                item.classList.add('active');
            }
        });
    };

    window.addEventListener('scroll', updateActiveLink);
    updateActiveLink(); // initialize
    
    // Fade in sections smoothly
    sections.forEach(section => {
        section.style.opacity = '0';
        section.style.transform = 'translateY(20px)';
        section.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
    });
    
    const revealSections = () => {
        sections.forEach(section => {
            const sectionTop = section.getBoundingClientRect().top;
            if (sectionTop < window.innerHeight * 0.85) {
                section.style.opacity = '1';
                section.style.transform = 'translateY(0)';
            }
        });
    };
    
    window.addEventListener('scroll', revealSections);
    setTimeout(revealSections, 100); // Trigger initial visible sections

    // CV Modal Logic
    const cvModal = document.getElementById('cv-modal');
    const viewCvBtn = document.getElementById('view-cv-btn');
    const closeModalBtn = document.getElementById('close-modal');
    const downloadCvBtn = document.getElementById('download-cv');
    const cvDocument = document.getElementById('cv-document');

    if(viewCvBtn && cvModal) {
        viewCvBtn.addEventListener('click', (e) => {
            e.preventDefault();
            cvModal.classList.add('active');
            document.body.style.overflow = 'hidden'; // Prevent scrolling under modal
        });
    }

    if(closeModalBtn && cvModal) {
        closeModalBtn.addEventListener('click', () => {
            cvModal.classList.remove('active');
            document.body.style.overflow = '';
        });
    }

    // Close on clicking outside the content
    if(cvModal) {
        cvModal.addEventListener('click', (e) => {
            if(e.target === cvModal) {
                cvModal.classList.remove('active');
                document.body.style.overflow = '';
            }
        });
    }

    // Download PDF Logic
    if(downloadCvBtn && cvDocument) {
        downloadCvBtn.addEventListener('click', () => {
            // Temporarily store original styles to restore later if needed
            const opt = {
                margin:       [10, 10, 10, 10],
                filename:     'Austin_George_CV.pdf',
                image:        { type: 'jpeg', quality: 0.98 },
                html2canvas:  { scale: 2, useCORS: true },
                jsPDF:        { unit: 'mm', format: 'a4', orientation: 'portrait' }
            };

            // Add loading state to button
            const originalText = downloadCvBtn.innerHTML;
            downloadCvBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Generating...';
            downloadCvBtn.disabled = true;

            html2pdf().set(opt).from(cvDocument).save().then(() => {
                downloadCvBtn.innerHTML = originalText;
                downloadCvBtn.disabled = false;
            }).catch(err => {
                console.error('PDF Generation Error:', err);
                downloadCvBtn.innerHTML = '<i class="fas fa-exclamation-triangle"></i> Failed';
                setTimeout(() => {
                    downloadCvBtn.innerHTML = originalText;
                    downloadCvBtn.disabled = false;
                }, 3000);
            });
        });
    }

});
