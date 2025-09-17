// RTRWH Assessment - Authentication System
// Login, Registration, and Session Management

class AuthenticationManager {
    constructor() {
        this.currentUser = null;
        this.init();
        this.setupEventListeners();
    }

    init() {
        // Check for existing session
        this.checkExistingSession();
        
        // Initialize password strength checker
        this.initPasswordStrength();
        
        // Show demo credentials initially
        this.showDemoCredentials();
    }

    checkExistingSession() {
        const sessionData = localStorage.getItem('rtrwh_session');
        if (sessionData) {
            try {
                const session = JSON.parse(sessionData);
                if (this.isValidSession(session)) {
                    this.currentUser = session.user;
                    // Auto redirect to main app if valid session exists
                    if (window.location.pathname.includes('login.html')) {
                        window.location.href = 'index.html';
                    }
                } else {
                    localStorage.removeItem('rtrwh_session');
                }
            } catch (error) {
                localStorage.removeItem('rtrwh_session');
            }
        }
    }

    isValidSession(session) {
        if (!session || !session.user || !session.expires) return false;
        return new Date().getTime() < session.expires;
    }

    setupEventListeners() {
        // Add some delay to ensure DOM is ready
        setTimeout(() => {
            // Login form
            const loginForm = document.getElementById('loginFormElement');
            if (loginForm) {
                console.log('Login form found, adding event listener');
                loginForm.addEventListener('submit', (e) => {
                    e.preventDefault();
                    console.log('Login form submitted');
                    this.handleLogin(e.target);
                });
            } else {
                console.warn('Login form not found');
            }

            // Registration form
            const registerForm = document.getElementById('registerFormElement');
            if (registerForm) {
                registerForm.addEventListener('submit', (e) => {
                    e.preventDefault();
                    this.handleRegistration(e.target);
                });
            }

            // Forgot password form
            const forgotForm = document.getElementById('forgotPasswordFormElement');
            if (forgotForm) {
                forgotForm.addEventListener('submit', (e) => {
                    e.preventDefault();
                    this.handleForgotPassword(e.target);
                });
            }

            // Password strength monitoring
            const passwordField = document.getElementById('registerPassword');
            if (passwordField) {
                passwordField.addEventListener('input', (e) => {
                    this.updatePasswordStrength(e.target.value);
                });
            }

            // Forgot password link
            const forgotLink = document.querySelector('.forgot-password');
            if (forgotLink) {
                forgotLink.addEventListener('click', (e) => {
                    e.preventDefault();
                    showForgotPassword();
                });
            }
        }, 500); // 500ms delay to ensure DOM is ready
    }

    async handleLogin(form) {
        const formData = new FormData(form);
        const email = formData.get('email');
        const password = formData.get('password');
        const rememberMe = formData.get('rememberMe') === 'on';

        // Show loading state
        const submitBtn = form.querySelector('button[type="submit"]');
        this.setButtonLoading(submitBtn, true);

        // Clear previous messages
        this.clearMessages();

        try {
            // Simulate API call delay
            await this.delay(1500);

            // Demo authentication logic
            const loginResult = this.authenticateUser(email, password);
            
            if (loginResult.success) {
                this.showMessage('success', 'Login successful! Redirecting...', 'fas fa-check-circle');
                
                // Create session
                this.createSession(loginResult.user, rememberMe);
                
                // Redirect after short delay
                setTimeout(() => {
                    window.location.href = 'index.html';
                }, 1000);
                
            } else {
                this.showMessage('error', loginResult.message, 'fas fa-exclamation-circle');
            }
            
        } catch (error) {
            this.showMessage('error', 'An error occurred. Please try again.', 'fas fa-exclamation-triangle');
        } finally {
            this.setButtonLoading(submitBtn, false);
        }
    }

    async handleRegistration(form) {
        const formData = new FormData(form);
        const userData = {
            firstName: formData.get('firstName'),
            lastName: formData.get('lastName'),
            email: formData.get('email'),
            phone: formData.get('phone'),
            userType: formData.get('userType'),
            password: formData.get('password'),
            confirmPassword: formData.get('confirmPassword')
        };

        // Show loading state
        const submitBtn = form.querySelector('button[type="submit"]');
        this.setButtonLoading(submitBtn, true);

        // Clear previous messages
        this.clearMessages();

        try {
            // Validate form data
            const validation = this.validateRegistration(userData);
            
            if (!validation.valid) {
                this.showMessage('error', validation.message, 'fas fa-exclamation-circle');
                return;
            }

            // Simulate API call delay
            await this.delay(2000);

            // Demo registration logic
            const registrationResult = this.registerUser(userData);
            
            if (registrationResult.success) {
                this.showMessage('success', 'Account created successfully! Please check your email for verification.', 'fas fa-check-circle');
                
                // Switch to login form after success
                setTimeout(() => {
                    showLogin();
                    this.showMessage('success', 'Account created! You can now login with your credentials.', 'fas fa-info-circle');
                }, 2000);
                
            } else {
                this.showMessage('error', registrationResult.message, 'fas fa-exclamation-circle');
            }
            
        } catch (error) {
            this.showMessage('error', 'Registration failed. Please try again.', 'fas fa-exclamation-triangle');
        } finally {
            this.setButtonLoading(submitBtn, false);
        }
    }

    async handleForgotPassword(form) {
        const formData = new FormData(form);
        const email = formData.get('email');

        // Show loading state
        const submitBtn = form.querySelector('button[type="submit"]');
        this.setButtonLoading(submitBtn, true);

        // Clear previous messages
        this.clearMessages();

        try {
            // Simulate API call delay
            await this.delay(1500);

            // Demo forgot password logic
            const resetResult = this.sendPasswordReset(email);
            
            if (resetResult.success) {
                this.showMessage('success', 'Password reset link sent to your email. Please check your inbox.', 'fas fa-check-circle');
                
                // Switch back to login after success
                setTimeout(() => {
                    showLogin();
                }, 3000);
                
            } else {
                this.showMessage('error', resetResult.message, 'fas fa-exclamation-circle');
            }
            
        } catch (error) {
            this.showMessage('error', 'Failed to send reset email. Please try again.', 'fas fa-exclamation-triangle');
        } finally {
            this.setButtonLoading(submitBtn, false);
        }
    }

    authenticateUser(email, password) {
        // Demo authentication - In production, this would call a real API
        const demoUsers = {
            'demo@cgwb.gov.in': {
                password: 'Demo@2024',
                user: {
                    id: 1,
                    email: 'demo@cgwb.gov.in',
                    firstName: 'Demo',
                    lastName: 'User',
                    userType: 'individual',
                    role: 'user'
                }
            },
            'admin@cgwb.gov.in': {
                password: 'Admin@2024',
                user: {
                    id: 2,
                    email: 'admin@cgwb.gov.in',
                    firstName: 'CGWB',
                    lastName: 'Administrator',
                    userType: 'government',
                    role: 'admin'
                }
            },
            'test@example.com': {
                password: 'Test@123',
                user: {
                    id: 3,
                    email: 'test@example.com',
                    firstName: 'Test',
                    lastName: 'User',
                    userType: 'individual',
                    role: 'user'
                }
            }
        };

        const userAccount = demoUsers[email];
        
        if (!userAccount) {
            return {
                success: false,
                message: 'Email address not found. Please check your email or create a new account.'
            };
        }

        if (userAccount.password !== password) {
            return {
                success: false,
                message: 'Invalid password. Please try again or use "Forgot Password" to reset.'
            };
        }

        return {
            success: true,
            user: userAccount.user
        };
    }

    validateRegistration(userData) {
        // Basic validation
        if (!userData.firstName.trim()) {
            return { valid: false, message: 'First name is required.' };
        }

        if (!userData.lastName.trim()) {
            return { valid: false, message: 'Last name is required.' };
        }

        if (!this.isValidEmail(userData.email)) {
            return { valid: false, message: 'Please enter a valid email address.' };
        }

        if (!this.isValidPhone(userData.phone)) {
            return { valid: false, message: 'Please enter a valid 10-digit phone number.' };
        }

        if (!userData.userType) {
            return { valid: false, message: 'Please select a user type.' };
        }

        if (!this.isValidPassword(userData.password)) {
            return { valid: false, message: 'Password must be at least 8 characters with uppercase, lowercase, number, and special character.' };
        }

        if (userData.password !== userData.confirmPassword) {
            return { valid: false, message: 'Passwords do not match.' };
        }

        return { valid: true };
    }

    registerUser(userData) {
        // Demo registration - In production, this would call a real API
        
        // Check if email already exists (demo check)
        const existingEmails = ['demo@cgwb.gov.in', 'admin@cgwb.gov.in'];
        if (existingEmails.includes(userData.email)) {
            return {
                success: false,
                message: 'Email address already registered. Please use a different email or login.'
            };
        }

        // Simulate successful registration
        return {
            success: true,
            message: 'Account created successfully!'
        };
    }

    sendPasswordReset(email) {
        // Demo password reset - In production, this would call a real API
        if (!this.isValidEmail(email)) {
            return {
                success: false,
                message: 'Please enter a valid email address.'
            };
        }

        // Simulate sending reset email
        return {
            success: true,
            message: 'Reset link sent successfully!'
        };
    }

    createSession(user, rememberMe) {
        const expirationTime = rememberMe ? 
            new Date().getTime() + (30 * 24 * 60 * 60 * 1000) : // 30 days
            new Date().getTime() + (24 * 60 * 60 * 1000);        // 24 hours

        const sessionData = {
            user: user,
            expires: expirationTime,
            created: new Date().getTime()
        };

        localStorage.setItem('rtrwh_session', JSON.stringify(sessionData));
        this.currentUser = user;
    }

    logout() {
        localStorage.removeItem('rtrwh_session');
        this.currentUser = null;
        window.location.href = 'login.html';
    }

    getCurrentUser() {
        return this.currentUser;
    }

    isLoggedIn() {
        return this.currentUser !== null;
    }

    // Utility functions
    isValidEmail(email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    }

    isValidPhone(phone) {
        const phoneRegex = /^[6-9]\d{9}$/;
        return phoneRegex.test(phone);
    }

    isValidPassword(password) {
        // At least 8 characters, 1 uppercase, 1 lowercase, 1 number, 1 special character
        const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;
        return passwordRegex.test(password);
    }

    calculatePasswordStrength(password) {
        let score = 0;
        
        // Length check
        if (password.length >= 8) score += 1;
        if (password.length >= 12) score += 1;
        
        // Character variety
        if (/[a-z]/.test(password)) score += 1;
        if (/[A-Z]/.test(password)) score += 1;
        if (/[0-9]/.test(password)) score += 1;
        if (/[^A-Za-z0-9]/.test(password)) score += 1;
        
        // Bonus for good length
        if (password.length >= 16) score += 1;
        
        return Math.min(score, 6);
    }

    updatePasswordStrength(password) {
        const strengthBar = document.querySelector('.strength-bar');
        const strengthText = document.querySelector('.strength-text');
        
        if (!strengthBar || !strengthText) return;
        
        const strength = this.calculatePasswordStrength(password);
        
        // Remove existing classes
        strengthBar.classList.remove('weak', 'medium', 'strong');
        
        if (strength <= 2) {
            strengthBar.classList.add('weak');
            strengthText.textContent = 'Weak password';
        } else if (strength <= 4) {
            strengthBar.classList.add('medium');
            strengthText.textContent = 'Medium strength';
        } else {
            strengthBar.classList.add('strong');
            strengthText.textContent = 'Strong password';
        }
    }

    initPasswordStrength() {
        const passwordField = document.getElementById('registerPassword');
        if (passwordField) {
            passwordField.addEventListener('input', (e) => {
                this.updatePasswordStrength(e.target.value);
            });
        }
    }

    setButtonLoading(button, loading) {
        if (loading) {
            button.classList.add('loading');
            button.disabled = true;
            button.dataset.originalText = button.innerHTML;
            button.innerHTML = '<div class="loading"></div> Processing...';
        } else {
            button.classList.remove('loading');
            button.disabled = false;
            if (button.dataset.originalText) {
                button.innerHTML = button.dataset.originalText;
            }
        }
    }

    showMessage(type, message, iconClass) {
        // Remove existing messages
        this.clearMessages();
        
        const messageDiv = document.createElement('div');
        messageDiv.className = `auth-message ${type}`;
        messageDiv.innerHTML = `<i class="${iconClass}"></i> ${message}`;
        
        // Insert at the top of the current form
        const activeForm = document.querySelector('.auth-form-container:not(.hidden)');
        if (activeForm) {
            const form = activeForm.querySelector('.auth-form');
            form.insertBefore(messageDiv, form.firstChild);
        }
    }

    clearMessages() {
        const messages = document.querySelectorAll('.auth-message');
        messages.forEach(msg => msg.remove());
    }

    showDemoCredentials() {
        const demoCredentials = document.getElementById('demoCredentials');
        if (demoCredentials) {
            // Show demo credentials for 10 seconds, then hide
            setTimeout(() => {
                if (demoCredentials) {
                    demoCredentials.style.display = 'none';
                }
            }, 10000);
        }
    }

    delay(ms) {
        return new Promise(resolve => setTimeout(resolve, ms));
    }
}

// Form switching functions
function showLogin() {
    document.getElementById('loginForm').classList.remove('hidden');
    document.getElementById('registerForm').classList.add('hidden');
    document.getElementById('forgotPasswordForm').classList.add('hidden');
    
    // Clear any messages
    setTimeout(() => {
        const authManager = window.authManager;
        if (authManager) authManager.clearMessages();
    }, 100);
}

function showRegister() {
    document.getElementById('loginForm').classList.add('hidden');
    document.getElementById('registerForm').classList.remove('hidden');
    document.getElementById('forgotPasswordForm').classList.add('hidden');
    
    // Clear any messages
    setTimeout(() => {
        const authManager = window.authManager;
        if (authManager) authManager.clearMessages();
    }, 100);
}

function showForgotPassword() {
    document.getElementById('loginForm').classList.add('hidden');
    document.getElementById('registerForm').classList.add('hidden');
    document.getElementById('forgotPasswordForm').classList.remove('hidden');
    
    // Clear any messages
    setTimeout(() => {
        const authManager = window.authManager;
        if (authManager) authManager.clearMessages();
    }, 100);
}

// Password toggle function
function togglePassword(fieldId) {
    const field = document.getElementById(fieldId);
    const button = field.nextElementSibling;
    const icon = button.querySelector('i');
    
    if (field.type === 'password') {
        field.type = 'text';
        icon.classList.remove('fa-eye');
        icon.classList.add('fa-eye-slash');
    } else {
        field.type = 'password';
        icon.classList.remove('fa-eye-slash');
        icon.classList.add('fa-eye');
    }
}

// Social login functions (demo)
function loginWithGoogle() {
    alert('Google login would be integrated with Google OAuth API in production version.');
}

function loginWithAadhaar() {
    alert('Aadhaar authentication would be integrated with UIDAI API in production version.');
}

// Demo credentials functions
function closeDemoCredentials() {
    const demoCredentials = document.getElementById('demoCredentials');
    if (demoCredentials) {
        demoCredentials.style.display = 'none';
    }
}

// Initialize authentication system
function initAuth() {
    try {
        if (typeof AuthenticationManager !== 'undefined') {
            window.authManager = new AuthenticationManager();
            console.log('Authentication system initialized');
        } else {
            console.error('AuthenticationManager class not found');
        }
    } catch (error) {
        console.error('Error initializing auth system:', error);
    }
}

// Try to initialize immediately and on DOMContentLoaded
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initAuth);
} else {
    initAuth();
}

// Session check for main application
function requireAuth() {
    const authManager = window.authManager;
    if (!authManager || !authManager.isLoggedIn()) {
        window.location.href = 'login.html';
        return false;
    }
    return true;
}

// Export for use in other modules
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { AuthenticationManager, requireAuth };
}