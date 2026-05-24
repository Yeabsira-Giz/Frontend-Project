
function addToCart(petId) {
    const cart = getCart();
    const pet = petDatabase.find(p => p.id === petId);
    
    if (pet) {
        const existingItem = cart.find(item => item.id === petId);
        
        if (existingItem) {
            existingItem.quantity++;
        } else {
            cart.push({ ...pet, quantity: 1 });
        }
        
        localStorage.setItem(STORAGE_KEYS.CART, JSON.stringify(cart));
        showNotification(`${pet.name} added to cart!`);
        updateCartUI();
    }
}


function removeFromCart(petId) {
    let cart = getCart();
    cart = cart.filter(item => item.id !== petId);
    
    localStorage.setItem(STORAGE_KEYS.CART, JSON.stringify(cart));
    showNotification('Item removed from cart');
    updateCartUI();
}


function updateCartQuantity(petId, quantity) {
    const cart = getCart();
    const item = cart.find(p => p.id === petId);
    
    if (item) {
        if (quantity <= 0) {
            removeFromCart(petId);
        } else {
            item.quantity = quantity;
            localStorage.setItem(STORAGE_KEYS.CART, JSON.stringify(cart));
            updateCartUI();
        }
    }
}


function getCart() {
    const cart = localStorage.getItem(STORAGE_KEYS.CART);
    return cart ? JSON.parse(cart) : [];
}


function clearCart() {
    localStorage.setItem(STORAGE_KEYS.CART, JSON.stringify([]));
    showNotification('Cart cleared');
    updateCartUI();
}


function getCartTotal() {
    const cart = getCart();
    return cart.reduce((total, item) => total + (item.price * item.quantity), 0);
}


function getCartItemCount() {
    const cart = getCart();
    return cart.reduce((sum, item) => sum + item.quantity, 0);
}


function updateCartUI() {
    const itemCount = getCartItemCount();
    const cartBadge = document.querySelector('.cart-badge');
    const cartTotal = document.querySelector('.cart-total');
    
    if (cartBadge) {
        cartBadge.textContent = itemCount;
        cartBadge.style.display = itemCount > 0 ? 'block' : 'none';
    }
    
    if (cartTotal) {
        cartTotal.textContent = formatPrice(getCartTotal());
    }
}


function displayCartItems() {
    const cart = getCart();
    const cartContainer = document.querySelector('.cart-items');
    
    if (!cartContainer) return;
    
    if (cart.length === 0) {
        cartContainer.innerHTML = '<p>Your cart is empty</p>';
        return;
    }
    
    cartContainer.innerHTML = cart.map(item => `
        <div class="cart-item">
            <img src="${item.image}" alt="${item.name}">
            <div class="item-details">
                <h3>${item.name}</h3>
                <p>${item.breed}</p>
                <p class="price">${formatPrice(item.price)}</p>
            </div>
            <div class="item-controls">
                <button onclick="updateCartQuantity(${item.id}, ${item.quantity - 1})">-</button>
                <span>${item.quantity}</span>
                <button onclick="updateCartQuantity(${item.id}, ${item.quantity + 1})">+</button>
                <button onclick="removeFromCart(${item.id})" class="btn-remove">Remove</button>
            </div>
        </div>
    `).join('');
}

function checkout() {
    const cart = getCart();
    
    if (cart.length === 0) {
        showNotification('Cart is empty', 'error');
        return;
    }
    
    if (!isUserLoggedIn()) {
        showNotification('Please login to checkout', 'error');
        setTimeout(() => navigateTo('login.html'), 1500);
        return;
    }
    
    console.log('Processing checkout for:', cart);
    showNotification('Order placed successfully!');
    clearCart();
    setTimeout(() => navigateTo('index.html'), 2000);
}
