// RTRWH Assessment - Language Support
// English-Hindi bilingual support

class LanguageManager {
    constructor() {
        this.currentLanguage = 'en';
        this.init();
    }

    init() {
        const toggleBtn = document.getElementById('langToggle');
        if (toggleBtn) {
            toggleBtn.addEventListener('click', () => {
                this.toggleLanguage();
            });
        }
    }

    toggleLanguage() {
        this.currentLanguage = this.currentLanguage === 'en' ? 'hi' : 'en';
        this.updateContent();
        this.updateToggleButton();
    }

    updateContent() {
        const elements = document.querySelectorAll('[data-en][data-hi]');
        elements.forEach(element => {
            if (this.currentLanguage === 'hi') {
                element.textContent = element.getAttribute('data-hi');
            } else {
                element.textContent = element.getAttribute('data-en');
            }
        });

        // Update placeholders and other attributes
        this.updateFormElements();
    }

    updateFormElements() {
        const formElements = {
            'userName': {
                en: 'Enter your full name',
                hi: 'अपना पूरा नाम दर्ज करें'
            },
            'phone': {
                en: 'Enter mobile number',
                hi: 'मोबाइल नंबर दर्ज करें'
            },
            'district': {
                en: 'Enter district name',
                hi: 'जिले का नाम दर्ज करें'
            },
            'pincode': {
                en: 'Enter 6-digit PIN code',
                hi: '6-अंकीय पिन कोड दर्ज करें'
            },
            'address': {
                en: 'Enter complete address',
                hi: 'पूरा पता दर्ज करें'
            },
            'roofArea': {
                en: 'Enter roof area in square meters',
                hi: 'छत का क्षेत्रफल वर्ग मीटर में दर्ज करें'
            },
            'dwellers': {
                en: 'Number of people living',
                hi: 'रहने वाले लोगों की संख्या'
            },
            'openSpace': {
                en: 'Available open space in square meters',
                hi: 'उपलब्ध खुली जगह वर्ग मीटर में'
            }
        };

        Object.keys(formElements).forEach(id => {
            const element = document.getElementById(id);
            if (element) {
                element.placeholder = formElements[id][this.currentLanguage];
            }
        });

        // Update select options
        this.updateSelectOptions();
    }

    updateSelectOptions() {
        const stateSelect = document.getElementById('state');
        if (stateSelect && this.currentLanguage === 'hi') {
            const options = stateSelect.querySelectorAll('option');
            const stateTranslations = {
                'Select State': 'राज्य चुनें',
                'Uttar Pradesh': 'उत्तर प्रदेश',
                'Maharashtra': 'महाराष्ट्र',
                'Karnataka': 'कर्नाटक',
                'Tamil Nadu': 'तमिल नाडु',
                'Gujarat': 'गुजरात',
                'Rajasthan': 'राजस्थान',
                'West Bengal': 'पश्चिम बंगाल',
                'Madhya Pradesh': 'मध्य प्रदेश',
                'Haryana': 'हरियाणा',
                'Punjab': 'पंजाब'
            };
            
            options.forEach(option => {
                const englishText = option.dataset.originalText || option.textContent;
                if (!option.dataset.originalText) {
                    option.dataset.originalText = englishText;
                }
                option.textContent = stateTranslations[englishText] || englishText;
            });
        } else if (stateSelect && this.currentLanguage === 'en') {
            const options = stateSelect.querySelectorAll('option');
            options.forEach(option => {
                if (option.dataset.originalText) {
                    option.textContent = option.dataset.originalText;
                }
            });
        }

        // Update roof type options
        const roofTypeSelect = document.getElementById('roofType');
        if (roofTypeSelect && this.currentLanguage === 'hi') {
            const options = roofTypeSelect.querySelectorAll('option');
            const roofTypeTranslations = {
                'Select Roof Type': 'छत का प्रकार चुनें',
                'Concrete/RCC': 'कंक्रीट/आरसीसी',
                'Tile/Clay': 'टाइल/मिट्टी',
                'Metal Sheet': 'धातु शीट',
                'Asbestos': 'एस्बेस्टस'
            };
            
            options.forEach(option => {
                const englishText = option.dataset.originalText || option.textContent;
                if (!option.dataset.originalText) {
                    option.dataset.originalText = englishText;
                }
                option.textContent = roofTypeTranslations[englishText] || englishText;
            });
        } else if (roofTypeSelect && this.currentLanguage === 'en') {
            const options = roofTypeSelect.querySelectorAll('option');
            options.forEach(option => {
                if (option.dataset.originalText) {
                    option.textContent = option.dataset.originalText;
                }
            });
        }

        // Update water source options
        const waterSourceSelect = document.getElementById('waterSource');
        if (waterSourceSelect && this.currentLanguage === 'hi') {
            const options = waterSourceSelect.querySelectorAll('option');
            const waterSourceTranslations = {
                'Select Water Source': 'जल स्रोत चुनें',
                'Municipal Supply': 'नगरपालिका आपूर्ति',
                'Borewell': 'बोरवेल',
                'Open Well': 'खुला कुआं',
                'Water Tanker': 'पानी का टैंकर',
                'Mixed Sources': 'मिश्रित स्रोत'
            };
            
            options.forEach(option => {
                const englishText = option.dataset.originalText || option.textContent;
                if (!option.dataset.originalText) {
                    option.dataset.originalText = englishText;
                }
                option.textContent = waterSourceTranslations[englishText] || englishText;
            });
        } else if (waterSourceSelect && this.currentLanguage === 'en') {
            const options = waterSourceSelect.querySelectorAll('option');
            options.forEach(option => {
                if (option.dataset.originalText) {
                    option.textContent = option.dataset.originalText;
                }
            });
        }

        // Update soil type options
        const soilTypeSelect = document.getElementById('soilType');
        if (soilTypeSelect && this.currentLanguage === 'hi') {
            const options = soilTypeSelect.querySelectorAll('option');
            const soilTypeTranslations = {
                'Select Soil Type': 'मिट्टी का प्रकार चुनें',
                'Clay': 'चिकनी मिट्टी',
                'Sandy': 'रेतीली मिट्टी',
                'Loamy': 'दोमट मिट्टी',
                'Rocky': 'चट्टानी',
                'Mixed': 'मिश्रित'
            };
            
            options.forEach(option => {
                const englishText = option.dataset.originalText || option.textContent;
                if (!option.dataset.originalText) {
                    option.dataset.originalText = englishText;
                }
                option.textContent = soilTypeTranslations[englishText] || englishText;
            });
        } else if (soilTypeSelect && this.currentLanguage === 'en') {
            const options = soilTypeSelect.querySelectorAll('option');
            options.forEach(option => {
                if (option.dataset.originalText) {
                    option.textContent = option.dataset.originalText;
                }
            });
        }
    }

    updateToggleButton() {
        const toggleBtn = document.getElementById('langToggle');
        if (toggleBtn) {
            toggleBtn.textContent = this.currentLanguage === 'en' ? 'हिन्दी' : 'English';
        }
    }

    // Utility method to get text in current language
    getText(englishText, hindiText) {
        return this.currentLanguage === 'hi' ? hindiText : englishText;
    }

    // Method to translate result messages dynamically
    translateResultMessages() {
        const translations = {
            'Highly Feasible': 'अत्यधिक व्यवहार्य',
            'Feasible': 'व्यवहार्य',
            'Moderately Feasible': 'मध्यम व्यवहार्य',
            'Low Feasibility': 'कम व्यवहार्यता',
            'Excellent conditions for RTRWH implementation': 'आरटीआरडब्ल्यूएच कार्यान्वयन के लिए उत्कृष्ट स्थितियां',
            'Good conditions for RTRWH with minor modifications': 'मामूली संशोधन के साथ आरटीआरडब्ल्यूएच के लिए अच्छी स्थितियां',
            'RTRWH possible with significant improvements': 'महत्वपूर्ण सुधार के साथ आरटीआरडब्ल्यूएच संभव',
            'Challenging conditions, alternative solutions recommended': 'चुनौतीपूर्ण स्थितियां, वैकल्पिक समाधान की सिफारिश',
            'Recharge Pit with Storage Tank': 'भंडारण टैंक के साथ रीचार्ज गड्ढा',
            'Underground Storage Tank': 'भूमिगत भंडारण टैंक',
            'Recharge Well': 'रीचार्ज कुआं',
            'Rooftop Storage with Filter': 'फिल्टर के साथ छत भंडारण',
            'Alluvium': 'जलोढ़',
            'Basalt': 'बेसाल्ट',
            'Granite-Gneiss': 'ग्रेनाइट-नीस',
            'Crystalline': 'क्रिस्टलीय',
            'Sandstone': 'बलुआ पत्थर',
            'Mixed': 'मिश्रित'
        };

        // Apply translations to result elements
        if (this.currentLanguage === 'hi') {
            const feasibilityStatus = document.getElementById('feasibilityStatus');
            const feasibilityDesc = document.getElementById('feasibilityDesc');
            const recommendedStructure = document.getElementById('recommendedStructure');
            const principalAquifer = document.getElementById('principalAquifer');

            if (feasibilityStatus && translations[feasibilityStatus.textContent]) {
                feasibilityStatus.textContent = translations[feasibilityStatus.textContent];
            }
            if (feasibilityDesc && translations[feasibilityDesc.textContent]) {
                feasibilityDesc.textContent = translations[feasibilityDesc.textContent];
            }
            if (recommendedStructure && translations[recommendedStructure.textContent]) {
                recommendedStructure.textContent = translations[recommendedStructure.textContent];
            }
            if (principalAquifer && translations[principalAquifer.textContent]) {
                principalAquifer.textContent = translations[principalAquifer.textContent];
            }
        }
    }

    // Method to get formatted numbers in Indian format
    formatIndianNumber(num) {
        if (this.currentLanguage === 'hi') {
            // Convert to Devanagari numerals if needed
            return num.toLocaleString('hi-IN');
        }
        return num.toLocaleString('en-IN');
    }

    // Method to get currency format
    formatCurrency(amount) {
        const prefix = this.currentLanguage === 'hi' ? '₹ ' : '₹ ';
        return prefix + this.formatIndianNumber(amount);
    }
}

// Initialize language manager when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    window.languageManager = new LanguageManager();
    console.log('Language Manager initialized');
});

// Hook into the app's result display to translate dynamic content
document.addEventListener('resultsUpdated', () => {
    if (window.languageManager) {
        window.languageManager.translateResultMessages();
    }
});