// cart.js - Script spécifique à la page panier

// Variables
let cartItems = [];

// Initialiser le panier
function initCartPage() {
    // Charger les articles du panier
    loadCartItems();
    
    // Configurer les événements
    setupEvents();
    
    // Mettre à jour l'affichage
    updateCartDisplay();
}

// Charger les articles du panier
function loadCartItems() {
    cartItems = JSON.parse(localStorage.getItem('cart')) || [];
}

// Sauvegarder les articles du panier
function saveCartItems() {
    localStorage.setItem('cart', JSON.stringify(cartItems));
    updateCartDisplay();
}

// Mettre à jour l'affichage du panier
function updateCartDisplay() {
    // Mettre à jour la liste des articles
    updateCartItemsList();
    
    // Mettre à jour le récapitulatif
    updateCartSummary();
    
    // Mettre à jour le compteur dans le header
    updateCartCount();
    
    // Afficher/masquer le message "panier vide"
    toggleEmptyCartMessage();
}

// Mettre à jour la liste des articles
function updateCartItemsList() {
    const cartItemsList = document.getElementById('cart-items-list');
    const cartItemCount = document.getElementById('cart-item-count');
    
    if (!cartItemsList || !cartItemCount) return;
    
    // Mettre à jour le compteur d'articles
    const totalItems = cartItems.reduce((total, item) => total + item.quantity, 0);
    cartItemCount.textContent = totalItems;
    
    // Vider la liste
    cartItemsList.innerHTML = '';
    
    // Ajouter chaque article
    cartItems.forEach((item, index) => {
        const product = products.find(p => p.id === item.id);
        if (!product) return;
        
        const cartItem = document.createElement('div');
        cartItem.className = 'cart-item';
        cartItem.setAttribute('data-index', index);
        
        cartItem.innerHTML = `
            <div class="cart-item-image">
                <img src="${product.image}" alt="${product.name}">
            </div>
            <div class="cart-item-details">
                <h3 class="cart-item-title">${product.name}</h3>
                <p class="cart-item-supplier">Fournisseur: ${product.supplier}</p>
                <div class="cart-item-price">${product.price}</div>
                <div class="cart-item-actions">
                    <div class="quantity-control">
                        <button class="quantity-decrease"><i class="fas fa-minus"></i></button>
                        <span class="quantity-value">${item.quantity}</span>
                        <button class="quantity-increase"><i class="fas fa-plus"></i></button>
                    </div>
                    <button class="remove-item">
                        <i class="fas fa-trash"></i> Supprimer
                    </button>
                </div>
            </div>
        `;
        
        cartItemsList.appendChild(cartItem);
    });
    
    // Ajouter les événements aux boutons
    document.querySelectorAll('.quantity-decrease').forEach(button => {
        button.addEventListener('click', function() {
            const itemIndex = parseInt(this.closest('.cart-item').getAttribute('data-index'));
            decreaseQuantity(itemIndex);
        });
    });
    
    document.querySelectorAll('.quantity-increase').forEach(button => {
        button.addEventListener('click', function() {
            const itemIndex = parseInt(this.closest('.cart-item').getAttribute('data-index'));
            increaseQuantity(itemIndex);
        });
    });
    
    document.querySelectorAll('.remove-item').forEach(button => {
        button.addEventListener('click', function() {
            const itemIndex = parseInt(this.closest('.cart-item').getAttribute('data-index'));
            removeItem(itemIndex);
        });
    });
}

// Diminuer la quantité
function decreaseQuantity(index) {
    if (index >= 0 && index < cartItems.length) {
        if (cartItems[index].quantity > 1) {
            cartItems[index].quantity--;
            saveCartItems();
            showNotification('Quantité diminuée', 'info');
        } else {
            removeItem(index);
        }
    }
}

// Augmenter la quantité
function increaseQuantity(index) {
    if (index >= 0 && index < cartItems.length) {
        cartItems[index].quantity++;
        saveCartItems();
        showNotification('Quantité augmentée', 'info');
    }
}

// Supprimer un article
function removeItem(index) {
    if (index >= 0 && index < cartItems.length) {
        const itemName = products.find(p => p.id === cartItems[index].id)?.name || 'Produit';
        cartItems.splice(index, 1);
        saveCartItems();
        showNotification(`${itemName} supprimé du panier`, 'success');
    }
}

// Mettre à jour le récapitulatif
function updateCartSummary() {
    // Calculer le sous-total
    let subtotal = 0;
    
    cartItems.forEach(item => {
        const product = products.find(p => p.id === item.id);
        if (product) {
            const price = parseFloat(product.price.replace('$', ''));
            subtotal += price * item.quantity;
        }
    });
    
    // Calculer les frais de livraison
    const shipping = subtotal > 0 ? 15.99 : 0;
    
    // Calculer les taxes (20%)
    const tax = subtotal * 0.2;
    
    // Calculer le total
    const total = subtotal + shipping + tax;
    
    // Mettre à jour l'affichage
    document.getElementById('cart-subtotal').textContent = `$${subtotal.toFixed(2)}`;
    document.getElementById('cart-shipping').textContent = `$${shipping.toFixed(2)}`;
    document.getElementById('cart-tax').textContent = `$${tax.toFixed(2)}`;
    document.getElementById('cart-total').textContent = `$${total.toFixed(2)}`;
}

// Mettre à jour le compteur dans le header
function updateCartCount() {
    const cartCount = document.querySelector('.cart-count');
    if (cartCount) {
        const totalItems = cartItems.reduce((total, item) => total + item.quantity, 0);
        cartCount.textContent = totalItems;
    }
}

// Afficher/masquer le message "panier vide"
function toggleEmptyCartMessage() {
    const emptyCartMessage = document.getElementById('empty-cart-message');
    const cartItemsContainer = document.getElementById('cart-items-container');
    const checkoutBtn = document.getElementById('checkout-btn');
    
    if (cartItems.length === 0) {
        if (emptyCartMessage) emptyCartMessage.style.display = 'block';
        if (cartItemsContainer) cartItemsContainer.style.minHeight = '400px';
        if (checkoutBtn) checkoutBtn.disabled = true;
    } else {
        if (emptyCartMessage) emptyCartMessage.style.display = 'none';
        if (cartItemsContainer) cartItemsContainer.style.minHeight = 'auto';
        if (checkoutBtn) checkoutBtn.disabled = false;
    }
}

// Configurer les événements
function setupEvents() {
    // Vider le panier
    const clearCartBtn = document.getElementById('clear-cart-btn');
    if (clearCartBtn) {
        clearCartBtn.addEventListener('click', function() {
            if (cartItems.length > 0) {
                if (confirm('Êtes-vous sûr de vouloir vider votre panier?')) {
                    cartItems = [];
                    saveCartItems();
                    showNotification('Panier vidé', 'success');
                }
            } else {
                showNotification('Votre panier est déjà vide', 'info');
            }
        });
    }
    
    // Procéder au paiement
    const checkoutBtn = document.getElementById('checkout-btn');
    if (checkoutBtn) {
        checkoutBtn.addEventListener('click', function() {
            if (cartItems.length > 0) {
                showNotification('Redirection vers le paiement', 'info');
                // Dans une vraie application, rediriger vers la page de paiement
                // window.location.href = 'checkout.html';
            } else {
                showNotification('Votre panier est vide', 'error');
            }
        });
    }
    
    // Continuer les achats
    const continueShoppingBtn = document.querySelector('.btn-shopping');
    if (continueShoppingBtn) {
        continueShoppingBtn.addEventListener('click', function(e) {
            e.preventDefault();
            window.location.href = 'products.html';
        });
    }
}

// Initialisation spécifique à la page panier
document.addEventListener('DOMContentLoaded', function() {
    initCartPage();
});