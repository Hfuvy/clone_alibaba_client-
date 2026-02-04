// contact.js - Script spécifique à la page contact

// Initialiser la page contact
function initContactPage() {
    // Configurer les liens sociaux
    setupSocialLinks();
    
    // Configurer le formulaire de contact
    setupContactForm();
    
    // Vérifier les paramètres d'URL
    checkUrlParams();
}

// Configurer les liens sociaux
function setupSocialLinks() {
    const facebookLink = document.getElementById('facebook-contact');
    const twitterLink = document.getElementById('twitter-contact');
    const linkedinLink = document.getElementById('linkedin-contact');
    const instagramLink = document.getElementById('instagram-contact');
    
    if (facebookLink) {
        facebookLink.addEventListener('click', function(e) {
            e.preventDefault();
            showNotification('Ouverture de Facebook - fonctionnalité à implémenter', 'info');
            // window.open('https://facebook.com/tradepro', '_blank');
        });
    }
    
    if (twitterLink) {
        twitterLink.addEventListener('click', function(e) {
            e.preventDefault();
            showNotification('Ouverture de Twitter - fonctionnalité à implémenter', 'info');
            // window.open('https://twitter.com/tradepro', '_blank');
        });
    }
    
    if (linkedinLink) {
        linkedinLink.addEventListener('click', function(e) {
            e.preventDefault();
            showNotification('Ouverture de LinkedIn - fonctionnalité à implémenter', 'info');
            // window.open('https://linkedin.com/company/tradepro', '_blank');
        });
    }
    
    if (instagramLink) {
        instagramLink.addEventListener('click', function(e) {
            e.preventDefault();
            showNotification('Ouverture d\'Instagram - fonctionnalité à implémenter', 'info');
            // window.open('https://instagram.com/tradepro', '_blank');
        });
    }
}

// Configurer le formulaire de contact
function setupContactForm() {
    const contactForm = document.getElementById('contact-form');
    
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Récupérer les valeurs
            const name = document.getElementById('contact-name').value;
            const email = document.getElementById('contact-email').value;
            const company = document.getElementById('contact-company').value;
            const subject = document.getElementById('contact-subject').value;
            const message = document.getElementById('contact-message').value;
            
            // Validation
            if (!name || !email || !subject || !message) {
                showNotification('Veuillez remplir tous les champs obligatoires', 'error');
                return;
            }
            
            // Validation de l'email
            if (!isValidEmail(email)) {
                showNotification('Veuillez entrer une adresse e-mail valide', 'error');
                return;
            }
            
            // Simulation d'envoi
            showNotification('Envoi du message en cours...', 'info');
            
            // Simuler un délai d'envoi
            setTimeout(() => {
                // Sauvegarder le message (pour l'exemple)
                const contactData = {
                    name,
                    email,
                    company,
                    subject,
                    message,
                    sentAt: new Date().toISOString()
                };
                
                // Récupérer les messages existants
                let savedMessages = JSON.parse(localStorage.getItem('contactMessages')) || [];
                savedMessages.push(contactData);
                localStorage.setItem('contactMessages', JSON.stringify(savedMessages));
                
                showNotification('Message envoyé avec succès! Nous vous répondrons dans les plus brefs délais.', 'success');
                
                // Réinitialiser le formulaire
                contactForm.reset();
            }, 1000);
        });
    }
}

// Vérifier si l'email est valide
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

// Vérifier les paramètres d'URL
function checkUrlParams() {
    const urlParams = new URLSearchParams(window.location.search);
    const service = urlParams.get('service');
    
    if (service) {
        const subjectSelect = document.getElementById('contact-subject');
        if (subjectSelect) {
            subjectSelect.value = 'other';
            
            // Ajouter une note dans le message
            const messageTextarea = document.getElementById('contact-message');
            if (messageTextarea) {
                messageTextarea.value = `Je suis intéressé par le service: ${decodeURIComponent(service)}\n\n`;
            }
        }
    }
}

// Initialisation spécifique à la page contact
document.addEventListener('DOMContentLoaded', function() {
    initContactPage();
});