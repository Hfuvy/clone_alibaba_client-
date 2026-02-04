// products.js - Script spécifique à la page produits

// Variables pour les filtres
let currentCategory = '';
let currentPrice = '';
let currentVerified = '';
let currentSort = 'popular';
let currentPage = 1;
let itemsPerPage = 8;

// Initialiser les produits
function initProducts() {
    // Générer tous les produits
    generateAllProducts();
    
    // Configurer les filtres
    setupFilters();
    
    // Configurer la pagination
    setupPagination();
    
    // Vérifier les paramètres d'URL
    checkUrlParams();
}

// Générer tous les produits
function generateAllProducts() {
    const productsList = document.getElementById('products-list');
    if (!productsList) return;
    
    productsList.innerHTML = '';
    
    // Filtrer les produits
    let filteredProducts = [...products];
    
    // Appliquer les filtres
    filteredProducts = applyFilters(filteredProducts);
    
    // Appliquer le tri
    filteredProducts = sortProducts(filteredProducts);
    
    // Mettre à jour le compteur
    updateProductsCount(filteredProducts.length);
    
    // Pagination
    const startIndex = (currentPage - 1) * itemsPerPage;
    const endIndex = startIndex + itemsPerPage;
    const paginatedProducts = filteredProducts.slice(startIndex, endIndex);
    
    // Générer les produits paginés
    paginatedProducts.forEach(product => {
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
        
        productsList.appendChild(productCard);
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

// Appliquer les filtres
function applyFilters(productList) {
    let filtered = [...productList];
    
    // Filtrer par catégorie
    if (currentCategory) {
        filtered = filtered.filter(product => 
            product.category.toLowerCase().includes(currentCategory.toLowerCase())
        );
    }
    
    // Filtrer par prix
    if (currentPrice) {
        if (currentPrice === '0-50') {
            filtered = filtered.filter(product => {
                const price = parseFloat(product.price.replace('$', ''));
                return price < 50;
            });
        } else if (currentPrice === '50-200') {
            filtered = filtered.filter(product => {
                const price = parseFloat(product.price.replace('$', ''));
                return price >= 50 && price <= 200;
            });
        } else if (currentPrice === '200-500') {
            filtered = filtered.filter(product => {
                const price = parseFloat(product.price.replace('$', ''));
                return price >= 200 && price <= 500;
            });
        } else if (currentPrice === '500+') {
            filtered = filtered.filter(product => {
                const price = parseFloat(product.price.replace('$', ''));
                return price > 500;
            });
        }
    }
    
    // Filtrer par fournisseur vérifié
    if (currentVerified === 'verified') {
        filtered = filtered.filter(product => product.supplierVerified);
    }
    
    return filtered;
}

// Trier les produits
function sortProducts(productList) {
    let sorted = [...productList];
    
    switch(currentSort) {
        case 'price-low':
            sorted.sort((a, b) => {
                const priceA = parseFloat(a.price.replace('$', ''));
                const priceB = parseFloat(b.price.replace('$', ''));
                return priceA - priceB;
            });
            break;
            
        case 'price-high':
            sorted.sort((a, b) => {
                const priceA = parseFloat(a.price.replace('$', ''));
                const priceB = parseFloat(b.price.replace('$', ''));
                return priceB - priceA;
            });
            break;
            
        case 'newest':
            // Pour l'exemple, nous considérons que les ID plus élevés sont plus récents
            sorted.sort((a, b) => b.id - a.id);
            break;
            
        case 'rating':
            sorted.sort((a, b) => b.rating - a.rating);
            break;
            
        case 'popular':
        default:
            sorted.sort((a, b) => b.orders - a.orders);
            break;
    }
    
    return sorted;
}

// Mettre à jour le compteur de produits
function updateProductsCount(total) {
    const productsCount = document.getElementById('products-count');
    if (productsCount) {
        const start = ((currentPage - 1) * itemsPerPage) + 1;
        const end = Math.min(start + itemsPerPage - 1, total);
        productsCount.textContent = `${start}-${end} sur ${total} produits`;
    }
}

// Configurer les filtres
function setupFilters() {
    const applyBtn = document.getElementById('apply-filters');
    const resetBtn = document.getElementById('reset-filters');
    const categoryFilter = document.getElementById('filter-category');
    const priceFilter = document.getElementById('filter-price');
    const verifiedFilter = document.getElementById('filter-verified');
    const sortFilter = document.getElementById('filter-sort');
    const itemsPerPageSelect = document.getElementById('items-per-page');
    
    if (applyBtn) {
        applyBtn.addEventListener('click', () => {
            currentCategory = categoryFilter ? categoryFilter.value : '';
            currentPrice = priceFilter ? priceFilter.value : '';
            currentVerified = verifiedFilter ? verifiedFilter.value : '';
            currentSort = sortFilter ? sortFilter.value : 'popular';
            currentPage = 1;
            
            generateAllProducts();
            updatePagination();
            showNotification('Filtres appliqués avec succès', 'success');
        });
    }
    
    if (resetBtn) {
        resetBtn.addEventListener('click', () => {
            if (categoryFilter) categoryFilter.value = '';
            if (priceFilter) priceFilter.value = '';
            if (verifiedFilter) verifiedFilter.value = '';
            if (sortFilter) sortFilter.value = 'popular';
            
            currentCategory = '';
            currentPrice = '';
            currentVerified = '';
            currentSort = 'popular';
            currentPage = 1;
            
            generateAllProducts();
            updatePagination();
            showNotification('Filtres réinitialisés', 'info');
        });
    }
    
    if (sortFilter) {
        sortFilter.addEventListener('change', () => {
            currentSort = sortFilter.value;
            generateAllProducts();
        });
    }
    
    if (itemsPerPageSelect) {
        itemsPerPageSelect.addEventListener('change', () => {
            const value = itemsPerPageSelect.value;
            itemsPerPage = parseInt(value);
            currentPage = 1;
            generateAllProducts();
            updatePagination();
        });
    }
}

// Configurer la pagination
function setupPagination() {
    const pagination = document.getElementById('products-pagination');
    if (!pagination) return;
    
    updatePagination();
    
    // Gérer les clics sur les boutons de pagination
    pagination.addEventListener('click', (e) => {
        const target = e.target.closest('button');
        if (!target) return;
        
        if (target.classList.contains('prev')) {
            if (currentPage > 1) {
                currentPage--;
                generateAllProducts();
                updatePagination();
            }
        } else if (target.classList.contains('next')) {
            // Pour l'exemple, nous avons 8 produits, donc 1 page
            // Dans une vraie application, vous vérifieriez s'il y a une page suivante
            const totalProducts = products.length;
            const totalPages = Math.ceil(totalProducts / itemsPerPage);
            
            if (currentPage < totalPages) {
                currentPage++;
                generateAllProducts();
                updatePagination();
            }
        } else if (!target.classList.contains('prev') && !target.classList.contains('next')) {
            const pageNum = parseInt(target.textContent);
            if (!isNaN(pageNum)) {
                currentPage = pageNum;
                generateAllProducts();
                updatePagination();
            }
        }
    });
}

// Mettre à jour la pagination
function updatePagination() {
    const pagination = document.getElementById('products-pagination');
    if (!pagination) return;
    
    const totalProducts = products.length;
    const totalPages = Math.ceil(totalProducts / itemsPerPage);
    
    // Générer les boutons de pagination
    let paginationHTML = '';
    
    // Bouton précédent
    paginationHTML += `<button class="prev" ${currentPage === 1 ? 'disabled' : ''}><i class="fas fa-chevron-left"></i></button>`;
    
    // Pages
    for (let i = 1; i <= totalPages; i++) {
        if (i === currentPage) {
            paginationHTML += `<button class="active">${i}</button>`;
        } else {
            paginationHTML += `<button>${i}</button>`;
        }
    }
    
    // Bouton suivant
    paginationHTML += `<button class="next" ${currentPage === totalPages ? 'disabled' : ''}><i class="fas fa-chevron-right"></i></button>`;
    
    pagination.innerHTML = paginationHTML;
}

// Vérifier les paramètres d'URL
function checkUrlParams() {
    const urlParams = new URLSearchParams(window.location.search);
    
    // Catégorie
    const category = urlParams.get('category');
    if (category) {
        const categoryFilter = document.getElementById('filter-category');
        if (categoryFilter) {
            categoryFilter.value = category;
            currentCategory = category;
        }
    }
    
    // Recherche
    const search = urlParams.get('search');
    if (search) {
        const searchInput = document.querySelector('.search-bar input');
        if (searchInput) {
            searchInput.value = decodeURIComponent(search);
        }
        showNotification(`Résultats pour: ${decodeURIComponent(search)}`, 'info');
    }
    
    // Appliquer les filtres si nécessaire
    if (category || search) {
        setTimeout(() => {
            generateAllProducts();
        }, 100);
    }
}

// Afficher les détails d'un produit
function viewProductDetails(productId) {
    window.location.href = `product-details.html?id=${productId}`;
}

// Initialisation spécifique à la page produits
document.addEventListener('DOMContentLoaded', function() {
    initProducts();
});