// product-details.js - Script spécifique à la page détail produit

// Variables
let currentProduct = null;
let quantity = 1;

// Initialiser la page produit
function initProductPage() {
    // Obtenir l'ID du produit depuis l'URL
    const urlParams = new URLSearchParams(window.location.search);
    const productId = parseInt(urlParams.get('id')) || 1;
    
    // Charger les données du produit
    loadProductData(productId);
    
    // Initialiser les interactions
    initInteractions();
    
    // Initialiser les onglets
    initTabs();
}

// Charger les données du produit
function loadProductData(productId) {
    // Chercher le produit dans les données
    currentProduct = products.find(p => p.id === productId);
    
    if (!currentProduct) {
        // Si le produit n'est pas trouvé, rediriger vers la page produits
        showNotification('Produit non trouvé', 'error');
        setTimeout(() => {
            window.location.href = 'products.html';
        }, 2000);
        return;
    }
    
    // Mettre à jour les informations du produit
    updateProductInfo();
}

// Mettre à jour les informations du produit
function updateProductInfo() {
    if (!currentProduct) return;
    
    // Titre
    const titleElement = document.getElementById('product-title');
    if (titleElement) {
        titleElement.textContent = currentProduct.name;
    }
    
    // Mettre à jour le titre de la page
    document.title = `${currentProduct.name} - TradePro`;
    
    // Note
    const ratingElement = document.getElementById('product-rating');
    if (ratingElement) {
        ratingElement.innerHTML = generateStars(currentProduct.rating);
    }
    
    // Compte des avis
    const ratingCountElement = document.getElementById('rating-count');
    if (ratingCountElement) {
        ratingCountElement.textContent = `${currentProduct.rating} (${currentProduct.orders} avis)`;
    }
    
    // Prix
    const priceElement = document.getElementById('product-price');
    if (priceElement) {
        priceElement.textContent = currentProduct.price;
    }
    
    // Fournisseur
    const supplierElement = document.getElementById('product-supplier');
    if (supplierElement) {
        const verifiedIcon = currentProduct.supplierVerified ? 
            ' <i class="fas fa-check-circle verified-icon"></i>' : '';
        supplierElement.innerHTML = `${currentProduct.supplier}${verifiedIcon}`;
    }
    
    // Commandes
    const ordersElement = document.getElementById('product-orders');
    if (ordersElement) {
        ordersElement.textContent = `${currentProduct.orders}+`;
    }
    
    // Description
    const descriptionElement = document.getElementById('product-description');
    if (descriptionElement) {
        // Pour l'exemple, nous utilisons une description générique
        // Dans une vraie application, chaque produit aurait sa propre description
        descriptionElement.textContent = `Ce ${currentProduct.name.toLowerCase()} offre des performances exceptionnelles. Produit de haute qualité avec garantie du fournisseur.`;
    }
}

// Initialiser les interactions
function initInteractions() {
    // Galerie d'images
    const thumbnails = document.querySelectorAll('.thumbnail');
    const mainImage = document.getElementById('main-product-image');
    
    thumbnails.forEach(thumbnail => {
        thumbnail.addEventListener('click', function() {
            // Retirer la classe active de toutes les miniatures
            thumbnails.forEach(t => t.classList.remove('active'));
            
            // Ajouter la classe active à la miniature cliquée
            this.classList.add('active');
            
            // Changer l'image principale
            const newImage = this.getAttribute('data-image');
            mainImage.src = newImage;
        });
    });
    
    // Quantité
    const minusBtn = document.querySelector('.quantity-btn.minus');
    const plusBtn = document.querySelector('.quantity-btn.plus');
    const quantityInput = document.querySelector('.quantity-input');
    
    if (minusBtn && plusBtn && quantityInput) {
        minusBtn.addEventListener('click', function() {
            if (quantity > 1) {
                quantity--;
                quantityInput.value = quantity;
            }
        });
        
        plusBtn.addEventListener('click', function() {
            quantity++;
            quantityInput.value = quantity;
        });
    }
    
    // Ajouter au panier
    const addToCartBtn = document.getElementById('add-to-cart-btn');
    if (addToCartBtn) {
        addToCartBtn.addEventListener('click', function() {
            if (currentProduct) {
                for (let i = 0; i < quantity; i++) {
                    addToCart(currentProduct.id);
                }
                showNotification(`${quantity}x "${currentProduct.name}" ajouté au panier`, 'success');
            }
        });
    }
    
    // Acheter maintenant
    const buyNowBtn = document.getElementById('buy-now-btn');
    if (buyNowBtn) {
        buyNowBtn.addEventListener('click', function() {
            if (currentProduct) {
                // Ajouter au panier
                for (let i = 0; i < quantity; i++) {
                    addToCart(currentProduct.id);
                }
                // Rediriger vers le panier
                window.location.href = 'cart.html';
            }
        });
    }
}

// Initialiser les onglets
function initTabs() {
    const tabBtns = document.querySelectorAll('.tab-btn');
    const tabContents = document.querySelectorAll('.tab-content');
    
    tabBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const tabId = this.getAttribute('data-tab');
            
            // Retirer la classe active de tous les boutons et contenus
            tabBtns.forEach(b => b.classList.remove('active'));
            tabContents.forEach(c => c.classList.remove('active'));
            
            // Ajouter la classe active au bouton cliqué
            this.classList.add('active');
            
            // Afficher le contenu correspondant
            document.getElementById(tabId).classList.add('active');
        });
    });
}

// Initialisation spécifique à la page détail produit
document.addEventListener('DOMContentLoaded', function() {
    initProductPage();
});