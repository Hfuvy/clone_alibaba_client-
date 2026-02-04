// services.js - Script spécifique à la page services

// Données des services
const services = [
    {
        id: 1,
        name: "Trade Assurance",
        icon: "fas fa-shield-alt",
        color: "#4CAF50",
        price: "Inclus",
        description: "Protection de vos paiements et garantie de remboursement en cas de problème avec votre commande.",
        buttonText: "En savoir plus"
    },
    {
        id: 2,
        name: "Vérification fournisseurs",
        icon: "fas fa-search",
        color: "#2196F3",
        price: "À partir de $299",
        description: "Audit complet des fournisseurs pour s'assurer de leur fiabilité et capacité de production.",
        buttonText: "Commander"
    },
    {
        id: 3,
        name: "Logistique complète",
        icon: "fas fa-shipping-fast",
        color: "#FF9800",
        price: "Sur devis",
        description: "Gestion complète de la chaîne logistique, du stockage à la livraison finale.",
        buttonText: "Demander un devis"
    },
    {
        id: 4,
        name: "Services juridiques",
        icon: "fas fa-file-contract",
        color: "#9C27B0",
        price: "À partir de $150/h",
        description: "Assistance juridique pour la rédaction de contrats et la résolution de litiges.",
        buttonText: "Contacter"
    },
    {
        id: 5,
        name: "Traduction & communication",
        icon: "fas fa-language",
        color: "#00BCD4",
        price: "À partir de $0.10/mot",
        description: "Services de traduction et assistance à la communication avec les fournisseurs.",
        buttonText: "En savoir plus"
    },
    {
        id: 6,
        name: "Analyse de marché",
        icon: "fas fa-chart-line",
        color: "#F44336",
        price: "À partir de $499",
        description: "Rapports détaillés sur les tendances du marché et opportunités d'affaires.",
        buttonText: "Commander un rapport"
    }
];

// Initialiser la page services
function initServicesPage() {
    // Générer la grille des services
    generateServicesGrid();
}

// Générer la grille des services
function generateServicesGrid() {
    const servicesGrid = document.getElementById('services-grid');
    if (!servicesGrid) return;
    
    servicesGrid.innerHTML = '';
    
    services.forEach(service => {
        const serviceCard = document.createElement('div');
        serviceCard.className = 'service-card';
        
        serviceCard.innerHTML = `
            <div class="service-icon" style="background-color: ${service.color}20; color: ${service.color};">
                <i class="${service.icon}"></i>
            </div>
            <h3>${service.name}</h3>
            <p>${service.description}</p>
            <div class="service-price">${service.price}</div>
            <button class="btn-supplier" data-id="${service.id}">${service.buttonText}</button>
        `;
        
        // Ajouter l'événement de clic
        serviceCard.querySelector('.btn-supplier').addEventListener('click', () => {
            selectService(service);
        });
        
        servicesGrid.appendChild(serviceCard);
    });
}

// Sélectionner un service
function selectService(service) {
    showNotification(`Service sélectionné: ${service.name}`, 'info');
    
    // Selon le service, on pourrait rediriger vers un formulaire de contact ou autre
    if (service.id === 1) {
        // Trade Assurance - plus d'informations
        window.open('#', '_blank');
    } else if (service.id === 2 || service.id === 6) {
        // Commande de service
        const modal = createServiceModal(service);
        document.body.appendChild(modal);
    } else {
        // Contact
        window.location.href = `contact.html?service=${encodeURIComponent(service.name)}`;
    }
}

// Créer un modal pour commander un service
function createServiceModal(service) {
    const modal = document.createElement('div');
    modal.className = 'service-modal';
    modal.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background-color: rgba(0,0,0,0.5);
        display: flex;
        justify-content: center;
        align-items: center;
        z-index: 2000;
    `;
    
    modal.innerHTML = `
        <div class="modal-content" style="
            background-color: white;
            padding: 30px;
            border-radius: 10px;
            max-width: 500px;
            width: 90%;
            max-height: 90vh;
            overflow-y: auto;
        ">
            <div class="modal-header" style="
                display: flex;
                justify-content: space-between;
                align-items: center;
                margin-bottom: 20px;
            ">
                <h2 style="margin: 0; color: #003d7a;">Commander: ${service.name}</h2>
                <button class="close-modal" style="
                    background: none;
                    border: none;
                    font-size: 24px;
                    cursor: pointer;
                    color: #666;
                ">×</button>
            </div>
            <div class="modal-body">
                <p><strong>Prix:</strong> ${service.price}</p>
                <p><strong>Description:</strong> ${service.description}</p>
                
                <form id="service-form" style="margin-top: 20px;">
                    <div class="form-group" style="margin-bottom: 15px;">
                        <label style="display: block; margin-bottom: 5px; font-weight: 500;">Nom complet</label>
                        <input type="text" required style="
                            width: 100%;
                            padding: 10px;
                            border: 1px solid #ddd;
                            border-radius: 4px;
                        ">
                    </div>
                    <div class="form-group" style="margin-bottom: 15px;">
                        <label style="display: block; margin-bottom: 5px; font-weight: 500;">Email</label>
                        <input type="email" required style="
                            width: 100%;
                            padding: 10px;
                            border: 1px solid #ddd;
                            border-radius: 4px;
                        ">
                    </div>
                    <div class="form-group" style="margin-bottom: 15px;">
                        <label style="display: block; margin-bottom: 5px; font-weight: 500;">Entreprise</label>
                        <input type="text" style="
                            width: 100%;
                            padding: 10px;
                            border: 1px solid #ddd;
                            border-radius: 4px;
                        ">
                    </div>
                    <div class="form-group" style="margin-bottom: 20px;">
                        <label style="display: block; margin-bottom: 5px; font-weight: 500;">Message (optionnel)</label>
                        <textarea rows="4" style="
                            width: 100%;
                            padding: 10px;
                            border: 1px solid #ddd;
                            border-radius: 4px;
                        "></textarea>
                    </div>
                    <button type="submit" style="
                        background-color: #ff6a00;
                        color: white;
                        border: none;
                        padding: 12px 24px;
                        border-radius: 4px;
                        font-weight: 600;
                        cursor: pointer;
                        width: 100%;
                    ">Envoyer la demande</button>
                </form>
            </div>
        </div>
    `;
    
    // Fermer le modal
    modal.querySelector('.close-modal').addEventListener('click', () => {
        document.body.removeChild(modal);
    });
    
    // Fermer en cliquant à l'extérieur
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            document.body.removeChild(modal);
        }
    });
    
    // Gérer la soumission du formulaire
    modal.querySelector('#service-form').addEventListener('submit', (e) => {
        e.preventDefault();
        showNotification(`Demande envoyée pour: ${service.name}`, 'success');
        document.body.removeChild(modal);
    });
    
    return modal;
}

// Initialisation spécifique à la page services
document.addEventListener('DOMContentLoaded', function() {
    initServicesPage();
});