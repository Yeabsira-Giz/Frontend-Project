

document.addEventListener('DOMContentLoaded', function() {
    initializeAnimations();
    
    initializeNavigation();
    highlightActiveNav();
    
    initializeSearch();
    
    initializeFormHandlers();
    
    updateLoginUI();
    updateCartUI();
    updateFavoriteButtons();
    
    window.addToCart = addToCart;
    window.removeFromCart = removeFromCart;
    window.updateCartQuantity = updateCartQuantity;
    window.toggleFavorite = toggleFavorite;
    window.logoutUser = logoutUser;
    window.showNotification = showNotification;
    window.checkout = checkout;
    window.filterByPriceRange = filterByPriceRange;
    window.filterByBreed = filterByBreed;
});
