// Script spécifique aux pages d'authentification
document.addEventListener('DOMContentLoaded', function() {
    // Basculer la visibilité du mot de passe
    const togglePassword = document.getElementById('toggle-password');
    if (togglePassword) {
        togglePassword.addEventListener('click', function() {
            const passwordInput = document.getElementById('password');
            const type = passwordInput.getAttribute('type') === 'password' ? 'text' : 'password';
            passwordInput.setAttribute('type', type);
            this.classList.toggle('fa-eye');
            this.classList.toggle('fa-eye-slash');
        });
    }
    
    // Formulaire de connexion
    const loginForm = document.getElementById('login-form');
    if (loginForm) {
        loginForm.addEventListener('submit', function(e) {
            e.preventDefault();
            // Ici, vous feriez une requête AJAX pour la connexion
            showNotification('Connexion réussie', 'success');
            // Redirection après un délai
            setTimeout(() => {
                window.location.href = 'index.html';
            }, 1500);
        });
    }
    
    // Formulaire d'inscription
    const registerForm = document.getElementById('register-form');
    if (registerForm) {
        registerForm.addEventListener('submit', function(e) {
            e.preventDefault();
            // Ici, vous feriez une requête AJAX pour l'inscription
            showNotification('Compte créé avec succès', 'success');
            // Redirection après un délai
            setTimeout(() => {
                window.location.href = 'index.html';
            }, 1500);
        });
    }
});