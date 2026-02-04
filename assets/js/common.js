// common.js - Fonctions communes à toutes les pages

// Données des produits (partagées)
const products = [
    {
        id: 1,
        name: "Smartphone Android 128GB",
        category: "Électronique",
        supplier: "TechGlobal Inc.",
        supplierVerified: true,
        price: "$199.99",
        image: "https://images.unsplash.com/photo-1592899677977-9c10ca588bbd?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
        rating: 4.5,
        orders: 1250,
        badge: "Meilleure vente"
    },
    {
        id: 2,
        name: "T-shirt en coton 100%",
        category: "Vêtements",
        supplier: "FashionTextile Co.",
        supplierVerified: true,
        price: "$4.99",
        image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
        rating: 4.2,
        orders: 850,
        badge: "Promotion"
    },
    {
        id: 3,
        name: "Perceuse électrique professionnelle",
        category: "Machinerie",
        supplier: "IndustrialTools Ltd.",
        supplierVerified: true,
        price: "$89.50",
        image: "https://images.unsplash.com/photo-1581094794329-c8112a89af12?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
        rating: 4.8,
        orders: 320,
        badge: "Nouveau"
    },
    {
        id: 4,
        name: "Chaise de bureau ergonomique",
        category: "Maison & Bureau",
        supplier: "OfficePro Supplies",
        supplierVerified: false,
        price: "$129.99",
        image: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
        rating: 4.3,
        orders: 650,
        badge: null
    },
    {
        id: 5,
        name: "Huile d'olive extra vierge 1L",
        category: "Produits alimentaires",
        supplier: "Mediterranean Foods",
        supplierVerified: true,
        price: "$12.99",
        image: "https://images.unsplash.com/photo-1533050487297-09b450131914?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
        rating: 4.7,
        orders: 1200,
        badge: "Bio"
    },
    {
        id: 6,
        name: "Pneus toutes saisons - Lot de 4",
        category: "Automobile",
        supplier: "AutoParts Global",
        supplierVerified: true,
        price: "$299.99",
        image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
        rating: 4.6,
        orders: 180,
        badge: null
    },
    {
        id: 7,
        name: "Crème hydratante visage 50ml",
        category: "Santé & Beauté",
        supplier: "BeautyCare Inc.",
        supplierVerified: true,
        price: "$8.50",
        image: "https://images.unsplash.com/photo-1556228578-9c360e1d8d34?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
        rating: 4.4,
        orders: 950,
        badge: "Choix éditeur"
    },
    {
        id: 8,
        name: "Lampes LED solaires extérieures",
        category: "Maison & Jardin",
        supplier: "HomeLight Solutions",
        supplierVerified: false,
        price: "$24.99",
        image: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
        rating: 4.1,
        orders: 420,
        badge: "Économie d'énergie"
    },
    {
        id: 9,
        name: "Smartphone Android 128GB",
        category: "Électronique",
        supplier: "TechGlobal Inc.",
        supplierVerified: true,
        price: "$199.99",
        image: "https://images.unsplash.com/photo-1592899677977-9c10ca588bbd?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
        rating: 4.5,
        orders: 1250,
        badge: "Meilleure vente"
    },
    {
        id: 10,
        name: "T-shirt en coton 100%",
        category: "Vêtements",
        supplier: "FashionTextile Co.",
        supplierVerified: true,
        price: "$4.99",
        image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
        rating: 4.2,
        orders: 850,
        badge: "Promotion"
    },
    {
        id: 3,
        name: "Perceuse électrique professionnelle",
        category: "Machinerie",
        supplier: "IndustrialTools Ltd.",
        supplierVerified: true,
        price: "$89.50",
        image: "https://images.unsplash.com/photo-1581094794329-c8112a89af12?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
        rating: 4.8,
        orders: 320,
        badge: "Nouveau"
    },
    {
        id: 4,
        name: "Chaise de bureau ergonomique",
        category: "Maison & Bureau",
        supplier: "OfficePro Supplies",
        supplierVerified: false,
        price: "$129.99",
        image: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
        rating: 4.3,
        orders: 650,
        badge: null
    },
    {
        id: 1,
        name: "Smartphone Android 128GB",
        category: "Électronique",
        supplier: "TechGlobal Inc.",
        supplierVerified: true,
        price: "$199.99",
        image: "https://images.unsplash.com/photo-1592899677977-9c10ca588bbd?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
        rating: 4.5,
        orders: 1250,
        badge: "Meilleure vente"
    },
    {
        id: 2,
        name: "T-shirt en coton 100%",
        category: "Vêtements",
        supplier: "FashionTextile Co.",
        supplierVerified: true,
        price: "$4.99",
        image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
        rating: 4.2,
        orders: 850,
        badge: "Promotion"
    },
    {
        id: 3,
        name: "Perceuse électrique professionnelle",
        category: "Machinerie",
        supplier: "IndustrialTools Ltd.",
        supplierVerified: true,
        price: "$89.50",
        image: "https://images.unsplash.com/photo-1581094794329-c8112a89af12?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
        rating: 4.8,
        orders: 320,
        badge: "Nouveau"
    },
    {
        id: 4,
        name: "Chaise de bureau ergonomique",
        category: "Maison & Bureau",
        supplier: "OfficePro Supplies",
        supplierVerified: false,
        price: "$129.99",
        image: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
        rating: 4.3,
        orders: 650,
        badge: null
    },
    {
        id: 5,
        name: "Huile d'olive extra vierge 1L",
        category: "Produits alimentaires",
        supplier: "Mediterranean Foods",
        supplierVerified: true,
        price: "$12.99",
        image: "https://images.unsplash.com/photo-1533050487297-09b450131914?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
        rating: 4.7,
        orders: 1200,
        badge: "Bio"
    },
    {
        id: 6,
        name: "Pneus toutes saisons - Lot de 4",
        category: "Automobile",
        supplier: "AutoParts Global",
        supplierVerified: true,
        price: "$299.99",
        image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
        rating: 4.6,
        orders: 180,
        badge: null
    },
    {
        id: 7,
        name: "Crème hydratante visage 50ml",
        category: "Santé & Beauté",
        supplier: "BeautyCare Inc.",
        supplierVerified: true,
        price: "$8.50",
        image: "https://images.unsplash.com/photo-1556228578-9c360e1d8d34?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
        rating: 4.4,
        orders: 950,
        badge: "Choix éditeur"
    },
    {
        id: 8,
        name: "Lampes LED solaires extérieures",
        category: "Maison & Jardin",
        supplier: "HomeLight Solutions",
        supplierVerified: false,
        price: "$24.99",
        image: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
        rating: 4.1,
        orders: 420,
        badge: "Économie d'énergie"
    },
    {
        id: 5,
        name: "Huile d'olive extra vierge 1L",
        category: "Produits alimentaires",
        supplier: "Mediterranean Foods",
        supplierVerified: true,
        price: "$12.99",
        image: "https://images.unsplash.com/photo-1533050487297-09b450131914?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
        rating: 4.7,
        orders: 1200,
        badge: "Bio"
    },
    {
        id: 6,
        name: "Pneus toutes saisons - Lot de 4",
        category: "Automobile",
        supplier: "AutoParts Global",
        supplierVerified: true,
        price: "$299.99",
        image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
        rating: 4.6,
        orders: 180,
        badge: null
    },
    {
        id: 7,
        name: "Crème hydratante visage 50ml",
        category: "Santé & Beauté",
        supplier: "BeautyCare Inc.",
        supplierVerified: true,
        price: "$8.50",
        image: "https://images.unsplash.com/photo-1556228578-9c360e1d8d34?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
        rating: 4.4,
        orders: 950,
        badge: "Choix éditeur"
    },
    {
        id: 8,
        name: "Lampes LED solaires extérieures",
        category: "Maison & Jardin",
        supplier: "HomeLight Solutions",
        supplierVerified: false,
        price: "$24.99",
        image: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
        rating: 4.1,
        orders: 420,
        badge: "Économie d'énergie"
    }
];

// Données des fournisseurs (partagées)
const suppliers = [
    {
        id: 1,
        name: "TechGlobal Inc.",
        location: "Shenzhen, Chine",
        rating: 4.8,
        products: 1250,
        logo: "TG",
        color: "#2196F3"
    },
    {
        id: 2,
        name: "FashionTextile Co.",
        location: "Istanbul, Turquie",
        rating: 4.5,
        products: 850,
        logo: "FT",
        color: "#E91E63"
    },
    {
        id: 3,
        name: "IndustrialTools Ltd.",
        location: "Hambourg, Allemagne",
        rating: 4.9,
        products: 320,
        logo: "IT",
        color: "#FF9800"
    },
    {
        id: 4,
        name: "Mediterranean Foods",
        location: "Athènes, Grèce",
        rating: 4.7,
        products: 1200,
        logo: "MF",
        color: "#4CAF50"
    }
];

// Fonctions communes

// Générer les étoiles de notation
function generateStars(rating) {
    let starsHTML = '';
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 >= 0.5;
    
    for (let i = 1; i <= 5; i++) {
        if (i <= fullStars) {
            starsHTML += '<i class="fas fa-star"></i>';
        } else if (i === fullStars + 1 && hasHalfStar) {
            starsHTML += '<i class="fas fa-star-half-alt"></i>';
        } else {
            starsHTML += '<i class="far fa-star"></i>';
        }
    }
    
    return starsHTML;
}

// Afficher une notification
function showNotification(message, type = 'info') {
    // Supprimer toute notification existante
    const existingNotification = document.querySelector('.notification');
    if (existingNotification) {
        existingNotification.remove();
    }
    
    // Créer la notification
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.innerHTML = `
        <span>${message}</span>
        <button class="notification-close"><i class="fas fa-times"></i></button>
    `;
    
    document.body.appendChild(notification);
    
    // Afficher la notification
    setTimeout(() => {
        notification.classList.add('show');
    }, 10);
    
    // Fermer la notification après 3 secondes
    setTimeout(() => {
        notification.classList.remove('show');
        setTimeout(() => {
            if (notification.parentNode) {
                notification.remove();
            }
        }, 300);
    }, 3000);
    
    // Fermer la notification au clic
    const closeBtn = notification.querySelector('.notification-close');
    closeBtn.addEventListener('click', () => {
        notification.classList.remove('show');
        setTimeout(() => {
            if (notification.parentNode) {
                notification.remove();
            }
        }, 300);
    });
}

// Gestion du logo client
function initLogo() {
    const logoImg = document.querySelector('.logo-img');
    const logoText = document.querySelector('.logo-text');
    
    if (logoImg && logoText) {
        // Vérifier si l'image est chargée
        logoImg.onerror = function() {
            // Si l'image ne se charge pas, cacher l'image et afficher le texte
            logoImg.style.display = 'none';
            logoText.style.display = 'inline';
        };
        
        // Vérifier aussi si l'image a déjà échoué au chargement
        if (logoImg.complete && logoImg.naturalHeight === 0) {
            logoImg.style.display = 'none';
            logoText.style.display = 'inline';
        }
    }
}

// Initialiser le menu mobile
function initMobileMenu() {
    const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
    const mobileMenu = document.querySelector('.mobile-menu');
    const closeMobileMenuBtn = document.querySelector('.close-mobile-menu');
    
    if (!mobileMenuBtn || !mobileMenu) return;
    
    mobileMenuBtn.addEventListener('click', () => {
        mobileMenu.classList.add('active');
        document.body.style.overflow = 'hidden';
    });
    
    if (closeMobileMenuBtn) {
        closeMobileMenuBtn.addEventListener('click', () => {
            mobileMenu.classList.remove('active');
            document.body.style.overflow = 'auto';
        });
    }
    
    // Fermer le menu en cliquant à l'extérieur
    document.addEventListener('click', (event) => {
        if (!mobileMenu.contains(event.target) && !mobileMenuBtn.contains(event.target) && mobileMenu.classList.contains('active')) {
            mobileMenu.classList.remove('active');
            document.body.style.overflow = 'auto';
        }
    });
}

// Initialiser le panier
function initCart() {
    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    updateCartCount();
    
    // Mettre à jour le compteur du panier
    function updateCartCount() {
        const cartCount = document.querySelector('.cart-count');
        if (cartCount) {
            const totalItems = cart.reduce((total, item) => total + item.quantity, 0);
            cartCount.textContent = totalItems;
        }
    }
    
    // Ajouter un produit au panier
    window.addToCart = function(productId) {
        const product = products.find(p => p.id === productId);
        if (!product) return;
        
        // Vérifier si le produit est déjà dans le panier
        const existingItem = cart.find(item => item.id === productId);
        
        if (existingItem) {
            existingItem.quantity += 1;
        } else {
            cart.push({
                id: product.id,
                name: product.name,
                price: product.price,
                image: product.image,
                quantity: 1
            });
        }
        
        // Sauvegarder dans localStorage
        localStorage.setItem('cart', JSON.stringify(cart));
        
        // Mettre à jour le compteur
        updateCartCount();
        
        // Afficher une notification
        showNotification(`"${product.name}" a été ajouté au panier`, 'success');
    }
}

// Initialiser la recherche
function initSearch() {
    const searchInput = document.querySelector('.search-bar input');
    const searchBtn = document.querySelector('.search-btn');
    
    if (!searchInput || !searchBtn) return;
    
    // Recherche au clic sur le bouton
    searchBtn.addEventListener('click', performSearch);
    
    // Recherche avec la touche Entrée
    searchInput.addEventListener('keypress', (event) => {
        if (event.key === 'Enter') {
            performSearch();
        }
    });
    
    function performSearch() {
        const query = searchInput.value.trim();
        
        if (query) {
            // Enregistrer la recherche dans localStorage
            const recentSearches = JSON.parse(localStorage.getItem('recentSearches')) || [];
            recentSearches.unshift(query);
            
            // Garder seulement les 5 dernières recherches
            if (recentSearches.length > 5) {
                recentSearches.pop();
            }
            
            localStorage.setItem('recentSearches', JSON.stringify(recentSearches));
            
            // Rediriger vers la page de résultats
            window.location.href = `products.html?search=${encodeURIComponent(query)}`;
        } else {
            // Afficher une notification d'erreur
            showNotification('Veuillez entrer un terme de recherche', 'error');
        }
    }
}

// Initialiser les styles des notifications
function initNotificationStyles() {
    if (document.querySelector('#notification-styles')) return;
    
    const notificationStyles = document.createElement('style');
    notificationStyles.id = 'notification-styles';
    notificationStyles.textContent = `
        .notification {
            position: fixed;
            top: 20px;
            right: 20px;
            background-color: #4CAF50;
            color: white;
            padding: 15px 20px;
            border-radius: 4px;
            box-shadow: 0 4px 12px rgba(0,0,0,0.15);
            display: flex;
            align-items: center;
            justify-content: space-between;
            min-width: 300px;
            max-width: 400px;
            transform: translateX(150%);
            transition: transform 0.3s ease;
            z-index: 2000;
        }
        
        .notification.show {
            transform: translateX(0);
        }
        
        .notification.error {
            background-color: #f44336;
        }
        
        .notification.warning {
            background-color: #ff9800;
        }
        
        .notification.info {
            background-color: #2196F3;
        }
        
        .notification-close {
            background: none;
            border: none;
            color: white;
            cursor: pointer;
            font-size: 18px;
            margin-left: 15px;
        }
    `;
    
    document.head.appendChild(notificationStyles);
}

// Initialisation commune
document.addEventListener('DOMContentLoaded', function() {
    initLogo();
    initMobileMenu();
    initCart();
    initSearch();
    initNotificationStyles();
});