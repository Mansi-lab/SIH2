// Main Application Authentication Integration
// Handles login state, user interface updates, and session management

class MainAuthIntegration {
    constructor() {
        this.init();
    }

    init() {
        // Wait for DOM and auth manager to be ready
        document.addEventListener('DOMContentLoaded', () => {
            // Small delay to ensure auth manager is initialized
            setTimeout(() => {
                this.checkAuthState();
                this.setupEventListeners();
            }, 100);
        });
    }

    checkAuthState() {
        // Check if we're on login page
        if (window.location.pathname.includes('login.html')) {
            return;
        }

        // Check if auth manager exists and user is logged in
        if (window.authManager && window.authManager.isLoggedIn()) {
            const user = window.authManager.getCurrentUser();
            this.showLoggedInState(user);
        } else {
            this.showLoggedOutState();
        }
    }

    showLoggedInState(user) {
        // Hide auth buttons
        const authButtons = document.getElementById('authButtons');
        if (authButtons) {
            authButtons.style.display = 'none';
        }

        // Show user info
        const userInfo = document.getElementById('userInfo');
        if (userInfo) {
            userInfo.style.display = 'flex';
        }

        // Update user details
        this.updateUserInfo(user);

        // Add welcome message to hero section
        this.addWelcomeMessage(user);
    }

    showLoggedOutState() {
        // Show auth buttons
        const authButtons = document.getElementById('authButtons');
        if (authButtons) {
            authButtons.style.display = 'flex';
        }

        // Hide user info
        const userInfo = document.getElementById('userInfo');
        if (userInfo) {
            userInfo.style.display = 'none';
        }

        // Remove any welcome messages
        this.removeWelcomeMessage();
    }

    updateUserInfo(user) {
        const userNameElement = document.getElementById('userName');
        const userTypeElement = document.getElementById('userType');

        if (userNameElement) {
            userNameElement.textContent = `${user.firstName} ${user.lastName}`;
        }

        if (userTypeElement) {
            const userTypes = {
                'individual': 'Individual Homeowner',
                'architect': 'Architect/Engineer',
                'builder': 'Builder/Developer',
                'government': 'Government Official',
                'ngo': 'NGO/Institution'
            };
            userTypeElement.textContent = userTypes[user.userType] || 'User';
        }
    }

    addWelcomeMessage(user) {
        const heroSection = document.querySelector('.hero h2');
        if (heroSection && !heroSection.querySelector('.welcome-user')) {
            const welcomeSpan = document.createElement('span');
            welcomeSpan.className = 'welcome-user';
            welcomeSpan.style.cssText = `
                display: block;
                font-size: 1.1rem;
                font-weight: 400;
                color: #666;
                margin-top: 0.5rem;
            `;
            welcomeSpan.innerHTML = `Welcome back, ${user.firstName}! 👋`;
            heroSection.appendChild(welcomeSpan);
        }
    }

    removeWelcomeMessage() {
        const welcomeMessage = document.querySelector('.welcome-user');
        if (welcomeMessage) {
            welcomeMessage.remove();
        }
    }

    setupEventListeners() {
        // Setup dropdown menu toggle
        const userMenuBtn = document.getElementById('userMenuBtn');
        const userDropdown = document.getElementById('userDropdown');

        if (userMenuBtn && userDropdown) {
            // Toggle dropdown on click
            userMenuBtn.addEventListener('click', (e) => {
                e.stopPropagation();
                this.toggleDropdown();
            });

            // Close dropdown when clicking outside
            document.addEventListener('click', (e) => {
                if (!e.target.closest('.user-menu')) {
                    this.closeDropdown();
                }
            });
        }

        // Update form with user info if logged in
        this.prefillUserInfo();
    }

    toggleDropdown() {
        const userDropdown = document.getElementById('userDropdown');
        if (userDropdown) {
            const isVisible = userDropdown.style.opacity === '1';
            if (isVisible) {
                this.closeDropdown();
            } else {
                this.openDropdown();
            }
        }
    }

    openDropdown() {
        const userDropdown = document.getElementById('userDropdown');
        if (userDropdown) {
            userDropdown.style.opacity = '1';
            userDropdown.style.visibility = 'visible';
            userDropdown.style.transform = 'translateY(0)';
        }
    }

    closeDropdown() {
        const userDropdown = document.getElementById('userDropdown');
        if (userDropdown) {
            userDropdown.style.opacity = '0';
            userDropdown.style.visibility = 'hidden';
            userDropdown.style.transform = 'translateY(-10px)';
        }
    }

    prefillUserInfo() {
        // If user is logged in, prefill the assessment form with their info
        if (window.authManager && window.authManager.isLoggedIn()) {
            const user = window.authManager.getCurrentUser();
            
            // Wait for form to be available
            setTimeout(() => {
                const userNameField = document.getElementById('userName');
                const phoneField = document.getElementById('phone');
                
                if (userNameField && !userNameField.value) {
                    userNameField.value = `${user.firstName} ${user.lastName}`;
                }

                // Note: Phone number would come from user profile in production
                // For demo, we don't auto-fill phone as it's not stored in demo user data
            }, 500);
        }
    }

    // Methods called from dropdown menu
    viewProfile() {
        alert('Profile management would be implemented in production version.\n\nFeatures would include:\n• Edit personal information\n• Change password\n• Update preferences\n• View account statistics');
    }

    viewHistory() {
        alert('Assessment history would be implemented in production version.\n\nFeatures would include:\n• View past assessments\n• Download previous reports\n• Compare different properties\n• Track implementation progress');
    }

    viewSettings() {
        alert('Settings page would be implemented in production version.\n\nFeatures would include:\n• Language preferences\n• Notification settings\n• Data export options\n• Privacy controls');
    }

    logout() {
        if (confirm('Are you sure you want to logout?')) {
            if (window.authManager) {
                window.authManager.logout();
            } else {
                // Fallback logout
                localStorage.removeItem('rtrwh_session');
                window.location.href = 'login.html';
            }
        }
    }
}

// Global functions for dropdown menu actions
function viewProfile() {
    if (window.mainAuthIntegration) {
        window.mainAuthIntegration.viewProfile();
    }
}

function viewHistory() {
    if (window.mainAuthIntegration) {
        window.mainAuthIntegration.viewHistory();
    }
}

function viewSettings() {
    if (window.mainAuthIntegration) {
        window.mainAuthIntegration.viewSettings();
    }
}

function logout() {
    if (window.mainAuthIntegration) {
        window.mainAuthIntegration.logout();
    }
}

// Enhanced form submission to include user context
function enhanceFormSubmission() {
    const originalProcessAssessment = window.rtrwhApp?.processAssessment;
    
    if (originalProcessAssessment && window.authManager) {
        window.rtrwhApp.processAssessment = function() {
            // Add user context to assessment
            const user = window.authManager.getCurrentUser();
            if (user) {
                // Store user info for report generation
                this.currentUserContext = user;
            }
            
            // Call original method
            return originalProcessAssessment.call(this);
        };
    }
}

// Enhanced report generation with user info
function enhanceReportGeneration() {
    const originalGenerateReport = window.generateReport;
    
    if (originalGenerateReport) {
        window.generateReport = function() {
            if (!window.rtrwhApp?.currentResults) {
                alert('No assessment data available. Please complete an assessment first.');
                return;
            }

            const results = window.rtrwhApp.currentResults;
            const user = window.authManager?.getCurrentUser();
            
            // Enhanced report with user context
            let reportContent = `
RTRWH Assessment Report
Generated: ${new Date().toLocaleDateString()}
Generated by: CGWB RTRWH Assessment Tool

`;

            if (user) {
                reportContent += `
User Information:
- Name: ${user.firstName} ${user.lastName}
- Email: ${user.email}
- User Type: ${user.userType}
- Account Role: ${user.role || 'user'}

`;
            }

            reportContent += `
Property Details:
- Owner: ${results.inputData.userName}
- Location: ${results.inputData.district}, ${results.inputData.state}
- Roof Area: ${results.inputData.roofArea} sq.m
- Dwellers: ${results.inputData.dwellers}

Assessment Results:
- Feasibility: ${results.feasibility.status}
- Annual Harvesting Potential: ${results.runoffData.harvestableWater.toLocaleString()} liters
- Recommended Structure: ${results.structure.primary}
- Estimated Cost: ₹ ${results.costs.installation.toLocaleString()}
- Payback Period: ${results.costBenefit.paybackPeriod} years

Environmental Impact:
- CO₂ Reduction: ${results.costBenefit.co2Reduction} kg/year
- 10-Year Net Benefit: ₹ ${results.costBenefit.netBenefit10Years.toLocaleString()}

Generated by CGWB RTRWH Assessment Tool
Central Ground Water Board (CGWB)
Ministry of Jal Shakti, Government of India
            `;

            // Create and download enhanced report
            const blob = new Blob([reportContent], { type: 'text/plain' });
            const url = URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            
            const fileName = user ? 
                `RTRWH_Assessment_${user.firstName}_${user.lastName}_${Date.now()}.txt` :
                `RTRWH_Assessment_${results.inputData.userName.replace(/\s+/g, '_')}_${Date.now()}.txt`;
                
            a.download = fileName;
            document.body.appendChild(a);
            a.click();
            document.body.removeChild(a);
            URL.revokeObjectURL(url);
        };
    }
}

// Initialize main authentication integration
document.addEventListener('DOMContentLoaded', () => {
    // Initialize with a small delay to ensure auth manager is ready
    setTimeout(() => {
        window.mainAuthIntegration = new MainAuthIntegration();
        
        // Enhance existing functionality
        enhanceFormSubmission();
        enhanceReportGeneration();
        
        console.log('Main auth integration initialized');
    }, 200);
});

// Check authentication for protected features
function checkAuthForFeature(featureName) {
    if (!window.authManager || !window.authManager.isLoggedIn()) {
        const shouldLogin = confirm(`${featureName} requires you to be logged in.\n\nWould you like to login now?`);
        if (shouldLogin) {
            window.location.href = 'login.html';
        }
        return false;
    }
    return true;
}

// Export for use in other modules
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { MainAuthIntegration, checkAuthForFeature };
}