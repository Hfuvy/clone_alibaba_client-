// Script spécifique à la page contact
document.addEventListener('DOMContentLoaded', function() {
    // Formulaire de contact
    const contactForm = document.getElementById('contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            // Ici, vous feriez une requête AJAX pour envoyer le message
            showNotification('Message envoyé avec succès', 'success');
            contactForm.reset();
        });
    }
});