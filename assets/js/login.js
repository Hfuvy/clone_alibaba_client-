// login.js - Script spécifique à la page connexion

// Initialiser la page connexion
function initLoginPage() {
    // Configurer le basculement de visibilité du mot de passe
    setupPasswordToggle();
    
    // Configurer le formulaire de connexion
    setupLoginForm();
    
    // Configurer les connexions sociales
    setupSocialLogins();
    
    // Configurer le lien "mot de passe oublié"
    setupForgotPassword();
}

// Configurer le basculement de visibilité du mot de passe
function setupPasswordToggle() {
    const togglePassword = document.getElementById('toggle-password');
    const passwordInput = document.getElementById('password');
    
    if (togglePassword && passwordInput) {
        togglePassword.addEventListener('click', function() {
            const type = passwordInput.getAttribute('type') === 'password' ? 'text' : 'password';
            passwordInput.setAttribute('type', type);
            this.classList.toggle('fa-eye');
            this.classList.toggle('fa-eye-slash');
        });
    }
}

// Configurer le formulaire de connexion
function setupLoginForm() {
    const loginForm = document.getElementById('login-form');
    
    if (loginForm) {
        loginForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const email = document.getElementById('email').value;
            const password = document.getElementById('password').value;
            const remember = document.getElementById('remember').checked;
            
            // Validation simple
            if (!email || !password) {
                showNotification('Veuillez remplir tous les champs', 'error');
                return;
            }
            
            // Simulation de connexion
            showNotification('Connexion en cours...', 'info');
            
            // Simuler un délai de connexion
            setTimeout(() => {
                // Pour l'exemple, nous considérons que la connexion réussit toujours
                // Dans une vraie application, vous vérifieriez les identifiants
                
                // Sauvegarder l'état de connexion
                localStorage.setItem('userLoggedIn', 'true');
                localStorage.setItem('userEmail', email);
                
                if (remember) {
                    localStorage.setItem('rememberMe', 'true');
                }
                
                showNotification('Connexion réussie!', 'success');
                
                // Rediriger vers la page d'accueil
                setTimeout(() => {
                    window.location.href = 'index.html';
                }, 1500);
            }, 1000);
        });
    }
}

// Configurer les connexions sociales
function setupSocialLogins() {
    const googleLogin = document.getElementById('google-login');
    const linkedinLogin = document.getElementById('linkedin-login');
    const facebookLogin = document.getElementById('facebook-login');
    
    if (googleLogin) {
        googleLogin.addEventListener('click', function() {
            showNotification('Connexion avec Google - fonctionnalité à implémenter', 'info');
        });
    }
    
    if (linkedinLogin) {
        linkedinLogin.addEventListener('click', function() {
            showNotification('Connexion avec LinkedIn - fonctionnalité à implémenter', 'info');
        });
    }
    
    if (facebookLogin) {
        facebookLogin.addEventListener('click', function() {
            showNotification('Connexion avec Facebook - fonctionnalité à implémenter', 'info');
        });
    }
}

// Configurer le lien "mot de passe oublié"
function setupForgotPassword() {
    const forgotPasswordLink = document.getElementById('forgot-password');
    
    if (forgotPasswordLink) {
        forgotPasswordLink.addEventListener('click', function(e) {
            e.preventDefault();
            
            // Demander l'email de l'utilisateur
            const email = prompt('Veuillez entrer votre adresse e-mail pour réinitialiser votre mot de passe:');
            
            if (email) {
                // Validation simple de l'email
                if (email.includes('@') && email.includes('.')) {
                    showNotification(`Un email de réinitialisation a été envoyé à ${email}`, 'success');
                    
                    // Dans une vraie application, vous enverriez un email de réinitialisation
                    // Simuler un délai
                    setTimeout(() => {
                        showNotification('Lien de réinitialisation envoyé!', 'success');
                    }, 1000);
                } else {
                    showNotification('Veuillez entrer une adresse e-mail valide', 'error');
                }
            }
        });
    }
}

// Vérifier si l'utilisateur est déjà connecté
function checkIfUserIsLoggedIn() {
    const isLoggedIn = localStorage.getItem('userLoggedIn') === 'true';
    
    if (isLoggedIn) {
        // L'utilisateur est déjà connecté, rediriger vers l'accueil
        showNotification('Vous êtes déjà connecté', 'info');
        setTimeout(() => {
            window.location.href = 'index.html';
        }, 1000);
    }
}

// Initialisation spécifique à la page connexion
document.addEventListener('DOMContentLoaded', function() {
    checkIfUserIsLoggedIn();
    initLoginPage();
});