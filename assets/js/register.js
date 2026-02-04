// register.js - Script spécifique à la page inscription

// Initialiser la page inscription
function initRegisterPage() {
    // Configurer le basculement de visibilité du mot de passe
    setupPasswordToggle();
    
    // Configurer la vérification de force du mot de passe
    setupPasswordStrength();
    
    // Configurer le formulaire d'inscription
    setupRegisterForm();
    
    // Configurer les inscriptions sociales
    setupSocialRegistrations();
    
    // Vérifier les paramètres d'URL
    checkUrlParams();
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

// Configurer la vérification de force du mot de passe
function setupPasswordStrength() {
    const passwordInput = document.getElementById('password');
    const passwordStrength = document.getElementById('password-strength');
    
    if (passwordInput && passwordStrength) {
        passwordInput.addEventListener('input', function() {
            const password = this.value;
            const strength = checkPasswordStrength(password);
            
            // Mettre à jour l'affichage de force
            updatePasswordStrengthDisplay(strength, passwordStrength);
        });
    }
}

// Vérifier la force du mot de passe
function checkPasswordStrength(password) {
    let score = 0;
    
    // Longueur minimale
    if (password.length >= 8) score++;
    
    // Contient des minuscules
    if (/[a-z]/.test(password)) score++;
    
    // Contient des majuscules
    if (/[A-Z]/.test(password)) score++;
    
    // Contient des chiffres
    if (/[0-9]/.test(password)) score++;
    
    // Contient des caractères spéciaux
    if (/[^A-Za-z0-9]/.test(password)) score++;
    
    return score;
}

// Mettre à jour l'affichage de force du mot de passe
function updatePasswordStrengthDisplay(strength, element) {
    element.innerHTML = '';
    
    const strengthText = ['Très faible', 'Faible', 'Moyen', 'Bon', 'Très bon', 'Excellent'];
    const strengthColors = ['#f44336', '#ff9800', '#ffc107', '#8bc34a', '#4caf50', '#2e7d32'];
    
    // Texte
    const text = document.createElement('span');
    text.textContent = `Force: ${strengthText[strength]}`;
    text.style.color = strengthColors[strength];
    text.style.fontSize = '12px';
    element.appendChild(text);
    
    // Barre de progression
    const barContainer = document.createElement('div');
    barContainer.style.width = '100%';
    barContainer.style.height = '5px';
    barContainer.style.backgroundColor = '#eee';
    barContainer.style.marginTop = '5px';
    barContainer.style.borderRadius = '3px';
    barContainer.style.overflow = 'hidden';
    
    const bar = document.createElement('div');
    bar.style.width = `${(strength / 5) * 100}%`;
    bar.style.height = '100%';
    bar.style.backgroundColor = strengthColors[strength];
    bar.style.transition = 'width 0.3s ease';
    
    barContainer.appendChild(bar);
    element.appendChild(barContainer);
}

// Configurer le formulaire d'inscription
function setupRegisterForm() {
    const registerForm = document.getElementById('register-form');
    const passwordInput = document.getElementById('password');
    const confirmPasswordInput = document.getElementById('confirm-password');
    
    if (registerForm) {
        registerForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Récupérer les valeurs
            const firstName = document.getElementById('first-name').value;
            const lastName = document.getElementById('last-name').value;
            const email = document.getElementById('email').value;
            const password = passwordInput.value;
            const confirmPassword = confirmPasswordInput.value;
            const company = document.getElementById('company').value;
            const phone = document.getElementById('phone').value;
            const country = document.getElementById('country').value;
            const userType = document.getElementById('user-type').value;
            const terms = document.getElementById('terms').checked;
            
            // Validation
            if (!firstName || !lastName || !email || !password || !confirmPassword || 
                !company || !phone || !country || !userType || !terms) {
                showNotification('Veuillez remplir tous les champs obligatoires', 'error');
                return;
            }
            
            // Validation de l'email
            if (!isValidEmail(email)) {
                showNotification('Veuillez entrer une adresse e-mail valide', 'error');
                return;
            }
            
            // Validation du mot de passe
            if (password.length < 8) {
                showNotification('Le mot de passe doit contenir au moins 8 caractères', 'error');
                return;
            }
            
            // Vérifier que les mots de passe correspondent
            if (password !== confirmPassword) {
                showNotification('Les mots de passe ne correspondent pas', 'error');
                return;
            }
            
            // Vérifier la force du mot de passe
            const strength = checkPasswordStrength(password);
            if (strength < 3) {
                showNotification('Le mot de passe est trop faible. Utilisez des majuscules, minuscules, chiffres et caractères spéciaux', 'warning');
                return;
            }
            
            // Simulation d'inscription
            showNotification('Inscription en cours...', 'info');
            
            // Simuler un délai d'inscription
            setTimeout(() => {
                // Sauvegarder les informations utilisateur
                const userData = {
                    firstName,
                    lastName,
                    email,
                    company,
                    phone,
                    country,
                    userType,
                    registeredAt: new Date().toISOString()
                };
                
                localStorage.setItem('userData', JSON.stringify(userData));
                localStorage.setItem('userLoggedIn', 'true');
                
                showNotification('Inscription réussie!', 'success');
                
                // Rediriger vers la page d'accueil
                setTimeout(() => {
                    window.location.href = 'index.html';
                }, 1500);
            }, 1000);
        });
    }
    
    // Vérifier la correspondance des mots de passe en temps réel
    if (confirmPasswordInput) {
        confirmPasswordInput.addEventListener('input', function() {
            const password = passwordInput.value;
            const confirmPassword = this.value;
            
            if (confirmPassword && password !== confirmPassword) {
                this.style.borderColor = '#f44336';
            } else {
                this.style.borderColor = '#ddd';
            }
        });
    }
}

// Vérifier si l'email est valide
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

// Configurer les inscriptions sociales
function setupSocialRegistrations() {
    const googleRegister = document.getElementById('google-register');
    const linkedinRegister = document.getElementById('linkedin-register');
    
    if (googleRegister) {
        googleRegister.addEventListener('click', function() {
            showNotification('Inscription avec Google - fonctionnalité à implémenter', 'info');
        });
    }
    
    if (linkedinRegister) {
        linkedinRegister.addEventListener('click', function() {
            showNotification('Inscription avec LinkedIn - fonctionnalité à implémenter', 'info');
        });
    }
}

// Vérifier les paramètres d'URL
function checkUrlParams() {
    const urlParams = new URLSearchParams(window.location.search);
    const userType = urlParams.get('type');
    
    if (userType) {
        const userTypeSelect = document.getElementById('user-type');
        if (userTypeSelect) {
            userTypeSelect.value = userType;
        }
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

// Initialisation spécifique à la page inscription
document.addEventListener('DOMContentLoaded', function() {
    checkIfUserIsLoggedIn();
    initRegisterPage();
});