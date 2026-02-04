// index.js - Script spécifique à la page d'accueil

// Générer les produits dans la grille
function generateProducts() {
    const productsGrid = document.getElementById('featured-products');
    if (!productsGrid) return;
    
    productsGrid.innerHTML = '';
    
    // Prendre seulement les 4 premiers produits pour la page d'accueil
    const featuredProducts = products.slice(0, 4);
    
    featuredProducts.forEach(product => {
        const productCard = document.createElement('div');
        productCard.className = 'product-card';
        
        const badgeHTML = product.badge ? `<span class="product-badge">${product.badge}</span>` : '';
        const verifiedIcon = product.supplierVerified ? '<i class="fas fa-check-circle"></i>' : '';
        
        productCard.innerHTML = `
            <div class="product-image">
                <img src="${product.image}" alt="${product.name}">
                ${badgeHTML}
            </div>
            <div class="product-info">
                <h3 class="product-title">${product.name}</h3>
                <div class="product-meta">
                    <span class="product-supplier">${verifiedIcon} ${product.supplier}</span>
                    <span class="product-orders">${product.orders} commandes</span>
                </div>
                <div class="product-price">${product.price}</div>
                <div class="product-actions">
                    <button class="btn-add-cart" data-id="${product.id}">
                        <i class="fas fa-cart-plus"></i> Ajouter
                    </button>
                    <button class="btn-view" data-id="${product.id}">
                        <i class="fas fa-eye"></i> Détails
                    </button>
                </div>
            </div>
        `;
        
        productsGrid.appendChild(productCard);
    });
    
    // Ajouter les événements aux boutons
    document.querySelectorAll('.btn-add-cart').forEach(button => {
        button.addEventListener('click', function() {
            const productId = parseInt(this.getAttribute('data-id'));
            addToCart(productId);
        });
    });
    
    document.querySelectorAll('.btn-view').forEach(button => {
        button.addEventListener('click', function() {
            const productId = parseInt(this.getAttribute('data-id'));
            viewProductDetails(productId);
        });
    });
}

// Générer les fournisseurs dans la grille
function generateSuppliers() {
    const suppliersGrid = document.getElementById('featured-suppliers');
    if (!suppliersGrid) return;
    
    suppliersGrid.innerHTML = '';
    
    suppliers.forEach(supplier => {
        const supplierCard = document.createElement('div');
        supplierCard.className = 'supplier-card';
        
        // Générer les étoiles de notation
        const stars = generateStars(supplier.rating);
        
        supplierCard.innerHTML = `
            <div class="supplier-logo" style="background-color: ${supplier.color}">
                ${supplier.logo}
            </div>
            <h3>${supplier.name}</h3>
            <div class="supplier-location">
                <i class="fas fa-map-marker-alt"></i>
                <span>${supplier.location}</span>
            </div>
            <div class="supplier-rating">
                <div class="stars">${stars}</div>
                <span class="rating-value">${supplier.rating}</span>
            </div>
            <div class="supplier-products">${supplier.products} produits</div>
            <button class="btn-supplier" data-id="${supplier.id}">Voir le profil</button>
        `;
        
        suppliersGrid.appendChild(supplierCard);
    });
    
    // Ajouter les événements aux boutons
    document.querySelectorAll('.btn-supplier').forEach(button => {
        button.addEventListener('click', function() {
            const supplierId = parseInt(this.getAttribute('data-id'));
            viewSupplierProfile(supplierId);
        });
    });
}

// Afficher les détails d'un produit
function viewProductDetails(productId) {
    const product = products.find(p => p.id === productId);
    if (product) {
        window.location.href = `product-details.html?id=${productId}`;
    }
}

// Afficher le profil d'un fournisseur
function viewSupplierProfile(supplierId) {
    const supplier = suppliers.find(s => s.id === supplierId);
    if (supplier) {
        window.location.href = `supplier-profile.html?id=${supplierId}`;
    }
}

// Initialiser le slider
function initSlider() {
    const slides = document.querySelectorAll('.slide');
    const dots = document.querySelectorAll('.dot');
    const prevBtn = document.querySelector('.slider-prev');
    const nextBtn = document.querySelector('.slider-next');
    
    if (slides.length === 0) return;
    
    let currentSlide = 0;
    
    // Afficher le premier slide
    showSlide(currentSlide);
    
    // Événements pour les boutons précédent/suivant
    if (prevBtn) {
        prevBtn.addEventListener('click', () => {
            currentSlide = (currentSlide - 1 + slides.length) % slides.length;
            showSlide(currentSlide);
        });
    }
    
    if (nextBtn) {
        nextBtn.addEventListener('click', () => {
            currentSlide = (currentSlide + 1) % slides.length;
            showSlide(currentSlide);
        });
    }
    
    // Événements pour les points
    dots.forEach((dot, index) => {
        dot.addEventListener('click', () => {
            currentSlide = index;
            showSlide(currentSlide);
        });
    });
    
    // Auto-slide toutes les 5 secondes
    let slideInterval = setInterval(() => {
        currentSlide = (currentSlide + 1) % slides.length;
        showSlide(currentSlide);
    }, 5000);
    
    // Arrêter l'auto-slide au survol
    const heroSection = document.querySelector('.hero-section');
    if (heroSection) {
        heroSection.addEventListener('mouseenter', () => {
            clearInterval(slideInterval);
        });
        
        heroSection.addEventListener('mouseleave', () => {
            slideInterval = setInterval(() => {
                currentSlide = (currentSlide + 1) % slides.length;
                showSlide(currentSlide);
            }, 5000);
        });
    }
    
    // Fonction pour afficher un slide spécifique
    function showSlide(index) {
        slides.forEach(slide => slide.classList.remove('active'));
        dots.forEach(dot => dot.classList.remove('active'));
        
        slides[index].classList.add('active');
        dots[index].classList.add('active');
    }
}

// Gestion de la sélection de catégorie
function initCategorySelect() {
    const categorySelect = document.getElementById('category-select');
    if (categorySelect) {
        categorySelect.addEventListener('change', function() {
            const selectedCategory = this.value;
            if (selectedCategory && selectedCategory !== 'Toutes catégories') {
                showNotification(`Filtrage des produits par catégorie: ${selectedCategory}`, 'info');
                // Rediriger vers la page produits avec filtre
                window.location.href = `products.html?category=${encodeURIComponent(selectedCategory)}`;
            }
        });
    }
}

// Initialisation spécifique à la page d'accueil
document.addEventListener('DOMContentLoaded', function() {
    generateProducts();
    generateSuppliers();
    initSlider();
    initCategorySelect();
});