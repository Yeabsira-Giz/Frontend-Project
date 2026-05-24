
function isUserLoggedIn() {
    return localStorage.getItem(STORAGE_KEYS.USER) !== null;
}


function getCurrentUser() {
    const user = localStorage.getItem(STORAGE_KEYS.USER);
    return user ? JSON.parse(user) : null;
}

function setUserSession(user) {
    localStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(user));
}


function logoutUser() {
    localStorage.removeItem(STORAGE_KEYS.USER);
    showNotification('Logged out successfully');
    setTimeout(() => {
        window.location.href = 'index.html';
    }, 1500);
}


function updateLoginUI() {
    const user = getCurrentUser();
    const loginNav = document.querySelector('.login');
    
    if (loginNav) {
        if (user) {
            const displayName = user.name || user.email.split('@')[0];
            loginNav.innerHTML = `
                <span class="user-greeting">Welcome, ${displayName}!</span>
                <button onclick="logoutUser()" class="btn-logout">Logout</button>
            `;
        }
    }
}


function requireLogin() {
    if (!isUserLoggedIn()) {
        showNotification('Please login to continue', 'error');
        setTimeout(() => {
            window.location.href = 'login.html';
        }, 1500);
        return false;
    }
    return true;
}


function requireLogout() {
    if (isUserLoggedIn()) {
        showNotification('You are already logged in', 'error');
        setTimeout(() => {
            window.location.href = 'index.html';
        }, 1500);
        return false;
    }
    return true;
}
