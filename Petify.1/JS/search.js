
function initializeSearch() {
    const searchBar = document.querySelector('.search-bar');
    
    if (searchBar) {
        searchBar.addEventListener('input', function(e) {
            const searchTerm = e.target.value.toLowerCase();
            filterPets(searchTerm);
        });
    }
}


function filterPets(searchTerm) {
    const petBoxes = document.querySelectorAll('.box');
    
    petBoxes.forEach(box => {
        const petName = box.querySelector('.name')?.textContent.toLowerCase() || '';
        const petBreed = box.querySelector('.pet-description')?.textContent.toLowerCase() || '';
        
        if (petName.includes(searchTerm) || petBreed.includes(searchTerm) || searchTerm === '') {
            box.style.display = 'block';
        } else {
            box.style.display = 'none';
        }
    });
}


function filterByPriceRange(minPrice, maxPrice) {
    const petBoxes = document.querySelectorAll('.box');
    
    petBoxes.forEach(box => {
        const priceText = box.querySelector('.price')?.textContent || '$0';
        const price = parseInt(priceText.replace('$', ''));
        
        if (price >= minPrice && price <= maxPrice) {
            box.style.display = 'block';
        } else {
            box.style.display = 'none';
        }
    });
}


function filterByBreed(breed) {
    const petBoxes = document.querySelectorAll('.box');
    
    petBoxes.forEach(box => {
        const petBreed = box.querySelector('.pet-description')?.textContent.toLowerCase() || '';
        
        if (breed === '' || petBreed.includes(breed.toLowerCase())) {
            box.style.display = 'block';
        } else {
            box.style.display = 'none';
        }
    });
}
