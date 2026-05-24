
function initializeNavigation() {
    const navLinks = document.querySelectorAll('.nav-link a, .login a');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            if (href && href !== '') {
                console.log('Navigating to:', href);
            }
        });
    });
    
    // Logo click returns to home
    const logo = document.querySelector('.logo');
    if (logo) {
        logo.parentElement.addEventListener('click', function(e) {
            e.preventDefault();
            window.location.href = 'index.html';
        });
    }
}


function highlightActiveNav() {
    const currentPage = getCurrentPage();
    const navLinks = document.querySelectorAll('.nav-link a');
    
    navLinks.forEach(link => {
        const href = link.getAttribute('href');
        if (href.includes(currentPage) || (currentPage === 'index.html' && href === '')) {
            link.style.fontWeight = 'bold';
            link.style.borderBottom = '2px solid #ff6b6b';
        }
    });
}


function navigateTo(page) {
    window.location.href = page;
}
