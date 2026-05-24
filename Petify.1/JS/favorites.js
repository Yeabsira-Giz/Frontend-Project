
function toggleFavorite(petId) {
    const favorites = getFavorites();
    const index = favorites.indexOf(petId);
    
    if (index > -1) {
        favorites.splice(index, 1);
        showNotification('Removed from favorites');
    } else {
        favorites.push(petId);
        showNotification('Added to favorites');
    }
    
    localStorage.setItem(STORAGE_KEYS.FAVORITES, JSON.stringify(favorites));
    updateFavoriteButtons();
}


function getFavorites() {
    const favorites = localStorage.getItem(STORAGE_KEYS.FAVORITES);
    return favorites ? JSON.parse(favorites) : [];
}


function isFavorited(petId) {
    return getFavorites().includes(petId);
}

function updateFavoriteButtons() {
    const favorites = getFavorites();
    const favoriteButtons = document.querySelectorAll('.btn-favorite');
    
    favoriteButtons.forEach(btn => {
        const petId = parseInt(btn.getAttribute('data-pet-id'));
        if (favorites.includes(petId)) {
            btn.classList.add('favorited');
            btn.textContent = '❤️';
        } else {
            btn.classList.remove('favorited');
            btn.textContent = '🤍';
        }
    });
}


function displayFavorites() {
    const favorites = getFavorites();
    const favoritesContainer = document.querySelector('.favorites-container');
    
    if (!favoritesContainer) return;
    
    if (favorites.length === 0) {
        favoritesContainer.innerHTML = '<p>No favorites yet</p>';
        return;
    }
    
    const favoritePets = petDatabase.filter(pet => favorites.includes(pet.id));
    
    favoritesContainer.innerHTML = favoritePets.map(pet => `
        <div class="pet-card">
            <img src="${pet.image}" alt="${pet.name}">
            <div class="pet-info">
                <h3>${pet.name}</h3>
                <p>${pet.breed} • ${pet.age}</p>
                <p class="price">${formatPrice(pet.price)}</p>
                <div class="pet-actions">
                    <button class="btn" onclick="addToCart(${pet.id})">Add to Cart</button>
                    <button class="btn-favorite" data-pet-id="${pet.id}" onclick="toggleFavorite(${pet.id})">❤️</button>
                </div>
            </div>
        </div>
    `).join('');
}


function clearAllFavorites() {
    localStorage.setItem(STORAGE_KEYS.FAVORITES, JSON.stringify([]));
    showNotification('All favorites cleared');
    updateFavoriteButtons();
}
