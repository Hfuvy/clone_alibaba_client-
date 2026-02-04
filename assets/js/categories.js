// categories.js - Script spécifique à la page catégories

// Données des catégories
const categories = [
    {
        id: 1,
        name: "Électronique",
        icon: "fas fa-mobile-alt",
        color: "#2196F3",
        count: 12450,
        description: "Téléphones, ordinateurs, accessoires"
    },
    {
        id: 2,
        name: "Vêtements & Textiles",
        icon: "fas fa-tshirt",
        color: "#E91E63",
        count: 8720,
        description: "Mode homme, femme, enfants"
    },
    {
        id: 3,
        name: "Machinerie",
        icon: "fas fa-industry",
        color: "#FF9800",
        count: 3210,
        description: "Équipements industriels"
    },
    {
        id: 4,
        name: "Maison & Jardin",
        icon: "fas fa-home",
        color: "#4CAF50",
        count: 5890,
        description: "Meubles, décoration, extérieur"
    },
    {
        id: 5,
        name: "Automobile",
        icon: "fas fa-car",
        color: "#9C27B0",
        count: 4560,
        description: "Pièces et accessoires"
    },
    {
        id: 6,
        name: "Santé & Beauté",
        icon: "fas fa-heartbeat",
        color: "#F44336",
        count: 3780,
        description: "Produits cosmétiques, bien-être"
    },
    {
        id: 7,
        name: "Produits alimentaires",
        icon: "fas fa-utensils",
        color: "#FFC107",
        count: 2940,
        description: "Aliments, boissons, ingrédients"
    },
    {
        id: 8,
        name: "Bijoux & Accessoires",
        icon: "fas fa-gem",
        color: "#00BCD4",
        count: 1850,
        description: "Bijoux, montres, accessoires"
    },
    {
        id: 9,
        name: "Sports & Loisirs",
        icon: "fas fa-futbol",
        color: "#8BC34A",
        count: 2310,
        description: "Équipements sportifs, jeux"
    },
    {
        id: 10,
        name: "Éducation & Bureau",
        icon: "fas fa-book",
        color: "#795548",
        count: 1670,
        description: "Fournitures, livres, matériel"
    },
    {
        id: 11,
        name: "Outils & Matériaux",
        icon: "fas fa-tools",
        color: "#607D8B",
        count: 3450,
        description: "Outils, matériaux de construction"
    },
    {
        id: 12,
        name: "Jouets & Bébés",
        icon: "fas fa-child",
        color: "#FF5722",
        count: 1920,
        description: "Jouets, articles pour bébés"
    }
];

// Initialiser la page catégories
function initCategoriesPage() {
    // Générer la grille des catégories
    generateCategoriesGrid();
}

// Générer la grille des catégories
function generateCategoriesGrid() {
    const categoriesGrid = document.getElementById('categories-grid');
    if (!categoriesGrid) return;
    
    categoriesGrid.innerHTML = '';
    
    categories.forEach(category => {
        const categoryCard = document.createElement('div');
        categoryCard.className = 'category-card-page';
        
        categoryCard.innerHTML = `
            <div class="category-icon-page" style="background-color: ${category.color}20; color: ${category.color};">
                <i class="${category.icon}"></i>
            </div>
            <h3>${category.name}</h3>
            <p>${category.description}</p>
            <div class="category-count">${category.count.toLocaleString()} produits</div>
        `;
        
        // Ajouter l'événement de clic
        categoryCard.addEventListener('click', () => {
            viewCategoryProducts(category);
        });
        
        categoriesGrid.appendChild(categoryCard);
    });
}

// Afficher les produits d'une catégorie
function viewCategoryProducts(category) {
    showNotification(`Redirection vers les produits de la catégorie: ${category.name}`, 'info');
    // Rediriger vers la page produits avec filtre de catégorie
    window.location.href = `products.html?category=${encodeURIComponent(category.name)}`;
}

// Initialisation spécifique à la page catégories
document.addEventListener('DOMContentLoaded', function() {
    initCategoriesPage();
});