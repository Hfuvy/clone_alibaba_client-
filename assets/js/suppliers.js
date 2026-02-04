// suppliers.js - Script spécifique à la page fournisseurs

// Variables
let filteredSuppliers = [...suppliers];
let currentPage = 1;
const itemsPerPage = 6;

// Initialiser la page fournisseurs
function initSuppliersPage() {
    // Générer la liste des fournisseurs
    generateSuppliersList();
    
    // Configurer les filtres
    setupFilters();
    
    // Configurer la pagination
    setupPagination();
}

// Générer la liste des fournisseurs
function generateSuppliersList() {
    const suppliersList = document.getElementById('suppliers-list');
    if (!suppliersList) return;
    
    suppliersList.innerHTML = '';
    
    // Appliquer les filtres
    applyFilters();
    
    // Pagination
    const startIndex = (currentPage - 1) * itemsPerPage;
    const endIndex = startIndex + itemsPerPage;
    const paginatedSuppliers = filteredSuppliers.slice(startIndex, endIndex);
    
    // Générer les fournisseurs paginés
    paginatedSuppliers.forEach(supplier => {
        const supplierCard = document.createElement('div');
        supplierCard.className = 'supplier-card-page';
        
        supplierCard.innerHTML = `
            <div class="supplier-logo-page" style="background-color: ${supplier.color}">
                <span>${supplier.logo}</span>
            </div>
            <div class="supplier-info-page">
                <div class="supplier-header">
                    <h3>${supplier.name}</h3>
                    <span class="supplier-verified">
                        <i class="fas fa-check-circle"></i> Vérifié
                    </span>
                </div>
                <div class="supplier-description">
                    Fournisseur leader en ${supplier.name.includes('Tech') ? 'produits électroniques' : 
                                          supplier.name.includes('Fashion') ? 'vêtements et textiles' : 
                                          supplier.name.includes('Industrial') ? 'outils industriels' : 
                                          supplier.name.includes('Mediterranean') ? 'produits alimentaires' : 
                                          'produits de qualité'} avec plus de ${Math.floor(supplier.products / 100)}00 produits.
                </div>
                <div class="supplier-stats">
                    <div class="stat-item">
                        <span class="stat-value">${supplier.rating}/5</span>
                        <span class="stat-label">Note</span>
                    </div>
                    <div class="stat-item">
                        <span class="stat-value">${supplier.products}</span>
                        <span class="stat-label">Produits</span>
                    </div>
                    <div class="stat-item">
                        <span class="stat-value">${Math.floor(supplier.rating * 10)}%</span>
                        <span class="stat-label">Taux réponse</span>
                    </div>
                </div>
                <button class="btn-supplier" data-id="${supplier.id}">Voir le profil</button>
            </div>
        `;
        
        suppliersList.appendChild(supplierCard);
    });
    
    // Ajouter les événements aux boutons
    document.querySelectorAll('.btn-supplier').forEach(button => {
        button.addEventListener('click', function() {
            const supplierId = parseInt(this.getAttribute('data-id'));
            viewSupplierProfile(supplierId);
        });
    });
}

// Appliquer les filtres
function applyFilters() {
    filteredSuppliers = [...suppliers];
    
    // Vérifier les filtres
    const verifiedOnly = document.getElementById('verified-only');
    const goldSupplier = document.getElementById('gold-supplier');
    const assessedSupplier = document.getElementById('assessed-supplier');
    
    // Pour l'exemple, nous simulons les filtres
    // Dans une vraie application, chaque fournisseur aurait ces attributs
    if (verifiedOnly && verifiedOnly.checked) {
        // Tous nos fournisseurs sont vérifiés dans l'exemple
        filteredSuppliers = filteredSuppliers.filter(supplier => 
            supplier.name.includes('Tech') || 
            supplier.name.includes('Fashion') || 
            supplier.name.includes('Industrial') || 
            supplier.name.includes('Mediterranean')
        );
    }
    
    if (goldSupplier && goldSupplier.checked) {
        // Simuler les fournisseurs Gold
        filteredSuppliers = filteredSuppliers.filter(supplier => 
            supplier.rating >= 4.5
        );
    }
    
    if (assessedSupplier && assessedSupplier.checked) {
        // Simuler les fournisseurs évalués
        filteredSuppliers = filteredSuppliers.filter(supplier => 
            supplier.products > 500
        );
    }
}

// Configurer les filtres
function setupFilters() {
    const filterCheckboxes = document.querySelectorAll('.filter-checkbox input');
    
    filterCheckboxes.forEach(checkbox => {
        checkbox.addEventListener('change', () => {
            currentPage = 1;
            generateSuppliersList();
            updatePagination();
            showNotification('Filtres appliqués', 'info');
        });
    });
}

// Configurer la pagination
function setupPagination() {
    const pagination = document.getElementById('suppliers-pagination');
    if (!pagination) return;
    
    updatePagination();
    
    // Gérer les clics sur les boutons de pagination
    pagination.addEventListener('click', (e) => {
        const target = e.target.closest('button');
        if (!target) return;
        
        if (target.classList.contains('prev')) {
            if (currentPage > 1) {
                currentPage--;
                generateSuppliersList();
                updatePagination();
            }
        } else if (target.classList.contains('next')) {
            const totalPages = Math.ceil(filteredSuppliers.length / itemsPerPage);
            
            if (currentPage < totalPages) {
                currentPage++;
                generateSuppliersList();
                updatePagination();
            }
        } else if (!target.classList.contains('prev') && !target.classList.contains('next')) {
            const pageNum = parseInt(target.textContent);
            if (!isNaN(pageNum)) {
                currentPage = pageNum;
                generateSuppliersList();
                updatePagination();
            }
        }
    });
}

// Mettre à jour la pagination
function updatePagination() {
    const pagination = document.getElementById('suppliers-pagination');
    if (!pagination) return;
    
    const totalPages = Math.ceil(filteredSuppliers.length / itemsPerPage);
    
    // Générer les boutons de pagination
    let paginationHTML = '';
    
    // Bouton précédent
    paginationHTML += `<button class="prev" ${currentPage === 1 ? 'disabled' : ''}><i class="fas fa-chevron-left"></i></button>`;
    
    // Pages
    const maxPagesToShow = 5;
    let startPage = Math.max(1, currentPage - Math.floor(maxPagesToShow / 2));
    let endPage = Math.min(totalPages, startPage + maxPagesToShow - 1);
    
    // Ajuster si nous sommes près du début
    if (endPage - startPage + 1 < maxPagesToShow) {
        startPage = Math.max(1, endPage - maxPagesToShow + 1);
    }
    
    for (let i = startPage; i <= endPage; i++) {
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

// Afficher le profil d'un fournisseur
function viewSupplierProfile(supplierId) {
    showNotification(`Redirection vers le profil du fournisseur`, 'info');
    // Dans une vraie application:
    // window.location.href = `supplier-profile.html?id=${supplierId}`;
}

// Initialisation spécifique à la page fournisseurs
document.addEventListener('DOMContentLoaded', function() {
    initSuppliersPage();
});