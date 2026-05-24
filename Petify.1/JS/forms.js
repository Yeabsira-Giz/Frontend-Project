
function initializeFormHandlers() {
    const loginForm = document.querySelector('.login-form');
    const registerForm = document.querySelector('.register-form');
    const contactForm = document.querySelector('.contact-form');
    const listingForm = document.querySelector('.listing-form');
    
    if (loginForm) {
        loginForm.addEventListener('submit', handleLogin);
    }
    
    if (registerForm) {
        registerForm.addEventListener('submit', handleRegister);
    }
    
    if (contactForm) {
        contactForm.addEventListener('submit', handleContactForm);
    }
    
    if (listingForm) {
        listingForm.addEventListener('submit', handleListingForm);
    }
}


function handleLogin(e) {
    e.preventDefault();
    
    const email = document.querySelector('input[type="email"]')?.value;
    const password = document.querySelector('input[type="password"]')?.value;
    
    if (!email || !password) {
        showNotification('Please fill in all fields', 'error');
        return;
    }
    
    if (!isValidEmail(email)) {
        showNotification('Please enter a valid email', 'error');
        return;
    }
    
    if (password.length < 6) {
        showNotification('Password must be at least 6 characters', 'error');
        return;
    }
    
    const user = {
        email: email,
        loginTime: new Date().toISOString()
    };
    
    setUserSession(user);
    showNotification('Login successful!');
    
    setTimeout(() => {
        window.location.href = 'index.html';
    }, 2000);
}


function handleRegister(e) {
    e.preventDefault();
    
    const fullName = document.querySelector('input[placeholder*="Full Name"]')?.value;
    const email = document.querySelector('input[type="email"]')?.value;
    const password = document.querySelector('input[type="password"]')?.value;
    const confirmPassword = document.querySelector('input[placeholder*="Confirm"]')?.value;
    

    if (!fullName || !email || !password || !confirmPassword) {
        showNotification('Please fill in all fields', 'error');
        return;
    }
    
    if (!isValidEmail(email)) {
        showNotification('Please enter a valid email', 'error');
        return;
    }
    
    if (password !== confirmPassword) {
        showNotification('Passwords do not match', 'error');
        return;
    }
    
    if (password.length < 6) {
        showNotification('Password must be at least 6 characters', 'error');
        return;
    }
    
    const user = {
        name: fullName,
        email: email,
        registeredTime: new Date().toISOString()
    };
    
    setUserSession(user);
    showNotification('Registration successful! Redirecting to home...');
    
    setTimeout(() => {
        window.location.href = 'index.html';
    }, 2000);
}


function handleContactForm(e) {
    e.preventDefault();
    
    const name = document.querySelector('input[placeholder*="Name"]')?.value;
    const email = document.querySelector('input[type="email"]')?.value;
    const message = document.querySelector('textarea')?.value;
    const subject = document.querySelector('input[placeholder*="Subject"]')?.value;
    
    if (!name || !email || !message) {
        showNotification('Please fill in all required fields', 'error');
        return;
    }
    
    if (!isValidEmail(email)) {
        showNotification('Please enter a valid email', 'error');
        return;
    }
    
    const contactData = {
        name,
        email,
        subject,
        message,
        timestamp: new Date().toISOString()
    };
    
    console.log('Contact form submitted:', contactData);
    
    showNotification('Message sent successfully! We will get back to you soon.');
    e.target.reset();
}

function handleListingForm(e) {
    e.preventDefault();
    
    const petName = document.querySelector('input[placeholder*="Pet Name"]')?.value;
    const breed = document.querySelector('input[placeholder*="Breed"]')?.value;
    const age = document.querySelector('input[placeholder*="Age"]')?.value;
    const price = document.querySelector('input[placeholder*="Price"]')?.value;
    const description = document.querySelector('textarea')?.value;
    const image = document.querySelector('input[type="file"]')?.value;
    
    if (!petName || !breed || !age || !price || !description) {
        showNotification('Please fill in all fields', 'error');
        return;
    }
    
    if (isNaN(price) || price <= 0) {
        showNotification('Please enter a valid price', 'error');
        return;
    }
    
    const listingData = {
        petName,
        breed,
        age,
        price: parseFloat(price),
        description,
        timestamp: new Date().toISOString()
    };
    
    console.log('Listing created:', listingData);
    
    showNotification('Pet listing created successfully!');
    e.target.reset();
    
    setTimeout(() => {
        window.location.href = 'shop.html';
    }, 2000);
}
