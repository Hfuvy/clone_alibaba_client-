// about.js - Script spécifique à la page à propos

// Données de l'équipe
const teamMembers = [
    {
        id: 1,
        name: "Jean Dupont",
        position: "PDG & Fondateur",
        image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
        description: "15+ ans d'expérience dans le commerce international"
    },
    {
        id: 2,
        name: "Marie Laurent",
        position: "Directrice des Opérations",
        image: "https://images.unsplash.com/photo-1494790108755-2616b786d4d9?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
        description: "Expertise en logistique et chaîne d'approvisionnement"
    },
    {
        id: 3,
        name: "Thomas Martin",
        position: "Directeur Technologique",
        image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
        description: "Architecte de notre plateforme technologique"
    },
    {
        id: 4,
        name: "Sophie Bernard",
        position: "Directrice Marketing",
        image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
        description: "Spécialiste en croissance et développement marché"
    }
];

// Données des statistiques
const statistics = [
    {
        id: 1,
        number: "10M+",
        label: "Produits"
    },
    {
        id: 2,
        number: "200+",
        label: "Pays"
    },
    {
        id: 3,
        number: "5M+",
        label: "Utilisateurs"
    },
    {
        id: 4,
        number: "13",
        label: "Années d'expérience"
    }
];

// Initialiser la page à propos
function initAboutPage() {
    // Générer la grille de l'équipe
    generateTeamGrid();
    
    // Générer la grille des statistiques
    generateStatsGrid();
    
    // Configurer les animations des statistiques
    setupStatsAnimations();
}

// Générer la grille de l'équipe
function generateTeamGrid() {
    const teamGrid = document.getElementById('team-grid');
    if (!teamGrid) return;
    
    teamGrid.innerHTML = '';
    
    teamMembers.forEach(member => {
        const teamMember = document.createElement('div');
        teamMember.className = 'team-member';
        
        teamMember.innerHTML = `
            <img src="${member.image}" alt="${member.name}">
            <h4>${member.name}</h4>
            <p class="position">${member.position}</p>
            <p>${member.description}</p>
        `;
        
        teamGrid.appendChild(teamMember);
    });
}

// Générer la grille des statistiques
function generateStatsGrid() {
    const statsGrid = document.getElementById('stats-grid');
    if (!statsGrid) return;
    
    statsGrid.innerHTML = '';
    
    statistics.forEach(stat => {
        const statBox = document.createElement('div');
        statBox.className = 'stat-box';
        statBox.setAttribute('data-number', stat.number);
        
        statBox.innerHTML = `
            <div class="number">0</div>
            <div class="label">${stat.label}</div>
        `;
        
        statsGrid.appendChild(statBox);
    });
}

// Configurer les animations des statistiques
function setupStatsAnimations() {
    const statBoxes = document.querySelectorAll('.stat-box');
    
    // Observer l'intersection pour déclencher l'animation
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const statBox = entry.target;
                const targetNumber = statBox.getAttribute('data-number');
                animateNumber(statBox.querySelector('.number'), targetNumber);
                observer.unobserve(statBox);
            }
        });
    }, {
        threshold: 0.5
    });
    
    statBoxes.forEach(box => {
        observer.observe(box);
    });
}

// Animer les nombres
function animateNumber(element, targetNumber) {
    const cleanNumber = targetNumber.replace(/[^0-9]/g, '');
    const suffix = targetNumber.replace(/[0-9]/g, '');
    
    let currentNumber = 0;
    const target = parseInt(cleanNumber);
    const duration = 2000; // 2 secondes
    const increment = target / (duration / 16); // 60fps
    
    const timer = setInterval(() => {
        currentNumber += increment;
        
        if (currentNumber >= target) {
            currentNumber = target;
            clearInterval(timer);
        }
        
        // Formater le nombre
        let displayNumber;
        if (target >= 1000000) {
            displayNumber = (currentNumber / 1000000).toFixed(1).replace('.0', '') + 'M';
        } else if (target >= 1000) {
            displayNumber = (currentNumber / 1000).toFixed(1).replace('.0', '') + 'K';
        } else {
            displayNumber = Math.floor(currentNumber);
        }
        
        element.textContent = displayNumber + suffix;
    }, 16);
}

// Initialisation spécifique à la page à propos
document.addEventListener('DOMContentLoaded', function() {
    initAboutPage();
});